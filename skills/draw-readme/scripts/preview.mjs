#!/usr/bin/env node
// Screenshot the README as github.com shows it, at many widths, in light and dark, and check
// what actually rendered.
//
//   node preview.mjs --local [README.md]        # your working copy, before pushing
//   node preview.mjs --url https://github.com/<owner>/<repo>[/tree/<branch>]   # what is on GitHub
//   options:
//     --widths 360,390,768,1280 | all   viewport widths (default: a representative set; all = every
//                                       common width and both sides of every tier boundary)
//     --themes light,dark               also: dimmed (GitHub's "dark dimmed")
//     --out <dir>  (default readme-shots)
//     --wait 1.5   seconds to wait before the shot      --height 900   viewport height
//     --scale 1    device pixel ratio of the shots (2 for sharp screenshots to publish)
//     --clip 0,1400  only this vertical range of the README column (px from its top)
//     --reduced-motion                  emulate "reduce motion" (pages and SVG animations)
//     --host <github url>               page to borrow GitHub's layout from in --local mode
//                                       (default: a repo page, or a profile page if page=profile)
//
// --local renders the Markdown with GitHub's own API (through `gh` when it is logged in, or else signed
// out, up to 60 times an hour), swaps local images for data: URLs, and puts the result into the README column of a real
// github.com page. Then the layout, CSS and sanitizing are GitHub's own.
// Each shot is checked for: images that failed to load, two versions of one figure visible at
// once, and figures wider than the column. Results go to <out>/report.json and the console.
// Look at the PNGs yourself as well: no automatic check sees an awkward line break or overlap.

import { execFileSync } from "node:child_process";
import { existsSync, mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join, resolve } from "node:path";
import { args, chromium } from "./lib/browser.mjs";
import { checkWidths, loadConfig } from "./lib/config.mjs";
import { localFile } from "./lib/media.mjs";

const a = args({ flags: ["reduced-motion", "local"], defaults: { themes: "light,dark", wait: "1.5", height: "900", scale: "1", out: "readme-shots" } });
const cfg = loadConfig(a.root ?? process.cwd(), a.config ?? "draw-readme.config.json");
const widths =
  a.widths === "all"
    ? checkWidths(cfg)
    : (a.widths ?? "360,390,430,600,768,820,1024,1180,1280,1440,1920").split(",").map(Number);
const themes = a.themes.split(",");
const out = resolve(cfg.root, a.out);
const reduced = !!a["reduced-motion"];
const clip = a.clip?.split(",").map(Number);
mkdirSync(out, { recursive: true });

let html = null;
// GitHub's Markdown API, through `gh`. Without gh, or signed out of it, the API still answers, up to 60
// times an hour for each network address.
async function markdown(body) {
  const input = JSON.stringify(body);
  try {
    return execFileSync("gh", ["api", "markdown", "--input", "-"], { input, encoding: "utf8", maxBuffer: 256 * 1024 * 1024, stdio: ["pipe", "pipe", "pipe"] });
  } catch (e) {
    const why = e.code === "ENOENT" ? "GitHub CLI (gh) is not installed" : String(e.stderr || e.message).trim().split("\n")[0];
    console.error(`note  gh did not answer (${why}); using the API without signing in`);
  }
  try {
    const r = await fetch("https://api.github.com/markdown", { method: "POST", headers: { "Content-Type": "application/json", "User-Agent": "draw-readme" }, body: input });
    if (r.ok) return await r.text();
    console.error(`error: GitHub's Markdown API answered ${r.status}. Install gh and run \`gh auth login\`, then try again.`);
  } catch (e) {
    console.error(`error: GitHub's Markdown API cannot be reached (${e.cause?.code ?? e.message}). --local needs the network.`);
  }
  process.exit(2);
}

let target = a.url;
if (a.local || !a.url) {
  const file = a._[0] ?? cfg.readme;
  const path = join(cfg.root, file);
  let context = a.context;
  if (!context) {
    try {
      const remote = execFileSync("git", ["-C", cfg.root, "remote", "get-url", "origin"], { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
      context = remote.match(/github\.com[:/](.+?)(\.git)?$/)?.[1];
    } catch {}
  }
  // mode=markdown renders as a README does (mode=gfm renders as a comment, with hard line breaks).
  if (!existsSync(path)) { console.error(`error: no such file: ${path}`); process.exit(2); }
  html = await markdown({ mode: "markdown", text: readFileSync(path, "utf8"), ...(context && { context }) });
  // The API wraps each image in a link, also inside <picture>. The README page on github.com does
  // not, and an <img> that is not a direct child of <picture> ignores its <source>s, so every
  // figure would show its light, widest version. Unwrap them as the page does.
  // For a <picture> that is itself inside a link it moves the <img> out, behind the link: put it back.
  html = html.replace(/<\/picture><\/themed-picture>\s*<\/a>\s*<a target="_blank"[^>]*>\s*(<img\b[^>]*>)\s*<\/a>/g, "$1</picture></themed-picture></a>");
  html = html.replace(/<picture>[\s\S]*?<\/picture>/g, (pic) => pic.replace(/<a\b[^>]*>\s*(<img\b[^>]*>)\s*<\/a>/g, "$1"));
  // mode=markdown leaves alerts (> [!NOTE]) as a plain quote with the marker as text; the README
  // page draws them. Take GitHub's own title markup from mode=gfm and build the same box.
  const ALERT = /<blockquote>\s*<p>\[!(NOTE|TIP|IMPORTANT|WARNING|CAUTION)\][ \t]*(?:\n|<\/p>)([\s\S]*?)<\/blockquote>/gi;
  const kinds = [...new Set([...html.matchAll(ALERT)].map((m) => m[1].toUpperCase()))];
  if (kinds.length) {
    const gfm = await markdown({ mode: "gfm", text: kinds.map((k) => "> [!" + k + "]\n> x").join("\n\n") });
    const titles = [...gfm.matchAll(/<p class="markdown-alert-title">[\s\S]*?<\/p>/g)].map((m) => m[0]);
    html = html.replace(ALERT, (all, kind, body) => {
      const title = titles[kinds.indexOf(kind.toUpperCase())];
      if (!title) return all;
      const rest = /^\s*<|^\s*$/.test(body) && all.includes("]</p>") ? body : "<p>" + body;
      return '<div class="markdown-alert markdown-alert-' + kind.toLowerCase() + '">' + title + rest + "</div>";
    });
  }
  const base = dirname(path);
  const cache = new Map();
  const types = { svg: "image/svg+xml", webp: "image/webp", png: "image/png", jpg: "image/jpeg", jpeg: "image/jpeg", gif: "image/gif" };
  html = html.replace(/(src|srcset)="([^"]+)"/g, (all, attr, url) => {
    if (/^(https?:|data:|#)/.test(url)) return all;
    const p = localFile(cfg.root, base, url);
    if (!p || !existsSync(p)) return all;
    if (!cache.has(p)) cache.set(p, `data:${types[p.split(".").pop().toLowerCase()] ?? "application/octet-stream"};base64,${readFileSync(p).toString("base64")}`);
    // Keep the original path so the double-version check can still name the figure.
    return `${attr}="${cache.get(p)}" data-dr-${attr}="${url}"`;
  });
  // Borrow a public page that already shows a Markdown README of the same page type. The layout is
  // the same for every repository, so a repository page defaults to a known public one: the
  // project's own page fails while it is private, empty or has no README yet (the browser here is
  // signed out).
  const owner = context?.split("/")[0];
  target = a.host ?? (cfg.page === "profile" ? owner && `https://github.com/${owner}` : "https://github.com/octocat/Spoon-Knife");
  if (!target) {
    console.error("--host is needed: a public github.com page that already shows a Markdown README of this page type");
    process.exit(1);
  }
}

const suffixes = cfg.tiers.flatMap((t) => [t.suffix, ...(t.aliases || [])]).filter(Boolean);
const browser = await (await chromium()).launch(reduced ? { args: ["--force-prefers-reduced-motion"] } : {});
const report = [];
{
  const ctx = await browser.newContext();
  const page = await ctx.newPage();
  const ok = await page.goto(target, { waitUntil: "load", timeout: 90000 }).then(() => page.waitForSelector("article.markdown-body", { timeout: 30000 })).then(() => true, () => false);
  await ctx.close();
  if (!ok) {
    await browser.close();
    console.error(`${target} shows no README to a signed-out browser (private, empty, or no README yet).` +
      (html !== null ? " Pass --host with a public page of the same type (a repository page or a profile page with a README)." : " --url needs a public page; use --local instead."));
    process.exit(2);
  }
}
try {
  for (const theme of themes) {
    for (const w of widths) {
      const ctx = await browser.newContext({
        viewport: { width: w, height: Number(a.height) },
        deviceScaleFactor: Number(a.scale),
        colorScheme: theme === "dimmed" ? "dark" : theme,
        reducedMotion: reduced ? "reduce" : "no-preference",
      });
      try {
      const page = await ctx.newPage();
      await page.goto(target, { waitUntil: "load", timeout: 90000 });
      await page.waitForSelector("article.markdown-body", { timeout: 30000 });
      if (theme === "dimmed") {
        // A signed-out page names the dimmed stylesheet without loading it: load it and switch.
        const ok = await page.evaluate(async () => {
          const link = document.querySelector('link[data-href*="/dark_dimmed-"]');
          if (!link) return false;
          await new Promise((res, rej) => { link.onload = res; link.onerror = rej; link.rel = "stylesheet"; link.href = link.dataset.href; });
          document.documentElement.setAttribute("data-dark-theme", "dark_dimmed");
          return true;
        }).catch(() => false);
        if (!ok) throw new Error("GitHub's dark dimmed stylesheet was not found on this page");
      }
      // GitHub's page may re-render its README after load and overwrite the injected one, so put a
      // hidden sentinel inside the injected HTML and inject again until it survives the waits.
      const sel = html !== null ? "article.markdown-body:has(> [data-dr-sentinel])" : "article.markdown-body";
      const inject = () => page.evaluate((h) => {
        const article = document.querySelector("article.markdown-body");
        article.innerHTML = h;
        // An attribute, not an extra element: GitHub drops the top margin of the first child.
        (article.firstElementChild ?? article.appendChild(document.createElement("span"))).setAttribute("data-dr-sentinel", "");
      }, html);
      const settle = async () => {
        await page.waitForFunction((s) => [...document.querySelectorAll(s + " img")].every((i) => i.complete), sel, { timeout: 60000 }).catch(() => {});
        await page.waitForTimeout(Number(a.wait) * 1000);
      };
      let lost = false;
      if (html !== null) {
        lost = true;
        for (let attempt = 0; attempt < 4 && lost; attempt++) {
          await inject();
          await settle();
          lost = !(await page.$(sel));
        }
      } else await settle();
      if (lost) {
        report.push({ theme, width: w, column: 0, images: 0, visible: 0, issues: [{ type: "injection-lost", src: "GitHub re-rendered the page over the local README" }], file: null });
        console.log(`${theme} ${w}px  injection lost after 4 tries (no shot)`);
        continue;
      }
      const found = await page.evaluate(({ sufs, sel }) => {
        const art = document.querySelector(sel);
        const cw = art.getBoundingClientRect().width;
        const name = (src) => {
          let b = decodeURIComponent(src.split("?")[0].split("/").pop() || "").replace(/\.[a-z0-9]+$/i, "").replace(/-still(?=-|$)/, "").replace(/-(light|dark)(?=-|$)/, "");
          for (const s of [...sufs].sort((x, y) => y.length - x.length)) {
            const i = b.search(new RegExp(s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&") + "(?=-|$)"));
            if (i >= 0) return b.slice(0, i) + b.slice(i + s.length);
          }
          return b;
        };
        const issues = [];
        const imgs = [...art.querySelectorAll("img")];
        const shown = [];
        for (const img of imgs) {
          const r = img.getBoundingClientRect();
          const src = img.getAttribute("data-dr-src") || img.currentSrc || img.src;
          const isHide = r.width < 1 || r.height < 1;
          if (isHide) continue;
          const label = img.getAttribute("alt") || (img.getAttribute("src") || "").slice(0, 80);
          if (img.complete && img.naturalWidth === 0) issues.push({ type: "broken", src: label });
          if (r.width > cw + 1) issues.push({ type: "overflow", src: label, width: Math.round(r.width), column: Math.round(cw) });
          shown.push({ img, key: src.startsWith("data:") ? null : name(src), parent: img.closest("picture")?.parentElement });
        }
        // Two visible versions of one figure side by side = a gap in the media queries.
        for (let i = 1; i < shown.length; i++) {
          const p = shown[i - 1];
          const q = shown[i];
          if (p.key && p.key === q.key && p.parent === q.parent) {
            const pr = p.img.getBoundingClientRect();
            const qr = q.img.getBoundingClientRect();
            if (Math.abs(pr.top - qr.top) < 2 || Math.abs(pr.bottom - qr.top) < 2) issues.push({ type: "double", src: p.key });
          }
        }
        return { column: Math.round(cw), images: imgs.length, visible: shown.length, issues };
      }, { sufs: suffixes, sel });
      // Sticky bars (the README tab, the repository header) would cover the top of the README.
      await page.evaluate((s) => {
        const art = document.querySelector(s);
        for (const el of document.querySelectorAll("body *")) {
          if (art.contains(el) || el.contains(art)) continue;
          const pos = getComputedStyle(el).position;
          if (pos === "sticky" || pos === "fixed") el.style.visibility = "hidden";
        }
      }, sel);
      const art = page.locator(sel).first();
      const file = join(out, `${theme}-${String(w).padStart(4, "0")}.png`);
      if (clip) {
        const box = await art.boundingBox();
        await page.screenshot({ path: file, fullPage: true, clip: { x: box.x, y: box.y + clip[0], width: box.width, height: Math.min(clip[1] - clip[0], box.height - clip[0]) } });
      } else await art.screenshot({ path: file });
      report.push({ theme, width: w, ...found, file });
      const flag = found.issues.length ? `  ${found.issues.length} issue(s): ${found.issues.map((i) => `${i.type} ${i.src}`).slice(0, 4).join("; ")}` : "";
      console.log(`${theme} ${w}px  column ${found.column}px  visible ${found.visible}/${found.images}${flag}`);
      } catch (e) {
        report.push({ theme, width: w, column: 0, images: 0, visible: 0, issues: [{ type: "error", src: String(e.message).split("\n")[0] }], file: null });
        console.log(`${theme} ${w}px  failed: ${String(e.message).split("\n")[0]}`);
      } finally {
        await ctx.close();
      }
    }
  }
} finally {
  await browser.close();
}
writeFileSync(join(out, "report.json"), JSON.stringify(report, null, 2));
writeFileSync(
  join(out, "index.html"),
  `<!doctype html><meta charset="utf-8"><title>README shots</title><body style="margin:0;background:#888;font:12px sans-serif">` +
    themes
      .map((t) => `<div style="display:flex;gap:12px;align-items:flex-start;padding:12px;overflow:auto">${report.filter((r) => r.theme === t && r.file).map((r) => `<figure style="margin:0"><figcaption>${t} ${r.width}px</figcaption><img src="${r.file.split(/[\\/]/).pop()}" style="width:${Math.min(r.column, 420)}px"></figure>`).join("")}</div>`)
      .join("") +
    "</body>",
);
const total = report.reduce((n, r) => n + r.issues.length, 0);
console.log(`${report.length} shot(s) in ${out} (index.html, report.json); ${total} issue(s)`);
process.exit(total ? 1 : 0);
