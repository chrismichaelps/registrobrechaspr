/* Writes edge/readings.json: what each kind of page reads from the database, so the host asks for it before the
 * program does. A page that is not there, or that changed, still works: it only takes one more round.
 *
 *   node edge/readings.mjs        after edge/build.sh, with the settings of .env */
import { readFileSync, writeFileSync } from "node:fs";
import { run, told } from "./program.mjs";

const root = new URL("..", import.meta.url);
const text = (path) => readFileSync(new URL(path, root), "utf8");
const settings = Object.fromEntries(text(".env").split("\n").filter((line) => /^[A-Z_]+=/.test(line)).map((line) => [line.slice(0, line.indexOf("=")), line.slice(line.indexOf("=") + 1).trim()]));
const program = new WebAssembly.Module(readFileSync(new URL(".build/edge.wasm", root)));
const catalogue = readFileSync(new URL("locale/en.tsv", root));
const questions = readFileSync(new URL("model/preguntas.json", root));
const papers = readFileSync(new URL("model/documentos.tsv", root));

/* One address of each kind; the part in braces is any other. */
const FIXED = [
  "/", "/brechas", "/incidentes", "/organizaciones", "/proveedores", "/sanciones", "/amenazas", "/estadisticas", "/estados-unidos", "/fuentes", "/preguntar",
  "/en", "/en/breaches", "/en/incidents", "/en/organizations", "/en/providers", "/en/penalties", "/en/threats", "/en/statistics", "/en/united-states", "/en/sources", "/en/ask",
  "/sitemap.xml", "/rss.xml", "/datos/brechas.csv", "/datos/brechas.json", "/datos/estados-unidos.csv",
];
const BY_SLUG = [
  ["/brecha/", "evertec-2026"], ["/incidente/", "crim-2026"], ["/organizacion/", "evertec"], ["/estados-unidos/", "florida"], ["/insertar/", "mapa"],
  ["/en/breach/", "evertec-2026"], ["/en/incident/", "crim-2026"], ["/en/organization/", "evertec"], ["/en/embed/", "mapa"],
];

/* A question reads the same whatever it asks. Its key ends where the question begins. */
const QUESTIONS = [["/preguntar?q", "hola"], ["/en/ask?q", "hello"]];

const known = new Map();
async function read(reading) {
  if (!known.has(reading)) {
    const [name, body] = reading.split("\t");
    const response = await fetch(`${settings.REGISTRO_SUPABASE_URL}/rest/v1/rpc/${name}`, { method: "POST", headers: { apikey: settings.REGISTRO_SUPABASE_KEY, "content-type": "application/json" }, body });
    known.set(reading, { status: response.status, text: await response.text() });
  }
  return known.get(reading);
}

/** Every reading of an address, in the order it asks for them. */
async function readings(target) {
  const found = new Map();
  const request = { method: "GET", target, peer: "", site: "https://example.org", digestKey: "0".repeat(64), reportKey: "", headers: [], body: "" };
  for (;;) {
    const answer = run(program, [["request", told(request, found)], ["locale/en.tsv", catalogue], ["model/preguntas.json", questions], ["model/documentos.tsv", papers]]);
    if (answer.status === 200) return [...found.keys()];
    if (answer.status !== 0) throw new Error(`${target} answered ${answer.status}`);
    for (const reading of answer.wanted) found.set(reading, await read(reading));
  }
}

const table = {};
for (const target of FIXED) table[target] = await readings(target);
for (const [before, slug] of BY_SLUG) table[`${before}{slug}`] = (await readings(before + slug)).map((reading) => reading.replace(`"${slug}"`, '"{slug}"'));
for (const [before, said] of QUESTIONS) table[before] = await readings(`${before}=${said}`);
for (const target of Object.keys(table)) if (table[target].length === 0) delete table[target];
writeFileSync(new URL("edge/readings.json", root), `${JSON.stringify(table, null, 2)}\n`);
console.log(`${Object.keys(table).length} kinds of page`);
