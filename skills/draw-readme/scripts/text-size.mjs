#!/usr/bin/env node
// Check how big the text inside every README figure is when GitHub shows it, at every common
// viewport width, with and without a desktop scrollbar.
//
//   node text-size.mjs [file…] [--root <dir>] [--config <file>] [--min 12.5] [--verbose]
//
// It reads the README's own images, in <picture> or not (which version shows at which width, and how
// wide it is drawn: width="100%", "49%", px or native), the smallest font-size in each SVG, and the
// column width of the page type in the config. A fluid SVG (width="100%" without viewBox) is never
// scaled, so only its own font sizes count. Text drawn as paths is not seen: the notes count the figures to
// check by eye.

import { readFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { checkWidths, columnWidth, loadConfig, scrollbarsAt } from "./lib/config.mjs";
import { blankFences, hiddenAt, parseImages, shownWidth, svgImages, unseen, withoutScreens } from "./lib/media.mjs";
import { args } from "./lib/browser.mjs";

const a = args({ flags: ["verbose"] });
const cfg = loadConfig(a.root ?? process.cwd(), a.config ?? "github-readme-svg.config.json");
const MIN = Number(a.min ?? cfg.minText);
const files = a._.length ? a._ : [cfg.readme];
const widths = checkWidths(cfg);

const svgInfo = new Map();
function info(path) {
  if (svgInfo.has(path)) return svgInfo.get(path);
  const s = withoutScreens(readFileSync(path, "utf8"));
  const root = s.match(/<svg\b[^>]*>/)?.[0] ?? "";
  const at = (k) => root.match(new RegExp(`\\s${k}="([^"]+)"`))?.[1];
  const vb = at("viewBox")?.split(/[\s,]+/).map(Number);
  const w = at("width");
  const fluid = !vb && /%$/.test(w ?? "");
  const width = vb ? vb[2] : parseFloat(w);
  const height = vb ? vb[3] : parseFloat(at("height"));
  const sizes = [];
  // Sizes set on <text>/<tspan> count unless the text is a single decorative glyph ("!", "♪").
  // Sizes set in CSS rules or on groups always count.
  const glyphOnly = (body) => {
    const chars = [...body.replace(/<[^>]+>/g, "").trim()];
    return chars.length < 2 && !/[\p{L}\p{N}]/u.test(chars.join(""));
  };
  const t = s.replace(/<(text|tspan)\b([^>]*)>([\s\S]*?)<\/\1>/g, (all, tag, attrs, body) => (glyphOnly(body) ? `<${tag}>` : all));
  // Only px and unitless sizes are absolute; em, rem and % depend on a parent and are skipped.
  for (const m of t.matchAll(/font-size\s*[:=]\s*"?([\d.]+)(px|em|rem|%|pt|ex|ch)?/g)) if (!m[2] || m[2] === "px") sizes.push(parseFloat(m[1]));
  for (const m of s.matchAll(/\bfont\s*:\s*(?:[\w-]+\s+)*?([\d.]+)px/g)) sizes.push(parseFloat(m[1]));
  const hasText = /<text\b/.test(s);
  const r = { width, height, fluid, hasText, min: hasText && sizes.length ? Math.min(...sizes.filter((x) => x > 0)) : null };
  svgInfo.set(path, r);
  return r;
}

let failed = false;
for (const file of files) {
  const dir = dirname(join(cfg.root, file));
  const { list, remote, missing } = svgImages(cfg.root, dir, parseImages(blankFences(readFileSync(join(cfg.root, file), "utf8"))));
  const worst = new Map(); // svg -> {size, v, sb, scale}
  const big = new Map();
  const noText = new Set();
  const noSize = new Set();
  for (const { p, src, path } of list) {
      const svg = info(path);
      if (!svg.hasText) noText.add(src);
      else if (!svg.min || !svg.width) noSize.add(src);
      if (!svg.min || !svg.width) continue;
      for (const v of widths) {
        if (hiddenAt(p, v)) continue;
        for (const sb of scrollbarsAt(v, cfg)) {
          const col = columnWidth(v, cfg.pageSpec, sb);
          const shown = shownWidth(p, svg.width, svg.height, col);
          const scale = svg.fluid ? 1 : shown / svg.width;
          const size = svg.min * scale;
          const w = worst.get(src);
          if (!w || size < w.size) worst.set(src, { size, v, sb, scale, min: svg.min });
          const b = big.get(src);
          if (!svg.fluid && (!b || scale > b.scale)) big.set(src, { scale, v, sb });
        }
      }
  }
  let bad = 0;
  for (const [src, w] of [...worst].sort((x, y) => x[1].size - y[1].size)) {
    const tooSmall = w.size < MIN - 1e-6;
    const b = big.get(src);
    const tooBig = b && b.scale > cfg.maxScale;
    if (tooSmall) {
      bad++;
      console.log(`error ${src}: ${w.min}px text shows at ${w.size.toFixed(1)}px (viewport ${w.v}px${w.sb ? ", scrollbar" : ""}, scale ${w.scale.toFixed(2)}); min ${MIN}px`);
    } else if (tooBig) console.log(`warn  ${src}: blown up ${b.scale.toFixed(2)}x at viewport ${b.v}px (max ${cfg.maxScale}); add a wider version?`);
    else if (a.verbose) console.log(`ok    ${src}: smallest ${w.size.toFixed(1)}px at ${w.v}px`);
  }
  for (const l of unseen({ noText: [...noText], noSize: [...noSize], remote, missing }, a.verbose)) console.log(l);
  console.log(`${file}: ${worst.size} figure file(s) with text, ${bad} too small, checked at ${widths.length} viewport widths`);
  failed ||= bad > 0;
}
process.exit(failed ? 1 : 0);
