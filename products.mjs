// The products of this site, in the order the menu shows them. Everything about a product that this site decides is here;
// its pages are read from its own repository.
//
//   site: "own"      the repository describes its menu in docs/.vitepress/config.ts, and this site takes it from there
//   site: "groups"   the menu is the groups below. A page in no group lands under "More", so a new page is never hidden
//   pages            which Markdown files are pages, besides docs/**
//   skip             files under docs/ that are not pages
export const OWNER = "https://github.com/adam-gateway";

const CRATES = /^(crates|bin)\/[^/]+\/README\.md$/;

export const PRODUCTS = [
  { name: "adam-rs", kind: "Agents", blurb: "Durable AI agents in Rust. Every step is saved, so a dead worker loses nothing.", site: "own" },
  { name: "adam-system", kind: "Agents", blurb: "A chat surface and an orchestrator that drives any A2A agent.", site: "own", skip: [/^docs\/tester-note(\.md|\/)/, /\/examples\//] },
  { name: "adam-platform", kind: "Agents", blurb: "Runs versioned agent services on Kubernetes.", site: "own" },
  {
    name: "adam-gateway",
    kind: "Models and billing",
    blurb: "One gateway in front of your model providers. It meters every call.",
    site: "groups",
    pages: [CRATES, /^crates\/adam-gateway\/DEBIT\.md$/, /^tools\/postman\/README\.md$/],
    groups: [
      ["APIs", ["docs/anthropic-messages.md", "docs/chat-completions.md", "docs/speech.md", "docs/websocket-mode.md", "docs/background.md", "docs/compact.md", "docs/input-tokens.md", "docs/context.md", "docs/files.md", "docs/codex-models.md", "docs/compressed-answers.md", "docs/response-store.md"]],
      ["Accounts and keys", ["docs/accounts.md", "docs/projects.md", "docs/own-keys.md", "docs/key-pledges.md", "crates/adam-gateway/DEBIT.md"]],
      ["Reference", ["crates/adam-gateway/README.md", "docs/adapter-matrix.md", "docs/conformance.md", "docs/logging.md", "tools/postman/README.md"]],
      ["Crates", ["crates/adam-billing/README.md", "crates/adam-context/README.md", "crates/adam-llm-load/README.md"]],
      ["Contributing", ["docs/how-we-work.md", "docs/adr/proposed-effort-budgets.md", "docs/adr/proposed-provider-concurrency.md"]],
    ],
  },
  {
    name: "adam-treasury",
    kind: "Models and billing",
    blurb: "Usage billing on PostgreSQL alone, with a double-entry ledger.",
    site: "groups",
    pages: [CRATES, /^(deploy|tools)\/[^/]+\/README\.md$/, /^(e2e|examples\/end-to-end)\/README\.md$/, /^(CONTRIBUTING|SECURITY|ROADMAP)\.md$/],
    groups: [
      ["Get started", ["docs/README.md", "examples/end-to-end/README.md", "docs/configuration.md", "docs/auth.md"]],
      ["Guides", ["docs/load-the-price-book-from-a-file.md", "docs/resolve-a-payment-mismatch.md", "docs/back-up-and-restore-the-database.md", "docs/size-a-deployment.md", "deploy/adam-treasury/README.md", "deploy/alerts/README.md", "deploy/dashboards/README.md"]],
      ["Reference", ["docs/api/README.md", "docs/api-catalog.md", "docs/ledger.md", "docs/migrations.md", "docs/benchmark-results.md"]],
      ["Architecture", ["docs/architecture/README.md", "docs/architecture/01-introduction-and-goals.md", "docs/architecture/03-context-and-scope.md", "docs/architecture/05-building-block-view.md", "docs/architecture/09-architecture-decisions.md", "docs/architecture/12-glossary.md", "docs/what-limits-throughput.md", "docs/drain-buffers-with-one-owner.md"]],
      ["Crates", [/^(crates|bin)\//]],
      ["Contributing", ["CONTRIBUTING.md", "docs/rules.md", "docs/run-the-checks.md", "docs/releases.md", "docs/skills.md", "tools/bench/README.md", "tools/k3d/README.md", "tools/observability/README.md", "e2e/README.md", "ROADMAP.md", "SECURITY.md"]],
    ],
  },
  {
    name: "adam-beacon",
    kind: "Building blocks",
    blurb: "Durable messages between a person's own devices.",
    site: "groups",
    pages: [CRATES],
    groups: [
      ["Reference", ["crates/adam-beacon/README.md", "crates/adam-beacon-wire/README.md", "docs/post-quantum-inventory.md"]],
      ["Contributing", ["docs/how-we-work.md"]],
    ],
  },
  {
    name: "adam-stream",
    kind: "Building blocks",
    blurb: "The compact, signed streams the services speak.",
    site: "groups",
    pages: [CRATES],
    groups: [
      ["Crates", [/^crates\//]],
      ["Reference", ["docs/pq-composite-signature.md", "docs/post-quantum-inventory.md"]],
      ["Decisions", [/^docs\/adr\//]],
      ["Contributing", ["docs/how-we-work.md"]],
    ],
  },
  {
    name: "adam-images",
    kind: "Building blocks",
    blurb: "Container images with the toolchains already in them.",
    site: "groups",
    pages: [/^(CONTRIBUTING|SECURITY|ROADMAP)\.md$/],
    skip: [/\.agent\.md$/],
    groups: [
      ["Images", ["docs/README.md", "docs/images.md", "docs/workspace.md", "docs/agent-canvas.md", "docs/app-factory.md"]],
      ["Guides", ["docs/dev-container.md", "docs/package-caches.md", "docs/local-testing.md", "docs/check-anonymous-pull.md"]],
      ["Architecture", ["docs/architecture/README.md", /^docs\/architecture\//, "docs/layout-contract.md"]],
      ["Contributing", ["CONTRIBUTING.md", "docs/check-a-change.md", "docs/release-flow.md", "docs/skills.md", "ROADMAP.md", "SECURITY.md"]],
    ],
  },
];
