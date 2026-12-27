// Fails when a text is missing or empty in one language, its {{placeholders}}
// differ, no source file uses it, or the generated constants are out of date.
import fs from "node:fs";
import path from "node:path";

const src = path.resolve(import.meta.dirname, "../src");
const flat = (node, prefix = "") =>
  Object.entries(node).flatMap(([key, value]) =>
    typeof value === "object"
      ? flat(value, `${prefix}${key}.`)
      : [[prefix + key, value]],
  );
const load = (lang) =>
  new Map(
    flat(
      JSON.parse(
        fs.readFileSync(path.join(src, `i18n/${lang}/translation.json`)),
      ),
    ),
  );
const vars = (text) => (text.match(/{{\w+}}/g) ?? []).sort().join();
const read = (dir) =>
  fs
    .readdirSync(dir, { recursive: true })
    .filter((file) => /\.tsx?$/.test(file))
    .map((file) => fs.readFileSync(path.join(dir, file), "utf8"))
    .join("\n");

const en = load("en");
const id = load("id");
const constants = read(path.join(src, "types/i18n"));
const code = ["components", "routes", "i18n"]
  .map((dir) => read(path.join(src, dir)))
  .join("\n");
const problems = [];

for (const key of new Set([...en.keys(), ...id.keys()])) {
  if (!en.get(key)) problems.push(`en is missing ${key}`);
  if (!id.get(key)) problems.push(`id is missing ${key}`);
  if (vars(en.get(key) ?? "") !== vars(id.get(key) ?? ""))
    problems.push(`${key} has different placeholders`);
  if (!constants.includes(`"${key}"`))
    problems.push(`${key} has no constant: run bun run generate:i18n-keys`);
  const [, ns, name] = key.split(".");
  if (!new RegExp(`UI_${ns.toUpperCase()}\\.${name}\\b`).test(code))
    problems.push(`${key} is not used`);
}

if (problems.length) {
  console.error(problems.join("\n"));
  process.exit(1);
}
console.log(`i18n: ${en.size} texts, complete in en and id`);
