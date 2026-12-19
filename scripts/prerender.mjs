// Writes the rendered page into dist/index.html. Run through `npm run build:pages`.
import { readFile, rm, writeFile } from "node:fs/promises";

const ssrDir = new URL("../.prerender/", import.meta.url);
const page = new URL("../dist/index.html", import.meta.url);
const emptyRoot = '<div id="root"></div>';

const { render } = await import(new URL("server/index.js", ssrDir));
const html = await readFile(page, "utf8");
if (!html.includes(emptyRoot)) throw new Error("dist/index.html has no empty #root to fill");

await writeFile(page, html.replace(emptyRoot, () => `<div id="root">${render()}</div>`));
await rm(ssrDir, { recursive: true });
