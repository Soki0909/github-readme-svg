#!/usr/bin/env node
// Collect the colours a product already uses, as raw material for its README design: the
// dominant colours of images (slides, screenshots, logos, icons, PDFs exported as images) and the
// colours written in its code (CSS variables, Tailwind and theme files, Android colors.xml,
// Swift/Kotlin/Dart/C# colour literals, XAML brushes, JSON design tokens).
//
//   node palette.mjs [paths...] [--colors 6] [--top 24] [--out readme-shots/palette.png]
//
// Paths can be files or folders (default: the current folder). Folders are searched for images
// (.png .jpg .jpeg .webp .gif .svg) and code, skipping folders whose name starts with a
// dot (.git, .claude and other tool folders), node_modules, dist, build, target, vendor and the
// README figure output. One image exported at several icon sizes is read once, from the largest. Prints, per image, its dominant colours with their share;
// then the colours found in code, most used first, with variable names and where they appear;
// and writes a swatch sheet (--out) to look at. Picking the palette is still a design decision:
// this shows what exists. PDFs are not read: export slides as PNG first (for example with
// PyMuPDF, pdftoppm or the presentation app) and point it at those.

import { existsSync, mkdirSync, readFileSync, readdirSync, statSync } from "node:fs";
import { dirname, extname, join, relative, resolve } from "node:path";
import { args, chromium, pngPath } from "./lib/browser.mjs";

const a = args({ defaults: { colors: "6", top: "24", out: "readme-shots/palette.png" } });
const roots = a._.length ? a._ : ["."];
const IMG = new Set([".png", ".jpg", ".jpeg", ".webp", ".gif", ".svg"]);
const CODE = new Set([".css", ".scss", ".sass", ".less", ".styl", ".js", ".mjs", ".cjs", ".ts", ".tsx", ".jsx", ".vue", ".svelte", ".html", ".json", ".xml", ".swift", ".kt", ".dart", ".java", ".cs", ".xaml", ".axaml", ".yaml", ".yml", ".toml"]);
const SKIP = new Set(["node_modules", "dist", "build", "target", "vendor", "out", "readme-shots", "coverage"]);

const images = [];
const code = [];
const rootOf = new Map();
let curRoot = ".";
function walk(p) {
  const st = statSync(p);
  if (st.isDirectory()) {
    // Skip generated README figures too (assets/readme, or any folder holding hide.svg), so a
    // redesign does not read the old figures' colours back in.
    if (existsSync(join(p, "hide.svg"))) return;
    for (const e of readdirSync(p)) if (!e.startsWith(".") && !SKIP.has(e) && !/(^|[\\/])assets[\\/]readme$/.test(join(p, e))) walk(join(p, e));
    return;
  }
  const ext = extname(p).toLowerCase();
  rootOf.set(p, curRoot);
  if (IMG.has(ext) && st.size < 30e6) images.push(p);
  if (CODE.has(ext) && st.size < 2e6 && !/\.min\.|lock\.json$|package-lock/.test(p)) code.push(p);
}
for (const r of roots) if (existsSync(r)) { curRoot = statSync(r).isDirectory() ? r : dirname(r); walk(r); }
// logo_16.png ... logo_1024.png are one image: keep the largest when every number is an icon size.
const ICON = new Set([16, 20, 24, 30, 32, 36, 40, 44, 48, 64, 72, 96, 120, 128, 144, 150, 152, 167, 180, 192, 256, 310, 384, 512, 1024]);
const sizes = new Map();
for (const p of images) {
  const m = p.match(/^(.*?)[-_@]?(\d{2,4})(?:x\2)?(\.[a-z]+)$/i);
  if (m) sizes.set(m[1] + m[3], [...(sizes.get(m[1] + m[3]) ?? []), { p, n: +m[2] }]);
}
const smaller = new Set();
for (const g of sizes.values()) if (g.length > 1 && g.every((x) => ICON.has(x.n))) for (const x of g.sort((x, y) => y.n - x.n).slice(1)) smaller.add(x.p);
images.splice(0, images.length, ...images.filter((p) => !smaller.has(p)));
const rel = (p) => relative(rootOf.get(p) ?? ".", p) || p;
// SVGs are images, but their colours are also literal text: read them as code too.
for (const p of images) if (p.toLowerCase().endsWith(".svg")) code.push(p);

// ---- colours in code ----------------------------------------------------------------------
const hex2 = (n) => Math.round(Math.max(0, Math.min(255, n))).toString(16).padStart(2, "0");
function hslToRgb(h, s, l) {
  s /= 100; l /= 100;
  const k = (n) => (n + h / 30) % 12;
  const f = (n) => l - s * Math.min(l, 1 - l) * Math.max(-1, Math.min(k(n) - 3, Math.min(9 - k(n), 1)));
  return [f(0) * 255, f(8) * 255, f(4) * 255];
}
function norm(m, argb) {
  let s = m.toLowerCase();
  if (s.startsWith("#") || s.startsWith("0x")) {
    let h = s.replace(/^#|^0x/, "");
    if ((argb || s.startsWith("0x")) && h.length === 8) h = h.slice(2); // alpha first: 0xAARRGGBB (Flutter, C#), #AARRGGBB (XAML, Android)
    if (h.length === 3 || h.length === 4) h = [...h.slice(0, 3)].map((c) => c + c).join("");
    return "#" + h.slice(0, 6);
  }
  const nums = s.match(/-?[\d.]+%?/g)?.map((v) => parseFloat(v)) ?? [];
  if (s.startsWith("rgb")) return "#" + nums.slice(0, 3).map(hex2).join("");
  if (s.startsWith("hsl")) return "#" + hslToRgb(nums[0], nums[1], nums[2]).map(hex2).join("");
  return null;
}
const COLOR = /#[0-9a-fA-F]{8}\b|#[0-9a-fA-F]{6}\b|#[0-9a-fA-F]{3,4}\b|0x[0-9a-fA-F]{8}\b|rgba?\([^)]{5,40}\)|hsla?\([^)]{5,40}\)/g;
const found = new Map();
const STYLE = /\.(css|scss|sass|less|styl|svg|xml|xaml|axaml)$/i;
const COLORISH = /colou?r|fill|stroke|background|\bbg\b|border|shadow|tint|accent|primary|theme|palette|brush/i;
for (const f of code) {
  const style = STYLE.test(f);
  const argb = /\.(xml|xaml|axaml|cs|java|kt)$/i.test(f);
  let text = readFileSync(f, "utf8");
  // Comments in style files mention issues (#172), which read as short hex colours.
  if (style) text = text.replace(/\/\*[\s\S]*?\*\/|<!--[\s\S]*?-->/g, (c) => c.replace(/[^\n]/g, " "));
  const lines = text.split(/\r?\n/);
  lines.forEach((line, i) => {
    if (line.length > 2000) return;
    for (const m of line.matchAll(COLOR)) {
      // Skip things that only look like colours: URL fragments, ids, issue refs.
      if (m[0].startsWith("#") && /[\w/]$/.test(line.slice(0, m.index)) && !/[:=(,\s"'`]$/.test(line.slice(0, m.index))) continue;
      // Short hex (#abc) is common in comments and issue refs; trust it only in style files or on
      // lines that talk about colour.
      if (/^#[0-9a-f]{3,4}$/i.test(m[0]) && !style && !COLORISH.test(line)) continue;
      // In C# and Java, 0x........ is as often an error code or a flag as a colour.
      if (m[0].startsWith("0x") && /\.(cs|java)$/i.test(f) && !COLORISH.test(line)) continue;
      const h = norm(m[0], argb);
      if (!h || h.length !== 7) continue;
      const name = line.slice(0, m.index).match(/(--[\w-]+|[\w.-]+)\s*["']?\]?\s*[:=]\s*["']?\s*$/)?.[1] ??
        line.match(/name="([\w.-]+)"/)?.[1];
      const e = found.get(h) ?? { hex: h, count: 0, names: new Set(), where: [] };
      e.count++;
      if (name) e.names.add(name);
      if (e.where.length < 3) e.where.push(`${rel(f)}:${i + 1}`);
      found.set(h, e);
    }
  });
}
const codeColors = [...found.values()].sort((x, y) => y.count - x.count).slice(0, +a.top);

// ---- colours in images (k-means in the browser, no image library needed) --------------------
const types = { ".png": "image/png", ".jpg": "image/jpeg", ".jpeg": "image/jpeg", ".webp": "image/webp", ".gif": "image/gif", ".svg": "image/svg+xml" };
let imageColors = [];
let browser;
const pw = await chromium({ optional: true });
if (!pw && images.length) console.error(`Playwright is not installed: skipping ${images.length} image(s) and the swatch sheet; code colours still follow. See SKILL.md, Bundled scripts.`);
if (images.length && pw) {
  browser = await pw.launch();
  const page = await browser.newPage();
  for (const p of images.slice(0, 60)) {
    const url = `data:${types[extname(p).toLowerCase()]};base64,${readFileSync(p).toString("base64")}`;
    const res = await page.evaluate(async ({ url, k }) => {
      const img = new Image();
      img.src = url;
      try { await img.decode(); } catch { return null; }
      const w0 = img.naturalWidth || 300, h0 = img.naturalHeight || 150;
      const sc = Math.min(1, 160 / Math.max(w0, h0));
      const c = document.createElement("canvas");
      c.width = Math.max(1, Math.round(w0 * sc)); c.height = Math.max(1, Math.round(h0 * sc));
      const g = c.getContext("2d");
      g.drawImage(img, 0, 0, c.width, c.height);
      const d = g.getImageData(0, 0, c.width, c.height).data;
      const px = [];
      for (let i = 0; i < d.length; i += 4) if (d[i + 3] > 200) px.push([d[i], d[i + 1], d[i + 2]]);
      if (!px.length) return null;
      // k-means++ seeding, then a few iterations.
      const cent = [px[Math.floor(px.length / 2)]];
      while (cent.length < k) {
        let best = null, bd = -1;
        for (let i = 0; i < px.length; i += 7) {
          const dd = Math.min(...cent.map((q) => (px[i][0] - q[0]) ** 2 + (px[i][1] - q[1]) ** 2 + (px[i][2] - q[2]) ** 2));
          if (dd > bd) { bd = dd; best = px[i]; }
        }
        if (!best || bd < 100) break;
        cent.push(best);
      }
      let counts = [];
      for (let it = 0; it < 8; it++) {
        const sum = cent.map(() => [0, 0, 0, 0]);
        for (const p of px) {
          let bi = 0, bd = Infinity;
          cent.forEach((q, j) => { const dd = (p[0] - q[0]) ** 2 + (p[1] - q[1]) ** 2 + (p[2] - q[2]) ** 2; if (dd < bd) { bd = dd; bi = j; } });
          const s = sum[bi]; s[0] += p[0]; s[1] += p[1]; s[2] += p[2]; s[3]++;
        }
        sum.forEach((s, j) => { if (s[3]) cent[j] = [s[0] / s[3], s[1] / s[3], s[2] / s[3]]; });
        counts = sum.map((s) => s[3]);
      }
      return cent.map((q, j) => ({ rgb: q, share: counts[j] / px.length })).sort((x, y) => y.share - x.share);
    }, { url, k: +a.colors });
    if (res) imageColors.push({ file: rel(p), colors: res.map((r) => ({ hex: "#" + r.rgb.map(hex2).join(""), share: r.share })) });
  }
}

// ---- report ---------------------------------------------------------------------------------
const lum = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255).map((v) => (v <= 0.03928 ? v / 12.92 : ((v + 0.055) / 1.055) ** 2.4));
  return 0.2126 * c[0] + 0.7152 * c[1] + 0.0722 * c[2];
};
const sat = (h) => {
  const c = [1, 3, 5].map((i) => parseInt(h.slice(i, i + 2), 16) / 255);
  const mx = Math.max(...c), mn = Math.min(...c);
  return mx === 0 ? 0 : (mx - mn) / mx;
};
const tag = (h) => (sat(h) < 0.12 ? (lum(h) > 0.8 ? "light neutral" : lum(h) < 0.03 ? "dark neutral" : "neutral") : lum(h) > 0.6 ? "light tint" : lum(h) < 0.05 ? "deep" : "colour");

if (imageColors.length) {
  console.log(`Images (${imageColors.length}${images.length > 60 ? ` of ${images.length}` : ""}): dominant colours, largest share first`);
  for (const im of imageColors) console.log(`  ${im.file}\n    ` + im.colors.map((c) => `${c.hex} ${(c.share * 100).toFixed(0)}% (${tag(c.hex)})`).join("  "));
}
if (codeColors.length) {
  console.log(`\nCode (${code.length} files): colours most used first`);
  for (const c of codeColors) console.log(`  ${c.hex}  x${c.count}  ${tag(c.hex).padEnd(13)} ${[...c.names].slice(0, 4).join(", ")}  ${c.where[0] ?? ""}`);
}
if (!imageColors.length && !codeColors.length) console.log("No images or colours found. Point it at slides, screenshots, the logo or the app's style files.");

// Swatch sheet.
if (pw && (imageColors.length || codeColors.length)) {
  browser ??= await pw.launch();
  const page = await browser.newPage({ viewport: { width: 1000, height: 400 } });
  const sw = (h, label) => `<div style="display:inline-block;margin:0 6px 8px 0;vertical-align:top;width:96px"><div style="height:56px;border-radius:8px;background:${h};box-shadow:inset 0 0 0 1px rgba(0,0,0,.12)"></div><div>${h}</div><div style="color:#666;white-space:nowrap;overflow:hidden;text-overflow:ellipsis">${label}</div></div>`;
  const html =
    `<body style="margin:0;padding:16px;font:12px ui-monospace,monospace;background:#fff;color:#111;width:968px"><div id="s">` +
    imageColors.map((im) => `<div style="margin:0 0 6px">${im.file}</div>` + im.colors.map((c) => sw(c.hex, `${(c.share * 100).toFixed(0)}%`)).join("")).join("") +
    (codeColors.length ? `<div style="margin:10px 0 6px">code</div>` + codeColors.map((c) => sw(c.hex, [...c.names][0] ?? `x${c.count}`)).join("") : "") +
    `</div></body>`;
  await page.setContent(html);
  mkdirSync(dirname(pngPath(a.out)), { recursive: true });
  await page.locator("#s").screenshot({ path: pngPath(a.out) });
  console.log(`\nSwatch sheet -> ${pngPath(a.out)}`);
}
await browser?.close();
