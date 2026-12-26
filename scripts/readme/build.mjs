// Figures for this repository's README (README.md and README.ja.md), made with the
// github-readme-svg skill. Run: node scripts/readme/build.mjs, then
// node skills/github-readme-svg/scripts/picture.mjs rebuild README.md README.ja.md
//
// Concept: a design proof under correction. The page first looks like plain GitHub Markdown;
// then red proofreader's marks appear and the title is re-set round after round - the skill's
// way of working (rounds with the user) shown on its own README. Design notes:
// docs/readme-design.md.
import { readFileSync, writeFileSync, mkdirSync, readdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const root = join(dirname(fileURLToPath(import.meta.url)), "../..");
const src = join(root, "scripts/readme/src");
const out = join(root, "assets/readme");
mkdirSync(out, { recursive: true });

const FONT = `-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif`;
const MONO = `ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace`;
// GitHub's own text colours for the disguised parts; one accent: the proofreader's red pencil.
const T = {
  light: { ink: "#1f2328", muted: "#59636e", rule: "#d1d9e0", red: "#d4371c", redSoft: "#d4371c22", page: "#ffffff", paper: "#f6f8fa" },
  dark: { ink: "#f0f6fc", muted: "#9198a1", rule: "#3d444d", red: "#ff7a5c", redSoft: "#ff7a5c26", page: "#0d1117", paper: "#151b23" },
};
// Column-width tiers (the skill's defaults) and the smallest text each may use (picture.mjs tiers).
const TIERS = [
  { id: "narrow", W: 324, min: 14 },
  { id: "compact", W: 460, min: 15 },
  { id: "mid", W: 620, min: 14 },
  { id: "", W: 838, min: 13 },
];
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const css = (extra = "") =>
  `<style>svg{font-family:${FONT}}.m{font-family:${MONO}}${extra}@media (prefers-reduced-motion: reduce){*{animation:none!important}.motion{display:none}}</style>`;
const svgOpen = (W, H, extra = "") => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${H}" viewBox="0 0 ${W} ${H}">${css(extra)}`;
const name = (base, tier, theme) => `${base}${tier.id ? "-" + tier.id : ""}-${theme}.svg`;
const save = (file, svg) => writeFileSync(join(out, file), svg.replace(/>\s+</g, "><"));
const img = (file) => `data:image/jpeg;base64,${readFileSync(join(src, file)).toString("base64")}`;
const pct = (t, loop) => ((t / loop) * 100).toFixed(2) + "%";

// Rough widths for line breaking, with slack (measured: 16px Latin about 7.3px a character in
// Segoe UI; Japanese 1em). Japanese strings carry their phrase breaks as "|" (BudouX-style).
const width = (s, size) => [...s].reduce((w, ch) => w + (/[\u3000-\u9fff\uff00-\uffef]/.test(ch) ? size : size * 0.5), 0);
function wrap(text, maxW, size) {
  const parts = text.includes("|") ? text.split("|") : text.split(/(?<= )/);
  const lines = [];
  let line = "";
  for (const p of parts) {
    if (line && width(line + p, size) > maxW) {
      lines.push(line.trimEnd());
      line = p.trimStart();
    } else line += p;
  }
  if (line) lines.push(line.trimEnd());
  return lines;
}
const textLines = (x, y, lines, size, lh, attrs) =>
  lines.map((l, i) => `<text x="${x}" y="${y + i * lh}" font-size="${size}" ${attrs}>${esc(l)}</text>`).join("");

// ---------------------------------------------------------------- title (h1, native disguise)
// The plain state is GitHub's own h1 (32px, weight 600). After 4 s a red pencil marks it up, and
// the title is re-set in three "rounds" of different styles before it settles back, approved.
const TITLE = "github-readme-svg";
const TITLE_W = { 32: 328, 26: 266 }; // measured in Chromium (Segoe UI)
function title(tier, theme) {
  const c = T[theme];
  const size = tier.W < 400 ? 26 : 32;
  const tw = TITLE_W[size];
  const H = size === 32 ? 48 : 40;
  const base = H - 10; // baseline
  const loop = 18;
  const show = (a, b) => `0%{opacity:0}${pct(a, loop)}{opacity:0}${pct(a + 0.15, loop)}{opacity:1}${pct(b, loop)}{opacity:1}${pct(b + 0.15, loop)}{opacity:0}100%{opacity:0}`;
  const plainKf = `0%{opacity:1}${pct(6, loop)}{opacity:1}${pct(6.15, loop)}{opacity:0}${pct(12.4, loop)}{opacity:0}${pct(12.55, loop)}{opacity:1}100%{opacity:1}`;
  const roundLabel = (r) => `<text x="${tw + 18}" y="${base - 2}" font-size="15" class="m" fill="${c.red}">R${r}</text>`;
  const note = tier.W >= 560;
  return `${svgOpen(tier.W, H, `
    .plain{animation:plain ${loop}s linear infinite 2s}@keyframes plain{${plainKf}}
    .mark{opacity:0;animation:mark ${loop}s linear infinite 2s}@keyframes mark{${show(2.2, 5.9)}}
    .pen{stroke-dasharray:${tw + 20};stroke-dashoffset:${tw + 20};animation:pen ${loop}s ease-out infinite 2s}@keyframes pen{0%,${pct(2.2, loop)}{stroke-dashoffset:${tw + 20}}${pct(3.0, loop)},100%{stroke-dashoffset:0}}
    .r1{opacity:0;animation:r1 ${loop}s linear infinite 2s}@keyframes r1{${show(6, 8)}}
    .r2{opacity:0;animation:r2 ${loop}s linear infinite 2s}@keyframes r2{${show(8.15, 10.15)}}
    .r3{opacity:0;animation:r3 ${loop}s linear infinite 2s}@keyframes r3{${show(10.3, 12.4)}}
    .ok{opacity:0;animation:ok ${loop}s linear infinite 2s}@keyframes ok{${show(12.55, 15.5)}}`)}
  <g class="plain"><text x="0" y="${base}" font-size="${size}" font-weight="600" fill="${c.ink}">${TITLE}</text></g>
  <g class="mark motion">
    <text x="0" y="${base}" font-size="${size}" font-weight="600" fill="${c.ink}">${TITLE}</text>
    <path class="pen" d="M-2 ${base + 6} C ${tw * 0.3} ${base + 3}, ${tw * 0.7} ${base + 9}, ${tw + 6} ${base + 4}" fill="none" stroke="${c.red}" stroke-width="2.2" stroke-linecap="round"/>
    ${note ? `<text x="${tw + 18}" y="${base - 2}" font-size="15" fill="${c.red}" font-style="italic">↖ make it look like the work</text>` : `<text x="${tw + 10}" y="${base - 2}" font-size="15" fill="${c.red}" font-style="italic">?</text>`}
  </g>
  <g class="r1 motion">
    <rect x="5" y="4" width="${tw + 12}" height="${H - 8}" fill="${c.ink}"/>
    <rect x="0" y="0" width="${tw + 12}" height="${H - 8}" fill="#ffd84d" stroke="${c.ink}" stroke-width="2"/>
    <text x="6" y="${H - 16}" font-size="${size - 4}" font-weight="800" fill="#111" textLength="${tw}" lengthAdjust="spacingAndGlyphs">${TITLE}</text>${roundLabel(1)}
  </g>
  <g class="r2 motion">
    <rect x="0" y="0" width="${tw + 12}" height="${H - 6}" fill="#0b1a0f"/>
    <text x="6" y="${H - 16}" font-size="${size - 6}" class="m" fill="#5cff8a" textLength="${tw - 14}" lengthAdjust="spacingAndGlyphs">${TITLE}</text>
    <rect x="${tw - 2}" y="${H - 30}" width="10" height="${size - 10}" fill="#5cff8a"/>${roundLabel(2)}
  </g>
  <g class="r3 motion">
    <rect x="0" y="2" width="8" height="${H - 8}" fill="${c.red}"/>
    <text x="16" y="${base}" font-size="${size}" font-weight="800" letter-spacing="-1" fill="${c.ink}" textLength="${tw - 8}" lengthAdjust="spacingAndGlyphs">${TITLE}</text>${roundLabel(3)}
  </g>
  <g class="ok motion">
    <text x="0" y="${base}" font-size="${size}" font-weight="600" fill="${c.ink}">${TITLE}</text>
    <g transform="translate(${tw + 18} ${base - 14})"><circle r="11" cx="8" cy="0" fill="none" stroke="${c.red}" stroke-width="2"/><path d="M3 0 l4 4 l7 -8" fill="none" stroke="${c.red}" stroke-width="2.2" stroke-linecap="round"/></g>
    ${note ? `<text x="${tw + 46}" y="${base - 8}" font-size="15" fill="${c.red}" font-style="italic">approved, round 3</text>` : ""}
  </g>
  </svg>`;
}

// ---------------------------------------------------------------- section headings (h2)
// GitHub's h2 (24px, weight 600) with a red crop mark: each section is a proof sheet.
const HEADS = {
  en: { before: "Every width and theme", gives: "What GitHub allows", rounds: "How a session goes", fixed: "Fixed, and yours", install: "Install", tools: "Bundled tools", contents: "Contents", license: "License" },
  ja: { before: "全部の幅、両方のテーマ", gives: "GitHub でできること", rounds: "作業の進み方", fixed: "決めることと任せること", install: "導入", tools: "同梱の道具", contents: "構成", license: "ライセンス" },
};
function head(text, theme) {
  const c = T[theme];
  // a drawn heading is one fluid version: it must fit the narrowest column (repository page, 294px)
  if (18 + width(text, 24) > 290) throw new Error(`heading too long for a phone column: ${text}`);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="36">${css()}
  <path d="M1 9 V1 H9 M1 34 V26" fill="none" stroke="${c.red}" stroke-width="1.6"/>
  <text x="18" y="28" font-size="24" font-weight="600" fill="${c.ink}">${esc(text)}</text></svg>`;
}

// ---------------------------------------------------------------- widths: one README at every width
// The author's GitHub profile README, shot on github.com (signed out) at four column widths, light
// and dark (scripts/readme/src/profile/). One frame steps from the widest version to the
// narrowest; at each width the other theme wipes across. Mid and wide figures keep the true
// relative widths; narrow figures show each version at the figure's width.
const SHOTS = [846, 618, 438, 308];
const TIER_OF = { 846: "wide", 618: "mid", 438: "narrow", 308: "xs" };
const SHOT_H = 440; // css px of each shot, from the top of the README
function widths(tier, theme) {
  const c = T[theme];
  const other = theme === "light" ? "dark" : "light";
  const W = tier.W, rel = W >= 555, fs = tier.min, bar = 28, top = 30 + bar, per = 4, loop = per * SHOTS.length;
  const sizes = SHOTS.map((col) => {
    const w = rel ? col * (W / 846) : W;
    // narrow figures: one frame height for all, each shot cropped from its top-left corner
    return { col, w, h: rel ? Math.round(SHOT_H * (w / col)) : Math.round(W * 0.85) };
  });
  const H = top + Math.max(...sizes.map((z) => z.h)) + 1;
  let kf = "", groups = "";
  sizes.forEach(({ col, w, h }, i) => {
    const t0 = (i * per) / loop * 100, t1 = ((i + 1) * per) / loop * 100;
    const w0 = ((i * per + 1.4) / loop) * 100, w1 = ((i * per + 2.2) / loop) * 100;
    // the first shot is there from time 0: browsers hold an off-screen image at its first frame
    kf += `@keyframes s${i}{${i ? `0%,${t0.toFixed(2)}%{opacity:0}${(t0 + 0.01).toFixed(2)}%` : "0%"},${(t1 - 0.01).toFixed(2)}%{opacity:1}${t1.toFixed(2)}%,100%{opacity:0}}`;
    kf += `@keyframes w${i}{0%,${w0.toFixed(2)}%{clip-path:inset(0 0 0 100%)}${w1.toFixed(2)}%,100%{clip-path:inset(0 0 0 0)}}`;
    const x = w.toFixed(1);
    const label = rel
      ? `<line x1="${x}" y1="${top - bar - 12}" x2="${x}" y2="${top + h}" stroke="${c.red}" stroke-width="1.5"/>
         <text class="m" x="${(w - 8).toFixed(1)}" y="${top - bar - 12}" text-anchor="end" font-size="${fs}" fill="${c.red}">${col}px · ${TIER_OF[col]}</text>`
      : `<line x1="0" y1="${top - bar - 8}" x2="${(W * col / 846).toFixed(1)}" y2="${top - bar - 8}" stroke="${c.red}" stroke-width="3"/>
         <text class="m" x="${W}" y="${top - bar - 14}" text-anchor="end" font-size="${fs}" fill="${c.red}">${col}px · ${TIER_OF[col]}</text>`;
    groups += `<g style="${i ? "opacity:0;" : ""}animation:s${i} ${loop}s step-end infinite">
      <image href="${img(`profile/${theme}-${col}.jpg`)}" x="0" y="${top}" width="${x}" height="${h}" preserveAspectRatio="xMinYMin slice"/>
      <image class="motion" href="${img(`profile/${other}-${col}.jpg`)}" x="0" y="${top}" width="${x}" height="${h}" preserveAspectRatio="xMinYMin slice" style="clip-path:inset(0 0 0 100%);animation:w${i} ${loop}s linear infinite"/>
      <rect x="0.5" y="${top - bar + 0.5}" width="${(w - 1).toFixed(1)}" height="${bar}" fill="${c.paper}" stroke="${c.rule}"/>
      <text class="m" x="10" y="${top - bar / 2 + fs * 0.35}" font-size="${fs}" fill="${c.muted}">github.com/Soki0909</text>
      <rect x="0.5" y="${top - bar + 0.5}" width="${(w - 1).toFixed(1)}" height="${h + bar - 1}" fill="none" stroke="${c.rule}"/>
      ${label}</g>`;
  });
  const ruler = rel
    ? `<line x1="0" y1="${top - bar - 4}" x2="${W}" y2="${top - bar - 4}" stroke="${c.rule}"/>` +
      SHOTS.map((col) => `<line x1="${(col * W / 846).toFixed(1)}" y1="${top - bar - 8}" x2="${(col * W / 846).toFixed(1)}" y2="${top - bar}" stroke="${c.muted}"/>`).join("")
    : `<line x1="0" y1="${top - bar - 8}" x2="${W}" y2="${top - bar - 8}" stroke="${c.rule}" stroke-width="3"/>`;
  return `${svgOpen(W, H, kf)}${ruler}${groups}</svg>`;
}
const WIDTHS_ALT = {
  en: "The author's GitHub profile README as github.com shows it at four column widths - 846, 618, 438 and 308 px - each in light and dark. The title, the links and the portfolio card are redrawn for each width rather than shrunk, and the works switch from two columns to one.",
  ja: "作者の GitHub プロフィールの README を、github.com の本文欄の幅 846、618、438、308px で、それぞれライトとダークで表示したもの。題名、リンク、ポートフォリオの案内は幅ごとに描き分けてあり、縮めてはいない。作品の欄は2列から1列に変わる。",
};

// ---------------------------------------------------------------- how a session goes (rounds)
const ROUNDS = {
  en: {
    steps: [
      ["Read", "text, code, screens"],
      ["Ask", "how far to draw"],
      ["Direction", "one image, your go-ahead"],
      ["Draw", "every width, both themes"],
      ["Check", "inside a github.com page"],
      ["Fix", "every fault that was found"],
    ],
    again: "until clean",
  },
  ja: {
    steps: [
      ["読む", "文章、|コード、|画面"],
      ["聞く", "どこまで|図にするか"],
      ["方向の確認", "一覧画像を|見せて|許可を取る"],
      ["描く", "全部の幅と|両テーマで"],
      ["確かめる", "GitHub の|ページに|はめ込んで"],
      ["直す", "見つけた|崩れを全部"],
    ],
    again: "整うまで",
  },
};
function rounds(lang, tier, theme) {
  const c = T[theme];
  const d = ROUNDS[lang];
  const fs = Math.max(tier.min, 15);
  const loop = 15;
  if (tier.W >= 555) {
    const n = 6, sw = tier.W / n;
    const lineY = 30;
    const stations = d.steps.map(([h, s], i) => {
      const x = i * sw;
      const lines = wrap(s, sw - 22, fs);
      return `<circle cx="${x + 6}" cy="${lineY}" r="5" fill="${i >= 3 ? c.red : "none"}" stroke="${i >= 3 ? c.red : c.ink}" stroke-width="1.5"/>
        <text x="${x + 16}" y="${lineY - 12}" font-size="14" class="m" fill="${c.muted}">${i + 1}</text>
        <text x="${x + 16}" y="${lineY + 30}" font-size="16" font-weight="600" fill="${c.ink}">${esc(h)}</text>
        ${textLines(x + 16, lineY + 30 + fs * 1.5, lines, fs, fs * 1.45, `fill="${c.muted}"`)}`;
    });
    const maxLines = Math.max(...d.steps.map(([, s]) => wrap(s, sw - 22, fs).length));
    const loopY = lineY + 30 + fs * 1.5 * maxLines + 26;
    const x3 = 3 * sw + 6, x6 = 5 * sw + 6;
    const H = loopY + 16;
    // the marker runs 4 -> 6 along the line, then back along the return path, three laps a loop
    const lap = loop / 3;
    const kf = [];
    for (let k = 0; k < 3; k++) {
      const t0 = k * lap;
      kf.push(`${pct(t0, loop)}{transform:translate(${x3}px,${lineY}px)}`);
      kf.push(`${pct(t0 + lap * 0.55, loop)}{transform:translate(${x6}px,${lineY}px)}`);
      kf.push(`${pct(t0 + lap * 0.65, loop)}{transform:translate(${x6}px,${loopY}px)}`);
      kf.push(`${pct(t0 + lap * 0.9, loop)}{transform:translate(${x3}px,${loopY}px)}`);
      kf.push(`${pct(t0 + lap - 0.01, loop)}{transform:translate(${x3}px,${lineY}px)}`);
    }
    // on the way back the marker is hidden where the label sits, so that it never covers a word
    const span = x6 - x3, gap0 = (span / 2 - 88) / span, gap1 = (span / 2 + 88) / span;
    const gapKf = [0, 1, 2].map((k) => {
      const at = (f, d) => pct(k * lap + lap * (0.65 + 0.25 * f) + d, loop);
      return `${at(gap0, 0)}{opacity:1}${at(gap0, 0.02)}{opacity:0}${at(gap1, 0)}{opacity:0}${at(gap1, 0.02)}{opacity:1}`;
    }).join("");
    const lapKf = (k) => `0%{opacity:0}${pct(k * lap, loop)}{opacity:0}${pct(k * lap + 0.05, loop)}{opacity:1}${pct((k + 1) * lap - 0.05, loop)}{opacity:1}${pct((k + 1) * lap, loop)}{opacity:0}100%{opacity:0}`;
    return `${svgOpen(tier.W, H, `
      .dot{animation:dot ${loop}s linear infinite 1s;transform:translate(${x3}px,${lineY}px)}@keyframes dot{${kf.join("")}100%{transform:translate(${x3}px,${lineY}px)}}
      .pt{animation:pt ${loop}s linear infinite 1s}@keyframes pt{0%{opacity:1}${gapKf}100%{opacity:1}}
      .l0{animation:l0 ${loop}s linear infinite 1s}@keyframes l0{${lapKf(0)}}
      .l1{opacity:0;animation:l1 ${loop}s linear infinite 1s}@keyframes l1{${lapKf(1)}}
      .l2{opacity:0;animation:l2 ${loop}s linear infinite 1s}@keyframes l2{${lapKf(2)}}`)}
    <path d="M11 ${lineY} H${sw + 1} M${sw + 11} ${lineY} H${2 * sw + 1} M${2 * sw + 11} ${lineY} H${x3}" stroke="${c.ink}" stroke-width="1.5"/>
    <path d="M${x3} ${lineY} H${x6} V${loopY} H${(x3 + x6) / 2 + 80} M${(x3 + x6) / 2 - 80} ${loopY} H${x3} V${lineY}" fill="none" stroke="${c.red}" stroke-width="1.5"/>
    <path d="M${x3 + 8} ${loopY - 5} l-8 5 l8 5" fill="none" stroke="${c.red}" stroke-width="1.5"/>
    <text x="${(x3 + x6) / 2 - 18}" y="${loopY + 5}" text-anchor="middle" font-size="15" fill="${c.red}">${esc(d.again)}</text>
    ${stations.join("")}
    <g class="motion"><g class="dot"><circle class="pt" r="7" fill="${c.red}"/></g></g>
    <g class="motion" transform="translate(${(x3 + x6) / 2 + 48} ${loopY + 5})" font-size="15">
      <g class="l0"><text class="m" fill="${c.red}">R1</text></g><g class="l1"><text class="m" fill="${c.red}">R2</text></g><g class="l2"><text class="m" fill="${c.red}">R3</text></g></g>
    </svg>`;
  }
  // vertical: stations down a rail, the loop as a bracket on the left from 6 back to 4
  const rowH = (s) => 26 + wrap(s, tier.W - 60, fs).length * fs * 1.45 + 10;
  let y = 8;
  const ys = [];
  const rows = d.steps.map(([h, s], i) => {
    ys.push(y + 12);
    const lines = wrap(s, tier.W - 60, fs);
    const r = `<circle cx="34" cy="${y + 12}" r="5" fill="${i >= 3 ? c.red : "none"}" stroke="${i >= 3 ? c.red : c.ink}" stroke-width="1.5"/>
      <text x="52" y="${y + 18}" font-size="16" font-weight="600" fill="${c.ink}">${esc(h)}</text>
      ${textLines(52, y + 18 + fs * 1.45, lines, fs, fs * 1.45, `fill="${c.muted}"`)}`;
    y += rowH(s);
    return r;
  });
  const H = y + 4;
  const y3 = ys[3], y6 = ys[5];
  const kf = [];
  const lap = loop / 3;
  for (let k = 0; k < 3; k++) {
    const t0 = k * lap;
    kf.push(`${pct(t0, loop)}{transform:translate(34px,${y3}px)}`, `${pct(t0 + lap * 0.55, loop)}{transform:translate(34px,${y6}px)}`, `${pct(t0 + lap * 0.65, loop)}{transform:translate(8px,${y6}px)}`, `${pct(t0 + lap * 0.9, loop)}{transform:translate(8px,${y3}px)}`, `${pct(t0 + lap - 0.01, loop)}{transform:translate(34px,${y3}px)}`);
  }
  return `${svgOpen(tier.W, H, `.dot{animation:dot ${loop}s linear infinite 1s;transform:translate(34px,${y3}px)}@keyframes dot{${kf.join("")}100%{transform:translate(34px,${y3}px)}}`)}
  <path d="M34 ${ys[0] + 5} V${ys[1] - 5} M34 ${ys[1] + 5} V${ys[2] - 5} M34 ${ys[2] + 5} V${y3}" stroke="${c.ink}" stroke-width="1.5"/>
  <path d="M34 ${y3} V${y6} H8 V${y3} Z" fill="none" stroke="${c.red}" stroke-width="1.5"/>
  ${rows.join("")}
  <g class="motion"><g class="dot"><circle r="6" fill="${c.red}"/></g></g>
  </svg>`;
}

// ---------------------------------------------------------------- write everything
const config = { figures: {} };
for (const theme of ["light", "dark"]) {
  for (const tier of TIERS) {
    save(name("title", tier, theme), title(tier, theme));
    save(name("widths", tier, theme), widths(tier, theme));
    for (const lang of ["en", "ja"]) {
      const p = lang === "en" ? "" : "ja-";
      save(name(`${p}rounds`, tier, theme), rounds(lang, tier, theme));
    }
  }
  for (const lang of ["en", "ja"])
    for (const [k, v] of Object.entries(HEADS[lang])) save(`${lang === "en" ? "" : "ja-"}h-${k}-${theme}.svg`, head(v, theme));
}
const F = config.figures;
F.title = { alt: "github-readme-svg", native: true };
for (const lang of ["en", "ja"]) {
  const p = lang === "en" ? "" : "ja-";
  for (const [k, v] of Object.entries(HEADS[lang])) F[`${p}h-${k}`] = { alt: v, native: true };
  F[`${p}widths`] = lang === "en" ? { alt: WIDTHS_ALT.en } : { files: "widths", alt: WIDTHS_ALT.ja };
  F[`${p}rounds`] = { alt: ROUNDS[lang].steps.map(([h, s], i) => `${i + 1}. ${h} (${s.replace(/\|/g, "")})`).join(", ") + (lang === "en" ? ". Steps 4 to 6 repeat until the README is clean." : "。4〜6 をきれいになるまで繰り返す。") };
}
writeFileSync(join(root, "github-readme-svg.config.json"), JSON.stringify(config, null, 2) + "\n");
console.log(`wrote ${readdirSync(out).length} files`);
