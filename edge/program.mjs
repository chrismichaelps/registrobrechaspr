/* Runs src/Edge.pudu, compiled to WebAssembly, for one request.
 *
 * Every run gets an instance of its own: nothing one visitor leaves behind can reach another. */
const OUT = 1;
const encoder = new TextEncoder();
/* The program reads its files as lines of fields, so neither mark may be inside one. */
const field = (text) => String(text).replace(/[\t\r\n]/g, " ");

/** The program's answer to the lines of a request: a status, header fields, and a body; or the readings it lacks. */
export function run(program, files) {
  const written = [];
  const { exports } = new WebAssembly.Instance(program, {
    edge: {
      write(descriptor, from, count) { if (descriptor === OUT) written.push(new Uint8Array(exports.memory.buffer, from, count).slice()); },
      clock: () => Date.now(),
    },
  });
  /* The memory may grow with each reservation, so it is looked up after. */
  const placed = (bytes) => {
    const at = exports.edge_reserve(bytes.length);
    new Uint8Array(exports.memory.buffer, at, bytes.length).set(bytes);
    return at;
  };
  for (const [name, bytes] of files) {
    if (exports.edge_file(placed(encoder.encode(`${name}\0`)), placed(bytes), bytes.length) !== 0) throw new Error(`the program has no room for ${name}`);
  }
  const failed = exports.edge_run();
  if (failed !== 0) throw new Error(`the program answered ${failed}`);
  const decoder = new TextDecoder();
  const output = written.map((piece) => decoder.decode(piece, { stream: true })).join("") + decoder.decode();
  const line = output.indexOf("\n");
  const status = Number(output.slice(0, line));
  if (status === 0) return { status, wanted: output.slice(line + 1).trimEnd().split("\n") };
  const end = output.indexOf("\n\n");
  return { status, headers: output.slice(line + 1, end).split("\n").map((one) => one.split("\t")), body: output.slice(end + 2, -1) };
}

/** The file that tells the program what is asked and what the database has answered so far. */
export function told({ method, target, peer, site, digestKey, reportKey, headers, body }, answers) {
  const lines = [[method, target, peer, site, digestKey, reportKey].map(field).join("\t"), headers.flat().map(field).join("\t"), field(body)];
  for (const [name, { status, text }] of answers) lines.push(`${name}\t${status}\t${field(text)}`);
  return encoder.encode(lines.join("\n"));
}
