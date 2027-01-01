// Writes the four README files, every figure in them, and the alt texts (github-readme-svg.config.json):
//   node scripts/readme/build.mjs
//   node skills/readme-svg-design/scripts/picture.mjs rebuild README.md README.ja.md
// pages.mjs has the manuscript, content.mjs the words in figures, looks.mjs the README that changes its look, figures.mjs the figures. The
// intent behind them is in docs/readme-design.md.
import { mkdirSync, readdirSync, rmSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { C, HEADS, SUBS, TOC } from "./content.mjs";
import * as F from "./figures.mjs";
import { writePages } from "./pages.mjs";
const root = fileURLToPath(new URL("../../", import.meta.url)), out = `${root}assets/readme/`;
mkdirSync(out, { recursive: true });
for (const f of readdirSync(out)) if (f !== "hide.svg") rmSync(out + f);
const TIERS = [["-narrow", 324], ["-compact", 460], ["-mid", 620], ["", 838]];
const figures = {}, save = (f, s) => writeFileSync(out + f, s.replace(/>\s+</g, "><"));
const each = (name, draw, tiers = TIERS) => { for (const d of [false, true]) for (const [suf, W] of tiers) save(`${name}${suf}-${d ? "dark" : "light"}.svg`, draw(W, d)); };
each("title", F.title); each("closing", F.closing);
each("examples", F.examples, [...TIERS.slice(0, 2), ["-mid", 624]]); // about 1.2 MB each, so this one is stretched on desktops
for (const l of ["en", "ja"]) {
  const p = l === "ja" ? "ja-" : "", c = C[l], q = (a, b) => `${a}${c.colon}${b}`, end = l === "ja" ? "" : " ", text = (rows) => rows.map(([a, b]) => q(a, b)).join(end);
  const add = (name, draw, alt, more = {}) => { each(p + name, draw); figures[p + name] = { alt, ...more }; };
  const shared = (name, alt) => (figures[p + name] = l === "ja" ? { files: name, alt } : { alt });
  shared("title", c.title); add("widths", (W, d) => F.widths(W, d, l), c.widths); shared("closing", c.closing);
  shared("examples", c.examples); figures[p + "examples"].borrow = "stretch";
  HEADS.forEach((h, i) => {
    add(`h-${h}`, (W, d) => F.head(W, d, l, i, SUBS.includes(h)), c.heads[i]);
    if (!TOC.includes(h)) return;
    each(`${p}toc-${h}`, (W, d) => F.toc(d, l, i), [["-narrow", 0]]);
    figures[`${p}toc-${h}`] = { alt: c.toc[i], href: `#${h}`, fluid: false, native: false, borrow: "stretch", width: "49%" };
  });
  for (const [k, [label, href]] of Object.entries(c.buttons)) { each(`${p}b-${k}`, (W, d) => F.button(d, label), [["", 0]]); figures[`${p}b-${k}`] = { alt: label, href, native: true }; }
  c.usage.forEach(([a, b], i) => add(`use-${i + 1}`, (W, d) => F.use(W, d, l, i), q(a, b)));
  add("can", (W, d) => F.can(W, d, l), c.can.map(([a, b]) => q(a, b)).join(c.stop) + c.stop.trim());
  add("screens", (W, d) => F.screens(W, d, l), c.screensAlt);
  add("checks", (W, d) => F.checks(W, d, l), c.checks.map(([a, b]) => q(a, b)).join(c.stop) + c.stop.trim());
  add("problems", (W, d) => F.problems(W, d, l), c.bugs.map(([a, b], i) => `${i + 1}. ${q(a, b)}`).join(c.stop) + c.stop.trim());
  add("flow", (W, d) => F.flow(W, d, l), c.flow.map(([a, b], i) => `${i + 1}. ${q(a, b)}`).join(c.stop) + c.stop + (l === "ja" ? `4〜6 を、${c.loop}。` : `Steps 4 to 6 repeat ${c.loop}.`));
  add("levels", (W, d) => F.levels(W, d, l), c.levels.map(([a, b]) => q(a, b)).join(c.stop) + c.stop.trim());
  add("direction", (W, d) => F.direction(W, d, l), c.directionAlt);
  add("design", (W, d) => F.design(W, d, l), text(c.roles));
  add("github", (W, d) => F.github(W, d, l), c.github.map(([a, ok, b, w]) => `${q(a, c.works[ok])}${c.sep}${b} (${q(c.tried[3], w)})`).join(c.stop) + c.stop.trim());
  add("needs", (W, d) => F.needs(W, d, l), text(c.needs));
  add("elsewhere", (W, d) => F.notFor(W, d, l), text(c.notfor));
}
writeFileSync(`${root}github-readme-svg.config.json`, JSON.stringify({ textLinks: false, figures }, null, 2) + "\n");
console.log(`wrote ${readdirSync(out).length} files`);
writePages(root);
