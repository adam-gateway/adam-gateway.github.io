import { resolveLink } from "./links.mjs";

// Prose writes <agent> or <ThreadShare> meaning a placeholder; Vue would read it as a component and fail the build.
// Only real HTML elements pass through, everything else is shown as the text it is. The API pages also use `script` and
// the components of vitepress-openapi: allowed there, nowhere else.
const HTML = new Set(
  "a abbr blockquote br code details dd div dl dspicture dt em figcaption figure h1 h2 h3 h4 h5 h6 hr i img kbd li ol p picture pre small source span strong sub summary sup table tbody td tfoot th thead tr u ul video".split(" "),
);
const API_ONLY = new Set(["script", "oaspec", "oaoperation", "permissionstable"]);
const isApiPage = (page = "") => /^adam-rs\/api\/[\w-]+\.md$|^adam-platform\/reference\/openapi(\.md|\/)/.test(page);

export function escapeUnknownTags(md) {
  // `{{` is a Vue expression to the compiler; the docs mean the characters.
  const render = md.render.bind(md);
  md.render = (src, env) => render(src, env).replace(/\{\{/g, "&#123;&#123;");
  for (const rule of ["html_inline", "html_block"]) {
    const original = md.renderer.rules[rule];
    md.renderer.rules[rule] = (tokens, i, options, env, self) => {
      const content = tokens[i].content;
      const page = env?.relativePath;
      const tags = [...content.matchAll(/<\/?([A-Za-z][\w-]*)/g)].map((m) => m[1].toLowerCase());
      const wellFormed = /^\s*(<\/?[A-Za-z][\w-]*(\s+[\w:-]+(="[^"]*")?)*\s*\/?>\s*)+$/.test(content) || tokens[i].type === "html_block";
      if (wellFormed && tags.every((t) => HTML.has(t) || (API_ONLY.has(t) && isApiPage(page))))
        return original(tokens, i, options, env, self).replace(/(<a\s[^>]*?href=")([^"]*)"/g, (_, a, href) => `${a}${resolveLink(href, page)}"`);
      return md.utils.escapeHtml(content).replace(/\{\{/g, "&#123;&#123;");
    };
  }
}

export function productLinks(md) {
  md.core.ruler.push("product-links", (state) => {
    const page = state.env?.relativePath;
    if (!page) return;
    for (const block of state.tokens)
      for (const t of block.children ?? []) {
        if (t.type === "link_open") {
          const href = resolveLink(t.attrGet("href"), page);
          t.attrSet("href", href);
          // Not a page of VitePress: a full page load.
          if (href?.startsWith("/adam-rs/rust/")) t.attrSet("target", "_self");
        }
        // A picture from the root of the product's own site.
        if (t.type === "image" && /^\/(?!\/)/.test(t.attrGet("src") ?? "") && page.includes("/")) t.attrSet("src", `/${page.split("/")[0]}${t.attrGet("src")}`);
      }
  });
}
