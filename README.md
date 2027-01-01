# The Adam documentation

One website for every Adam product: <https://adam-gateway.github.io/>.

The pages are not in this repository. Each page stays beside the code it describes, in its product's repository. This
repository fetches all of them and builds one site, with one menu and one search.

| You want to | Do this |
|---|---|
| Change a page | Follow "Edit this page" on the site, or edit `docs/` in the product's repository |
| Change the front page, [How the parts fit](how-the-parts-fit.md) or [Resource use](resource-use.md) | Edit it here. The front page repeats the first table of Resource use, so change both |
| Change the menu of adam-rs, adam-system or adam-platform | Edit `docs/.vitepress/config.ts` in that repository |
| Change the menu of another product, or add a product | Edit [`products.mjs`](products.mjs) |

## Run it

You need Node.js 22 or later and git.

```sh
npm ci
npm run fetch
npm run dev
```

To see a change before you push it, fetch from your own checkout. The variable is the product's name in capitals:

```sh
ADAM_RS=../adam-rs npm run fetch
```

Before you open a pull request, run `npm run build` and `npm run check-links`.

## When the site changes

The [Site](.github/workflows/site.yml) workflow rebuilds the site if a product's `main` has moved since the last build. It
is scheduled every half hour, but GitHub starts few of those runs: one in the first ten hours. To publish at once, run the
workflow by hand.

A page keeps the address it had before the sites were combined: `docs/guides/x.md` in adam-rs is `/adam-rs/guides/x`.

For agents, every page is also Markdown (add `.md` to its address), and [`/llms.txt`](https://adam-gateway.github.io/llms.txt) lists them all.
