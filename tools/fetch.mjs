// Fetches every product's repository into sources/, and its docs/public into public/<product>/.
// Usage: node tools/fetch.mjs            main of every repository
//        node tools/fetch.mjs --heads    print "<product> <commit>" of every main, and fetch nothing
//        ADAM_RS=../adam-rs npm run fetch   take that checkout's files as they are on disk (the product's name in capitals)
import { execFileSync } from "node:child_process";
import { cpSync, existsSync, mkdirSync, rmSync } from "node:fs";
import { OWNER, PRODUCTS } from "../products.mjs";

const git = (...args) => execFileSync("git", args, { encoding: "utf8", stdio: ["ignore", "pipe", "inherit"] }).trim();

if (process.argv.includes("--heads")) {
  for (const { name } of PRODUCTS) console.log(name, git("ls-remote", `${OWNER}/${name}`, "refs/heads/main").split(/\s/)[0]);
  process.exit(0);
}

mkdirSync("sources", { recursive: true });
for (const { name } of PRODUCTS) {
  const to = `sources/${name}`;
  rmSync(to, { recursive: true, force: true });
  const local = process.env[name.toUpperCase().replaceAll("-", "_")];
  if (local) {
    // What git knows or would add: never node_modules, build output or .git.
    for (const f of new Set(git("-C", local, "ls-files", "-co", "--exclude-standard").split("\n")))
      if (existsSync(`${local}/${f}`)) cpSync(`${local}/${f}`, `${to}/${f}`, { recursive: true, verbatimSymlinks: true });
  } else git("clone", "--quiet", "--depth", "1", "--branch", "main", `${OWNER}/${name}`, to);
  rmSync(`public/${name}`, { recursive: true, force: true });
  if (existsSync(`${to}/docs/public`)) cpSync(`${to}/docs/public`, `public/${name}`, { recursive: true });
  console.log(name, local ?? git("-C", to, "rev-parse", "HEAD"));
}
