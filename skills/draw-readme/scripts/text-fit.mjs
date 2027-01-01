#!/usr/bin/env node
// Find text that does not fit inside the README's SVG figures: cut off by the figure's own edge (or
// by a nested <svg>), running out of the box it starts in, or drawn over other text. Each figure is
// drawn at the narrowest and widest size the README gives it, once with the fonts of this
// machine and once with each stand-in stack (Android and Linux; roughly macOS), because readers do not have your fonts.
//
//   node text-fit.mjs [file…] [--root <dir>] [--config <file>] [--fonts "Noto Sans,Noto Sans JP;Arial,Meiryo"]
//                     [--verbose]
//
// Cut-off text is an error. Boxes and overlaps are warnings, since a design may intend them: look at
// each one. Families embedded in the SVG and monospace text keep their own font. Text drawn as paths
// is not seen, and arrows, icons and lines that run into something are not either: open the figure.
// Slices of one drawing (the same SVG content, each file with its own viewBox) that show together are
// measured as the one figure the reader sees, so a line that goes on in the next slice is not cut off.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { checkWidths, columnWidth, loadConfig, scrollbarsAt } from "./lib/config.mjs";
import { blankFences, hiddenAt, parseImages, shownWidth, svgImages, unseen, withoutScreens } from "./lib/media.mjs";
import { args, chromium } from "./lib/browser.mjs";

const a = args({ flags: ["verbose"], defaults: { fonts: "Noto Sans,Noto Sans JP;Arial,Meiryo" } });
const cfg = loadConfig(a.root ?? process.cwd(), a.config ?? "github-readme-svg.config.json");
const files = a._.length ? a._ : [cfg.readme];
const stacks = [null, ...a.fonts.split(";").filter(Boolean)];
const browser = await (await chromium()).launch();
const page = await browser.newPage({ viewport: { width: 1600, height: 1200 }, reducedMotion: "reduce" });

/** Runs in the page: [errors, warnings] for the SVG in #w. */
function measure([fonts, slices]) {
  const root = document.querySelector("#w > svg");
  const embedded = new Set([...document.fonts].map((f) => f.family.replace(/["']/g, "").toLowerCase()));
  const texts = [...root.querySelectorAll("text")].filter((t) => {
    if (!t.textContent.trim() || t.closest("defs,clipPath,mask,symbol,pattern")) return false;
    for (let e = t; e && e !== root.parentNode; e = e.parentNode) {
      const s = getComputedStyle(e);
      if (s.display === "none" || s.visibility === "hidden" || +s.opacity === 0) return false;
    }
    return true;
  });
  if (fonts) {
    const stack = fonts.split(",").map((f) => `"${f.trim()}"`).join(",");
    for (const t of texts) for (const e of [t, ...t.querySelectorAll("tspan")]) {
      const fam = getComputedStyle(e).fontFamily;
      const first = fam.split(",")[0].replace(/["']/g, "").trim().toLowerCase();
      if (!embedded.has(first) && !/mono/i.test(fam)) e.style.fontFamily = `${stack},sans-serif`;
    }
  }
  const R = (l, t, r, b) => ({ left: l, top: t, right: r, bottom: b });
  const rootBox = root.getBoundingClientRect();
  // Areas that clip a text: the figure itself and every nested <svg> that hides its overflow.
  const clips = (t) => {
    const out = [["the figure's edge", rootBox]];
    for (let s = t.ownerSVGElement; s && s !== root; s = s.ownerSVGElement) {
      if (getComputedStyle(s).overflow === "visible") continue;
      const m = s.parentNode.getScreenCTM();
      const [x, y, w, h] = ["x", "y", "width", "height"].map((k) => s[k].baseVal.value);
      out.push(["a nested <svg>'s edge", R(m.a * x + m.e, m.d * y + m.f, m.a * (x + w) + m.e, m.d * (y + h) + m.f)]);
    }
    return out;
  };
  const px = (n) => `${Math.max(1, Math.round(n))}px`;
  // The area with ink. A line box is taller than its glyphs, so its top and bottom fifth do not
  // count; at the sides, the empty space of the first and last character is measured and taken off.
  const ctx = document.createElement("canvas").getContext("2d");
  const glyphs = (t) => {
    const b = t.getBoundingClientRect();
    const chars = [...t.textContent.trim()];
    const s = getComputedStyle(t);
    ctx.font = `${s.fontStyle} ${s.fontWeight} ${s.fontSize} ${s.fontFamily}`;
    const k = Math.abs(t.getScreenCTM().a) || 1;
    const first = ctx.measureText(chars[0]);
    const last = ctx.measureText(chars.at(-1));
    const l = Math.max(0, -first.actualBoundingBoxLeft) * k;
    const r = Math.max(0, last.width - last.actualBoundingBoxRight) * k;
    return R(b.left + l, b.top + b.height * 0.2, b.right - r, b.bottom - b.height * 0.2);
  };
  const short = (t) => {
    const s = t.textContent.trim().replace(/\s+/g, " ");
    return s.length > 30 ? `${s.slice(0, 30)}…` : s;
  };
  const errors = [];
  const warns = [];
  const m = root.getScreenCTM();
  const windows = slices?.map(([x, y, w, h]) => R(m.a * x + m.e, m.d * y + m.f, m.a * (x + w) + m.e, m.d * (y + h) + m.f));
  const boxes = texts.map(glyphs);
  const rects = [...root.querySelectorAll("rect")].filter((r) => !r.closest("defs,clipPath,mask,symbol,pattern")).map((r) => r.getBoundingClientRect());
  texts.forEach((t, i) => {
    const b = boxes[i];
    for (const [name, c] of clips(t)) {
      const over = Math.max(c.left - b.left, b.right - c.right, c.top - b.top, b.bottom - c.bottom);
      if (over > 1.5) {
        errors.push(`"${short(t)}" is cut off by ${name} (${px(over)})`);
        break;
      }
    }
    if (windows) {
      const cx = (b.left + b.right) / 2;
      const cy = (b.top + b.bottom) / 2;
      if (!windows.some((w) => w.left <= cx && w.right >= cx && w.top <= cy && w.bottom >= cy)) warns.push(`"${short(t)}" is in no SVG slice (fine if an image there shows it)`);
    }
    const x = b.left + 2;
    const y = (b.top + b.bottom) / 2;
    const own = rects.filter((r) => r.left <= x && r.right >= x && r.top <= y && r.bottom >= y).sort((p, q) => p.width * p.height - q.width * q.height)[0];
    if (own && b.right > own.right + 1) warns.push(`"${short(t)}" runs out of its box (${px(b.right - own.right)})`);
    for (let j = i + 1; j < texts.length; j++) {
      const o = boxes[j];
      if (short(t) === short(texts[j])) continue; // a shadow, or the same word in two colours
      const w = Math.min(b.right, o.right) - Math.max(b.left, o.left);
      const h = Math.min(b.bottom, o.bottom) - Math.max(b.top, o.top);
      if (w > 1.5 && h > 1.5) warns.push(`"${short(t)}" overlaps "${short(texts[j])}"`);
    }
  });
  return { errors, warns, n: texts.length };
}

// A family that is not installed is silently replaced, so say which stand-ins could not be tested.
const missing = await page.evaluate((names) => {
  const c = document.createElement("canvas").getContext("2d");
  const w = (font) => ((c.font = `40px ${font}`), c.measureText("mmMWilll0123あ").width);
  return names.filter((n) => ["monospace", "serif"].every((g) => w(`"${n}",${g}`) === w(g)));
}, [...new Set(a.fonts.split(/[;,]/).map((x) => x.trim()).filter(Boolean))]);
if (missing.length) console.log(`note  not installed here, so not tested: ${missing.join(", ")} (install them, or pass others with --fonts)`);

let failed = false;
for (const file of files) {
  const dir = dirname(join(cfg.root, file));
  const sizes = new Map(); // svg -> [narrowest, widest] shown width
  const { list, remote, missing } = svgImages(cfg.root, dir, parseImages(blankFences(readFileSync(join(cfg.root, file), "utf8"))));
  const noText = new Set();
  const drawn = [];
  for (const { p, src, path } of list) {
    const svg = withoutScreens(readFileSync(path, "utf8"));
    if (!/<text\b/.test(svg)) {
      noText.add(src);
      continue;
    }
    const tag = svg.match(/<svg\b[^>]*>/)?.[0] ?? "";
    const vb = tag.match(/\sviewBox="([^"]+)"/)?.[1].trim().split(/[\s,]+/).map(Number);
    const px = (k) => parseFloat(tag.match(new RegExp(`\\s${k}="([\\d.]+)(?:px)?"`))?.[1]);
    const body = svg.slice(svg.indexOf(tag) + tag.length);
    drawn.push({ p, src, path, svg, vb, body, own: vb?.[2] || px("width") || Infinity, ownH: vb?.[3] || px("height") });
  }
  const size = (key, fig, w) => {
    const s = sizes.get(key) ?? { ...fig, lo: w, hi: w };
    sizes.set(key, { ...s, lo: Math.min(s.lo, w), hi: Math.max(s.hi, w) });
  };
  for (const v of checkWidths(cfg)) {
    const shown = drawn.filter((d) => !hiddenAt(d.p, v));
    for (const sb of scrollbarsAt(v, cfg)) {
      const col = columnWidth(v, cfg.pageSpec, sb);
      const together = new Map(); // same content -> the versions on screen at this width
      for (const d of shown) {
        const it = { ...d, w: shownWidth(d.p, d.own, d.ownH, col) };
        together.set(d.body, [...(together.get(d.body) ?? []), it]);
      }
      for (const its of together.values()) {
        const slices = [...new Map(its.map((d) => [d.vb?.join(" "), d])).values()];
        const scales = slices.map((d) => d.w / d.own);
        // Slices sit side by side at one scale. A crop beside its full figure does not.
        if (slices.length < 2 || !slices.every((d) => d.vb) || Math.max(...scales) > Math.min(...scales) * 1.05) {
          for (const d of its) size(d.path, { src: d.src, svg: d.svg }, d.w);
          continue;
        }
        const x = Math.min(...slices.map((d) => d.vb[0]));
        const y = Math.min(...slices.map((d) => d.vb[1]));
        const w = Math.max(...slices.map((d) => d.vb[0] + d.vb[2])) - x;
        const h = Math.max(...slices.map((d) => d.vb[1] + d.vb[3])) - y;
        const svg = slices[0].svg.replace(/(<svg\b[^>]*\sviewBox=")[^"]+/, `$1${x} ${y} ${w} ${h}`).replace(/<svg\b[^>]*>/, (t) => t.replace(/\s(?:width|height)="[^"]*"/g, ""));
        const src = `${slices[0].src} (+${slices.length - 1} slices)`;
        size(slices.map((d) => d.path).join("|"), { src, svg, slices: slices.map((d) => d.vb) }, w * Math.min(...scales));
      }
    }
  }
  let bad = 0;
  let warned = 0;
  let checked = 0;
  for (const { src, svg, slices, lo, hi } of sizes.values()) {
    const found = new Map();
    for (const w of new Set([lo, hi])) {
      for (const f of stacks) {
        // height:auto keeps the proportions of a scaled SVG; a fluid one has a fixed height.
        const body = svg.replace(/^[\s\S]*?(?=<svg\b)/, "").replace(/^<svg\b/, `<svg style="display:block;width:100%;${/^<svg\b[^>]*\sviewBox=/.test(svg.slice(svg.indexOf("<svg"))) ? "height:auto" : ""}"`);
        await page.setContent(`<body style="margin:0"><div id="w" style="width:${w}px;margin:40px">${body}</div></body>`);
        await page.evaluate(async () => {
          await Promise.all([...document.fonts].map((x) => x.load().catch(() => {})));
          await document.fonts.ready;
        });
        const r = await page.evaluate(measure, [f, slices]);
        checked += r.n;
        const at = `${Math.round(w)}px wide, ${f ?? "this machine's fonts"}`;
        for (const [kind, list] of [["error", r.errors], ["warn ", r.warns]])
          for (const m of list) {
            const key = `${kind} ${src}: ${m.replace(/ \(\d+px\)$/, "")}`;
            if (!found.has(key)) found.set(key, `${kind} ${src}: ${m} at ${at}`);
          }
      }
    }
    for (const [k, line] of found) {
      if (k.startsWith("error")) bad++;
      else warned++;
      console.log(line);
    }
    if (a.verbose && !found.size) console.log(`ok    ${src}`);
  }
  for (const l of unseen({ noText: [...noText], remote, missing }, a.verbose)) console.log(l);
  console.log(`${file}: ${sizes.size} figure file(s) with text, ${checked} text checks, ${bad} cut off, ${warned} to look at`);
  failed ||= bad > 0;
}
await browser.close();
process.exit(failed ? 1 : 0);
