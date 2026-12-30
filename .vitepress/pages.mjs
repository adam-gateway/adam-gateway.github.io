// Which Markdown file of which repository is which page. A page keeps the address it had on its product's own site:
// docs/guides/x.md of adam-rs is /adam-rs/guides/x.
import { existsSync, readFileSync, readdirSync } from "node:fs";
import { dirname, join, posix } from "node:path";
import { fileURLToPath } from "node:url";
import { PRODUCTS } from "../products.mjs";

export const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");

function* markdown(dir, rel = "") {
  for (const e of readdirSync(join(dir, rel), { withFileTypes: true })) {
    if (e.name.startsWith(".") || ["node_modules", "target", "public"].includes(e.name)) continue;
    const p = rel ? `${rel}/${e.name}` : e.name;
    if (e.isDirectory()) yield* markdown(dir, p);
    else if (e.name.endsWith(".md")) yield p;
  }
}

function pagePath(product, file, files) {
  // The front page: docs/index.md or docs/README.md of a repository with a site of its own, else the repository's README.
  if (product.site === "own") file = file.slice("docs/".length);
  else if (file === "docs/README.md") return "documentation.md";
  else file = file.replace(/^docs\//, "").replace(/^((?:crates|bin|deploy|tools|examples)\/[^/]+|e2e)\/README\.md$/, "$1.md");
  const index = file.replace(/(^|\/)README\.md$/, "$1index.md");
  return files.has(`docs/${index}`) && index !== file ? file : index;
}

// "adam-rs/docs/README.md" (under sources/) -> "adam-rs/index.md"
export const PAGES = new Map();
export const FILES = [];
for (const product of PRODUCTS) {
  const dir = join(ROOT, "sources", product.name);
  if (!existsSync(dir)) throw new Error(`sources/${product.name} is missing: run "npm run fetch" first`);
  const files = new Set(markdown(dir));
  const taken = new Map();
  for (const file of files) {
    FILES.push(`${product.name}/${file}`);
    const isPage = product.site === "own" ? file.startsWith("docs/") : file === "README.md" || file.startsWith("docs/") || (product.pages ?? []).some((r) => r.test(file));
    if (!isPage || (product.skip ?? []).some((r) => r.test(file))) continue;
    const page = `${product.name}/${pagePath(product, file, files)}`;
    if (taken.has(page)) throw new Error(`${file} and ${taken.get(page)} of ${product.name} would both be ${page}`);
    taken.set(page, file);
    PAGES.set(`${product.name}/${file}`, page);
  }
}

// A page that only includes a file from elsewhere in its repository (the aapctl reference): a link to that file is a
// link to the page, and the links in it are written from the file's own folder.
export const INCLUDE_OF = new Map();
export const INCLUDED_BY = new Map();
for (const source of PAGES.keys()) {
  const target = read(source).match(/^<!--@include: (\S+?\.md)-->\s*$/m)?.[1];
  if (!target) continue;
  const file = posix.join(posix.dirname(source), target);
  INCLUDE_OF.set(source, file);
  INCLUDED_BY.set(file, source);
}

export function read(source) {
  return readFileSync(join(ROOT, "sources", source), "utf8");
}
export const urlOf = (page) => `/${page.replace(/\.md$/, "").replace(/(^|\/)index$/, "$1")}`;
export function titleOf(source) {
  const text = read(source);
  const own = text.match(/^---\r?\n[\s\S]*?^sidebarTitle:\s*["']?(.+?)["']?\s*$[\s\S]*?^---/m)?.[1];
  return (own ?? text.match(/^# (.+)$/m)?.[1] ?? posix.basename(source, ".md")).replace(/`/g, "").replace(/\[([^\]]+)\]\([^)]*\)/g, "$1");
}
