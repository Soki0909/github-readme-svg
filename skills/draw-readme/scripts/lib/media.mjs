// Small helpers for reading the images in a Markdown file.

import { existsSync } from "node:fs";
import { join } from "node:path";

/** Evaluate the media queries draw-readme writes (min/max-width, reduced motion, color scheme). */
export function matches(media, v, reduce = false) {
  return media.split(",").some((q) => {
    q = q.trim();
    if (q === "all") return true;
    return [...q.matchAll(/\(([^)]+)\)/g)].every(([, c]) => {
      const [k, val] = c.split(":").map((x) => x.trim());
      if (k === "min-width") return v >= parseFloat(val);
      if (k === "max-width") return v <= parseFloat(val);
      if (k === "prefers-reduced-motion") return reduce ? val === "reduce" : val === "no-preference";
      if (k === "prefers-color-scheme") return true;
      return false;
    });
  });
}

/** Blank out fenced code blocks and inline code spans (these with `fill`), keeping offsets and line numbers. */
export function blankFences(text, fill = " ") {
  let fence = null;
  return text
    .split("\n")
    .map((l) => {
      const m = l.match(/^[ \t]*(`{3,}|~{3,})/);
      if (fence) {
        if (m && m[1][0] === fence[0] && m[1].length >= fence.length) fence = null;
        return " ".repeat(l.length);
      }
      if (m) {
        fence = m[1];
        return " ".repeat(l.length);
      }
      // inline code spans (`<picture>` in a sentence or table) are text, not markup
      return l.replace(/(`+)(?!`)(.+?)(?<!`)\1(?!`)/g, (m) => fill.repeat(m.length));
    })
    .join("\n");
}

/**
 * The SVG without its `<g data-screen="…">` groups: a page or app shown as a picture, like a screenshot.
 * Its text was checked where it comes from, and most of a scrolling page lies outside the figure.
 */
export function withoutScreens(svg) {
  for (;;) {
    const from = svg.search(/<g\b[^>]*\sdata-screen\b/);
    if (from < 0) return svg;
    let depth = 0;
    let to = svg.length;
    for (const m of svg.slice(from).matchAll(/<g\b[^>]*?(\/?)>|<\/g>/g)) {
      depth += m[0] === "</g>" ? -1 : m[1] ? 0 : 1;
      if (!depth) {
        to = from + m.index + m[0].length;
        break;
      }
    }
    svg = svg.slice(0, from) + svg.slice(to);
  }
}

/** Every <picture> in a Markdown text: its sources, img attributes and line. */
export function parsePictures(text) {
  return [...text.matchAll(/<picture\b[^>]*>([\s\S]*?)<\/picture>/g)].map((m) => {
    const inner = m[1];
    const sources = [...inner.matchAll(/<source\b([^>]*)>/g)].map((s) => ({
      media: s[1].match(/media="([^"]*)"/)?.[1] ?? "",
      srcset: s[1].match(/srcset="([^"]*)"/)?.[1] ?? "",
      zero: /width="0"/.test(s[1]),
    }));
    const img = inner.match(/<img\b([^>]*)>/)?.[1] ?? "";
    const at = (k) => img.match(new RegExp(`\\s${k}="([^"]*)"`))?.[1] ?? null;
    return {
      index: m.index,
      end: m.index + m[0].length,
      sources,
      src: at("src") ?? "",
      alt: at("alt"),
      width: at("width"),
      height: at("height"),
      line: text.slice(0, m.index).split("\n").length,
    };
  });
}

/** Images outside <picture>: <img>, ![alt](url) and ![alt][ref]. Same shape as parsePictures. */
export function parsePlainImages(text) {
  const blank = (s, re) => s.replace(re, (m) => m.replace(/[^\n]/g, " "));
  const t = blank(blank(text, /<!--[\s\S]*?-->/g), /<picture\b[^>]*>[\s\S]*?<\/picture>/g);
  const out = [];
  const add = (index, length, o) => out.push({ index, end: index + length, sources: [], width: null, height: null, line: text.slice(0, index).split("\n").length, ...o });
  for (const m of t.matchAll(/<img\b((?:"[^"]*"|'[^']*'|[^>"'])*)>/gi)) {
    const at = (k) => {
      const v = m[1].match(new RegExp(`(?:^|\\s)${k}\\s*=\\s*(?:"([^"]*)"|'([^']*)'|([^\\s"'>]+))`, "i"));
      return v ? (v[1] ?? v[2] ?? v[3]) : null;
    };
    add(m.index, m[0].length, { src: at("src") ?? "", alt: at("alt"), width: at("width"), height: at("height") });
  }
  const refs = new Map([...t.matchAll(/^ {0,3}\[([^\]]+)\]:[ \t]*<?([^\s>]+)>?/gm)].map((m) => [m[1].toLowerCase(), m[2]]));
  for (const m of t.matchAll(/!\[([^\]]*)\]\(\s*(?:<([^>]*)>|([^\s)]+))[^)]*\)/g)) add(m.index, m[0].length, { src: m[2] ?? m[3], alt: m[1] });
  for (const m of t.matchAll(/!\[([^\]]*)\]\[([^\]]*)\]/g)) {
    const src = refs.get((m[2] || m[1]).toLowerCase());
    if (src) add(m.index, m[0].length, { src, alt: m[1] });
  }
  return out.sort((x, y) => x.index - y.index);
}

/** Every image a reader can see, in <picture> or not. */
export const parseImages = (text) => [...parsePictures(text), ...parsePlainImages(text)];

export const isRemote = (url) => /^(https?:)?\/\//i.test(url);

/** The file an image URL stands for, or null. GitHub resolves a leading "/" from the repository root. */
export function localFile(root, dir, url) {
  if (!url || isRemote(url) || /^(data:|#)/.test(url)) return null;
  let u = url.split(/[?#]/)[0];
  try { u = decodeURI(u); } catch {}
  return u.startsWith("/") ? join(root, u) : join(dir, u);
}

/** Width in px at which an image of ownW x ownH shows in a column of width col. */
export function shownWidth(img, ownW, ownH, col) {
  if (img.width) return /%$/.test(img.width) ? (col * parseFloat(img.width)) / 100 : Math.min(parseFloat(img.width), col);
  if (img.height && ownW && ownH && !/%$/.test(img.height)) return Math.min((ownW * parseFloat(img.height)) / ownH, col);
  return Math.min(ownW, col);
}

/** The local SVG files of the images, each with the image it shows in, and what cannot be read here. */
export function svgImages(root, dir, images) {
  const list = [];
  const remote = new Set();
  const missing = new Set();
  for (const p of images)
    for (const src of [p.src, ...p.sources.filter((s) => !s.zero).map((s) => s.srcset)]) {
      if (isRemote(src)) remote.add(src);
      const path = localFile(root, dir, src);
      if (!path || !/\.svg$/i.test(path)) continue;
      if (existsSync(path)) list.push({ p, src, path });
      else missing.add(src);
    }
  return { list, remote: remote.size, missing: [...missing] };
}

/** What a text check did not see, for its summary: nothing may pass unnoticed. */
export function unseen({ noText, noSize = [], remote, missing }, verbose) {
  const out = [];
  if (noText.length) out.push(`note  ${noText.length} SVG(s) hold no <text>; lettering drawn as paths is not checked, so look at them${verbose ? `: ${noText.join(", ")}` : " (--verbose lists them)"}`);
  if (noSize.length) out.push(`note  no absolute font-size found, not checked: ${noSize.join(", ")}`);
  if (missing.length) out.push(`note  no such file, not checked: ${missing.join(", ")}`);
  if (remote) out.push(`note  ${remote} image(s) from other addresses not checked`);
  return out;
}

/** Is this picture hidden (swapped for the zero-size image) at viewport v? */
export function hiddenAt(pic, v, reduce = false) {
  return pic.sources.some((s) => s.zero && s.media && matches(s.media, v, reduce));
}
