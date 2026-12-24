// The owner's inbox: reads the sealed reports, opens them on this computer, and settles them.
//   node scripts/buzon.mjs
// It answers only this computer, at an address that changes each time. The private key never leaves this program.
import { execFile } from "node:child_process";
import { constants, createDecipheriv, createPrivateKey, privateDecrypt, randomBytes } from "node:crypto";
import { mkdtemp, readFile, rm, writeFile } from "node:fs/promises";
import { createServer } from "node:http";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";

const run = promisify(execFile);
const HERE = fileURLToPath(new URL(".", import.meta.url));
const OUTCOMES = ["publicado", "descartado", "incompleto"];
const FIELDS = { organizacion: 160, enlace: 500, detalle: 2000, contacto: 254 };
const TAG = 16;

/** The one value a statement gives. */
async function asked(statement) {
  const folder = await mkdtemp(join(tmpdir(), "buzon-"));
  try {
    const file = join(folder, "query.sql");
    await writeFile(file, statement, { mode: 0o600 });
    const { stdout } = await run(join(HERE, "database.sh"), ["query", file], { maxBuffer: 64 * 1024 * 1024, timeout: 60000 });
    const answer = JSON.parse(stdout.slice(stdout.search(/[[{]/)));
    return (answer.rows ?? answer)[0].result;
  } finally {
    await rm(folder, { recursive: true, force: true });
  }
}

/** Anyone can close a message, so only the four fields are believed, bounded and without hidden characters. */
const plain = (text, longest) => String(text ?? "").replace(/[\p{Cf}\p{Cc}]/gu, (mark) => (mark === "\n" ? mark : "")).slice(0, longest);

/** What a sealed report says, or nothing when this key does not open it. */
function opened(key, sealed) {
  try {
    const [wrapped, start, closed] = sealed.split(".").map((part) => Buffer.from(part, "base64url"));
    const own = privateDecrypt({ key, padding: constants.RSA_PKCS1_OAEP_PADDING, oaepHash: "sha256" }, wrapped);
    const lock = createDecipheriv("aes-256-gcm", own, start, { authTagLength: TAG });
    lock.setAuthTag(closed.subarray(-TAG));
    const written = JSON.parse(Buffer.concat([lock.update(closed.subarray(0, -TAG)), lock.final()]).toString("utf8"));
    return Object.fromEntries(Object.entries(FIELDS).map(([name, longest]) => [name, plain(written[name], longest)]));
  } catch {
    return null;
  }
}

async function inbox(key) {
  const read = await asked("select private.tip_inbox() as result;");
  return { ...read, tips: read.tips.map(({ sealed, ...tip }) => ({ ...tip, said: opened(key, sealed) })) };
}

async function settled(request) {
  let body = "";
  for await (const part of request) if ((body += part).length > 1000) throw new Error("too long");
  const { id, outcome } = JSON.parse(body);
  if (!Number.isSafeInteger(id) || !(outcome === null || OUTCOMES.includes(outcome))) throw new Error("not a report");
  return asked(`select private.settle_tip(${id}, ${outcome === null ? "null" : `'${outcome}'`}) as result;`);
}

const key = await readFile(join(HERE, "../secrets/buzon.pem")).then(createPrivateKey).catch(() => null);
if (!key) {
  console.error("No se pudo leer la clave privada: secrets/buzon.pem");
  process.exit(1);
}
const page = await readFile(join(HERE, "buzon.html"));
const root = `/${randomBytes(24).toString("base64url")}/`;
const server = createServer(async (request, response) => {
  const send = (status, kind, body) => response.writeHead(status, { "content-type": kind, "cache-control": "no-store", "referrer-policy": "no-referrer", "x-content-type-options": "nosniff", "x-frame-options": "DENY" }).end(body);
  const json = (value) => send(200, "application/json", JSON.stringify(value));
  /* The host is looked at too, so that a site that points its name here is not answered. */
  if (request.headers.host !== `127.0.0.1:${server.address().port}`) return send(403, "text/plain", "");
  try {
    if (request.method === "GET" && request.url === root) return send(200, "text/html; charset=utf-8", page);
    if (request.method === "GET" && request.url === `${root}informes`) return json(await inbox(key));
    if (request.method === "POST" && request.url === `${root}estado`) return json(await settled(request));
    return send(404, "text/plain", "");
  } catch (error) {
    console.error(String(error.stderr || error.message).trim().slice(-400));
    return send(502, "text/plain", "");
  }
});
server.listen(0, "127.0.0.1", () => {
  const address = `http://127.0.0.1:${server.address().port}${root}`;
  console.log(`Buzón abierto: ${address}\nPara cerrarlo, pulse Control + C.`);
  if (process.platform === "darwin") execFile("open", [address], () => {});
});
