// rebuild must never lose an author's words.
//   node scripts/test-rebuild.mjs
import { spawnSync } from "node:child_process";
import { mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { fileURLToPath } from "node:url";

const SCRIPTS = fileURLToPath(new URL("../skills/draw-readme/scripts/", import.meta.url));
const dir = mkdtempSync(join(tmpdir(), "dr 日本-"));
mkdirSync(join(dir, "assets/readme"), { recursive: true });
for (const t of ["light", "dark"]) writeFileSync(join(dir, `assets/readme/title-${t}.svg`), '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 838 100" width="838" height="100"><text x="0" y="50" font-size="40">sprout</text></svg>');
writeFileSync(join(dir, "draw-readme.config.json"), '{"figures":{"title":{"alt":"`x` $& <b> sprout"}}}');

const O = "<!-- draw-readme:title -->";
const C = "<!-- /draw-readme -->";
const R = `${O}\n${C}`;
const F = "```";
const file = (n) => join(dir, n);
const run = (script, ...args) => spawnSync("node", [join(SCRIPTS, script), ...args], { cwd: dir, encoding: "utf8" });
let bad = 0;
const say = (ok, name, why = "") => { if (!ok) bad++; console.log(`${ok ? "ok  " : "FAIL"} ${name}${ok ? "" : `  ${why}`}`); };

// The text before and after the region stays byte for byte, and a second run changes nothing.
function fills(name, before, region, after) {
  writeFileSync(file("R.md"), before + region + after);
  const r = run("picture.mjs", "rebuild", "R.md");
  const got = readFileSync(file("R.md"), "utf8");
  const again = run("picture.mjs", "rebuild", "R.md");
  const check = run("picture.mjs", "check", "R.md");
  say(r.status === 0 && got.startsWith(before) && got.endsWith(after) && got.slice(before.length, got.length - after.length).includes("<picture>") && /up to date/.test(again.stdout) && check.status === 0, name, r.stderr + again.stdout + check.stdout + got.slice(0, 300));
  return got;
}
// Nothing is written, not even to a good file named before the bad one, and the message names the line.
function stops(name, text) {
  writeFileSync(file("R.md"), text);
  writeFileSync(file("first.md"), `${R}\n`);
  const r = run("picture.mjs", "rebuild", "first.md", "R.md");
  const check = run("picture.mjs", "check", "R.md");
  say(r.status !== 0 && check.status !== 0 && /R\.md:\d+ /.test(r.stderr) && !/\n\s+at /.test(r.stderr) && readFileSync(file("R.md"), "utf8") === text && readFileSync(file("first.md"), "utf8") === `${R}\n`, name, r.stderr);
}

fills("empty region", "# a\n", R, "\nend\n");
fills("mixed line endings", "a\r\nb\nc\r\n", `${O}\r\n${C}`, "\r\n");
fills("fenced example", "", R, `\n\n${F}md\n${O}\nx\n${C}\n${F}\n`);
fills("fence inside a list item", `1. a\n\n   ${F}md\n   ${O}\n   x\n   ${C}\n   ${F}\n\n`, R, "\n");
fills("tilde fence holding backticks", `~~~\n${F}\n${O}\n~~~\n`, R, "\n");
fills("inline code", `Write \`${O}\` here.\n`, R, "\n");
fills("four spaces inside <p>", "<p>\n    ", `${O}\n    ${C}`, "\n</p>\n");

stops("no end before the next region", `${O}\n\nmine\n\n${R}\n`);
stops("no end at all", `${R}\nmine\n${O}\nmine\n`);
stops("a link the config does not have", `${O}\n<a href="https://example.com/guide"><picture><img src="assets/readme/title-light.svg" alt="Read the guide"></picture></a>\n${C}\n`);
writeFileSync(file("R.md"), `${O}\n<picture><img src="assets/readme/title-light.svg" alt="by hand"></picture>\n${C}\n`);
say(/note .*"by hand"/.test(run("picture.mjs", "rebuild", "R.md").stdout), "a replaced alt text is named");
writeFileSync(file("R.md"), `<!-- draw-readme:title href=https://a.example -->\n<a href="https://a.example"><picture><img src="a.svg" alt=""></picture></a><a href="https://b.example"><picture><img src="b.svg" alt="x"></picture></a>\n${C}\n`);
say(/note .*b\.example/.test(run("picture.mjs", "rebuild", "R.md").stdout), "a replaced link is named, at any width");
stops("end without a start", `mine\n${C}\n`);
for (const mine of ["mine", "<https://example.com/docs>", '<a href="https://example.com"><img src="title.svg" alt="keep"></a>', "<!-- compare a > b -->", "<!-- note -->", "![a](b.png)", '<picture><img src="a.svg" alt="x"></picture> mine'])
  stops(`between the markers: ${mine}`, `${O}\n${mine}\n${C}\n`);

rmSync(dir, { recursive: true, force: true });
console.log(bad ? `${bad} failed` : "all passed");
process.exit(bad ? 1 : 0);
