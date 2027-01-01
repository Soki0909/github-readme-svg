#!/usr/bin/env node
// Measure how wide GitHub's README column is at each viewport width, and print the formula
// in the form lib/config.mjs uses (PAGES). Run it when GitHub's layout may have changed, or for
// a page type that is not in PAGES yet.
//
//   node measure-column.mjs https://github.com/<owner>/<repo>  [--from 320 --to 1600 --step 32]
//
// Every width is measured on a page opened at that width. Resizing one page gives other numbers: the
// file view keeps a narrower side panel after it has been small. Between two samples that differ,
// the exact pixel is searched for. Takes a few minutes.
//
// Measured logged out, in headless Chromium, which has no scrollbar. Desktop Windows/Linux
// browsers have a 15px scrollbar, which config.scrollbar accounts for.

import { args, chromium } from "./lib/browser.mjs";

const a = args({ defaults: { from: "320", to: "1600", step: "32" } });
const url = a._[0];
if (!url) {
  console.log("usage: node measure-column.mjs <github url> [--from 320 --to 1600 --step 32]");
  process.exit(1);
}
const browser = await (await chromium()).launch();
const seen = new Map();
async function column(w) {
  if (seen.has(w)) return seen.get(w);
  let page;
  // GitHub may stop answering after many page loads in a row: pause and try again.
  for (const pause of [15, 60, 0]) {
    page = await browser.newPage({ viewport: { width: w, height: 900 } });
    const ok = await page.goto(url, { waitUntil: "load", timeout: 60000 }).then(() => page.waitForSelector("article.markdown-body", { timeout: 15000 })).then(() => true, () => false);
    if (ok) break;
    await page.close();
    if (!pause) {
      console.error(`error: no README at ${url} (${w}px). Is it public? If it is, wait a few minutes and run this again.`);
      await browser.close();
      process.exit(1);
    }
    await new Promise((r) => setTimeout(r, pause * 1000));
  }
  const read = () =>
    page.evaluate(() => {
      const el = document.querySelector("article.markdown-body");
      const cs = getComputedStyle(el);
      return Math.round(el.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight));
    });
  // wait until the layout has stood still for a second
  let c = await read();
  for (let still = 0, i = 0; still < 4 && i < 40; i++) {
    await page.waitForTimeout(250);
    const n = await read();
    still = n === c ? still + 1 : 0;
    c = n;
  }
  await page.close();
  seen.set(w, c);
  return c;
}

console.error("measuring: this opens the page many times and takes about five minutes");
const samples = [];
for (let w = +a.from; w < +a.to; w += +a.step) samples.push(w);
samples.push(+a.to);
for (const w of samples) await column(w);
const cap = Math.max(...seen.values());
const kind = async (w) => {
  const c = await column(w);
  return c === cap ? "cap" : c - w;
};
async function refine(lo, hi) {
  if (hi - lo < 2 || (await kind(lo)) === (await kind(hi))) return;
  const mid = (lo + hi) >> 1;
  await column(mid);
  await refine(lo, mid);
  await refine(mid, hi);
}
for (let i = 1; i < samples.length; i++) await refine(samples[i - 1], samples[i]);
await browser.close();

// Segments where column = viewport + offset; from the cap on, the last formula stands.
const segs = [];
for (const [w, c] of [...seen].sort((x, y) => x[0] - y[0])) {
  if (c === cap) continue;
  const last = segs.at(-1);
  if (last && last[2] === c - w) last[1] = w;
  else segs.push([w, w, c - w]);
}
if (!segs.length) {
  console.error(`error: the column is ${cap}px at every width measured; start lower with --from`);
  process.exit(1);
}
segs[0][0] = 0;
segs.at(-1)[1] = "INF";
console.log("(column = viewport - scrollbar + offset)");
console.log(`for github-readme-svg.config.json:  "page": ${JSON.stringify({ cap, segments: segs })}`);
console.log(`for PAGES in lib/config.mjs:      { cap: ${cap}, segments: ${JSON.stringify(segs).replace(/"INF"/g, "INF")} }`);
