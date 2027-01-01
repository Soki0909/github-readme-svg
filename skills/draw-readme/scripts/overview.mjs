#!/usr/bin/env node
// Put draft figures on one image, to agree on a design direction before everything is drawn.
//
//   node overview.mjs <folder> [<folder> ...] [--figures title,heading,how] [--labels "A,B"]
//                     [--out readme-shots/direction.png] [--scale 1]
//
// Each folder is one direction and becomes one row: the figures stacked as in the README, at desktop
// and phone width, on GitHub's light and dark backgrounds. Files are named like the final figures:
// <name>-light.svg and <name>-dark.svg for the desktop, <name>-narrow-light.svg and
// <name>-narrow-dark.svg for the phone (without them the desktop file is shown, scaled down).
// Order: --figures, or else by file name. Animations are shown in their reduced-motion state.

import { existsSync, mkdirSync, readFileSync, readdirSync } from "node:fs";
import { basename, dirname, join, resolve } from "node:path";
import { args, chromium, pngPath } from "./lib/browser.mjs";

const a = args({ defaults: { out: "readme-shots/direction.png", scale: "1" } });
if (!a._.length) {
  console.log('usage: node overview.mjs <folder> [<folder> ...] [--figures title,heading,how] [--labels "A,B"] [--out readme-shots/direction.png]');
  process.exit(1);
}
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;");
const labels = a.labels?.split(",").map((s) => s.trim()) ?? [];
const PANELS = [
  { theme: "light", phone: false },
  { theme: "light", phone: true },
  { theme: "dark", phone: false },
  { theme: "dark", phone: true },
];
const missing = [];

function figure(dir, name, { theme, phone }) {
  const file = [phone && `${name}-narrow-${theme}.svg`, `${name}-${theme}.svg`].filter(Boolean).map((f) => join(dir, f)).find((f) => existsSync(f));
  if (!file) {
    missing.push(`${name} (${phone ? "phone" : "desktop"}, ${theme}) in ${dir}`);
    return "";
  }
  const svg = readFileSync(file, "utf8");
  const root = svg.match(/<svg\b[^>]*>/)?.[0] ?? "";
  // a fluid figure (width="100%", no viewBox) keeps its height and stretches, as in the README
  const fluid = !/\bviewBox=/.test(root) && /\bwidth="100%"/.test(root);
  const height = root.match(/\bheight="([\d.]+)/)?.[1];
  const size = fluid ? `width:100%;height:${height}px` : "max-width:100%";
  return `<img src="data:image/svg+xml;base64,${Buffer.from(svg).toString("base64")}" style="display:block;margin:0 0 24px;${size}">`;
}

const rows = a._.map((dir, i) => {
  const names = a.figures
    ? a.figures.split(",").map((s) => s.trim())
    : [...new Set(readdirSync(dir).filter((f) => /-(light|dark)\.svg$/.test(f)).map((f) => f.replace(/(-narrow)?-(light|dark)\.svg$/, "")))].sort();
  if (!names.length) {
    console.error(`error: no <name>-light.svg or <name>-dark.svg in ${dir}`);
    process.exit(1);
  }
  const label = labels[i] || (a._.length > 1 ? basename(resolve(dir)) : "");
  const panels = PANELS.map((p) => `<div style="width:${p.phone ? 324 : 838}px;padding:24px 24px 0;background:${p.theme === "dark" ? "#0d1117" : "#ffffff"}">${names.map((n) => figure(dir, n, p)).join("")}</div>`);
  return `${label ? `<div style="font:600 28px sans-serif;color:#fff;padding:8px 0">${esc(label)}</div>` : ""}<div style="display:grid;grid-template-columns:max-content max-content;gap:12px;margin-bottom:24px">${panels.join("")}</div>`;
});
if (missing.length) {
  console.error("error: no file for\n  " + missing.join("\n  "));
  process.exit(1);
}

const browser = await (await chromium()).launch();
const page = await browser.newPage({ viewport: { width: 1320, height: 900 }, deviceScaleFactor: +a.scale, reducedMotion: "reduce" });
await page.setContent(`<body style="margin:0;background:#6e7681"><div id="g" style="padding:16px 16px 0;width:max-content">${rows.join("")}</div></body>`);
await page.waitForFunction(() => [...document.images].every((i) => i.complete));
const broken = await page.evaluate(() => [...document.images].filter((i) => !i.naturalWidth).length);
mkdirSync(dirname(pngPath(a.out)), { recursive: true });
await page.locator("#g").screenshot({ path: pngPath(a.out) });
await browser.close();
console.log(`${rows.length} direction(s) -> ${pngPath(a.out)}`);
if (broken) {
  console.error(`error: ${broken} image(s) could not be drawn (is the SVG valid XML?)`);
  process.exit(1);
}
