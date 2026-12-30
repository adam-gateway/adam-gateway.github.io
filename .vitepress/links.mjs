// A link in a page is written for GitHub: from the file's own folder to another file of the same repository. Here it
// becomes the page of this site that shows that file, or, for a file that is no page, the file on GitHub.
import { existsSync, statSync } from "node:fs";
import { join, posix } from "node:path";
import { INCLUDED_BY, INCLUDE_OF, PAGES, ROOT, urlOf } from "./pages.mjs";
import { OWNER, PRODUCTS } from "../products.mjs";

const sourceOfPage = new Map([...PAGES].map(([source, page]) => [page, source]));
const names = PRODUCTS.map((p) => p.name).join("|");
// Another product's page, or its own, linked by its full address: on GitHub, or on the site it had before this one.
const ON_GITHUB = new RegExp(`^${OWNER}/(${names})(?:/(?:blob|tree)/main/([^#?]+))?/?(#.*)?$`);
const ON_SITE = new RegExp(`^https://adam-gateway\\.github\\.io/(${names})(/.*)?$`);

export function resolveLink(href, page) {
  if (!href || href.startsWith("#")) return href;
  const site = href.match(ON_SITE);
  if (site) return `/${site[1]}${site[2] ?? "/"}`;
  const github = href.match(ON_GITHUB);
  if (github?.[2]) {
    const source = `${github[1]}/${github[2]}`;
    return PAGES.has(source) ? urlOf(PAGES.get(source)) + (github[3] ?? "") : href;
  }
  if (/^[a-z][a-z0-9+.-]*:/i.test(href) || href.startsWith("//")) return href;
  const product = page.split("/")[0];
  const source = sourceOfPage.get(page);
  if (!source) return href; // a page of this repository
  // From the root of the product's own site.
  if (href.startsWith("/")) return `/${product}${href}`;
  const [, path, rest = ""] = href.match(/^([^#?]*)(.*)$/);
  // The Rust API pages are copied in after the build.
  const rust = path.match(/^(?:\.\.\/)*(rust\/.*)$/);
  if (rust && product === "adam-rs") return `/${product}/${rust[1]}${rest}`;
  const from = posix.dirname(INCLUDE_OF.get(source) ?? source);
  const target = posix.join(from, decodeURI(path)).replace(/\/$/, "");
  if (target !== product && !target.startsWith(`${product}/`)) throw new Error(`${source}: ${href} leaves the repository`);
  const candidates = [target, `${target}.md`, `${target}/README.md`, `${target}/index.md`];
  for (const c of candidates) {
    const known = PAGES.get(INCLUDED_BY.get(c) ?? c);
    if (known) return urlOf(known) + rest;
  }
  // A page that has no file of its own: the API operations.
  if (/\/reference\/openapi(\/|$)/.test(target)) return `/${target.replace("/docs/", "/").replace(/\.md$/, "")}${rest}`;
  const disk = join(ROOT, "sources", target);
  const isDir = existsSync(disk) ? statSync(disk).isDirectory() : posix.extname(target) === "";
  const inRepo = target.slice(product.length + 1);
  return `${OWNER}/${product}${inRepo ? `/${isDir ? "tree" : "blob"}/main/${encodeURI(inRepo)}` : ""}${rest}`;
}
