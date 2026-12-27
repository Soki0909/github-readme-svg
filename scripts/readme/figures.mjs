// Every figure of the README as a function of (column width, dark, language). They all return a whole SVG.
import { readFileSync } from "node:fs";
import { GH, LOOKS, MONO, P, SYS, page, plant, r1, txt } from "./looks.mjs";
import { ACC, mark } from "./marks.mjs";
import { C } from "./content.mjs";
const src = new URL("./src/", import.meta.url);
const BREAKS = JSON.parse(readFileSync(new URL("breaks.json", src), "utf8"));
const esc = (s) => s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const B = 'font-weight="700"';

// ---------------------------------------------------------------- text
const wide = (c) => c.charCodeAt(0) > 0x2e80;
const latin = (c) => (/[ iljtfrI.,:;'()|!]/.test(c) ? 0.35 : /[mwMW@]/.test(c) ? 0.88 : /[A-Z<>]/.test(c) ? 0.68 : 0.56);
const width = (s, z, bold) => [...s].reduce((w, c) => w + (wide(c) ? z : z * (latin(c) + (bold ? 0.035 : 0))), 0);
// like fill(), but a very short last line is avoided by narrowing the lines when that adds none
function wrap(s, max, z, bold) {
  max *= [...s].some(wide) ? 0.95 : 0.98; // other machines have wider fonts
  const a = fill(s, max, z, bold);
  if (a.length < 2 || width(a.at(-1), z, bold) > max * 0.34) return a;
  for (let m = max - z / 2; m > max * 0.78; m -= z / 2) { const b = fill(s, m, z, bold); if (b.length > a.length) break; if (width(b.at(-1), z, bold) > max * 0.34) return b; }
  return a;
}
function fill(s, max, z, bold) {
  const parts = BREAKS[s] ?? s.split(/(?<= )/), out = [];
  let l = "";
  for (const p of parts) {
    if (l && width((l + p).trim(), z, bold) > max) (out.push(l.trim()), (l = p));
    else l += p;
    while (width(l.trim(), z, bold) > max && [...l].some(wide)) {
      let k = l.length;
      while (width(l.slice(0, k), z, bold) > max) k--;
      if (/^[、。）」・]/.test(l.slice(k))) k--;
      (out.push(l.slice(0, k).trim()), (l = l.slice(k)));
    }
  }
  if (l.trim()) out.push(l.trim());
  return out;
}
// a block of text with its top at y
function block(s, x, y, max, z, fill, bold = false, lh = 1.5, mid = false) {
  const ls = wrap(s, max, z, bold);
  return { h: ls.length * z * lh, n: ls.length, svg: ls.map((l, i) => txt(r1(x), r1(y + z * (lh / 2 + 0.36) + i * z * lh), z, esc(l), fill, (bold ? B : "") + (mid ? ' text-anchor="middle"' : ""))).join("") };
}
const svg = (W, H, body, css = "", defs = "") => `<svg xmlns="http://www.w3.org/2000/svg" width="${W}" height="${Math.ceil(H)}" viewBox="0 0 ${W} ${Math.ceil(H)}"><style>svg{font-family:${SYS}}.m{font-family:${MONO}}${css}@media (prefers-reduced-motion:reduce){*{animation:none!important}.motion{display:none}}</style>${defs ? `<defs>${defs}</defs>` : ""}${body}</svg>`;
const tiny = (W) => (W > 400 && W < 555 ? 15.5 : 14.5); // the compact version can show at 85%
const size = (W) => (W < 400 ? { b: 15, t: 17 } : W < 555 ? { b: 15.5, t: 18 } : { b: 15, t: 17 });
const pc = (t, L) => ((Math.max(0, Math.min(L, t)) / L) * 100).toFixed(2) + "%";
const arrow = (x, y, c, l = 20, w = 2.4) => `<path d="M${r1(x)} ${r1(y)}h${l}m-7 -6l7 6l-7 6" fill="none" stroke="${c}" stroke-width="${w}"/>`;
const bar = (x, y, w, h, f, r = 1) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${f}"/>`;

// ---------------------------------------------------------------- the sample README in quiet colours, for explanations
const PL = { stem: "#3d9a5f", leaf: "#3d9a5f", petal: "#e0705a", core: "#ffe2a0", soil: "#7a5238" };
const pot = (x, y, s, a, st = 2) => plant(x, y, s, st).map(([k, p]) => `<path d="${P(p)}" fill="${PL[k] ?? a}"/>`).join("");
const frame = (x, y, w, h, f, s, r = 6) => `<rect x="${r1(x)}" y="${r1(y)}" width="${r1(w)}" height="${r1(h)}" rx="${r}" fill="${f}" stroke="${s}" stroke-width="1.6"/>`;
// 120 x 150 at scale 1; parts say what is drawn and what is still Markdown
function sheet(x, y, s, o, a, g) {
  const T = g.ink, M = g.mu, soft = g.bg === "#0d1117" ? "#1c232d" : "#eef1f4";
  let b = frame(0, 0, 120, 150, g.bg, g.mu, 7);
  b += o.title ? `<path d="M1 34V8a7 7 0 0 1 7 -7h104a7 7 0 0 1 7 7v26z" fill="${soft}"/>${bar(10, 13, 48, 9, T)}${pot(98, 33, 0.26, a)}` : bar(10, 14, 44, 7, T) + bar(10, 29, 100, 1.4, g.ln);
  const h2 = (Y, w) => (o.heads ? bar(10, Y - 1, 9, 9, a, 2) + bar(23, Y, w, 7, T) : bar(10, Y, w, 6, T));
  b += h2(44, 34);
  b += o.figs ? [0, 1, 2].map((i) => `<rect x="${10 + i * 36}" y="57" width="28" height="27" rx="3" fill="${soft}"/>${pot(24 + i * 36, 81, 0.22, a, i)}${i < 2 ? `<path d="M${40 + i * 36} 70h4" stroke="${a}" stroke-width="2"/>` : ""}`).join("") : [0, 1, 2].map((i) => bar(10, 59 + i * 9, 4, 4, M) + bar(18, 59 + i * 9, [64, 80, 52][i], 4, M)).join("");
  b += h2(95, 44);
  b += o.all ? [0, 1].map((i) => `<rect x="${10 + i * 51}" y="108" width="47" height="16" rx="3" fill="${soft}"/>${bar(15 + i * 51, 114, 28, 4, T)}`).join("") + `<rect x="10" y="130" width="46" height="13" rx="6.5" fill="${a}"/>${arrow(27, 136.5, g.bg, 11, 1.8).replace("m-7 -6l7 6l-7 6", "m-4 -3.5l4 3.5l-4 3.5")}` : [0, 1].map((i) => bar(10, 109 + i * 9, [92, 74][i], 4, M)).join("") + bar(10, 132, 40, 4, g.ac);
  return `<g transform="translate(${r1(x)} ${r1(y)}) scale(${s})">${b}</g>`;
}

// ---------------------------------------------------------------- title: one README that changes clothes
export function title(W, d) {
  const g = GH(d), t = "github-readme-svg";
  const q = W > 700 ? { s: 1, z: 54, x: W - 480, y: 12, pw: 124, H: 340 } : W > 555 ? { s: 0.8, z: 37, x: W - 386, y: 12, pw: 101, H: 276 } : W > 400 ? { s: 0.95, z: 42, x: 1, y: 92, pw: 118, H: 416 } : { s: 0.67, z: 30, x: 1, y: 74, pw: 108, H: 380 };
  const side = W > 555, dw = 400 * q.s, dh = 26 + 274 * q.s, ps = q.pw / 124, ph = 248 * ps;
  const mx = W - q.pw - 7, my = side ? q.y + 66 * q.s : q.H - ph - 9;
  const hold = LOOKS.map((_, k) => (k ? 3.4 : 2.4)), mv = 0.7, at = [0];
  hold.forEach((h, k) => at.push(at[k] + h));
  const L = at.at(-1) + mv, seq = [...LOOKS, "plain"]; // the plain page comes back on top, so the loop has no jump
  let css = "", body = "";
  seq.forEach((w, k) => {
    const mvg = (far) => (k ? `class="${far > 200 ? "d" : "p"}${k}"` : "");
    if (k) for (const [n, far] of [["d", 404], ["p", 128]]) css += `.${n}${k}{${k === 1 ? "" : `visibility:hidden;transform:translateX(${far}px);`}animation:${n}${k} ${L.toFixed(1)}s cubic-bezier(.6,0,.2,1) infinite}@keyframes ${n}${k}{0%,${pc(at[k] - 0.01, L)}{visibility:hidden;transform:translateX(${far}px)}${pc(at[k], L)}{visibility:visible;transform:translateX(${far}px)}${pc(at[k] + mv, L)},100%{visibility:visible;transform:translateX(0)}}`;
    const kk = k % 6, id = `t${W}${d ? "d" : "l"}${k}`;
    body += `|<g ${mvg(400)}>${page(w, d, 400, 274, id + "a")}<path d="M-1 0V274" stroke="${g.ln}" stroke-width="1.5"/></g>|<g ${mvg(100)}>${page(w, d, 124, 248, id + "b")}<path d="M-1 0V248" stroke="${g.ln}" stroke-width="1.5"/></g>`;
  });
  const bits = body.split("|").slice(1), desk = bits.filter((_, i) => i % 2 === 0).join(""), phone = bits.filter((_, i) => i % 2).join("");
  const dx = side ? 7 : W > 400 ? 7 : 7, dy = side ? (W > 700 ? 234 : 190) : W > 400 ? 72 : 54;
  const dots = LOOKS.map((_, k) => {
    const on = k ? [at[k] + mv / 2, at[k + 1] + mv / 2] : null;
    css += k ? `.o${k}{opacity:${k === 1 ? 1 : 0};animation:o${k} ${L.toFixed(1)}s step-end infinite}@keyframes o${k}{0%{opacity:0}${pc(on[0], L)}{opacity:1}${pc(on[1], L)},100%{opacity:0}}` : `.o0{opacity:0;animation:o0 ${L.toFixed(1)}s step-end infinite}@keyframes o0{0%{opacity:1}${pc(at[1] + mv / 2, L)}{opacity:0}${pc(at[6] + mv / 2, L)},100%{opacity:1}}`;
    return `<circle cx="${dx + k * 18}" cy="${dy}" r="4.5" fill="none" stroke="${g.mu}" stroke-width="1.4"/><circle class="o${k}" cx="${dx + k * 18}" cy="${dy}" r="4.5" fill="${g.ink}"/>`;
  }).join("");
  const T = side ? txt(0, W > 700 ? 136 : 110, q.z, "github-", g.ink, B) + txt(0, W > 700 ? 198 : 154, q.z, "readme-svg", g.ink, B) : txt(0, W > 400 ? 44 : 32, q.z, t, g.ink, B);
  const id = `c${W}`, cl = `<clipPath id="${id}a"><path d="M${q.x} ${q.y + 26}h${dw}v${r1(dh - 36)}a10 10 0 0 1 -10 10h${-(dw - 20)}a10 10 0 0 1 -10 -10z"/></clipPath><clipPath id="${id}b"><rect x="${r1(mx)}" y="${r1(my)}" width="${q.pw}" height="${r1(ph)}" rx="14"/></clipPath>`;
  return svg(W, q.H, `${T}${dots}<rect x="${q.x}" y="${q.y}" width="${dw}" height="${r1(dh)}" rx="10" fill="${g.pa}"/><g clip-path="url(#${id}a)"><g transform="translate(${q.x} ${q.y + 26}) scale(${q.s})">${desk}</g></g>
  <rect x="${q.x}" y="${q.y}" width="${dw}" height="${r1(dh)}" rx="10" fill="none" stroke="${g.ln}" stroke-width="1.5"/>${[0, 1, 2].map((k) => `<circle cx="${q.x + 15 + k * 12}" cy="${q.y + 13}" r="3.4" fill="${g.ln}"/>`).join("")}
  <rect x="${r1(mx - 5)}" y="${r1(my - 5)}" width="${q.pw + 10}" height="${r1(ph + 10)}" rx="19" fill="${g.bg}"/><g clip-path="url(#${id}b)"><g transform="translate(${r1(mx)} ${r1(my)}) scale(${ps.toFixed(4)})">${phone}</g></g><rect x="${r1(mx - 1)}" y="${r1(my - 1)}" width="${q.pw + 2}" height="${r1(ph + 2)}" rx="15" fill="none" stroke="${g.mu}" stroke-width="2"/>`, css, cl);
}

// ---------------------------------------------------------------- headings and the table of contents
export function head(W, d, l, i, small) {
  const g = GH(d), k = small ? 0.72 : 1, z = small ? (W < 400 ? 20.5 : 23) : W < 400 ? 25 : 30, x = (W < 400 ? 90 : 98) * k, ls = wrap(C[l].heads[i], W - x, z, true), lh = z * 1.3, pad = small ? 8 : 14;
  const H = Math.max(pad + 60 * k, pad + 2 + ls.length * lh + 8), top = ls.length > 1 ? pad : pad + (56 * k - lh) / 2;
  return svg(W, H, `<g transform="translate(0 ${pad}) scale(${k})">${mark(i, d, 0, 0)}</g>${ls.map((s, n) => txt(x, r1(top + lh * (n + 0.5) + z * 0.36), z, esc(s), g.ink, B)).join("")}`);
}
export function toc(d, l, i) {
  const g = GH(d);
  return `<svg xmlns="http://www.w3.org/2000/svg" width="100%" height="46"><style>svg{font-family:${SYS}}</style><path d="M0 45.5H4000" stroke="${g.ln}"/><g transform="translate(0 9) scale(.5)">${mark(i, d, 0, 0)}</g>${txt(44, 27.5, 13.5, esc(C[l].toc[i]), g.ink, B)}</svg>`;
}
export function button(d, label) {
  const g = GH(d), w = Math.ceil(width(label, 15, true) + 66);
  return svg(w, 50, `<rect x="1" y="1" width="${w - 2}" height="40" rx="8" fill="${g.pa}" stroke="${g.mu}" stroke-width="1.6"/>${txt(16, 26.5, 15, esc(label), g.ink, B)}${arrow(w - 34, 21, g.ac, 17, 2.2).replace("m-7 -6l7 6l-7 6", "m-6 -5.5l6 5.5l-6 5.5")}`);
}

// ---------------------------------------------------------------- the author's Overview on a desktop and a phone, in light and dark
const jpg = (f) => `data:image/jpeg;base64,${readFileSync(new URL(`profile/${f}.jpg`, src)).toString("base64")}`;
const DOC = (x, y, c) => `<path d="M${x} ${y}h9l5 5v13h-14zM${x + 9} ${y}v5h5" fill="none" stroke="${c}" stroke-width="1.8" stroke-linejoin="round"/>`;
const sun = (x, y, c) => `<circle cx="${x}" cy="${y}" r="4" fill="${c}"/><path d="M${x} ${y - 8}v2.500M${x} ${y + 5.5}v2.500M${x - 8} ${y}h2.500M${x + 5.5} ${y}h2.500M${x - 5.7} ${y - 5.7}l1.700 1.700M${x + 4} ${y + 4}l1.700 1.700M${x - 5.7} ${y + 5.7}l1.700 -1.700M${x + 4} ${y - 4}l1.700 -1.700" stroke="${c}" stroke-width="1.8"/>`, moon = (x, y, c) => `<path d="M${x + 6} ${y + 2.5}a7 7 0 1 1 -7.500 -9.500a6 6 0 0 0 7.500 9.500z" fill="${c}"/>`;
export function widths(W, d, l) {
  const g = GH(d), side = W >= 555, b = size(W).b, fs = tiny(W), bar0 = 32, L = 10, D = C[l].direction, a = g.ac;
  // [file, shown px of the source, frame]: the whole column is always in the picture
  const pcW = side ? Math.round(W * 0.665) : W, phW = side ? W - pcW - (W > 700 ? 36 : 26) : Math.round(W * 0.64), pcH = Math.round((pcW * 460) / 1058), phH = Math.round((phW * 524) / 385);
  const top = side ? 28 : 82, px = side ? W - phW : (W - phW) / 2, py = side ? top : top + bar0 + pcH + 46;
  const screen = (t, dark, c, x, y, w, h, sw, sh, r) => { const k = GH(dark), id = `w${W}${c}${dark ? "d" : "l"}`, name = width("Soki0909 / README.md", fs, false) * 1.12 + 44 < w ? `<tspan fill="${k.mu}">Soki0909 / </tspan>README.md` : "README.md"; return `<clipPath id="${id}"><rect x="${r1(x)}" y="${y}" width="${w}" height="${h + bar0}" rx="${r}"/></clipPath><g clip-path="url(#${id})"><rect x="${r1(x)}" y="${y}" width="${w}" height="${h + bar0}" fill="${k.bg}"/><rect x="${r1(x)}" y="${y}" width="${w}" height="${bar0}" fill="${k.pa}"/><path d="M${r1(x)} ${y + bar0}h${w}" stroke="${k.ln}" stroke-width="1.5"/>${DOC(r1(x + 12), y + 7, k.mu)}<text class="m" x="${r1(x + 34)}" y="${y + 21}" font-size="${fs}" fill="${k.ink}">${name}</text><svg x="${r1(x + 9)}" y="${y + bar0 + 9}" width="${w - 18}" height="${r1(((w - 18) * sh) / sw)}" viewBox="0 0 ${sw} ${sh}"><image href="${jpg(`${t}-${c}`)}" width="${sw}" height="${c === 846 ? 550 : 550}"/></svg></g><rect x="${r1(x + 1)}" y="${y + 1}" width="${w - 2}" height="${h + bar0 - 2}" rx="${r - 1}" fill="none" stroke="${g.mu}" stroke-width="2"/>`; };
  const both = (dark) => { const t = dark ? "dark" : "light"; return screen(t, dark, 846, 0, top, pcW, pcH, 1058, 460, 8) + screen(t, dark, 308, px, py, phW, phH, 385, 524, 16); };
  const label = (x, y, s) => `<text x="${r1(x)}" y="${y}" font-size="${b}" ${B} text-anchor="middle" fill="${g.ink}">${s}</text>`;
  // which theme is showing
  const kw = Math.max(width(D[2], b, true), width(D[3], b, true)) + 42, tw = kw * 2 + 6, tx = ((side ? pcW : W) - tw) / 2, ty = side ? top + bar0 + pcH + (py + bar0 + phH - top - bar0 - pcH - 38) / 2 : 1;
  const X = (k) => r1(k * kw), toggle = `<g transform="translate(${r1(tx)} ${r1(ty)})"><rect width="${r1(tw)}" height="38" rx="19" fill="${g.pa}" stroke="${g.ln}" stroke-width="1.5"/><rect class="k" x="${r1(3 + X(d ? 1 : 0))}" y="3" width="${r1(kw)}" height="32" rx="16" fill="${g.bg}" stroke="${a}" stroke-width="2"/>${[0, 1].map((k) => `${(k ? moon : sun)(r1(3 + X(k) + 18), 19, g.ink)}<text x="${r1(3 + X(k) + 31)}" y="${r1(19 + b * 0.36)}" font-size="${b}" ${B} fill="${g.ink}">${D[2 + k]}</text>`).join("")}</g>`;
  const css = `.o{opacity:0;animation:o ${L}s ease-in-out infinite}@keyframes o{0%,42%{opacity:0}48%,92%{opacity:1}98%,100%{opacity:0}}.k{animation:k ${L}s ease-in-out infinite}@keyframes k{0%,42%{transform:none}48%,92%{transform:translateX(${(d ? -1 : 1) * r1(kw)}px)}98%,100%{transform:none}}`;
  return svg(W, py + bar0 + phH + 2, `${toggle}${label(side ? pcW / 2 : W / 2, top - 12, D[0])}${label(px + phW / 2, py - 12, D[1])}${both(d)}<g class="o motion">${both(!d)}</g>`, css);
}

// ---------------------------------------------------------------- two READMEs made with the skill, scrolling (parts: shoot-examples.mjs)
const EXAMPLES = [ // [file, name in the bar, where the page stops, in px of the column]
  ["utatane", "Utatane", [0, 712, 1390, 2955, 4190, 5305]],
  ["shortcut", "windows-shortcut-manager", [0, 212, 1500, 3490, 4125, 4985]],
];
// A figure of another README, put inside this one: its styles, ids and animation names must stay its own.
function inline(f, id) {
  const names = [...f.svg.matchAll(/@keyframes\s+([\w-]+)/g)].map((m) => m[1]), ids = [...f.svg.matchAll(/\sid="([^"]+)"/g)].map((m) => m[1]);
  const rename = (s) => s.replace(/(animation(?:-name)?\s*:)([^;}"]*)/g, (_, k, v) => k + v.replace(/(?<![\w.#-])[a-zA-Z_][\w-]*/g, (w) => (names.includes(w) ? `${id}-${w}` : w)));
  const scope = (css) => {
    let out = "", i = 0;
    while (i < css.length) {
      const open = css.indexOf("{", i);
      if (open < 0) break;
      let n = 1, j = open + 1;
      while (n && j < css.length) n += { "{": 1, "}": -1 }[css[j++]] ?? 0;
      const sel = css.slice(i, open).trim(), body = css.slice(open + 1, j - 1);
      if (/^@keyframes/.test(sel)) out += `@keyframes ${id}-${sel.replace(/^@keyframes\s+/, "")}{${body}}`;
      else if (/^@media/.test(sel)) out += `${sel}{${scope(body)}}`;
      else if (sel[0] === "@") throw new Error(`${f.src}: ${sel}`);
      else out += `${sel.split(",").map((s) => (s.trim() === "svg" ? `#${id}` : `#${id} ${s.trim()}`)).join(",")}{${rename(body)}}`;
      i = j;
    }
    return out;
  };
  const root = f.svg.match(/<svg\b[^>]*>/)[0], vb = root.match(/viewBox="[^"]*"/)?.[0] ?? "", more = root.match(/\s(?:style|fill|class|font-family)="[^"]*"/g)?.join("") ?? "";
  let s = f.svg.slice(f.svg.indexOf(root) + root.length, f.svg.lastIndexOf("</svg>")).replace(/<!--[\s\S]*?-->|<(title|desc)>[\s\S]*?<\/\1>/g, "");
  s = s.replace(/<style[^>]*>([\s\S]*?)<\/style>/g, (_, css) => `<style>${scope(css.replace(/\/\*[\s\S]*?\*\//g, ""))}</style>`).replace(/style="[^"]*"/g, rename);
  for (const k of new Set(ids)) s = s.replaceAll(` id="${k}"`, ` id="${id}-${k}"`).replaceAll(`url(#${k})`, `url(#${id}-${k})`).replaceAll(`href="#${k}"`, `href="#${id}-${k}"`);
  return `<svg id="${id}" x="${f.x}" y="${f.y}" width="${f.w}" height="${f.h}" ${vb}${more}>${s}</svg>`;
}
export function examples(W, d) {
  const g = GH(d), side = W >= 555, gap = 18, pw = side ? (W - gap) / 2 : W, bar0 = 32, pad = side ? 5 : 6, H = side ? Math.round(pw * 1.36) : 500, HOLD = 2.4, MOVE = 1.4;
  let css = "";
  const panel = ([file, name, stops], n) => {
    const at = (f) => new URL(`examples/${file}-${d ? "dark" : "light"}.${f}`, src), page = JSON.parse(readFileSync(at("json"))), k = (pw - pad * 2) / page.w, view = (H - pad) / k, end = stops.at(-1) + view;
    const x = side ? n * (pw + gap) : 0, y = side ? 0 : n * (bar0 + H + 28), T = stops.length * (HOLD + MOVE), pc = (s) => r1((s / T) * 100);
    css += `.p${n}{animation:p${n} ${r1(T)}s ease-in-out infinite}@keyframes p${n}{${stops.map((s, i) => `${pc(i * (HOLD + MOVE))}%,${pc(i * (HOLD + MOVE) + HOLD)}%{transform:translateY(${-s}px)}`).join("")}100%{transform:none}}`;
    return `<g transform="translate(${r1(x)} ${y})"><clipPath id="c${n}"><rect width="${r1(pw)}" height="${bar0 + H}" rx="10"/></clipPath><clipPath id="v${n}"><rect y="${bar0}" width="${r1(pw)}" height="${H}"/></clipPath><g clip-path="url(#c${n})"><rect width="${r1(pw)}" height="${bar0 + H}" fill="${g.bg}"/>
      <g data-screen="${name}" clip-path="url(#v${n})"><g transform="translate(${pad} ${bar0 + pad}) scale(${k.toFixed(4)})"><g class="p${n}"><image width="${page.w}" height="${page.h}" href="data:image/webp;base64,${readFileSync(at("webp")).toString("base64")}"/>${page.figures.filter((f) => f.y < end).map((f, i) => inline(f, `e${n}${i}`)).join("")}</g></g></g>
      <rect width="${r1(pw)}" height="${bar0}" fill="${g.pa}"/><path d="M0 ${bar0}h${r1(pw)}" stroke="${g.ln}" stroke-width="1.5"/>${DOC(12, 7, g.mu)}<text class="m" x="34" y="21" font-size="${tiny(W)}" fill="${g.ink}">${name}</text></g>
      <rect x="1" y="1" width="${r1(pw - 2)}" height="${bar0 + H - 2}" rx="9.500" fill="none" stroke="${g.mu}" stroke-width="2"/></g>`;
  };
  return svg(W, side ? bar0 + H : (bar0 + H) * 2 + 28, EXAMPLES.map(panel).join(""), css);
}

// ---------------------------------------------------------------- usage: one figure above each request, showing before and after
export function use(W, d, l, i) {
  const g = GH(d), a = ACC[0][d ? 1 : 0], M = g.mu, T = g.ink, { b, t } = size(W), low = W < 400, s = low ? 0.62 : W < 555 ? 0.8 : 0.92, soft = d ? "#1c232d" : "#eef1f4", n = "#0d1117", dim = "#262e39";
  const phone = (x, on) => `${frame(x, 1, 62, 116, n, d ? "#59636e" : n, 9)}${on ? pot(x + 31, 62, 0.42, a) : pot(x + 31, 62, 0.42, dim).replace(/#3d9a5f|#e0705a|#ffe2a0/g, dim)}${bar(x + 9, 72, 44, 9, on ? "#f0f6fc" : dim)}${bar(x + 9, 88, 44, 5, on ? "#aeb8c4" : dim)}${bar(x + 9, 99, 30, 5, on ? "#aeb8c4" : dim)}`;
  const pic = [
    () => sheet(1, 12, 0.62, {}, a, g) + arrow(86, 59, a) + `<svg x="118" y="16" width="112" height="86" viewBox="0 0 400 307">${page("pop", d, 400, 307, `v${W}`)}</svg>` + frame(118, 16, 112, 86, "none", M, 4),
    () => sheet(1, 12, 0.62, {}, a, g) + arrow(86, 59, a) + frame(118, 16, 112, 86, g.bg, M) + [0, 1, 2].map((k) => `<rect x="${125 + k * 35}" y="44" width="27" height="34" rx="3" fill="${soft}"/>${pot(138.5 + k * 35, 75, 0.27, a, k)}${bar(128 + k * 35, 85, 21, 4, M)}${k < 2 ? `<path d="M${153.500 + k * 35} 61h5" stroke="${a}" stroke-width="2.4"/>` : ""}`).join("") + bar(126, 27, 44, 7, T),
    () => frame(1, 20, 78, 78, g.bg, M) + `<path d="M1.800 33V26a5.200 5.200 0 0 1 5.200 -5.200h66a5.200 5.200 0 0 1 5.200 5.200v7z" fill="${soft}"/>${[0, 1, 2].map((k) => `<circle cx="${9 + k * 7}" cy="27" r="2" fill="${M}"/>`).join("")}<rect x="9" y="40" width="62" height="22" fill="${a}"/>${pot(60, 60, 0.18, g.bg)}${bar(14, 47, 26, 6, g.bg)}${[0, 1, 2].map((k) => `<rect x="${9 + k * 22}" y="68" width="18" height="21" fill="${k === 1 ? a : soft}"/>`).join("")}` + arrow(88, 59, a) + frame(118, 8, 112, 102, g.bg, M) + `<rect x="127" y="17" width="94" height="36" fill="${a}"/>${pot(204, 51, 0.29, g.bg)}${bar(135, 27, 40, 9, g.bg)}${bar(135, 41, 28, 4, g.bg)}${bar(127, 60, 90, 5, M)}${bar(127, 69, 64, 5, M)}${[0, 1, 2].map((k) => `<rect x="${127 + k * 33}" y="81" width="28" height="20" fill="${k === 1 ? a : soft}"/>`).join("")}`,
    () => phone(8, false) + arrow(94, 59, a) + phone(142, true),
  ][i]();
  const tx = 230 * s + (low ? 16 : 24), h = 118 * s, A = block(C[l].usage[i][0], 0, 0, W - tx, t + (low ? 0 : 1), T, true, 1.4), Q = block(C[l].usage[i][1], 0, 0, low ? W : W - tx, b, M);
  const ty = low ? (h - A.h) / 2 : Math.max(0, (h - A.h - Q.h - 4) / 2);
  const up = i ? 26 : 0; // a line sets each request apart from the one before
  return svg(W, up + (low ? h + 8 + Q.h + 2 : Math.max(h, ty + A.h + Q.h + 6) + 2), `${i ? `<path d="M0 1H${W}" stroke="${g.ln}" stroke-width="1.5"/>` : ""}<g transform="translate(0 ${up})"><g transform="scale(${s})">${pic}</g>${block(C[l].usage[i][0], tx, ty, W - tx, t + (low ? 0 : 1), T, true, 1.4).svg}${block(C[l].usage[i][1], low ? 0 : tx, low ? h + 8 : ty + A.h + 4, low ? W : W - tx, b, M).svg}</g>`);
}

// ---------------------------------------------------------------- what it can draw, set like the steps of "how it works"
function gallery(W, d, items, pic, n, css = "") { // pictures are 84 x 84
  const g = GH(d), { b, t } = size(W), cw = W / n;
  let out = "", y = 0;
  for (let r = 0; r < items.length; r += n) {
    let h = 0;
    for (let k = 0; k < n; k++) { const [p, q] = items[r + k], x = k * cw + cw / 2, m = cw - 12, A = block(p, x, y + 92, m, t, g.ink, true, 1.35, true), Q = block(q, x, y + 94 + A.h, m, b - (n === 6 ? 0.5 : 0), g.mu, false, 1.42, true); out += `<g transform="translate(${r1(x - 42)} ${r1(y)})">${pic[r + k]()}</g>${A.svg}${Q.svg}`; h = Math.max(h, 94 + A.h + Q.h); }
    y += h + 22;
  }
  return svg(W, y - 16, out, css);
}
export function can(W, d, l) {
  const g = GH(d), a = ACC[8][d ? 1 : 0], M = g.mu, T = g.ink, { b, t } = size(W), n = W > 700 ? 6 : W > 400 ? 3 : 2, soft = d ? "#1c232d" : "#eef1f4";
  const css = `.sw{transform-box:fill-box;transform-origin:50% 100%;animation:sw 3s ease-in-out infinite}@keyframes sw{0%,100%{transform:rotate(0)}25%{transform:rotate(-9deg)}75%{transform:rotate(9deg)}}`;
  const pic = [ // 84 x 84 each
    () => frame(1, 14, 82, 58, soft, M) + bar(10, 33, 38, 10, T) + bar(10, 49, 28, 5, M) + pot(66, 71, 0.46, a),
    () => frame(1, 5, 82, 74, g.bg, M) + [0, 1].map((k) => `<rect x="10" y="${14 + k * 33}" width="13" height="13" rx="3" fill="${a}"/>${bar(28, 17 + k * 33, [42, 34][k], 7, T)}${bar(10, 33 + k * 33, [60, 48][k], 4, M)}`).join(""),
    () => [0, 1, 2].map((k) => frame(1 + k * 29, 24, 24, 38, g.bg, M, 4) + pot(13 + k * 29, 59, 0.3, a, k) + (k < 2 ? `<path d="M${25.500 + k * 29} 43h4" stroke="${a}" stroke-width="2.6"/>` : "")).join("") + bar(1, 9, 46, 7, T) + [0, 1, 2].map((k) => bar(4 + k * 29, 69, 18, 4, M)).join(""),
    () => frame(1, 10, 62, 58, g.bg, M) + `<path d="M1.800 23V16a5.200 5.200 0 0 1 5.200 -5.200h50a5.200 5.200 0 0 1 5.200 5.200v7z" fill="${soft}"/>${[0, 1, 2].map((k) => `<circle cx="${9 + k * 7}" cy="17" r="2" fill="${M}"/>`).join("")}${bar(9, 32, 24, 6, T)}${bar(9, 44, 20, 4, M)}` + frame(48, 24, 34, 56, g.bg, T, 6) + pot(65, 62, 0.36, a) + bar(55, 68, 20, 4, M),
    () => frame(1, 8, 82, 44, g.bg, M) + `<path d="M1.800 21V14a5.200 5.200 0 0 1 5.200 -5.200h70a5.200 5.200 0 0 1 5.200 5.200v7z" fill="${soft}"/><path d="M2 36.500h80M36 21v30" stroke="${M}" stroke-width="1.200"/>${bar(9, 13, 18, 4, T)}${bar(43, 13, 24, 4, T)}${[0, 1].map((k) => bar(9, 27 + k * 15, 18, 4, M) + bar(43, 27 + k * 15, [30, 22][k], 4, M)).join("")}<rect x="1" y="59" width="50" height="20" rx="6" fill="${a}"/>${arrow(17, 69, g.bg, 17, 2.4).replace("m-7 -6l7 6l-7 6", "m-5 -4.500l5 4.500l-5 4.500")}`,
    () => `<g class="sw">${pot(42, 78, 0.6, a)}</g><path d="M16 14q-9 12 -7 26M68 14q9 12 7 26" fill="none" stroke="${a}" stroke-width="2.8" stroke-linecap="round"/>`,
  ];
  return gallery(W, d, C[l].can, pic, n, css);
}

// ---------------------------------------------------------------- one figure, laid out for four widths and two themes
const COLS = [[108, 324], [153, 460], [206, 620], [279, 838]]; // drawn here at a third of the real width
function layout(k, dark, a) { // COLS[k][0] x 170
  const g = GH(dark), w = COLS[k][0], M = g.mu, T = g.ink, soft = dark ? "#1c232d" : "#eef1f4", step = (x, y, tw, th, n) => `<rect x="${x}" y="${y}" width="${tw}" height="${th}" rx="4" fill="${g.bg}" stroke="${a}" stroke-width="2"/>${pot(x + tw / 2, y + th - 5, Math.min(0.3, (th - 8) / (n === 2 ? 150 : 95)), a, n)}`;
  const body = [
    () => pot(54, 62, 0.35, a) + bar(20, 68, 68, 9, T) + bar(28, 82, 52, 4, M) + [0, 1].map((n) => step(16 + n * 40, 100, 36, 28, n)).join("") + step(16, 132, 76, 30, 2),
    () => bar(14, 24, 62, 10, T) + bar(14, 40, 74, 4, M) + bar(14, 49, 56, 4, M) + pot(122, 72, 0.42, a) + [0, 1].map((n) => step(14 + n * 65, 84, 60, 34, n)).join("") + step(14, 123, 125, 36, 2),
    () => bar(16, 24, 84, 11, T) + bar(16, 42, 104, 4, M) + bar(16, 52, 80, 4, M) + pot(168, 84, 0.5, a) + [0, 1, 2].map((n) => step(16 + n * 60, 98, 54, 54, n)).join(""),
    () => pot(48, 128, 0.95, a) + bar(98, 26, 116, 13, T) + bar(98, 47, 160, 5, M) + bar(98, 58, 128, 5, M) + [0, 1, 2].map((n) => step(98 + n * 56, 84, 50, 56, n)).join(""),
  ][k]();
  return `<rect x="1" y="1" width="${w - 2}" height="168" rx="8" fill="${g.bg}" stroke="${M}" stroke-width="2"/><rect x="8" y="8" width="${w - 16}" height="154" rx="4" fill="${soft}"/>${body}`;
}
export function screens(W, d, l) {
  const g = GH(d), a = (k) => ACC[9][k], S = C[l].screens, { b, t } = size(W), tall = W < 400, at = (x, y, z, k, dark) => `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(COLS[k][0] * z)}" height="${r1(170 * z)}" viewBox="0 0 ${COLS[k][0]} 170">${layout(k, dark, a(dark ? 1 : 0))}</svg>`;
  const theme = (x, y, k) => (k ? moon : sun)(x + 8, y, g.ink) + txt(x + 22, r1(y + b * 0.36), b, C[l].direction[2 + k], g.ink, B);
  if (tall) { // one row for each width, light and dark side by side
    const z = 0.415, x0 = 84, step = 170 * z + 16, x1 = x0 + 279 * z + 8;
    return svg(W, 34 + step * 4 - 14, theme(x0, 12, 0) + theme(r1(x1), 12, 1) + COLS.map((_, k) => { const y = 34 + k * step, m = y + 85 * z; return txt(0, r1(m - 4), b, S[k][0], g.ink, B) + txt(0, r1(m + 16), 14.5, S[k][1], g.mu) + at(x0, y, z, k, false) + at(x1, y, z, k, true); }).join(""));
  }
  const gap = W > 700 ? 28 : W > 555 ? 22 : 14, z = (W - gap * 3) / 746, h = 170 * z;
  let x = 0, out = theme(0, 12, 0) + theme(0, r1(34 + h + 26), 1);
  const y2 = 34 + h + 48, yl = y2 + h + 8;
  COLS.forEach(([w], k) => { const cx = x + (w * z) / 2; out += at(x, 34, z, k, false) + at(x, y2, z, k, true) + txt(r1(cx), r1(yl + 18), t - 1, S[k][0], g.ink, `${B} text-anchor="middle"`) + txt(r1(cx), r1(yl + 39), b, S[k][1], g.mu, 'text-anchor="middle"'); x += w * z + gap; });
  return svg(W, yl + 48, out);
}
export function checks(W, d, l) {
  const g = GH(d), a = ACC[9][d ? 1 : 0], M = g.mu, T = g.ink, soft = d ? "#1c232d" : "#eef1f4", tick = (x, y) => `<circle cx="${x}" cy="${y}" r="11" fill="${a}" stroke="${g.bg}" stroke-width="2.5"/><path d="M${x - 5} ${y}l3.500 3.500l6.500 -7" fill="none" stroke="${g.bg}" stroke-width="2.6"/>`;
  return gallery(W, d, C[l].checks, [
    () => frame(1, 26, 26, 32, g.bg, M, 4) + pot(14, 54, 0.26, a) + `<path d="M29 42h8M37 16v52M37 16h8M37 42h8M37 68h8" fill="none" stroke="${a}" stroke-width="2.4"/>` + frame(48, 4, 14, 22, g.bg, M, 3) + frame(48, 32, 24, 20, g.bg, M, 3) + frame(48, 58, 35, 20, "#0d1117", M, 3) + bar(51.5, 13, 7, 3, a) + bar(53, 40, 14, 3, a) + bar(54, 66, 23, 3, a),
    () => frame(1, 10, 62, 62, g.bg, M) + `<text x="32" y="54" font-size="38" ${B} text-anchor="middle" fill="${T}">A</text><path d="M74 26v32M69 26h10M69 58h10" stroke="${a}" stroke-width="2.6"/>`,
    () => frame(1, 10, 76, 62, g.bg, M) + `<rect x="11" y="24" width="56" height="16" rx="3" fill="none" stroke="${a}" stroke-width="2" stroke-dasharray="4 3"/>` + bar(16, 29, 46, 6, T) + bar(11, 49, 52, 4, M) + bar(11, 58, 36, 4, M) + tick(71, 66),
    () => frame(1, 10, 78, 62, g.bg, M) + `<path d="M1.800 24V16a5.200 5.200 0 0 1 5.200 -5.200h66a5.200 5.200 0 0 1 5.200 5.200v8z" fill="${soft}"/>${[0, 1, 2].map((k) => `<circle cx="${9 + k * 7}" cy="17.500" r="2" fill="${M}"/>`).join("")}` + bar(10, 34, 28, 7, T) + bar(10, 48, 32, 4, M) + bar(10, 57, 24, 4, M) + pot(56, 63, 0.36, a) + tick(73, 68),
  ], W > 700 ? 4 : 2);
}

// ---------------------------------------------------------------- problems: the sample README breaks and is mended
function pair(i, g, d) { // 230 x 118
  const a = ACC[1][d ? 1 : 0], M = g.mu, T = g.ink, X = 142, n = "#0d1117", pg = (x, f = g.bg, s = g.mu) => frame(x + 1, 16, 86, 86, f, s), ph = (x) => frame(x + 13, 1, 60, 116, g.bg, g.mu, 9), soft = d ? "#1c232d" : "#eef1f4";
  const full = (x) => pg(x) + pot(x + 68, 62, 0.34, a) + bar(x + 10, 32, 30, 8, T) + bar(x + 10, 70, 66, 5, M) + bar(x + 10, 82, 48, 5, M);
  const L = [
    () => `${ph(0)}<rect x="17" y="43" width="52" height="30" fill="${soft}"/>${pot(60, 71, 0.2, a)}${bar(21, 50, 22, 3, T)}${bar(21, 57, 18, 1.4, M)}${bar(21, 61, 20, 1.4, M)}${bar(21, 65, 12, 1.4, M)}`,
    () => `${pg(0, n, d ? "#59636e" : n)}${pot(68, 62, 0.34, "#262e39").replace(/#3d9a5f|#e0705a|#ffe2a0/g, "#262e39")}${bar(10, 32, 30, 8, "#262e39")}${bar(10, 70, 66, 5, "#262e39")}${bar(10, 82, 48, 5, "#262e39")}`,
    () => `${pg(0)}${pot(44, 68, 0.42, a)}${bar(20, 75, 48, 10, T)}${bar(26, 91, 36, 5, M)}`,
    () => `${pg(0)}<path d="M52 30h28v32h-28z" fill="none" stroke="${M}" stroke-width="1.6" stroke-dasharray="4 3"/><path d="M59 39l14 14m0 -14l-14 14" stroke="${a}" stroke-width="2.6"/>${bar(10, 32, 30, 8, T)}${bar(10, 70, 66, 5, M)}${bar(10, 82, 48, 5, M)}`,
    () => `${pg(0)}${pot(68, 62, 0.34, a)}${bar(10, 32, 30, 8, T)}${bar(10, 70, 94, 8, a)}${bar(10, 85, 48, 5, M)}`,
    () => `${pg(0)}<rect x="9" y="42" width="70" height="34" rx="4" fill="${a}"/><path d="M16 53l5 5l-5 5" fill="none" stroke="${g.bg}" stroke-width="2.4"/>${bar(27, 56, 36, 5, g.bg)}<path d="M62 66l0 17l4.5 -4l3.5 8l4 -2l-3.5 -7.5h6z" fill="${T}" stroke="${g.bg}" stroke-width="1.4"/>`,
  ], R = [
    () => `${ph(X)}${pot(X + 43, 64, 0.44, a)}${bar(X + 21, 73, 44, 9, T)}${bar(X + 21, 89, 44, 5, M)}${bar(X + 21, 100, 30, 5, M)}`,
    () => `${pg(X, n, d ? "#59636e" : n)}${pot(X + 68, 62, 0.34, a)}${bar(X + 10, 32, 30, 8, "#f0f6fc")}${bar(X + 10, 70, 66, 5, "#aeb8c4")}${bar(X + 10, 82, 48, 5, "#aeb8c4")}`,
    () => full(X), () => full(X),
    () => `${pg(X)}${pot(X + 68, 62, 0.34, a)}${bar(X + 10, 32, 30, 8, T)}${bar(X + 10, 69, 67, 7, a)}${bar(X + 10, 81, 67, 5, M)}${bar(X + 10, 91, 40, 4, M)}`,
    () => `${pg(X)}<rect x="${X + 9}" y="42" width="70" height="34" rx="4" fill="${soft}" stroke="${M}" stroke-width="1.4"/><path d="M${X + 15} 53l5 5l-5 5" fill="none" stroke="${T}" stroke-width="2.4"/>${bar(X + 25, 56, 28, 5, T)}<path d="M${X + 63} 51h9v11h-9zM${X + 60} 55v11h9" fill="none" stroke="${a}" stroke-width="2"/>`,
  ];
  return `${L[i]()}${arrow(107, 59, a)}${R[i]()}`;
}
export function problems(W, d, l) {
  const g = GH(d), n = W > 700 ? 3 : W > 555 ? 2 : 1, gap = n === 3 ? 24 : 32, cw = (W - gap * (n - 1)) / n, { b, t } = size(W), beside = n === 1, s = W < 400 ? 0.56 : W < 555 ? 0.78 : Math.min(1.1, cw / 262);
  let out = "", y = 0;
  for (let i = 0; i < 6; i += n) {
    let h = 0;
    for (let k = 0; k < n; k++) {
      const [p, a] = C[l].bugs[i + k], x = k * (cw + gap), tx = beside ? 230 * s + 16 : x, ty = beside ? y : y + 118 * s + 10, tw = beside ? W - tx : cw;
      const A = block(p, tx, ty, tw, t, g.ink, true, 1.38), low = W < 400, qy = low ? Math.max(118 * s + 12, A.h + 6) : A.h + 5, Q = block(a, low ? 0 : tx, ty + qy, low ? W : tw, b, g.mu);
      out += `<g transform="translate(${r1(x)} ${r1(beside ? y + 3 : y)}) scale(${r1(s * 1000) / 1000})">${pair(i + k, g, d)}</g>${A.svg}${Q.svg}`;
      h = Math.max(h, beside ? Math.max(118 * s + 6, qy + Q.h) : ty - y + A.h + Q.h + 5);
    }
    y += h + (beside ? 34 : 30);
    if (beside && i < 5) out += `<path d="M0 ${r1(y - 17)}H${W}" stroke="${g.ln}"/>`;
  }
  return svg(W, y - (beside ? 32 : 26), out);
}

// ---------------------------------------------------------------- how it works: a line with a loop
export function flow(W, d, l) {
  const g = GH(d), a = ACC[2][d ? 1 : 0], { b, t } = size(W), S = C[l].flow, L = 12, soft = d ? "#1c232d" : "#eef1f4";
  const full = { title: 1, figs: 1, heads: 1, all: 1 };
  const pic = [ // 84 x 84 each
    () => sheet(14, 3, 0.52, {}, a, g) + `<circle cx="62" cy="56" r="15" fill="${g.bg}" fill-opacity=".75" stroke="${a}" stroke-width="3.4"/><path d="M73 67l9 9" stroke="${a}" stroke-width="5" stroke-linecap="round"/>`,
    () => `<path d="M8 8h68a7 7 0 0 1 7 7v40a7 7 0 0 1 -7 7h-40l-14 14v-14h-14a7 7 0 0 1 -7 -7v-40a7 7 0 0 1 7 -7z" fill="${g.bg}" stroke="${g.mu}" stroke-width="1.8"/>${[0, 1, 2, 3].map((i) => `<rect x="${12 + i * 16}" y="${43 - i * 8}" width="11" height="${11 + i * 8}" rx="2" fill="${i < 3 ? a : soft}" stroke="${a}" stroke-width="1.6"/>`).join("")}`,
    () => frame(1, 8, 82, 66, g.pa, g.mu, 6) + [0, 1].map((k) => { const y = 14 + k * 28, f = k ? "#0d1117" : "#fff", e = k ? "#59636e" : "#9aa4ae"; return `<rect x="9" y="${y}" width="42" height="25" rx="2" fill="${f}" stroke="${e}"/>${bar(13, y + 6, 14, 4, k ? "#f0f6fc" : "#1f2328")}${pot(42, y + 23, 0.2, a)}<rect x="58" y="${y}" width="15" height="25" rx="3" fill="${f}" stroke="${e}"/>${pot(65.5, y + 18, 0.13, a)}${bar(61, y + 20, 9, 2, k ? "#f0f6fc" : "#1f2328")}`; }).join(""),
    () => sheet(14, 3, 0.52, full, a, g) + `<path d="M56 74l20 -30l8 5.5l-20 30l-10 5z" fill="${a}" stroke="${g.bg}" stroke-width="2"/>`,
    () => frame(1, 5, 82, 73, g.bg, g.mu, 6) + `<path d="M1.8 19V11a5 5 0 0 1 5 -5h70a5 5 0 0 1 5 5v8z" fill="${soft}"/>${[0, 1, 2].map((k) => `<circle cx="${10 + k * 8}" cy="12.5" r="2.2" fill="${g.mu}"/>`).join("")}${bar(12, 28, 32, 6, g.ink)}${pot(66, 55, 0.28, a)}${bar(12, 41, 30, 4, g.mu)}${bar(12, 61, 74, 6, a)}`,
    () => frame(1, 5, 82, 73, g.bg, g.mu, 6) + `<path d="M1.8 19V11a5 5 0 0 1 5 -5h70a5 5 0 0 1 5 5v8z" fill="${soft}"/>${[0, 1, 2].map((k) => `<circle cx="${10 + k * 8}" cy="12.5" r="2.2" fill="${g.mu}"/>`).join("")}${bar(12, 28, 32, 6, g.ink)}${pot(66, 55, 0.28, a)}${bar(12, 41, 30, 4, g.mu)}${bar(12, 61, 46, 6, a)}<circle cx="72" cy="70" r="12" fill="${a}" stroke="${g.bg}" stroke-width="2.4"/><path d="M66 70l4.5 4.5l8 -9" fill="none" stroke="${g.bg}" stroke-width="3"/>`,
  ];
  // the stations light up in order; 4 to 6 run twice
  const beats = [[0], [1], [2], [3, 6], [4, 7], [5, 8]];
  let css = "", out = "";
  beats.forEach((bs, i) => { let k = "0%{opacity:0}"; for (const v of bs) k += `${pc(1 + v * 1.1, L)}{opacity:1}${pc(1 + (v + 1) * 1.1, L)}{opacity:0}`; css += `.s${i}{opacity:0;animation:s${i} ${L}s step-end infinite}@keyframes s${i}{${k}100%{opacity:0}}`; });
  const st = (i, x, y) => `<circle cx="${r1(x)}" cy="${r1(y)}" r="12" fill="${g.bg}" stroke="${i > 2 ? a : g.mu}" stroke-width="2.6"/><circle class="s${i}" cx="${r1(x)}" cy="${r1(y)}" r="16" fill="none" stroke="${a}" stroke-width="3"/><text x="${r1(x)}" y="${r1(y + 5)}" font-size="${tiny(W)}" ${B} text-anchor="middle" fill="${g.ink}">${i + 1}</text>`;
  const tip = (x, y, up) => `<path d="M${r1(x)} ${r1(y)}${up ? "m-6 8l6 -8l6 8" : "m-8 -6l8 6l-8 6"}" fill="none" stroke="${a}" stroke-width="2.6"/>`;
  if (W < 400) { // one column; the loop runs up the left side
    const lx = 40, tx = 162, hs = [];
    let y = 4;
    const rows = S.map(([n, s], i) => { const A = block(n, tx, 0, W - tx, t, g.ink, true, 1.35), Q = block(s, tx, 0, W - tx, b, g.mu, false, 1.42), h = Math.max(92, A.h + Q.h + 8), o = { y, h, i }; y += h + 14; return o; });
    const cy = (o) => o.y + 42;
    out += `<path d="M${lx} ${cy(rows[0])}V${cy(rows[3])}" stroke="${g.mu}" stroke-width="2.6"/><path d="M${lx} ${cy(rows[3])}V${cy(rows[5])}" stroke="${a}" stroke-width="2.6"/><path d="M${lx - 12} ${cy(rows[5])}H16a8 8 0 0 1 -8 -8V${cy(rows[3]) + 8}a8 8 0 0 1 8 -8H${lx - 15}" fill="none" stroke="${a}" stroke-width="2.6"/>${tip(lx - 14, cy(rows[3]))}`;
    rows.forEach((o) => { const [n, s] = S[o.i], A = block(n, tx, o.y + 10, W - tx, t, g.ink, true, 1.35), Q = block(s, tx, o.y + 12 + A.h, W - tx, b, g.mu, false, 1.42); out += `<g transform="translate(66 ${o.y})">${pic[o.i]()}</g>${st(o.i, lx, cy(o))}${A.svg}${Q.svg}`; });
    const q = block(C[l].loop, 34, y - 6, W - 34, b, a, true);
    out += `<path d="M8 ${y + 5}h16" stroke="${a}" stroke-width="2.6"/>${q.svg}`;
    return svg(W, y + q.h, out, css);
  }
  if (W < 555) { // two rows of three; the loop is the second row
    const cw = W / 3, row = (r) => [0, 1, 2].map((k) => r * 3 + k);
    let y = 0;
    for (const r of [0, 1]) {
      const ly = y + 108, c = r ? a : g.mu;
      let h = 0;
      out += `<path d="M${r1(cw / 2)} ${ly}H${r1(W - cw / 2)}" stroke="${c}" stroke-width="2.6"/>`;
      if (!r) out += `<path d="M${r1(W - cw / 2)} ${ly}H${W - 2}" stroke="${c}" stroke-width="2.6"/>`; else out += `<path d="M2 ${ly}H${r1(cw / 2)}" stroke="${g.mu}" stroke-width="2.6"/>`;
      row(r).forEach((i, k) => { const x = k * cw, m = cw - 12, A = block(S[i][0], x + cw / 2, ly + 22, m, t, g.ink, true, 1.35, true), Q = block(S[i][1], x + cw / 2, ly + 24 + A.h, m, b, g.mu, false, 1.42, true); out += `<g transform="translate(${r1(x + cw / 2 - 42)} ${y})">${pic[i]()}</g>${st(i, x + cw / 2, ly)}${A.svg}${Q.svg}`; h = Math.max(h, A.h + Q.h); });
      y = ly + 24 + h + (r ? 14 : 24);
    }
    const x1 = cw / 2, x2 = W - cw / 2, z = b, tw = width(C[l].loop, z, true) + 20;
    out += `<path d="M${r1(x2)} ${y - 4}v12a8 8 0 0 1 -8 8H${r1(x1 + 8)}a8 8 0 0 1 -8 -8v-12" fill="none" stroke="${a}" stroke-width="2.6"/>${tip(x1, y - 6, 1)}<rect x="${r1((W - tw) / 2)}" y="${y + 4}" width="${r1(tw)}" height="24" rx="12" fill="${a}"/><text x="${W / 2}" y="${r1(y + 21.5)}" font-size="${z}" ${B} text-anchor="middle" fill="${d ? "#0d1117" : "#fff"}">${C[l].loop}</text>`;
    return svg(W, y + 30, out, css);
  }
  const cw = W / 6, ly = 110, X = (i) => cw * i + cw / 2;
  out += `<path d="M${r1(X(0))} ${ly}H${r1(X(3))}" stroke="${g.mu}" stroke-width="2.6"/><path d="M${r1(X(3))} ${ly}H${r1(X(5))}" stroke="${a}" stroke-width="2.6"/>`;
  let h = 0;
  S.forEach(([n, s], i) => { const m = cw - 8, A = block(n, X(i), ly + 22, m, t, g.ink, true, 1.35, true), Q = block(s, X(i), ly + 24 + A.h, m, b - 0.5, g.mu, false, 1.42, true); out += `<g transform="translate(${r1(X(i) - 42)} 0)">${pic[i]()}</g>${st(i, X(i), ly)}${A.svg}${Q.svg}`; h = Math.max(h, A.h + Q.h); });
  const y = ly + 34 + h, tw = width(C[l].loop, b, true) + 24, under = tw > X(5) - X(3) - 60, ty = y + (under ? 30 : 7);
  out += `<path d="M${r1(X(5))} ${r1(y)}v12a8 8 0 0 1 -8 8H${r1(X(3) + 8)}a8 8 0 0 1 -8 -8v-12" fill="none" stroke="${a}" stroke-width="2.6"/>${tip(X(3), y - 2, 1)}` + (under ? `<text x="${r1(X(4))}" y="${r1(ty + 12)}" font-size="${b}" ${B} text-anchor="middle" fill="${a}">${C[l].loop}</text>` : `<rect x="${r1(X(4) - tw / 2)}" y="${r1(ty)}" width="${r1(tw)}" height="26" rx="13" fill="${a}"/><text x="${r1(X(4))}" y="${r1(ty + 18)}" font-size="${b}" ${B} text-anchor="middle" fill="${d ? "#0d1117" : "#fff"}">${C[l].loop}</text>`);
  return svg(W, ty + 29, out, css);
}
export function levels(W, d, l) {
  const g = GH(d), a = ACC[2][d ? 1 : 0], n = W < 555 ? 2 : 4, gap = W < 400 ? 18 : 24, cw = (W - gap * (n - 1)) / n, s = Math.min(1.3, cw / 122), { b, t } = size(W);
  const o = [{ title: 1 }, { title: 1, figs: 1 }, { title: 1, figs: 1, heads: 1 }, { title: 1, figs: 1, heads: 1, all: 1 }];
  let out = "", y = 1;
  for (let r = 0; r < 4; r += n) { let h = 0; for (let k = 0; k < n; k++) { const i = r + k, x = k * (cw + gap), A = block(C[l].levels[i][0], x, y + 150 * s + 10, cw, t, g.ink, true, 1.4), Q = block(C[l].levels[i][1], x, y + 150 * s + 12 + A.h, cw, b, g.mu, false, 1.45); out += sheet(x + 1, y, r1(s * 1000) / 1000, o[i], a, g) + A.svg + Q.svg; h = Math.max(h, 150 * s + 12 + A.h + Q.h); } y += h + 22; }
  return svg(W, y - 18, out);
}
export function direction(W, d, l) {
  const g = GH(d), D = C[l].direction, z = size(W).b, n = W < 555 ? 1 : 2, pad = W < 400 ? 14 : 20, gap = 26, cw = (W - pad * 2 - gap * (n - 1)) / n, dw = cw * 0.68, s = dw / 400, dh = 274 * s, ps = dh / 248, pw = 124 * ps, id = `r${W}`;
  let out = "", y = pad;
  [0, 1].forEach((k) => { const x = pad + (n === 2 ? k * (cw + gap) : 0), Y = n === 2 ? pad : y, bg = k ? "#0d1117" : "#ffffff", px = x + cw - pw;
    const f = (X, w, h, sc, W0, H0, u) => `<svg x="${r1(X)}" y="${r1(Y + 26)}" width="${r1(w)}" height="${r1(h)}" viewBox="0 0 ${W0} ${H0}">${page("print", !!k, W0, H0, id + k + u)}</svg><rect x="${r1(X)}" y="${r1(Y + 26)}" width="${r1(w)}" height="${r1(h)}" fill="none" stroke="${g.mu}" stroke-width="1.4"/>`;
    out += txt(r1(x), r1(Y + 16), z, `${D[0]} / ${D[2 + k]}`, g.ink, B) + (width(`${D[1]}`, z, true) < pw + 14 ? `<text x="${r1(x + cw)}" y="${r1(Y + 16)}" font-size="${z}" ${B} text-anchor="end" fill="${g.ink}">${D[1]}</text>` : "") + f(x, dw, dh, s, 400, 274, "a") + f(px, pw, dh, ps, 124, 248, "b"); y = Y + 26 + dh + 18; });
  const H = y + pad - 18;
  return svg(W, H, `<rect x=".75" y=".75" width="${W - 1.5}" height="${r1(H - 1.5)}" rx="8" fill="${g.pa}" stroke="${g.ln}" stroke-width="1.5"/>${out}`);
}

// ---------------------------------------------------------------- who decides what
export function design(W, d, l) {
  const g = GH(d), a = ACC[3][d ? 1 : 0], { b, t } = size(W), n = W < 555 ? 1 : 2, gap = 36, cw = (W - gap * (n - 1)) / n, R = C[l].roles, full = { title: 1, figs: 1, heads: 1, all: 1 }, ph = 124;
  let y = 0, H = 0, out = "";
  R.forEach(([name, s, tags], k) => { const x = n === 2 ? k * (cw + gap) : 0, Y = n === 2 ? 0 : y; let p;
    if (!k) { const w = Math.min(150, cw - 150); p = tags.map((v, i) => `<rect x="${x + 1}" y="${Y + 5 + i * 40}" width="${w}" height="30" rx="15" fill="${g.pa}" stroke="${g.mu}" stroke-width="1.5"/>${`<text x="${x + 1 + w / 2}" y="${Y + 25 + i * 40}" font-size="${tiny(W)}" text-anchor="middle" fill="${g.ink}">${v}</text>`}<path d="M${x + w + 2} ${Y + 20 + i * 40}C${x + w + 22} ${Y + 20 + i * 40} ${x + w + 14} ${Y + 60} ${x + w + 34} ${Y + 60}" fill="none" stroke="${a}" stroke-width="2.2"/>`).join("") + `<path d="M${x + w + 28} ${Y + 54}l7 6l-7 6" fill="none" stroke="${a}" stroke-width="2.2"/>` + sheet(x + w + 46, Y + 1, 0.8, full, a, g); }
    else p = sheet(x + 1, Y + 1, 0.8, {}, a, g) + arrow(x + 112, Y + 60, a, 26) + sheet(x + 154, Y + 1, 0.8, full, a, g);
    const A = block(name, x, Y + ph + 8, cw, t + 1, g.ink, true, 1.4), Q = block(s, x, Y + ph + 10 + A.h, cw, b, g.ink); out += p + A.svg + Q.svg; const h = ph + 12 + A.h + Q.h; y = Y + h + 30; H = Math.max(H, Y + h); });
  return svg(W, H + 4, out);
}

// ---------------------------------------------------------------- what works on GitHub, each row with a small demonstration
export function github(W, d, l) {
  const g = GH(d), a = ACC[4][d ? 1 : 0], { b, t } = size(W), rows = C[l].github, soft = d ? "#1c232d" : "#eef1f4", col = W >= 700, dw = 96, dh = 68;
  const css = `.sw{transform-box:fill-box;transform-origin:50% 100%;animation:sw 3s ease-in-out infinite}@keyframes sw{0%,100%{transform:rotate(0)}25%{transform:rotate(-7deg)}75%{transform:rotate(7deg)}}.pu{animation:pu 2.4s ease-in-out infinite}@keyframes pu{0%,100%{opacity:.15}50%{opacity:1}}.op{animation:op 5s step-end infinite}@keyframes op{0%,55%{opacity:1}56%,95%{opacity:0}96%,100%{opacity:1}}.cl{opacity:0;animation:cl 5s step-end infinite}@keyframes cl{0%,55%{opacity:0}56%,95%{opacity:1}96%,100%{opacity:0}}`;
  const demo = [
    () => `<g class="sw">${pot(48, 64, 0.52, a)}</g>`,
    () => `<rect class="pu" x="13" y="17" width="66" height="34" rx="17" fill="none" stroke="${a}" stroke-width="3"/><rect x="18" y="22" width="56" height="24" rx="12" fill="${a}"/>${bar(32, 32, 28, 5, g.bg)}`,
    () => `<rect x="7" y="8" width="82" height="52" rx="4" fill="${g.bg}" stroke="${g.mu}" stroke-width="1.6"/><path d="M14 52v-36h34v36z" fill="${soft}"/>${pot(31, 51, 0.27, a)}<text x="68" y="45" font-size="30" font-family="Georgia,serif" font-style="italic" ${B} text-anchor="middle" fill="${a}">A</text>`,
    () => `<rect x="10" y="9" width="76" height="18" rx="3" fill="${soft}"/>${bar(28, 15.500, 40, 6, g.ink)}<g class="op"><path d="M15 15h9l-4.500 7z" fill="${a}"/>${bar(18, 34, 60, 5, g.mu)}${bar(18, 45, 48, 5, g.mu)}${bar(18, 56, 54, 5, g.mu)}</g><g class="cl motion"><path d="M16 13.500v9l7 -4.500z" fill="${a}"/></g>`,
    () => `<path d="M6 10h24l9 9v39h-33z" fill="${g.bg}" stroke="${a}" stroke-width="2"/><path d="M30 10v9h9" fill="none" stroke="${a}" stroke-width="2"/>${pot(22, 53, 0.24, a)}${arrow(44, 34, a, 13).replace("m-7 -6l7 6l-7 6", "m-5 -5l5 5l-5 5")}<rect x="62" y="10" width="32" height="48" rx="3" fill="${g.bg}" stroke="${g.mu}" stroke-width="1.6"/>${bar(67, 16, 20, 3, g.mu)}${pot(78, 45, 0.19, a)}${bar(67, 50, 16, 3, g.mu)}`,
  ];
  const no = d ? "#ff8a75" : "#b3261e", sign = (x, y, ok) => (ok ? `<circle cx="${x}" cy="${r1(y)}" r="7" fill="none" stroke="${a}" stroke-width="3"/>` : `<path d="M${x - 6} ${r1(y - 6)}l12 12m0 -12l-12 12" stroke="${no}" stroke-width="3"/>`);
  let y = 0, out = "";
  if (col) { const X = [dw + 24, 338, 456, W - 74], H = C[l].tried; out += H.map((h, i) => txt(X[i], 20, 14.5, h, g.mu, B)).join("") + `<path d="M0 32H${W}" stroke="${g.mu}" stroke-width="1.5"/>`; y = 33;
    rows.forEach(([q, ok, r, w], i) => { const A = block(q, 0, 0, X[1] - X[0] - 14, t - 1, g.ink, true, 1.4), Q = block(r, 0, 0, X[3] - X[2] - 16, b, g.ink), h = dh + 14, m = y + h / 2; out += `<g transform="translate(0 ${y + 7})">${demo[i]()}</g>` + block(q, X[0], m - A.h / 2, X[1] - X[0] - 14, t - 1, g.ink, true, 1.4).svg + sign(X[1] + 8, m, ok) + txt(X[1] + 24, r1(m + 5.3), b, C[l].works[ok], g.ink) + block(r, X[2], m - Q.h / 2, X[3] - X[2] - 16, b, g.ink).svg + txt(X[3], r1(m + 5), 14.5, w, g.mu); y += h; out += `<path d="M0 ${y}H${W}" stroke="${g.ln}"/>`; }); return svg(W, y + 1, out, css); }
  const tx = dw + 16, tw = W - tx;
  rows.forEach(([q, ok, r, w], i) => { const A = block(q, tx, y + 12, tw, t - 0.5, g.ink, true, 1.38), sy = y + 16 + A.h + b * 0.75, Q = block(r, tx, y + 18 + A.h + b * 1.5, tw, b, g.ink, false, 1.45), z = b - 0.5, yy = y + 20 + A.h + b * 1.5 + Q.h, h = Math.max(dh + 16, yy - y + z * 1.5 + 12); out += `<g transform="translate(0 ${r1(y + 10)})">${demo[i]()}</g>${A.svg}${sign(tx + 8, sy, ok)}${txt(tx + 24, r1(sy + b * 0.36), b, C[l].works[ok], g.ink)}${Q.svg}${txt(tx, r1(yy + z), z, `${C[l].tried[3]} ${w}`, g.mu)}`; y += h; if (i < 4) out += `<path d="M0 ${r1(y)}H${W}" stroke="${g.ln}"/>`; });
  return svg(W, y, out, css);
}

// ---------------------------------------------------------------- lists with a picture per item
const ICON = {
  needs: [
    (g, a) => `<path d="M8 8h40a5 5 0 0 1 5 5v22a5 5 0 0 1 -5 5h-22l-10 9v-9h-8a5 5 0 0 1 -5 -5v-22a5 5 0 0 1 5 -5z" fill="${a}"/><path d="M14 18l6 6l-6 6" fill="none" stroke="${g.bg}" stroke-width="3"/>${bar(25, 28, 16, 3.5, g.bg)}`,
    (g, a) => `<path d="M28 3l22 12.500v25l-22 12.500l-22 -12.500v-25z" fill="${g.bg}" stroke="${a}" stroke-width="3"/><path d="M21 22l-7 6l7 6M35 22l7 6l-7 6" fill="none" stroke="${g.ink}" stroke-width="3"/>`,
    (g, a) => `<rect x="3" y="9" width="50" height="38" rx="5" fill="${g.bg}" stroke="${g.ink}" stroke-width="2.4"/><path d="M12 22v-5h6M44 22v-5h-6M12 34v5h6M44 34v5h-6" fill="none" stroke="${a}" stroke-width="3"/><circle cx="28" cy="28" r="6" fill="${a}"/>`,
    (g, a) => `<rect x="3" y="7" width="50" height="42" rx="5" fill="${g.bg}" stroke="${g.ink}" stroke-width="2.4"/><path d="M3 18h50" stroke="${g.ink}" stroke-width="2.4"/><text class="m" x="28" y="39.500" font-size="17" ${B} text-anchor="middle" fill="${a}">gh</text>`,
  ],
  notfor: [
    (g, a) => `<rect x="7" y="3" width="38" height="50" rx="5" fill="${g.bg}" stroke="${g.mu}" stroke-width="2" stroke-dasharray="5 4"/>${bar(14, 13, 24, 4, g.mu)}${bar(14, 22, 20, 4, g.mu)}${bar(14, 31, 12, 4, g.mu)}<path d="M27 45l18 -22l7 5.500l-18 22l-9 4z" fill="${a}" stroke="${g.bg}" stroke-width="1.6"/>`,
    (g, a) => `<rect x="2" y="17" width="52" height="22" rx="4" fill="${g.bg}" stroke="${g.mu}" stroke-width="2" stroke-dasharray="5 4"/><path d="M28 18h22a3 3 0 0 1 3 3v14a3 3 0 0 1 -3 3h-22z" fill="${a}"/>${bar(8, 26, 14, 4, g.mu)}${bar(33, 26, 14, 4, g.bg)}`,
    (g, a) => `<circle cx="28" cy="28" r="23" fill="${g.bg}" stroke="${g.mu}" stroke-width="2" stroke-dasharray="5 4"/><path d="M5 28h46M28 5c-14 14 -14 32 0 46M28 5c14 14 14 32 0 46" fill="none" stroke="${a}" stroke-width="2.4"/>`,
  ],
};
export function needs(W, d, l) {
  const g = GH(d), a = ACC[5][d ? 1 : 0], { b, t } = size(W), n = W < 555 ? 1 : 2, gap = 32, cw = (W - gap * (n - 1)) / n;
  let y = 0, out = "";
  for (let i = 0; i < 4; i += n) { let h = 0; for (let k = 0; k < n; k++) { const [p, q] = C[l].needs[i + k], x = k * (cw + gap), A = block(p, x + 72, y + 12, cw - 72, t, g.ink, true, 1.4), Q = block(q, x + 72, y + 14 + A.h, cw - 72, b, g.mu); out += `<g transform="translate(${r1(x)} ${r1(y + 14)})">${ICON.needs[i + k](g, a)}</g>${A.svg}${Q.svg}`; h = Math.max(h, 84, A.h + Q.h + 28); } for (let k = 0; k < n; k++) out += `<path d="M${r1(k * (cw + gap))} ${r1(y + h)}h${r1(cw)}" stroke="${g.ln}"/>`; y += h; }
  return svg(W, y + 1, out);
}
export function notFor(W, d, l) {
  const g = GH(d), a = ACC[6][d ? 1 : 0], { b, t } = size(W), n = W < 555 ? 1 : 3, gap = 24, cw = (W - gap * (n - 1)) / n;
  let y = 0, out = "", h = 0;
  C[l].notfor.forEach(([p, q], i) => { const x = n === 1 ? 0 : i * (cw + gap), tx = n === 1 ? 72 : 0, ty = n === 1 ? y + 6 : 66, A = block(p, x + tx, ty, cw - tx, t, g.ink, true, 1.4), Q = block(q, x + tx, ty + A.h + 2, cw - tx, b, g.mu); out += `<g transform="translate(${r1(x)} ${r1(y + 3)})">${ICON.notfor[i](g, a)}</g>${A.svg}${Q.svg}`; const e = Math.max(66, ty - y + A.h + Q.h + 4); if (n === 1) y += e + 12; h = Math.max(h, e); });
  return svg(W, n === 1 ? y - 10 : h, out);
}

// ---------------------------------------------------------------- the last picture: the six looks side by side
export function closing(W, d) {
  const g = GH(d), n = W < 555 ? 3 : 6, gap = W < 400 ? 10 : 14, cw = (W - 2 - gap * (n - 1)) / n, h = cw * 2;
  let out = "";
  LOOKS.forEach((w, i) => { const x = 1 + (i % n) * (cw + gap), y = 1 + Math.floor(i / n) * (h + gap); out += `<svg x="${r1(x)}" y="${r1(y)}" width="${r1(cw)}" height="${r1(h)}" viewBox="0 0 124 248">${page(w, d, 124, 248, `z${W}${i}`)}</svg><rect x="${r1(x)}" y="${r1(y)}" width="${r1(cw)}" height="${r1(h)}" fill="none" stroke="${g.mu}" stroke-width="1.5"/>`; });
  return svg(W, 2 + (6 / n) * h + (6 / n - 1) * gap, out);
}
