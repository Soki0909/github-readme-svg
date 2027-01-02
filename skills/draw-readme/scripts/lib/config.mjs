// Shared configuration for the draw-readme scripts.
//
// A target repository may put `draw-readme.config.json` at its root. Every key is optional;
// anything left out falls back to DEFAULTS below. See references/tiers.md for the reasoning.

import { existsSync, readFileSync } from "node:fs";
import { join, resolve } from "node:path";

// Report a problem in one line rather than a stack trace (missing files, missing alt text, bad config).
process.on("uncaughtException", (e) => {
  console.error(`error: ${e.code === "ENOENT" && e.path ? `no such file: ${e.path}` : e.message}`);
  process.exit(2);
});

export const INF = 100000;

// Width of GitHub's README column (article.markdown-body content box) as a function of the
// viewport width, measured with headless Chromium (no scrollbar) while logged out, 2026-12-27.
// Each segment is [fromViewport, toViewport, offset]: column = viewport - scrollbar + offset.
// `cap` is the widest the column ever gets. Re-measure with measure-column.mjs when GitHub changes.
export const PAGES = {
  // https://github.com/<owner>/<repo>  (README under the file list)
  repo: { cap: 838, segments: [[0, 543, -66], [544, 767, -98], [768, 1011, -362], [1012, INF, -442]] },
  // https://github.com/<user>  (profile README, "Overview")
  profile: { cap: 846, segments: [[0, 767, -82], [768, 1011, -370], [1012, INF, -434]] },
  // https://github.com/<owner>/<repo>/blob/<branch>/README.md
  blob: { cap: 1012, segments: [[0, 767, -66], [768, 1011, -98], [1012, INF, -419]] },
};

// Default tiers, cut by COLUMN width (not viewport width). `from` is the narrowest column the tier
// serves; it serves up to the next tier's `from` - 1. `drawn` is the width the SVG is designed at.
// Four tiers by default. Fluid figures (text never scales) may add 324 and 680 (see tiers.md).
export const DEFAULT_TIERS = [
  { id: "narrow", from: 0, drawn: 324, suffix: "-narrow" },
  { id: "compact", from: 400, drawn: 460, suffix: "-compact" },
  { id: "mid", from: 555, drawn: 620, suffix: "-mid" },
  { id: "wide", from: 809, drawn: 838, suffix: "" },
];

export const DEFAULTS = {
  page: "repo",
  scrollbar: 15, // Windows/Linux desktop browsers; phones and macOS have 0. 15 is the safe side.
  readme: "README.md",
  assets: "assets/readme",
  hide: null, // defaults to `${assets}/hide.svg`
  tiers: DEFAULT_TIERS,
  minText: 12.5, // smallest rendered text size allowed, in CSS px
  minViewport: 360, // narrowest viewport checked; set 320 to support first-generation iPhone SE-sized screens
  scrollbarFrom: 500, // desktop windows rarely get narrower; below this, assume a phone (no scrollbar)
  maxScale: 1.35, // warn when a figure is blown up more than this
  align: "absbottom",
  figures: {},
  textLinks: true, // false: check reports every link that is text (level 4, where links are drawn as buttons)
  keep: [], // figure files that are used by generators, not by any page (silences check's unused warning)
};

export function loadConfig(root = process.cwd(), file = "draw-readme.config.json") {
  root = resolve(root);
  const path = resolve(root, file);
  let user = {};
  if (existsSync(path)) {
    // Accept // and /* */ comments (the examples in tiers.md use them).
    const text = readFileSync(path, "utf8").replace(/("(?:\\.|[^"\\])*")|\/\/[^\n]*|\/\*[\s\S]*?\*\//g, (m, str) => str ?? "");
    try {
      user = JSON.parse(text.replace(/,(\s*[}\]])/g, "$1"));
    } catch (e) {
      console.error(`${path}: not valid JSON (${e.message})`);
      process.exit(2);
    }
  }
  const cfg = { ...DEFAULTS, ...user, root };
  cfg.hide ??= `${cfg.assets}/hide.svg`;
  cfg.tiers = [...cfg.tiers].sort((a, b) => a.from - b.from).map((t) => ({ suffix: `-${t.id}`, ...t }));
  if (typeof cfg.page === "string") {
    if (!PAGES[cfg.page]) throw new Error(`unknown page type "${cfg.page}" (repo, profile, blob)`);
    cfg.pageSpec = PAGES[cfg.page];
  } else {
    // A custom { cap, segments } object, e.g. pasted from measure-column.mjs ("INF" or null = no end).
    cfg.pageSpec = { ...cfg.page, segments: cfg.page.segments.map(([a, b, o]) => [a, b === null || b === "INF" ? INF : b, o]) };
  }
  return cfg;
}

/** Scrollbar widths to consider at a viewport width: phones have none, desktops may have one. */
export function scrollbarsAt(v, cfg) {
  return v >= cfg.scrollbarFrom && cfg.scrollbar ? [0, cfg.scrollbar] : [0];
}

/** Column width for a viewport width. */
export function columnWidth(viewport, pageSpec, scrollbar = 0) {
  for (const [a, b, off] of pageSpec.segments) {
    if (viewport >= a && viewport <= b) return Math.min(pageSpec.cap, viewport - scrollbar + off);
  }
  return pageSpec.cap;
}

/** Column band [min, max] of each tier. */
export function tierBands(tiers, pageSpec) {
  return tiers.map((t, i) => ({ ...t, cmin: i === 0 ? -INF : t.from, cmax: i + 1 < tiers.length ? tiers[i + 1].from - 1 : pageSpec.cap }));
}

/** Viewport intervals (inclusive) whose column falls in [cmin, cmax]. */
export function viewportIntervals(cmin, cmax, pageSpec, scrollbar, isTop = false) {
  const out = [];
  let start = null;
  const LIMIT = 4000;
  for (let v = 1; v <= LIMIT; v++) {
    const c = columnWidth(v, pageSpec, scrollbar);
    const inside = c >= cmin && (isTop || c <= cmax);
    if (inside && start === null) start = v;
    if (!inside && start !== null) {
      out.push([start, v - 1]);
      start = null;
    }
  }
  if (start !== null) out.push([start, isTop ? INF : LIMIT]);
  if (out.length && out[0][0] === 1) out[0][0] = 0;
  return out;
}

/**
 * Viewport intervals for every tier, after snapping: an interval narrower than `cfg.snap` px
 * (default 16) is handed to the tier that follows it. Such slivers appear where GitHub's sidebar
 * comes in (e.g. 768-776px would get the phone version for 9px); one more layout change for a
 * handful of pixels only looks like a glitch. text-size.mjs still checks the result.
 */
export function tierViewports(cfg) {
  const bands = tierBands(cfg.tiers, cfg.pageSpec);
  const views = bands.map((t, i) => viewportIntervals(t.cmin, t.cmax, cfg.pageSpec, cfg.scrollbar, i === bands.length - 1));
  const snap = cfg.snap ?? 16;
  for (let i = 0; i < views.length - 1; i++) {
    views[i] = views[i].filter(([a, b]) => {
      if (b >= INF || b - a + 1 >= snap) return true;
      const next = views.slice(i + 1).find((v) => v.some(([c]) => c === b + 1));
      if (!next) return true;
      next.push([a, b]);
      next.splice(0, next.length, ...unionIntervals(next));
      return false;
    });
  }
  return views;
}

export function unionIntervals(list) {
  const s = [...list].sort((a, b) => a[0] - b[0]);
  const out = [];
  for (const iv of s) {
    const last = out[out.length - 1];
    if (last && iv[0] <= last[1] + 1) last[1] = Math.max(last[1], iv[1]);
    else out.push([...iv]);
  }
  return out;
}

export function complement(intervals) {
  const out = [];
  let cur = 0;
  for (const [a, b] of unionIntervals(intervals)) {
    if (a > cur) out.push([cur, a - 1]);
    cur = b + 1;
  }
  if (cur < INF) out.push([cur, INF]);
  return out;
}

export function mediaOf(intervals) {
  return intervals
    .map(([a, b]) => {
      if (a <= 0 && b >= INF) return "all";
      if (a <= 0) return `(max-width: ${b}px)`;
      if (b >= INF) return `(min-width: ${a}px)`;
      return `(min-width: ${a}px) and (max-width: ${b}px)`;
    })
    .join(", ");
}

/** Common viewport widths in 2026 plus both sides of every tier boundary. */
export function checkWidths(cfg) {
  const common = [
    320, 344, 360, 375, 390, 393, 402, 412, 414, 430, 440, // phones (portrait), fold covers
    568, 640, 667, 683, 720, 740, 844, 896, 932, 960, // phones (landscape), half-screen desktops
    744, 768, 810, 820, 834, 1024, 1080, 1133, 1180, 1194, 1366, // tablets
    1280, 1440, 1512, 1536, 1600, 1680, 1920, 2560, // desktops
  ];
  const edges = [];
  const bands = tierBands(cfg.tiers, cfg.pageSpec);
  for (let i = 0; i < bands.length; i++) {
    for (const sb of [0, cfg.scrollbar]) {
      for (const [a, b] of viewportIntervals(bands[i].cmin, bands[i].cmax, cfg.pageSpec, sb, i === bands.length - 1)) {
        if (a > 0) edges.push(a - 1, a);
        if (b < INF) edges.push(b, b + 1);
      }
    }
  }
  return [...new Set([...common, ...edges])].filter((w) => w >= cfg.minViewport && w <= 2560).sort((a, b) => a - b);
}
