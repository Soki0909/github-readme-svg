// Writes every figure of README.md and README.ja.md, and their alt texts into github-readme-svg.config.json:
//   node scripts/readme/build.mjs
//   node skills/github-readme-svg/scripts/picture.mjs rebuild README.md README.ja.md
// content.mjs has the words, looks.mjs the README that changes its look, figures.mjs the figures. The
// intent behind them is in docs/readme-design.md.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { C, HEADS } from "./content.mjs";
import * as F from "./figures.mjs";
const root = fileURLToPath(new URL("../../", import.meta.url)), out = `${root}assets/readme/`;
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (f !== "hide.svg") rmSync(out + f);
const TIERS = [["-narrow", 324], ["-compact", 460], ["-mid", 620], ["", 838]];
const figures = {}, save = (f, s) => writeFileSync(out + f, s.replace(/>\s+</g, "><"));
const each = (name, draw, tiers = TIERS) => { for (const d of [false, true]) for (const [suf, W] of tiers) save(`${name}${suf}-${d ? "dark" : "light"}.svg`, draw(W, d)); };
each("title", F.title); each("widths", F.widths); each("closing", F.closing);
for (const l of ["en", "ja"]) {
  const p = l === "ja" ? "ja-" : "", c = C[l], q = (a, b) => `${a}${c.colon}${b}`, end = l === "ja" ? "" : " ";
  const add = (name, draw, alt, more = {}) => { each(p + name, draw); figures[p + name] = { alt, ...more }; };
  const shared = (name, alt) => (figures[p + name] = l === "ja" ? { files: name, alt } : { alt });
  shared("title", c.title); shared("widths", c.widths); shared("closing", c.closing);
  HEADS.forEach((h, i) => {
    add(`h-${h}`, (W, d) => F.head(W, d, l, i), c.heads[i]);
    each(`${p}toc-${h}`, (W, d) => F.toc(d, l, i), [["-narrow", 0]]);
    figures[`${p}toc-${h}`] = { alt: c.toc[i], href: `#${h}`, fluid: false, native: false, borrow: "stretch", width: "49%" };
  });
  for (const [k, [label, href]] of Object.entries(c.buttons)) { each(`${p}b-${k}`, (W, d) => F.button(d, label), [["", 0]]); figures[`${p}b-${k}`] = { alt: label, href, native: true }; }
  add("usage", (W, d) => F.usage(W, d, l), q(c.usageAlt, c.usage.map((s, i) => `${i + 1}. ${s}`).join(c.sep)));
  add("problems", (W, d) => F.problems(W, d, l), c.bugs.map(([a, b], i) => `${i + 1}. ${q(a, b)}`).join(c.stop) + c.stop.trim());
  add("flow", (W, d) => F.flow(W, d, l), c.flow.map(([a, b], i) => `${i + 1}. ${q(a, b)}`).join(c.stop) + c.stop + (l === "ja" ? `4〜6 を、${c.loop}繰り返す。` : `Steps 4 to 6 repeat ${c.loop}.`));
  add("levels", (W, d) => F.levels(W, d, l), c.levels.map(([a, b]) => q(a, b)).join(c.stop) + c.stop.trim());
  add("direction", (W, d) => F.direction(W, d, l), c.directionAlt);
  add("design", (W, d) => F.design(W, d, l), c.roles.map(([a, b]) => q(a, b)).join(end));
  add("github", (W, d) => F.github(W, d, l), c.github.map(([a, b, w]) => `${q(a, b)} (${q(c.tried[2], w)})`).join(c.stop) + c.stop.trim());
  add("needs", (W, d) => F.needs(W, d, l), c.needs.map(([a, b]) => q(a, b)).join(c.stop) + c.stop.trim());
  add("not-for", (W, d) => F.notFor(W, d, l), c.notfor.join(c.sep));
}
writeFileSync(`${root}github-readme-svg.config.json`, JSON.stringify({ textLinks: false, figures }, null, 2) + "\n");
console.log(`wrote ${readdirSync(out).length} files`);
