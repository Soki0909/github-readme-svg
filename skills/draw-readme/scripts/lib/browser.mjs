// Load Playwright from whichever place has it: DRAW_README_NODE_MODULES, the skill's own folder, the
// global npm folder, or the folder the command runs in. Installing into the skill keeps
// the user's repository untouched:
//   npm i --prefix <skill> playwright && npx --prefix <skill> playwright install chromium --only-shell

import { createRequire } from "node:module";
import { pathToFileURL, fileURLToPath } from "node:url";
import { dirname, join, resolve } from "node:path";
import { readFileSync } from "node:fs";
import { execSync } from "node:child_process";
import "./config.mjs"; // one-line error messages for the scripts that read no config

const skillDir = resolve(dirname(fileURLToPath(import.meta.url)), "..", "..");

function bases() {
  // The repository comes last: its copy is code that someone else may have put there.
  const list = [skillDir];
  if (process.env.DRAW_README_NODE_MODULES) list.unshift(dirname(resolve(process.env.DRAW_README_NODE_MODULES)));
  try {
    const g = execSync("npm root -g", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
    if (g) list.push(dirname(g));
  } catch {}
  list.push(process.cwd());
  return list;
}

export async function chromium({ optional = false } = {}) {
  const tries = ["playwright", "@playwright/test", "playwright-core"];
  for (const base of bases()) {
    const req = createRequire(join(base, "noop.js"));
    for (const name of tries) {
      try {
        const mod = await import(pathToFileURL(req.resolve(name)).href);
        return mod.chromium ?? mod.default?.chromium;
      } catch {}
    }
  }
  if (optional) return null;
  console.error(`Playwright is not installed. Install it into the skill (the repository stays untouched):
  npm i --prefix "${skillDir}" playwright && npx --prefix "${skillDir}" playwright install chromium --only-shell`);
  process.exit(2);
}

// An output image without an extension gets .png; Playwright refuses a path that has none.
export const pngPath = (p) => resolve(/\.(png|jpe?g)$/i.test(p) ? p : `${p}.png`);

export function args(spec) {
  // --help / -h: print the comment block at the top of the running script.
  if (process.argv.includes("--help") || process.argv.includes("-h")) {
    const out = [];
    for (const l of readFileSync(process.argv[1], "utf8").split(/\r?\n/).slice(1)) {
      if (!l.startsWith("//")) break;
      out.push(l.replace(/^\/\/ ?/, ""));
    }
    console.log(out.join("\n"));
    process.exit(0);
  }
  const out = { _: [] };
  const argv = process.argv.slice(2);
  // A misspelt option must not be ignored in silence: the run would check something else.
  const source = readFileSync(process.argv[1], "utf8");
  const known = (k) => new RegExp(`--${k}(?![\\w-])|\\ba\\.${k}\\b`).test(source);
  for (let i = 0; i < argv.length; i++) {
    const a = argv[i];
    if (a.startsWith("--")) {
      const k = a.slice(2);
      if (!/^[\w-]+$/.test(k) || !known(k)) {
        console.error(`error: unknown option ${a} (see --help)`);
        process.exit(1);
      }
      if (spec.flags?.includes(k)) out[k] = true;
      else out[k] = argv[++i];
    } else out._.push(a);
  }
  for (const [k, v] of Object.entries(spec.defaults || {})) out[k] ??= v;
  return out;
}
