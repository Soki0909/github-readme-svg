#!/usr/bin/env node
// Build and check the <picture> markup that swaps README figures by column width and theme.
//
//   node picture.mjs tiers                      # show each tier: column band, viewport ranges, scale
//   node picture.mjs build <name> [key=value…]  # print the markup for one figure
//   node picture.mjs rebuild [file…]            # rewrite every <!-- draw-readme:NAME --> region
//   node picture.mjs check [file…]              # lint every image in the files (default: README)
//   node picture.mjs weight [file…]             # what one reader downloads, by width and theme
//   options: --root <dir> (target repo, default cwd)  --config <file>
//
// Files are found as <assets>/<name><tier suffix>-<light|dark>.<svg|webp|png|jpg|gif>.
// A missing tier borrows the nearest smaller tier at its native size. A file named
// …-<theme>-still.webp next to an animated one becomes the version for prefers-reduced-motion.
// Why the markup looks like this: references/github-constraints.md and references/tiers.md.

import { existsSync, readFileSync, readdirSync, writeFileSync } from "node:fs";
import { dirname, join, posix, relative } from "node:path";
import { gzipSync } from "node:zlib";
import { blankFences, localFile, matches, parseImages, parsePictures, parsePlainImages } from "./lib/media.mjs";
import { INF, columnWidth, scrollbarsAt, complement, loadConfig, mediaOf, tierBands, tierViewports, unionIntervals } from "./lib/config.mjs";

const EXTS = ["svg", "webp", "png", "jpg", "gif"];
const DARK = "(prefers-color-scheme: dark)";
const REDUCE = "(prefers-reduced-motion: reduce)";
const NO_PREF = "(prefers-reduced-motion: no-preference)";
const MARK = /<!--\s*(?:draw-readme:([\w./-]+)([^>]*?)|(\/)draw-readme\s*)-->/g;

function arg(name, def) {
  const i = process.argv.indexOf(`--${name}`);
  if (i === -1) return def;
  const v = process.argv[i + 1];
  process.argv.splice(i, 2);
  return v;
}
const root = arg("root", process.cwd());
const cfg = loadConfig(root, arg("config", "draw-readme.config.json"));
const [cmd = "help", ...rest] = process.argv.slice(2);

const rel = (fromFile, repoPath) => {
  const r = relative(dirname(join(cfg.root, fromFile)), join(cfg.root, repoPath)).split("\\").join("/");
  return r.startsWith(".") ? r : r;
};
const findFile = (name, suffix, theme) => {
  for (const ext of EXTS) {
    const p = `${cfg.assets}/${name}${suffix}-${theme}.${ext}`;
    if (existsSync(join(cfg.root, p))) return p;
  }
  return null;
};
const svgSize = (p) => {
  if (!p || !p.endsWith(".svg")) return {};
  const head = readFileSync(join(cfg.root, p), "utf8").slice(0, 2000).match(/<svg\b[^>]*>/);
  if (!head) return {};
  const at = (k) => head[0].match(new RegExp(`\\s${k}="([^"]+)"`))?.[1];
  return { width: at("width"), height: at("height"), viewBox: at("viewBox") };
};
const parseOpts = (s = "") => {
  const o = {};
  for (const m of s.matchAll(/([\w-]+)=("([^"]*)"|\S+)/g)) o[m[1]] = m[3] ?? m[2];
  for (const k of Object.keys(o)) if (o[k] === "true" || o[k] === "false") o[k] = o[k] === "true";
  return o;
};

/** Markup for one figure. `file` is the Markdown file it goes into (for relative paths). */
export function buildFigure(region, opts = {}, file = cfg.readme) {
  const fig = { ...(cfg.figures[region] || {}), ...opts };
  // `files` lets a region use another figure's files, e.g. the same figure in a second-language
  // README with its own alt text ("ja-widths": { "files": "widths", "alt": "..." }).
  const name = fig.files || region;
  let bands = tierBands(cfg.tiers, cfg.pageSpec);
  const views = tierViewports(cfg);
  // A tier may also be spelled with one of its aliases (e.g. raster files named -narrow/-compact).
  for (const t of bands) for (const s of [t.suffix, ...(t.aliases || [])]) if (findFile(name, s, "light")) { t.suffix = s; break; }
  let own = bands.map((t) => findFile(name, t.suffix, "light"));
  if (!own.some(Boolean)) {
    // A figure with a single version for every width (e.g. a heading drawn at its natural size).
    const single = findFile(name, "", "light");
    if (!single) throw new Error(`no file for figure "${name}" in ${cfg.assets}`);
    bands = [{ ...bands.at(-1), suffix: "" }];
    views.splice(0, views.length, [[0, INF]]);
    own = [single];
    fig.native ??= true;
  }
  // Resolve each tier to a file (own, else the nearest smaller tier, else the nearest larger).
  const slots = bands.map((t, i) => {
    let j = i;
    if (!own[j]) for (j = i - 1; j >= 0 && !own[j]; j--);
    if (j < 0) for (j = i + 1; !own[j]; j++);
    const borrowed = j !== i;
    const light = own[j];
    const suffix = bands[j].suffix;
    const dark = findFile(name, suffix, "dark");
    const size = svgSize(light);
    const fluid = fig.fluid ?? (size.width === "100%" && !size.viewBox);
    let width = null;
    if (fluid) width = "100%";
    else if (fig.native) width = null;
    // A borrowed version keeps its native px by default, so that text never grows beyond the band it
    // was drawn for. Photos and recordings may stretch instead (borrow: "stretch").
    else if (borrowed) width = fig.borrow === "stretch" ? (fig.width ?? "100%") : null;
    else if (fig.width) width = fig.width;
    else if (i < bands.length - 1) width = "100%";
    const height = fluid && size.height ? size.height : null;
    const intervals = views[i];
    return { light, dark, width, height, intervals, still: stillOf(light), stillDark: stillOf(dark) };
  });
  // Merge neighbouring tiers that would show the same thing.
  const groups = [];
  for (const s of slots) {
    const g = groups[groups.length - 1];
    if (g && g.light === s.light && g.width === s.width) g.intervals = unionIntervals([...g.intervals, ...s.intervals]);
    else groups.push({ ...s });
  }
  const hideSrc = rel(file, cfg.hide);
  const align = fig.align === undefined ? cfg.align : fig.align;
  const alt = (fig.alt ?? "").replace(/"/g, "&quot;");
  // One version carries the alt text, or a screen reader reads it once per version (hidden ones too). It is
  // the desktop one, so that most readers see it when an image fails to load.
  let named = false;
  const pic = (g, light, dark, extra) => {
    const hide = complement(g.intervals);
    const conds = [extra, hide.length ? mediaOf(hide) : null].filter(Boolean).join(", ");
    let s = "<picture>";
    if (conds) s += `<source media="${conds}" srcset="${hideSrc}" width="0" height="0">`;
    if (dark) s += `<source media="${DARK}" srcset="${rel(file, dark)}">`;
    s += `<img src="${rel(file, light)}"`;
    if (g.width) s += ` width="${g.width}"`;
    if (g.height) s += ` height="${g.height}"`;
    if (align) s += ` align="${align}"`;
    s += ` alt="${!named && g === groups.at(-1) ? String(alt).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;").replace(/>/g, "&gt;") : ""}"></picture>`;
    if (g === groups.at(-1)) named = true;
    if (fig.href) s = `<a href="${fig.href}">${s}</a>`;
    return s;
  };
  const out = [];
  for (const g of groups) {
    if (g.still) {
      out.push(pic(g, g.light, g.dark, REDUCE));
      out.push(pic(g, g.still, g.stillDark, NO_PREF));
    } else out.push(pic(g, g.light, g.dark, null));
  }
  if (!alt && !fig.decorative) throw new Error(`figure "${name}" has no alt text: set figures.${name}.alt (or figures.${name}.decorative: true for pure decoration)`);
  const noDark = groups.filter((g) => !g.dark).map((g) => rel(file, g.light));
  if (noDark.length) console.error(`warning: figure "${name}" has no dark version for ${noDark.join(", ")} (draw *-dark files; both themes are a fixed rule)`);
  return out.join("");
}

function stillOf(p) {
  if (!p || !p.endsWith(".webp")) return null;
  // name-light-still.webp or name-still-light.webp
  const a = p.replace(/\.webp$/, "-still.webp");
  const b = p.replace(/-(light|dark)\.webp$/, "-still-$1.webp");
  return [a, b].find((s) => existsSync(join(cfg.root, s))) ?? null;
}

/**
 * The regions of a Markdown text, outside its code. What stands between two markers is replaced, so a
 * marker without its partner, or anything between them but the markup of a figure, stops the run before a file is written.
 */
function regions(text, file) {
  const out = [];
  let open = null;
  const stop = (i, why) => { throw new Error(`${file}:${text.slice(0, i).split("\n").length} ${why}. Nothing was changed.`); };
  for (const m of blankFences(text).matchAll(MARK)) {
    const [all, name, opts, close] = m;
    if (!close) {
      if (open) stop(open.index, `the region "${open.name}" has no <!-- /draw-readme --> before the next one starts`);
      open = { name, opts, index: m.index, body: m.index + all.length };
      continue;
    }
    if (!open) stop(m.index, "<!-- /draw-readme --> closes no region");
    const inside = text.slice(open.body, m.index);
    const extra = inside.replace(/<picture>(?:\s*<(?:source|img)\b(?:"[^"]*"|[^"<>])*>)*\s*<\/picture>/g, "\0").replace(/<a href="[^"]*">\s*\0\s*<\/a>/g, "").replace(/\0/g, "").trim();
    if (extra) stop(open.index, `the region "${open.name}" holds something that is not a figure and would be lost ("${extra.slice(0, 40)}"); move it out of the region`);
    out.push({ ...open, inside, end: m.index + all.length });
    open = null;
  }
  if (open) stop(open.index, `the region "${open.name}" has no <!-- /draw-readme -->`);
  return out;
}

// A checkout with CRLF line endings (Git's autocrlf on Windows) keeps them; regions are compared
// without regard to line endings.
const lf = (t) => t.replace(/\r\n/g, "\n");
function rebuildText(text, file, notes = []) {
  const eol = text.includes("\r\n") ? "\r\n" : "\n";
  let out = "";
  let at = 0;
  for (const r of regions(text, file)) {
    const opts = r.opts.trimEnd();
    const body = buildFigure(r.name, parseOpts(r.opts), file);
    // The link and the alt text come from the config. One that somebody wrote into the README by hand is not
    // thrown away: a link the config does not know stops the run, and any other change is named.
    const was = (re, s) => s.match(re)?.[1] ?? "";
    const newHref = was(/<a href="([^"]*)"/, body);
    const hrefs = [...new Set([...r.inside.matchAll(/<a href="([^"]*)"/g)].map((m) => m[1]))].filter((h) => h !== newHref);
    const [alt, newAlt] = [r.inside, body].map((s) => was(/\salt="([^"]+)"/, s));
    if (hrefs.length && !newHref) throw new Error(`${file}:${text.slice(0, r.index).split("\n").length} the region "${r.name}" links to ${hrefs.join(", ")}, which the config does not have: set figures.${r.name}.href, or delete the link. Nothing was changed.`);
    for (const href of hrefs) notes.push(`note  ${file}: "${r.name}" linked to ${href}, now to ${newHref}`);
    if (alt && alt !== newAlt) notes.push(`note  ${file}: the alt text of "${r.name}" was "${alt}"; now it is the one in the config`);
    out += `${text.slice(at, r.index)}<!-- draw-readme:${r.name}${opts} -->${eol}${body}${eol}<!-- /draw-readme -->`;
    at = r.end;
  }
  return out + text.slice(at);
}

// ---- check ---------------------------------------------------------------------------------

function baseName(src) {
  // Strip the theme, the still marker and the tier suffix wherever they sit, so that every version
  // of one figure (or of one slice of a pieced figure, e.g. name-mid-light-3a) gets the same key.
  let b = posix.basename(src.split("?")[0]).replace(/\.[a-z0-9]+$/i, "").replace(/-still(?=-|$)/, "").replace(/-(light|dark)(?=-|$)/, "");
  const sufs = cfg.tiers.flatMap((t) => [t.suffix, ...(t.aliases || [])]).filter(Boolean).sort((a, b) => b.length - a.length);
  for (const s of sufs) {
    const re = new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=-|$)");
    if (re.test(b)) return b.replace(re, "");
  }
  return b;
}

// Do two names differ only by one word that is not a number or a slice (hero-xs and hero-wide, not toc-01
// and toc-02 or map-1a and map-1b)?
function sameFigure(a, b) {
  const without = (n) => {
    const w = n.split("-");
    return [n, ...w.flatMap((x, i) => (i && !/^\d+[a-z]?$/.test(x) ? [w.filter((_, j) => j !== i).join("-")] : []))];
  };
  const other = new Set(without(b));
  return without(a).some((n) => other.has(n));
}

function check(file) {
  const errors = [];
  const warns = [];
  // Blank out fenced code blocks (examples in docs), keeping offsets and line numbers.
  const text = blankFences(readFileSync(join(cfg.root, file), "utf8"));
  const dir = dirname(join(cfg.root, file));
  const pics = parsePictures(text);
  const plain = parsePlainImages(text);
  for (const p of [...pics, ...plain]) {
    for (const s of p.sources) {
      if (/prefers-color-scheme/.test(s.media) && s.media.replace(/\s/g, "") !== DARK.replace(/\s/g, "") && s.media.replace(/\s/g, "") !== "(prefers-color-scheme:light)")
        errors.push(`${file}:${p.line} a <source> mixes prefers-color-scheme with other conditions ("${s.media}"). GitHub rewrites the whole media for users with a fixed theme.`);
    }
    if (p.alt === null) errors.push(`${file}:${p.line} <img> without alt attribute`);
    for (const u of [p.src, ...p.sources.map((s) => s.srcset)]) {
      const path = localFile(cfg.root, dir, u);
      if (path && !existsSync(path)) errors.push(`${file}:${p.line} missing file ${u}`);
    }
  }
  // A raw "(" or space inside a Markdown link's URL ends the link early on GitHub.
  {
    const re = /\]\(([^)\s]*[(\s][^)]*)\)/g;
    let m;
    while ((m = re.exec(text))) {
      if (/^<.*>$/.test(m[1].trim()) || /^\S+\s+["'(]/.test(m[1])) continue; // <url> or url "title"
      const line = text.slice(0, m.index).split("\n").length;
      warns.push(`${file}:${line} a link URL contains a parenthesis or space ("${m[1].slice(0, 60)}"); write ( ) and spaces as %28 %29 %20`);
    }
  }
  // Group pictures that sit next to each other and share a base name.
  const groups = [];
  for (const p of pics) {
    const g = groups[groups.length - 1];
    const gap = g ? text.slice(g.at(-1).end, p.index).replace(/<\/?a\b[^>]*>|\s/g, "") : null;
    if (g && gap === "" && baseName(g[0].src) === baseName(p.src)) g.push(p);
    else groups.push([p]);
  }
  // Versions of one figure may carry size names of their own (hero-xs, hero-wide) that the config does
  // not list. Neighbours whose names differ by such a word, and that never show together, are one figure.
  const hiddenIn = (p, v, reduce) => p.sources.some((s) => s.zero && s.media && matches(s.media, v, reduce));
  const partial = (g) => g.some((p) => p.sources.some((s) => s.zero && s.media));
  for (let i = 1; i < groups.length; i++) {
    const [a, b] = [groups[i - 1], groups[i]];
    if (text.slice(a.at(-1).end, b[0].index).replace(/<\/?a\b[^>]*>|\s/g, "") !== "" || !partial(a) || !partial(b)) continue;
    if (!sameFigure(baseName(a[0].src), baseName(b[0].src))) continue;
    const clash = [false, true].some((reduce) => {
      for (let v = 0; v <= 3000; v++) if (a.some((p) => !hiddenIn(p, v, reduce)) && b.some((p) => !hiddenIn(p, v, reduce))) return true;
      return false;
    });
    if (clash) continue;
    a.push(...b);
    groups.splice(i--, 1);
  }
  for (const g of groups) {
    const named = g.filter((p) => p.alt);
    const where = `${file}:${g[0].line} (${baseName(g[0].src)})`;
    // A mark beside real heading text is decoration: alt="" is right there.
    const lineStart = text.lastIndexOf("\n", g[0].index) + 1;
    const lineEnd = text.indexOf("\n", g.at(-1).end);
    const line = text.slice(lineStart, lineEnd < 0 ? undefined : lineEnd);
    const inTextHeading = /^\s*(#{1,6}\s|<h[1-6]\b)/i.test(line) && line.replace(/<picture\b[\s\S]*?<\/picture>|<[^>]+>|^\s*#{1,6}/g, "").trim() !== "";
    if (!named.length && !inTextHeading) warns.push(`${where} every version has alt="" (fine for decoration or a slice of a pieced figure; otherwise describe the figure)`);
    else if (named.length > 1) warns.push(`${where} put the alt text on one version only, and alt="" on the rest: screen readers read the hidden ones too`);
    else if (named.length && named[0].sources.some((s) => s.zero && s.media && matches(s.media, 1400, false) && matches(s.media, 1400, true))) warns.push(`${where} the alt text is not on the desktop version, so nothing shows there when the image fails to load (picture.mjs rebuild moves it)`);
    if (g.length < 2 && !g[0].sources.some((s) => s.zero)) continue;
    // Exactly one version must show at every width, in both motion settings.
    for (const reduce of [false, true]) {
      const bad = [];
      for (let v = 0; v <= 3000; v++) {
        const shown = g.filter((p) => !p.sources.some((s) => s.zero && s.media && matches(s.media, v, reduce))).length;
        if (shown !== 1) bad.push([v, shown]);
      }
      if (bad.length) {
        const ranges = [];
        for (const [v, n] of bad) {
          const r = ranges[ranges.length - 1];
          if (r && r.n === n && r.to === v - 1) r.to = v;
          else ranges.push({ from: v, to: v, n });
        }
        const msg = `${where} ${ranges.map((r) => `${r.from}-${r.to}px shows ${r.n}`).join(", ")} version(s)${reduce ? " with reduced motion" : ""}`;
        // Showing two versions at once is always a bug. Showing none is a bug for a real figure, but
        // normal for a slice of a pieced figure that only some tiers use (those carry alt="").
        if (ranges.some((r) => r.n > 1) || named.length) errors.push(msg);
        else warns.push(`${msg} (fine for a slice or mark hidden there on purpose)`);
      }
    }
  }
  {
    const raw = readFileSync(join(cfg.root, file), "utf8");
    try {
      if (lf(rebuildText(raw, file)) !== lf(raw)) errors.push(`${file}: draw-readme regions are stale. Run: node "${process.argv[1]}" rebuild "${file}"`);
    } catch (e) {
      errors.push(e.message.startsWith(`${file}:`) ? e.message : `${file}: ${e.message}`);
    }
  }
  for (const w of brokenAnchors(text, file)) warns.push(w);
  if (cfg.textLinks === false) {
    const raw = readFileSync(join(cfg.root, file), "utf8"); // text has its code blanked
    errors.push(...textLinks(raw, file));
    warns.push(...codeUrls(raw, file));
  }
  if (!existsSync(join(cfg.root, cfg.hide)) && pics.some((p) => p.sources.some((s) => s.zero)))
    errors.push(`${cfg.hide} does not exist (copy assets/hide.svg from the skill)`);
  return { errors, warns, count: pics.length, plain: plain.length };
}

// Links a reader sees as blue text: Markdown links, <a href> around words, reference definitions and
// bare URLs. Links around an image, and anything in code or comments, are fine. Code inside a link's words
// is still a blue link ([`file.md`](file.md)), so inline code becomes CODE marks, not spaces. Offsets are kept.
function textLinks(raw, file) {
  const CODE = "\uE000";
  const text = blankFences(raw, CODE);
  const blank = (s, re) => s.replace(re, (m) => m.replace(/[^\n]/g, " "));
  let t = blank(text, /<!--[\s\S]*?-->/g).replace(/(`+)(?!`)[\s\S]*?[^`]\1(?!`)/g, (m) => m.replace(/[^\n]/g, CODE));
  const out = [];
  const add = (at, what) => out.push([at, `${file}:${text.slice(0, at).split("\n").length} text link "${what.trim().replace(/\s+/g, " ").slice(0, 60)}" (config textLinks is false: draw it as a linked figure)`]);
  const words = (s) => s.replace(/!\[[^\]]*\]\([^)]*\)|<[^>]+>/g, "").trim();
  const take = (re, label) => {
    for (const m of t.matchAll(re)) if (words(label(m))) {
      const at = m.index + m[0].indexOf(label(m));
      add(m.index, words(raw.slice(at, at + label(m).length)));
    }
    t = blank(t, re);
  };
  take(/<a\b[^>]*\bhref=[^>]*>([\s\S]*?)<\/a>/gi, (m) => m[1]);
  take(/(?<!!)\[((?:!\[[^\]]*\]\([^)]*\)|[^\[\]])*)\]\([^)]*\)/g, (m) => m[1]);
  take(/^ {0,3}\[([^\]^][^\]]*)\]:[ \t]*\S+.*$/gm, (m) => m[1]);
  t = blank(t, /!\[[^\]]*\]\([^)]*\)|<\/?(?!https?:)[a-z][^>]*>/gi);
  for (const m of t.matchAll(/https?:\/\/[^\s<>\uE000]+/g)) add(m.index, m[0]);
  return out.sort((a, b) => a[0] - b[0]).map((o) => o[1]);
}

// A URL alone in backticks cannot be clicked, so it may be a link that was lost on the way to "no blue
// text". Fine when a link in the README leads to the same address.
function codeUrls(text, file) {
  const t = text.replace(/<!--[\s\S]*?-->/g, (m) => m.replace(/[^\n]/g, " "));
  const same = (u) => u.replace(/&amp;/g, "&").replace(/\/$/, "");
  const linked = new Set([...t.matchAll(/<a\b[^>]*\bhref="([^"]+)"/gi)].map((m) => same(m[1])));
  const out = [];
  for (const m of t.matchAll(/(`+)(?!`)([\s\S]*?[^`])\1(?!`)/g)) {
    const url = m[2].trim();
    if (/^https?:\/\/\S+$/.test(url) && !/\n/.test(m[2]) && !linked.has(same(url)))
      out.push(`${file}:${t.slice(0, m.index).split("\n").length} URL as code "${url.slice(0, 60)}" cannot be clicked (config textLinks is false: if it was a link, draw it as a linked figure)`);
  }
  return out;
}

// In-page links (#anchor) whose target is neither an explicit id nor the automatic anchor of a text
// heading. GitHub makes a heading's anchor from its text (lower case, punctuation removed, spaces as
// "-", "-1", "-2" for repeats). A space between an image and the text counts: "## <img …> Install" is
// #-install. A heading that is only an image gets an empty name, so it needs an
// <a id>. Only warns: the rendered page is the final word.
function slug(t) {
  return t.replace(/^[\r\n]+|[\r\n]+$|&nbsp;/g, "").toLowerCase().replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, "").replace(/\s/g, "-");
}
function brokenAnchors(text, file) {
  const targets = new Set();
  for (const m of text.matchAll(/\b(?:id|name)="([^"]+)"/g)) targets.add(m[1].replace(/^user-content-/, ""));
  const seen = new Map();
  const headings = [...text.matchAll(/^\s*#{1,6}\s+(.*)$/gm)].map((m) => m[1].replace(/\s#+\s*$/, "")).concat([...text.matchAll(/<h[1-6]\b[^>]*>([\s\S]*?)<\/h[1-6]>/gi)].map((m) => m[1]));
  for (const h of headings) {
    const plain = h.replace(/<picture\b[\s\S]*?<\/picture>/g, "").replace(/<[^>]+>/g, "").replace(/!?\[([^\]]*)\]\([^)]*\)/g, "$1").replace(/[`*_]/g, "");
    const base = slug(plain);
    const n = seen.get(base) ?? 0;
    seen.set(base, n + 1);
    if (/[^-]/.test(base)) targets.add(n ? `${base}-${n}` : base);
  }
  const out = [];
  const links = [...text.matchAll(/href="#([^"]+)"/g), ...text.matchAll(/\]\(#([^)\s]+)\)/g)];
  for (const m of links) {
    let id = m[1];
    try { id = decodeURIComponent(id); } catch {}
    if (targets.has(id) || targets.has(id.toLowerCase())) continue;
    const near = [`-${id}`, `${id}-`, `-${id}-`].find((x) => targets.has(x.toLowerCase()));
    out.push(`${file}:${text.slice(0, m.index).split("\n").length} link to #${m[1]} has no matching <a id> or text heading` +
      (near ? ` (the space beside the heading's image makes it #${near.toLowerCase()}: link to that, or add <a id="${id}"></a> to the heading)` : ""));
  }
  return [...new Set(out)];
}

// Files in the figure folder that no Markdown or HTML file in the repository mentions. Generators
// often keep source images (a backdrop a recording is baked into) there on purpose, so this only
// warns; list such files in config "keep" (substrings of their paths) to silence it.
function walk(dir, out = []) {
  if (!existsSync(dir)) return out;
  for (const e of readdirSync(dir, { withFileTypes: true })) {
    if (e.name === ".git" || e.name === "node_modules") continue;
    const p = join(dir, e.name);
    if (e.isDirectory()) walk(p, out);
    else out.push(p);
  }
  return out;
}
function unusedAssets() {
  const docs = walk(cfg.root).filter((f) => /\.(md|markdown|html)$/i.test(f));
  const text = docs.map((f) => readFileSync(f, "utf8")).join("\n");
  const keep = cfg.keep || [];
  const hide = join(cfg.root, cfg.hide);
  // A file counts as used when its name appears after "/", a quote, "(" or whitespace.
  const mentioned = (name) => ["/", '"', "'", "(", " ", "\n", "`"].some((c) => text.includes(c + name));
  return walk(join(cfg.root, cfg.assets))
    .filter((f) => /\.(svg|webp|png|jpe?g|gif|avif)$/i.test(f) && f !== hide)
    .map((f) => relative(cfg.root, f).split("\\").join("/"))
    .filter((r) => !keep.some((k) => r.includes(k)))
    .filter((r) => !mentioned(r.split("/").pop()));
}

// ---- commands ------------------------------------------------------------------------------

if (cmd === "tiers") {
  const bands = tierBands(cfg.tiers, cfg.pageSpec);
  console.log(`page=${typeof cfg.page === "string" ? cfg.page : "custom"} scrollbar=${cfg.scrollbar}px column cap=${cfg.pageSpec.cap}px`);
  const views = tierViewports(cfg);
  bands.forEach((t, i) => {
    const iv = views[i];
    // Real column range this version meets: with the scrollbar (desktop) and without (phones, macOS).
    const cols = [];
    for (const [a, b] of iv)
      for (let v = Math.max(a, cfg.minViewport); v <= Math.min(b, 2560); v++)
        for (const sb of scrollbarsAt(v, cfg)) cols.push(columnWidth(v, cfg.pageSpec, sb));
    const lo = Math.min(...cols);
    const hi = Math.max(...cols);
    console.log(
      `${t.id.padEnd(8)} drawn ${String(t.drawn).padStart(3)}px  column ${lo}-${hi}px  scale ${(lo / t.drawn).toFixed(2)}-${(hi / t.drawn).toFixed(2)}  smallest text ${(Math.ceil((12.5 / (lo / t.drawn)) * 2) / 2).toFixed(1)}px  viewport ${iv.map(([a, b]) => `${a}-${b >= INF ? "" : b}`).join(", ")}`,
    );
  });
  console.log(`(column/scale counted from ${cfg.minViewport}px viewports up; desktop scrollbar from ${cfg.scrollbarFrom}px)`);
  console.log(`(smallest text: the size to draw at, in drawn px, so text never renders below 12.5px in that tier)`);
} else if (cmd === "build") {
  const [name, ...kv] = rest;
  console.log(buildFigure(name, parseOpts(kv.join(" "))));
} else if (cmd === "rebuild") {
  // Every file is worked out before the first one is written, so that an error leaves all of them as they were.
  const done = (rest.length ? rest : [cfg.readme]).map((f) => {
    const t = readFileSync(join(cfg.root, f), "utf8");
    const found = regions(t, f).length;
    const notes = [];
    return { f, t, found, notes, n: rebuildText(t, f, notes) };
  });
  for (const { f, t, n, found, notes } of done) {
    if (n !== t) writeFileSync(join(cfg.root, f), n);
    for (const l of notes) console.log(l);
    console.log(`${f}: ${!found ? "no <!-- draw-readme:NAME --> region to fill" : n === t ? "up to date" : "rebuilt"}`);
  }
} else if (cmd === "check") {
  let failed = false;
  for (const f of rest.length ? rest : [cfg.readme]) {
    const r = check(f);
    for (const w of r.warns) console.log(`warn  ${w}`);
    for (const e of r.errors) console.log(`error ${e}`);
    console.log(`${f}: ${r.count} <picture>, ${r.plain ? `${r.plain} other image(s), ` : ""}${r.errors.length} error(s), ${r.warns.length} warning(s)`);
    failed ||= r.errors.length > 0;
  }
  const unused = unusedAssets();
  if (unused.length) {
    const more = unused.length > 20 ? `\n  ... and ${unused.length - 20} more` : "";
    const shown = unused.slice(0, 20).map((u) => `  ${u}`).join("\n");
    console.log(`warn  ${unused.length} file(s) in ${cfg.assets} are not mentioned in any .md or .html file:`);
    console.log(`${shown}${more}`);
    console.log(`      (remove them, or list them in config "keep" if a generator uses them)`);
  }
  process.exit(failed ? 1 : 0);
} else if (cmd === "weight") {
  // Browsers fetch the <img> or <source> that matches, each file once; GitHub sends SVG gzipped.
  for (const f of rest.length ? rest : [cfg.readme]) {
    const dir = dirname(join(cfg.root, f));
    const pics = parseImages(blankFences(readFileSync(join(cfg.root, f), "utf8")));
    for (const v of [390, 768, 1280]) {
      for (const theme of ["light", "dark"]) {
        const got = new Map();
        for (const p of pics) {
          const hit = p.sources.find((s) => {
            const scheme = s.media.match(/prefers-color-scheme:\s*(\w+)/)?.[1];
            return (!scheme || scheme === theme) && (!s.media || matches(s.media, v));
          });
          const path = localFile(cfg.root, dir, hit?.srcset ?? p.src);
          if (!path || got.has(path) || !existsSync(path)) continue;
          const u = path.split("\\").join("/");
          const buf = readFileSync(path);
          got.set(path, { u, raw: buf.length, sent: u.endsWith(".svg") ? gzipSync(buf).length : buf.length });
        }
        const list = [...got.values()].sort((x, y) => y.sent - x.sent);
        const kb = (k) => Math.round(list.reduce((n, x) => n + x[k], 0) / 1024);
        console.log(`${f} at ${v}px ${theme}: ${list.length} files, ${kb("raw")} KB, about ${kb("sent")} KB sent; largest ${list.slice(0, 3).map((x) => `${posix.basename(x.u)} ${Math.round(x.sent / 1024)} KB`).join(", ")}`);
      }
    }
  }
} else {
  const lines = readFileSync(new URL(import.meta.url), "utf8").split(/\r?\n/).slice(1);
  console.log(lines.slice(0, lines.findIndex((l) => !l.startsWith("//"))).map((l) => l.replace(/^\/\/ ?/, "")).join("\n"));
}
