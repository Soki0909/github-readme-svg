// Collects what the "examples" figure shows: two live READMEs on github.com, signed out, at phone width (column 324).
// Every SVG figure is kept as it is, so it stays sharp and moves; the rest (paragraphs, screenshots) becomes one picture.
//   GITHUB_README_SVG_NODE_MODULES=<folder with playwright> node scripts/readme/shoot-examples.mjs   (needs ffmpeg)
import { createRequire } from "node:module";
import { execFileSync } from "node:child_process";
import { mkdirSync, rmSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { fileURLToPath } from "node:url";
const { chromium } = createRequire(`${process.env.GITHUB_README_SVG_NODE_MODULES}/`)("playwright");
const out = new URL("src/examples/", import.meta.url);
mkdirSync(out, { recursive: true });
// [file, repository, how far down the figure scrolls]
const PAGES = [["utatane", "Utatane", 6400], ["shortcut", "windows-shortcut-manager", 5600]];
const b = await chromium.launch();
for (const [name, repo, end] of PAGES) for (const theme of ["light", "dark"]) {
  const p = await b.newPage({ viewport: { width: 390, height: end + 2600 }, deviceScaleFactor: 2, colorScheme: theme });
  await p.goto(`https://github.com/Soki0909/${repo}`, { waitUntil: "load" });
  await p.waitForSelector("article.markdown-body");
  await p.waitForTimeout(4000);
  const { box, list } = await p.evaluate((end) => {
    const a = document.querySelector("article.markdown-body").getBoundingClientRect();
    const list = [...document.querySelectorAll("article.markdown-body img")].map((i) => {
      const q = i.getBoundingClientRect();
      const o = { src: i.currentSrc, x: q.x - a.x, y: q.y - a.y, w: q.width, h: q.height };
      if (/\.svg/.test(o.src)) i.style.visibility = "hidden";
      return o;
    }).filter((i) => i.w > 4 && i.h > 4 && i.y < end && /\.svg/.test(i.src));
    // GitHub's own bar and the copy buttons are not part of the README
    for (const e of document.querySelectorAll("article.markdown-body .zeroclipboard-container")) e.style.visibility = "hidden";
    return { box: { x: a.x, y: a.y + scrollY, w: a.width }, list };
  }, end);
  for (const i of list) { i.svg = await (await p.request.get(i.src)).text(); i.src = i.src.split("/").pop(); for (const k of ["x", "y", "w", "h"]) i[k] = Math.round(i[k] * 100) / 100; }
  await p.waitForTimeout(500);
  const png = `${tmpdir()}/${name}-${theme}.png`;
  await p.screenshot({ path: png, fullPage: true, clip: { x: box.x, y: box.y, width: box.w, height: end } });
  execFileSync("ffmpeg", ["-loglevel", "error", "-y", "-i", png, "-c:v", "libwebp", "-quality", "50", "-compression_level", "6", fileURLToPath(new URL(`${name}-${theme}.webp`, out))]);
  rmSync(png);
  writeFileSync(new URL(`${name}-${theme}.json`, out), JSON.stringify({ w: box.w, h: end, figures: list }));
  console.log(name, theme, box, list.length, "figures", list.map((i) => `${i.src.replace(/-(light|dark)\.svg/, "")}@${Math.round(i.y)}`).join(" "));
  await p.close();
}
await b.close();
