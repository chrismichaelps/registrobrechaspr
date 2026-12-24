/* The edge host. Files of the public folder are answered before it starts; every page comes through here:
 * visitors that copy the site are turned away, a page made a moment ago is given again, and any other is made by
 * the program, with what the database answers. */
import program from "../.build/edge.wasm";
import messages from "../locale/en.tsv";
import model from "../model/preguntas.json";
import detector from "../model/documentos.json";
import index from "../model/documentos.tsv";
import expected from "./readings.json";
import { run, told } from "./program.mjs";
import { hurried, isOpen, refused, rules } from "./visitors.mjs";

const BODY_MAX = 65536;
/** Where the program looks for the sentences of a document. */
const PAPERS = "public/assets/documentos/";
/** Rounds of readings before giving up. A page needs two or three. */
const ROUNDS_MAX = 6;
/** How long a page is given again as it is, and how long while a new one is made behind it. */
const FRESH_MS = 300_000;
const KEPT_SECONDS = 86_400;
/** How long an answer of the database serves other pages, and how many are held. */
const ANSWER_MS = 60_000;
const ANSWERS_MAX = 200;
const CALL_MS = 8_000;
/** The only calls that write. They are never repeated nor remembered. */
const WRITES = new Set(["submit_tip"]);
/** What the program reads of a request. The visitor's address goes only with a report. */
const PASSED = ["origin", "content-type"];
const MADE = "x-made-at";
const POLICY = "x-page-policy";
/** Marks other sites add to a link. They change nothing in the page. */
const MARKS = /^(utm_.*|fbclid|gclid|msclkid|igshid|mc_[ce]id)$/;

const catalogue = new Uint8Array(messages);
const questions = new Uint8Array(model);
const passages = new Uint8Array(detector);
const papers = new Uint8Array(index);
/* Public answers of the database, by call. Nothing here belongs to a visitor. */
const answers = new Map();
/* The readings each address needed last time, so the next page asks for them at once. */
const learned = new Map();

/** Letters of an address at most. The longest question with all it remembers takes about half. */
const ADDRESS_MAX = 8192;
/** The addresses that hold what someone asks. They are not written down, not even in memory. */
const ASKED = new Set(["/preguntar", "/en/ask"]);
const isEnglish = (path) => path === "/en" || path.startsWith("/en/");

/** Whether an address is of the reader, which needs the model that reads documents even to say there is none. */
const isPaper = (path) => /^\/(?:documento|en\/document)\//.test(path);
/** The name of the document an address opens, or nothing. */
const paperOf = (path) => /^\/(?:documento|en\/document)\/([a-z0-9-]{1,120})$/.exec(path)?.[1];

function files(path, request, found, sentences = null) {
  const own = [["request", told(request, found)], ["model/documentos.tsv", papers]];
  if (isPaper(path)) own.push(["model/documentos.json", passages]);
  if (sentences) own.push([`${PAPERS}${paperOf(path)}.tsv`, sentences]);
  if (isEnglish(path)) own.push(["locale/en.tsv", catalogue]);
  if (path === "/preguntar") own.push(["model/preguntas.json", questions]);
  return own;
}

/* The first runs are compiled as they go and cost several times the later ones. They happen while the isolate
 * starts, which has an allowance of its own, and not in someone's visit. */
const NOBODY = { method: "GET", peer: "", site: "https://example.org", digestKey: "0".repeat(64), reportKey: "", headers: [], body: "" };
for (const target of ["/criterios", "/en/criteria", "/en/breaches", "/en/statistics", "/brecha/a", "/preguntar?q=a", "/documento/a"]) run(program, files(target.split("?")[0], { ...NOBODY, target }, new Map()));

/** What an address is known to need: from the last time, or from the shape of the address. */
function foreseen(url) {
  const known = learned.get(url.pathname + url.search);
  if (known !== undefined) return known;
  if (url.searchParams.has("q")) return expected[`${url.pathname}?q`] ?? [];
  if (url.search !== "") return [];
  const at = url.pathname.lastIndexOf("/") + 1;
  const slug = url.pathname.slice(at);
  if (expected[url.pathname] !== undefined) return expected[url.pathname];
  if (!/^[a-z0-9-]{1,120}$/.test(slug)) return [];
  return (expected[`${url.pathname.slice(0, at)}{slug}`] ?? []).map((reading) => reading.replace("{slug}", () => slug));
}

function keep(map, key, value) {
  if (map.size >= ANSWERS_MAX) map.delete(map.keys().next().value);
  map.set(key, value);
}

/** One call to the database. */
async function read(env, reading) {
  const held = answers.get(reading);
  if (held !== undefined && Date.now() - held.at < ANSWER_MS) return held;
  const cut = reading.indexOf("\t");
  const name = reading.slice(0, cut);
  const ask = () => fetch(`${env.SUPABASE_URL}/rest/v1/rpc/${name}`, {
    method: "POST", headers: { apikey: env.SUPABASE_KEY, "content-type": "application/json" }, body: reading.slice(cut + 1), signal: AbortSignal.timeout(CALL_MS),
  });
  try {
    let response = await ask();
    if (response.status >= 500 && !WRITES.has(name)) response = await ask();
    const answer = { status: response.status, text: await response.text(), at: Date.now() };
    if (response.ok && !WRITES.has(name)) keep(answers, reading, answer);
    return answer;
  } catch (problem) {
    console.error(JSON.stringify({ event: "database", call: name, reason: String(problem) }));
    return { status: 503, text: "{}", at: 0 };
  }
}

/** The sentences of the document an address opens. They are a file of the site, read only then. */
async function sentencesOf(env, url) {
  const name = paperOf(url.pathname);
  if (!name) return null;
  const file = await env.ASSETS.fetch(new URL(`/assets/documentos/${name}.tsv`, url.origin));
  return file.ok ? new Uint8Array(await file.arrayBuffer()) : null;
}

/** The page of an address, made now. */
async function made(env, url, request) {
  const sentences = await sentencesOf(env, url);
  const found = new Map();
  let wanted = foreseen(url);
  const needed = new Set();
  for (let round = 0; round < ROUNDS_MAX; round += 1) {
    const missing = [...new Set(wanted)].filter((reading) => !found.has(reading));
    await Promise.all(missing.map(async (reading) => { found.set(reading, await read(env, reading)); needed.add(reading); }));
    const answer = run(program, files(url.pathname, request, found, sentences));
    if (answer.status !== 0) {
      if (request.method === "GET" && !ASKED.has(url.pathname) && needed.size > 0 && answer.status === 200) keep(learned, url.pathname + url.search, [...needed]);
      return new Response(answer.body, { status: answer.status, headers: answer.headers.filter(([name]) => name !== "x-registro-failure") });
    }
    wanted = answer.wanted;
  }
  throw new Error("the page kept asking");
}

/** The page of an address: the kept one, or a new one that is kept when everyone may see the same. */
async function shared(env, ctx, url, request) {
  const key = new Request(`${url.origin}${url.pathname}?${new URLSearchParams([...url.searchParams, ["version", env.VERSION.id]])}`);
  const renew = async () => {
    const page = await made(env, url, request);
    const policy = page.headers.get("cache-control") ?? "no-store";
    if (page.status === 200 && policy.startsWith("public")) {
      const copy = new Response(page.clone().body, page);
      copy.headers.set(MADE, String(Date.now()));
      copy.headers.set(POLICY, policy);
      copy.headers.set("cache-control", `public, max-age=${KEPT_SECONDS}`);
      ctx.waitUntil(caches.default.put(key, copy));
    }
    return page;
  };
  const kept = await caches.default.match(key);
  if (kept === undefined) return renew();
  const fresh = Date.now() - Number(kept.headers.get(MADE)) < FRESH_MS;
  if (!fresh) ctx.waitUntil(renew().catch((problem) => console.error(JSON.stringify({ event: "renewal", reason: String(problem) }))));
  const page = new Response(kept.body, kept);
  page.headers.set("cache-control", kept.headers.get(POLICY));
  page.headers.set("x-kept", fresh ? "fresh" : "stale");
  for (const name of [MADE, POLICY, "age", "expires", "cf-cache-status"]) page.headers.delete(name);
  return page;
}

/** A short answer in both languages. */
const plain = (status, spanish, english, more = {}) => new Response(`${spanish}\n${english}\n`, {
  status, headers: { "content-type": "text/plain; charset=utf-8", "cache-control": "no-store", "x-content-type-options": "nosniff", ...more },
});

/** The address without the marks others add, in a steady order of its own. */
function cleaned(address) {
  const url = new URL(address);
  for (const name of [...url.searchParams.keys()]) if (MARKS.test(name)) url.searchParams.delete(name);
  return url;
}

async function answered(request, env, ctx) {
  if (request.url.length > ADDRESS_MAX) return plain(414, "La dirección es demasiado larga.", "The address is too long.");
  const url = cleaned(request.url);
  const path = url.pathname;
  if (!["GET", "HEAD", "POST"].includes(request.method)) return plain(405, "Método no permitido.", "Method not allowed.", { allow: "GET, HEAD, POST" });
  if (!isOpen(path) && refused(request.headers)) {
    return plain(403, `Estas páginas son para personas. Los datos se descargan en ${env.SITE_URL}/datos/brechas.csv y ${env.SITE_URL}/datos/brechas.json`, "These pages are for people. The data can be downloaded from the addresses above.");
  }
  if (await hurried(env, request, path)) return plain(429, "Demasiadas consultas seguidas. Espere un minuto.", "Too many requests in a row. Please wait a minute.", { "retry-after": "60" });
  const headers = PASSED.filter((name) => request.headers.has(name)).map((name) => [name, request.headers.get(name)]);
  const asked = { method: "GET", target: path + url.search, peer: "", site: env.SITE_URL, digestKey: NOBODY.digestKey, reportKey: env.REPORT_KEY, headers, body: "" };
  if (request.method === "POST") {
    if (!env.REGISTRO_DIGEST_KEY) return plain(503, "El formulario no está disponible en este momento.", "The form is not available right now.");
    if (Number(request.headers.get("content-length") ?? BODY_MAX + 1) > BODY_MAX) return plain(413, "El mensaje es demasiado largo.", "The message is too long.");
    const peer = request.headers.get("cf-connecting-ip") ?? "";
    return made(env, url, { ...asked, method: "POST", peer, digestKey: env.REGISTRO_DIGEST_KEY, headers: [...headers, ["x-forwarded-for", peer]], body: await request.text() });
  }
  const page = await shared(env, ctx, url, asked);
  if (path === "/robots.txt" && page.status === 200) return new Response(rules(await page.text()), page);
  return request.method === "HEAD" ? new Response(null, page) : page;
}

export default {
  async fetch(request, env, ctx) {
    try {
      return await answered(request, env, ctx);
    } catch (problem) {
      // The address may hold what someone asked, so only its path is written down.
      console.error(JSON.stringify({ event: "page", path: new URL(request.url).pathname, reason: String(problem) }));
      return plain(503, "El registro no está disponible en este momento. Intente de nuevo en unos minutos.", "The registry is not available right now. Please try again in a few minutes.", { "retry-after": "30" });
    }
  },
};
