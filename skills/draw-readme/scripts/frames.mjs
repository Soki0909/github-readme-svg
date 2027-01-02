#!/usr/bin/env node
// Lay SVG animations out as a contact sheet of frames, so that motion can be checked frame by
// frame (a timeline, a landing, an overlap) instead of only by watching it loop.
//
//   node frames.mjs <file.svg> [<file.svg> ...] [--from 0 --to 5 --step 0.25] [--cols 6] [--scale 2]
//                   [--times 0,4.6,9] [--seam] [--width 620] [--clip x,y,w,h] [--out readme-shots/frames.png]
//
// --times shoots exactly these seconds instead of an even series. --seam shoots each loop just before
// and just after it starts over, side by side: the two should match, unless the jump is meant (CSS
// animations only; for SMIL give the two moments to --times). Several files go on one sheet.
// The SVG is inlined into a page, every CSS/SMIL animation is paused and moved to each time, and
// each frame is shot. --width sets the box a fluid (width="100%") SVG is drawn into. The background
// follows the file name (-dark → GitHub's dark background).

import { mkdirSync, readFileSync } from "node:fs";
import { basename, dirname, resolve } from "node:path";
import { args, chromium, pngPath } from "./lib/browser.mjs";

const a = args({ flags: ["seam"], defaults: { from: "0", to: "5", step: "0.25", cols: "6", scale: "2", out: "readme-shots/frames.png" } });
if (!a._.length) {
  console.log("usage: node frames.mjs <file.svg> [<file.svg> ...] [--from 0 --to 5 --step 0.25 | --times 0,4.6,9 | --seam] [--cols 6] [--out readme-shots/frames.png]");
  process.exit(1);
}
const fail = (m) => {
  console.error(`error: ${m}`);
  process.exit(1);
};
const clip = a.clip?.split(",").map(Number);
let series = [];
if (a.times) series = a.times.split(",").map((t) => (t.trim() === "" ? NaN : +t));
else for (let t = +a.from; t <= +a.to + 1e-9; t += +a.step) series.push(Math.round(t * 1000) / 1000);
if (!series.length || series.some((t) => !(t >= 0))) fail("--times wants seconds, for example 0,4.6,9");

const browser = await (await chromium()).launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1000 }, deviceScaleFactor: +a.scale });
const sheets = [];
let count = 0;
for (const file of a._) {
  const svg = readFileSync(file, "utf8").replace(/^\uFEFF?<\?xml[^>]*>\s*/, "");
  // a figure that names only a viewBox would collapse to nothing here
  const root = svg.match(/<svg\b[^>]*>/)?.[0] ?? "";
  const width = a.width ?? (/\swidth="/.test(root) ? null : root.match(/\sviewBox="[-\d.]+[\s,]+[-\d.]+[\s,]+([\d.]+)/)?.[1]);
  const bg = /-dark\b/.test(file) ? "#0d1117" : "#ffffff";
  await page.setViewportSize({ width: 1600, height: 1000 });
  await page.setContent(
    `<body style="margin:0;background:${bg}"><div id="w" style="display:inline-block;${width ? `width:${width}px;` : ""}">${svg.replace(/^<svg\b/, '<svg style="display:block"')}</div></body>`,
  );
  await page.waitForTimeout(200);
  const box = await page.locator("#w > svg").boundingBox();
  const region = clip ? { x: box.x + clip[0], y: box.y + clip[1], width: clip[2], height: clip[3] } : box;
  let times = series;
  if (a.seam) {
    const ends = await page.evaluate(() =>
      document.getAnimations().map((x) => x.effect.getComputedTiming()).filter((t) => t.iterations === Infinity && t.duration > 0).map((t) => (t.delay + t.duration) / 1000),
    );
    // a negative delay can put the first restart before 0; every restart looks the same
    times = [...new Set(ends.filter((t) => t > 0.02).map((t) => Math.round(t * 100) / 100))].sort((x, y) => x - y).flatMap((t) => [t - 0.02, t + 0.02]);
    if (!times.length) {
      await browser.close();
      fail(`${file} has no endless CSS animation; give the moments to --times`);
    }
  }
  const shots = [];
  for (const t of times) {
    await page.evaluate((ms) => {
      for (const an of document.getAnimations()) {
        an.pause();
        an.currentTime = ms;
      }
      const s = document.querySelector("#w > svg");
      if (s.pauseAnimations) {
        s.pauseAnimations();
        s.setCurrentTime(ms / 1000);
      }
    }, t * 1000);
    shots.push((await page.screenshot({ clip: region })).toString("base64"));
  }
  count += shots.length;
  const fw = Math.round(region.width);
  const cols = a.seam ? 2 : Math.min(+a.cols, shots.length);
  sheets.push(
    `${a._.length > 1 ? `<div style="color:#fff;padding:8px 8px 0;font-weight:bold">${basename(file)}</div>` : ""}<div style="display:grid;grid-template-columns:repeat(${cols},${fw}px);gap:8px;padding:8px;width:max-content">` +
      shots.map((b, i) => `<div><img src="data:image/png;base64,${b}" style="display:block;width:${fw}px"><div style="color:#fff;padding:2px 0">${times[i].toFixed(2)}s</div></div>`).join("") +
      "</div>",
  );
}
// Compose the sheet in the browser (no image library needed).
await page.setContent(`<body style="margin:0;background:#888;font:12px monospace"><div id="g" style="width:max-content">${sheets.join("")}</div></body>`);
await page.waitForFunction(() => [...document.images].every((i) => i.complete));
const size = await page.locator("#g").boundingBox();
await page.setViewportSize({ width: Math.ceil(size.width), height: 600 });
mkdirSync(dirname(pngPath(a.out)), { recursive: true });
await page.locator("#g").screenshot({ path: pngPath(a.out) });
await browser.close();
console.log(`${count} frames of ${a._.length} file(s) -> ${pngPath(a.out)}`);
