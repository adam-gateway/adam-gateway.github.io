// For agents that read the docs: the Markdown of every page beside it (/adam-rs/how-to/x.md), and llms.txt, the list of
// all pages, for the whole site and for each product.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { PRODUCTS } from "../products.mjs";
import { INCLUDE_OF, PAGES, read, titleOf } from "./pages.mjs";

export function writeForAgents(outDir) {
  const put = (path, text) => {
    mkdirSync(dirname(join(outDir, path)), { recursive: true });
    writeFileSync(join(outDir, path), text);
  };
  const all = ["# Adam", "", "> The documentation of every Adam product. Each page below is Markdown.", ""];
  for (const { name, blurb } of PRODUCTS) {
    const list = [];
    const full = [];
    for (const [source, page] of PAGES) {
      if (!source.startsWith(`${name}/`) || page.includes("[")) continue;
      const text = read(INCLUDE_OF.get(source) ?? source);
      put(page, text);
      list.push(`- [${titleOf(source)}](/${page})`);
      full.push(`<!-- /${page} -->\n\n${text.trim()}\n`);
    }
    put(`${name}/llms.txt`, [`# ${name}`, "", `> ${blurb}`, "", ...list, ""].join("\n"));
    put(`${name}/llms-full.txt`, full.join("\n---\n\n"));
    all.push(`## ${name}`, "", blurb, "", ...list, "");
  }
  put("llms.txt", all.join("\n"));
}
