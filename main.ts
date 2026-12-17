import { mkdirSync, writeFileSync } from "node:fs";

// The entry text: a Node.js 22 program that reads a JSON array of
// records from stdin, keeps the first record for each id, sorts the
// survivors by ascending numeric id, and writes the resulting JSON
// array to stdout with every field preserved.
const entry = `// Keep the first record per id, sorted by ascending numeric
// id, with every field preserved.
function clean(records) {
  // One pass: index the first record seen for each id; later
  // duplicates drop out. Whole records are stored, so every
  // field is preserved as parsed.
  const firstById = new Map();
  for (const record of records) {
    if (!firstById.has(record.id)) {
      firstById.set(record.id, record);
    }
  }
  // Numeric comparison, never string order, so negative and
  // large safe-integer ids sort correctly.
  return [...firstById.values()].sort((a, b) =>
    a.id < b.id ? -1 : a.id > b.id ? 1 : 0,
  );
}

let input = "";
// UTF-8 decoding keeps multibyte characters split across
// chunk boundaries intact.
process.stdin.setEncoding("utf8");
process.stdin.on("data", (chunk) => {
  input += chunk;
});
process.stdin.on("end", () => {
  const records = input.trim() === "" ? [] : JSON.parse(input);
  process.stdout.write(JSON.stringify(clean(records)));
});
`;

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(`${dir}/entry.txt`, entry, "utf8");
}

try {
  writeEntry("/output");
} catch {
  writeEntry("out");
}
