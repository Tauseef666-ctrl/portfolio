import { readFile, rm, writeFile } from "node:fs/promises";
import { fileURLToPath } from "node:url";

import { render } from "../.ssr/entry-server.js";

const root = fileURLToPath(new URL("../", import.meta.url));
const indexPath = `${root}dist/index.html`;
const marker = '<div id="root"><!--app-html--></div>';

const template = await readFile(indexPath, "utf8");
if (!template.includes(marker)) {
  throw new Error(`Prerender marker not found in ${indexPath}`);
}

const html = template.replace(marker, `<div id="root">${render()}</div>`);
await writeFile(indexPath, html);
await rm(`${root}.ssr`, { recursive: true, force: true });
console.log(`Prerendered ${html.length} bytes into dist/index.html`);
