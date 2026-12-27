// Writes the typed key constants in src/types/i18n from the English texts,
// like the app's frontend/scripts/generate-i18n-keys.js. Run after adding a key.
import fs from "node:fs";
import path from "node:path";

const root = path.resolve(import.meta.dirname, "..");
const out = path.join(root, "src/types/i18n");
const { ui } = JSON.parse(
  fs.readFileSync(path.join(root, "src/i18n/en/translation.json"), "utf8"),
);
const banner =
  "// AUTO-GENERATED: do not edit by hand. Run: bun run generate:i18n-keys\n\n";

fs.rmSync(out, { recursive: true, force: true });
fs.mkdirSync(out, { recursive: true });

for (const [ns, texts] of Object.entries(ui)) {
  const keys = Object.keys(texts)
    .map((key) => `  ${key}: "ui.${ns}.${key}",\n`)
    .join("");
  fs.writeFileSync(
    path.join(out, `${ns}.ts`),
    `${banner}export const UI_${ns.toUpperCase()} = {\n${keys}} as const;\n`,
  );
}

fs.writeFileSync(
  path.join(out, "index.ts"),
  banner +
    Object.keys(ui)
      .map((ns) => `export { UI_${ns.toUpperCase()} } from "./${ns}";\n`)
      .join(""),
);
