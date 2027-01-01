import { slug as githubSlug } from "github-slugger";
import { defineMd3Config } from "@vaam-apps/vitepress-md3/config";
import { groupIconMdPlugin, groupIconVitePlugin } from "vitepress-plugin-group-icons";
import { OWNER, PRODUCTS } from "../products.mjs";
import { FILES, PAGES, titleOf, urlOf } from "./pages.mjs";
import { resolveLink } from "./links.mjs";
import { escapeUnknownTags, productLinks } from "./markdown.mjs";
import { writeForAgents } from "./for-agents.mjs";
import { inDepth } from "./theme/in-depth";
// The menus of the three products that describe their own.
import adamRs from "../sources/adam-rs/docs/.vitepress/config";
import adamSystem from "../sources/adam-system/docs/.vitepress/config";
import adamPlatform from "../sources/adam-platform/docs/.vitepress/config";

type Item = { text?: string; link?: string; items?: Item[]; collapsed?: boolean; target?: string };
type Product = (typeof PRODUCTS)[number] & { groups?: [string, (string | RegExp)[]][] };

const OWN: Record<string, { themeConfig?: { sidebar?: unknown } }> = { "adam-rs": adamRs, "adam-system": adamSystem, "adam-platform": adamPlatform };

const prefixed = (items: Item[], product: string): Item[] =>
  items.map((i) => ({ ...i, ...(i.link?.startsWith("/") ? { link: `/${product}${i.link}` } : {}), ...(i.items ? { items: prefixed(i.items, product) } : {}) }));

function grouped(product: Product): Item[] {
  const left = [...PAGES.keys()].filter((s) => s.startsWith(`${product.name}/`)).map((s) => s.slice(product.name.length + 1)).sort();
  const take = (want: string | RegExp) => {
    const found = left.filter((f) => (typeof want === "string" ? f === want : want.test(f)));
    for (const f of found) left.splice(left.indexOf(f), 1);
    return found.map((f) => ({ text: titleOf(`${product.name}/${f}`), link: urlOf(PAGES.get(`${product.name}/${f}`)!) }));
  };
  take("README.md");
  const groups = product.groups!.map(([text, wants]) => ({ text, collapsed: text === "Contributing" || text === "Crates", items: wants.flatMap(take) }));
  if (left.length) groups.push({ text: "More", collapsed: true, items: [...left].flatMap(take) });
  return groups.filter((g) => g.items.length);
}

const KINDS = [...new Set(PRODUCTS.map((p) => p.kind))];
const productLinksOf = (kind: string) => PRODUCTS.filter((p) => p.kind === kind).map((p) => ({ text: p.name, link: `/${p.name}/` }));
const everything: Item[] = [
  { text: "Adam", items: [{ text: "Overview", link: "/" }, { text: "How the parts fit", link: "/how-the-parts-fit" }, { text: "Resource use", link: "/resource-use" }] },
  ...KINDS.map((kind) => ({ text: kind, items: productLinksOf(kind) })),
];

const sidebar: Record<string, Item[]> = {};
for (const product of PRODUCTS as Product[]) {
  const front = `/${product.name}/`;
  const own = (product.site === "own" ? prefixed(OWN[product.name].themeConfig!.sidebar as Item[], product.name) : grouped(product))
    // The front page is listed once, by the product's name, below.
    .map((g) => ({ ...g, items: g.items?.filter((i) => i.link !== front) }))
    .filter((g) => g.items?.length);
  sidebar[front] = [
    { text: "All products", collapsed: true, items: [{ text: "Overview", link: "/" }, ...PRODUCTS.filter((p) => p !== product).map((p) => ({ text: p.name, link: `/${p.name}/` }))] },
    { text: product.name, link: front, items: [] },
    ...own,
  ];
}
sidebar["/"] = everything;

// Files under sources/ that are not pages, so VitePress leaves them alone.
const literal = (path: string) => path.replace(/[[\](){}!*?]/g, "\\$&");
const notPages = FILES.filter((f) => !PAGES.has(f)).map((f) => literal(`sources/${f}`));

export default defineMd3Config({
  title: "Adam",
  description: "The documentation of every Adam product: agents, orchestration, platform, model gateway and billing.",
  base: "/",
  cleanUrls: true,
  // The menus and the list of chunks in one file, not in each of the 2,000 pages: 790 MB of site without this, and
  // GitHub Pages takes 1 GB.
  metaChunk: true,
  srcExclude: ["README.md", "AGENTS.md", "CLAUDE.md", "node_modules/**", "stubs/**", "**/node_modules/**", "sources/*/.*/**", "sources/*/docs/.vitepress/**", ...notPages],
  rewrites: ((id: string) => {
    const source = id.replace(/^sources\//, "");
    if (source === id) return id;
    // The generated pages (one per API operation) are in no list: they lie beside the others, under docs/.
    return PAGES.get(source) ?? source.replace("/docs/", "/");
  }) as never,
  // The Rust API pages are copied in after the build; tools/check-links.mjs skips them for the same reason.
  ignoreDeadLinks: [/^\/adam-rs\/rust\//, /^https?:\/\/localhost/],
  // A home page's buttons and cards are written for the product's own site.
  transformPageData(page) {
    const product = page.relativePath.split("/")[0];
    if (!(product in OWN)) return;
    const { hero, features } = page.frontmatter;
    // VitePress renders a page twice, for the browser and for the server, from one object.
    for (const x of [...(hero?.actions ?? []), ...(features ?? [])])
      if (x.link && !x.link.startsWith(`/${product}/`)) x.link = resolveLink(x.link, page.relativePath);
    if (hero?.name) hero.name = product;
  },
  buildEnd: (site) => writeForAgents(site.outDir),
  themeConfig: {
    md3: { style: "expressive", seed: "#c6f21a" },
    nav: [
      { text: "Overview", link: "/" },
      ...KINDS.map((text) => ({ text, items: productLinksOf(text) })),
    ],
    sidebar,
    outline: { level: [2, 3] },
    search: {
      provider: "local",
      options: {
        // A result names its product: many pages are called "Get started" or "Glossary".
        _render: (src: string, env: { relativePath: string }, md: any) => {
          // The index is made from the file's own path, not from the page's.
          const relativePath = PAGES.get(env.relativePath.replace(/^sources\//, "")) ?? env.relativePath;
          const html = md.render(src, Object.assign(env, { relativePath }));
          const product = relativePath.split("/")[0];
          return PRODUCTS.some((p) => p.name === product) ? html.replace(/(<h1[^>]*>)/, `$1${product}: `) : html;
        },
      },
    },
    socialLinks: [{ icon: "github", link: OWNER }],
    editLink: {
      // Runs in the browser too: nothing from this file may be used in it.
      pattern: ({ filePath }) => {
        const m = filePath.match(/^sources\/([^/]+)\/(.+)$/);
        return m ? `https://github.com/adam-gateway/${m[1]}/edit/main/${m[2]}` : `https://github.com/adam-gateway/adam-gateway.github.io/edit/main/${filePath}`;
      },
    },
  },
  markdown: {
    // Heading ids are GitHub's, so a link to #a-heading works here and on github.com.
    anchor: { slugify: githubSlug },
    headers: { slugify: githubSlug },
    toc: { slugify: githubSlug },
    attrs: { disable: true },
    config: (md: any) => {
      md.use(inDepth);
      escapeUnknownTags(md);
      md.use(groupIconMdPlugin);
      productLinks(md);
    },
  },
  vite: {
    // The search index and the largest pages are over Vite's default warning size.
    build: { chunkSizeWarningLimit: 6000 },
    plugins: [
      {
        // A product's own component names its pictures from the root of its own site. Vite passes a .vue file through
        // here more than once.
        name: "product-assets",
        enforce: "pre",
        transform(code: string, id: string) {
          const product = id.match(/\/sources\/([^/]+)\/docs\/\.vitepress\/theme\//)?.[1];
          if (product) return { code: code.replace(new RegExp("withBase\\(`/(?!" + product + "/)", "g"), `withBase(\`/${product}/`), map: null };
        },
      },
      groupIconVitePlugin({
        // From the bundled sets only, so nothing is fetched while building.
        customIcon: { terminal: "vscode-icons:file-type-shell", sh: "vscode-icons:file-type-shell", docker: "logos:docker-icon", compose: "logos:docker-icon", helm: "vscode-icons:file-type-helm", kubectl: "logos:kubernetes", kubernetes: "logos:kubernetes", cargo: "vscode-icons:file-type-cargo", rust: "vscode-icons:file-type-rust" },
      }),
    ],
  },
});
