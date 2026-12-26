// The sample README "sprout": one page, laid out for a desktop or a phone, in six looks. The subject is a
// pot plant described once as plain shapes with roles (pot, stem, leaf, petal); each look draws the same shapes.
import { readFileSync } from "node:fs";
const G = JSON.parse(readFileSync(new URL("./src/letters.json", import.meta.url), "utf8"));
export const r1 = (v) => Math.round(v * 10) / 10;
export const SYS = `-apple-system,BlinkMacSystemFont,"Segoe UI","Noto Sans",Helvetica,Arial,sans-serif`;
export const MONO = `ui-monospace,SFMono-Regular,"SF Mono",Menlo,Consolas,"Liberation Mono",monospace`;
const measure = (f, s, z) => [...s].reduce((w, c) => w + (G[f][c].a * z) / 1000, 0);
function line(f, s, x, y, z, attr) {
  let o = "";
  for (const c of s) {
    o += `<path transform="translate(${r1(x)} ${r1(y)}) scale(${(z / 1000).toFixed(4)})" d="${G[f][c].d}"/>`;
    x += (G[f][c].a * z) / 1000;
  }
  return { svg: `<g ${attr}>${o}</g>` };
}
const TAU = Math.PI * 2;
export const GH = (d) => d ? { bg: "#0d1117", ink: "#f0f6fc", mu: "#9198a1", ln: "#3d444d", pa: "#151b23", ac: "#6cb6ff" } : { bg: "#ffffff", ink: "#1f2328", mu: "#59636e", ln: "#d1d9e0", pa: "#f6f8fa", ac: "#0969da" };
export const txt = (x, y, z, s, f, a = "") => `<text x="${x}" y="${y}" font-size="${z}" fill="${f}" ${a}>${s}</text>`;
export const P = (q) => `M${q.map((p) => p.map(r1).join(" ")).join("L")}Z`;
const inside = (q, x, y) => { let c = false; for (let i = 0, j = q.length - 1; i < q.length; j = i++) { const [a, b] = q[i], [d, e] = q[j]; if ((b > y) !== (e > y) && x < ((d - a) * (y - b)) / (e - b) + a) c = !c; } return c; };
// the sample README's subject, a pot plant, as plain shapes with roles. stage 0 seed, 1 sprout, 2 flower
const leaf = (x, y, l, w, a) => { const o = []; for (let i = 0; i <= 20; i++) { const t = i / 20, u = t * 2 - 1, k = Math.abs(u), s = u < 0 ? -1 : 1, px = l * (1 - k), py = s * w * Math.sin(Math.PI * (1 - k)) ; o.push([x + px * Math.cos(a) - py * Math.sin(a), y + px * Math.sin(a) + py * Math.cos(a)]); } return o; };
export function plant(cx, by, s, st) {
  const q = (pts) => pts.map(([x, y]) => [cx + x * s, by + y * s]), o = [];
  if (st > 0) { const h = st === 1 ? 30 : 58; o.push(["stem", q([[-2.6, -34], [-2.6, -34 - h], [2.6, -34 - h], [2.6, -34]])]);
    const L = (x, y, l, w, a) => ["leaf", leaf(cx + x * s, by + y * s, l * s, w * s, a)];
    if (st === 1) o.push(L(0, -60, 28, 8, -.62), L(0, -60, 28, 8, Math.PI + .62)); else o.push(L(0, -50, 30, 8.5, -.5), L(0, -58, 30, 8.5, Math.PI + .5));
    if (st === 2) { for (let i = 0; i < 6; i++) { const a = (i / 6) * TAU + .26; o.push(["petal", Array.from({ length: 14 }, (_, k) => { const b = (k / 14) * TAU; return [cx + (Math.cos(a) * 13 + Math.cos(b) * 9.5) * s, by + (-98 + Math.sin(a) * 13 + Math.sin(b) * 9.5) * s]; })]); } o.push(["core", Array.from({ length: 14 }, (_, k) => [cx + Math.cos(k / 14 * TAU) * 8 * s, by + (-98 + Math.sin(k / 14 * TAU) * 8) * s])]); } }
  else o.push(["soil", q([[-13, -34], [-8, -41], [0, -44], [8, -41], [13, -34]])]);
  o.push(["pot", q([[-19, -28], [19, -28], [14, 0], [-14, 0]])], ["rim", q([[-23, -37], [23, -37], [23, -27], [-23, -27]])]); return o;
}
// ---- one look = colours by role + line + letters + ground
export const LOOK = {
  pixel: { f: "press", k: .8, l: { sky: "#8fcdf8", sky2: "#d0f0f5", g: "#4aa36a", bg: "#fff6dc", ink: "#1d1b3a", bt: "#d62f56", bi: "#fff", tile: "#ffe3a1", stem: "#2f7d4a", leaf: "#58c26a", petal: "#ff6f91", core: "#ffd23e", pot: "#c9632b", rim: "#e98a45", soil: "#6b3a22", ol: "#1d1b3a" }, d: { sky: "#2b1b63", sky2: "#5a2a86", g: "#17506b", bg: "#140f3a", ink: "#fff", bt: "#ffd23e", bi: "#130c2e", tile: "#2b1b63", stem: "#1fa36b", leaf: "#4fd08a", petal: "#ff7ab0", core: "#ffe9a8", pot: "#c9632b", rim: "#f2a65a", soil: "#7a4a2c", ol: "#0a0820" } },
  print: { f: "brush", k: 1.25, l: { sky: "#7fa9b4", sky2: "#efe0bd", g: "#c9b98a", bg: "#f4e8cb", ink: "#1a2433", bt: "#d1452b", bi: "#fff", tile: "#e8d6ab", stem: "#3c6b4a", leaf: "#5f8f5d", petal: "#d1452b", core: "#f0c65a", pot: "#2b5d86", rim: "#1f4e79", soil: "#5a4030", ol: "#1a2433" }, d: { sky: "#12304a", sky2: "#54708a", g: "#0e2038", bg: "#13233a", ink: "#f0e3c2", bt: "#c8412b", bi: "#fff", tile: "#1d3552", stem: "#6f9b72", leaf: "#8bb486", petal: "#e0644a", core: "#f0d58a", pot: "#d9c9a3", rim: "#efe0b8", soil: "#7a5a44", ol: "#0b1420" } },
  blue: { f: "tech", k: 1.25, l: { sky: "#1c57b5", sky2: "#1c57b5", g: "#1c57b5", bg: "#1c57b5", ink: "#eaf3ff", bt: "#eaf3ff", bi: "#1c57b5", tile: "none", ol: "#eaf3ff", gr: "#3a72ca" }, d: { sky: "#0b2447", sky2: "#0b2447", g: "#0b2447", bg: "#0b2447", ink: "#9ec5f5", bt: "#9ec5f5", bi: "#0b2447", tile: "none", ol: "#9ec5f5", gr: "#1a3b68" } },
  pop: { f: "pop", k: .98, l: { sky: "#ffd91a", sky2: "#ff5fa8", g: "#18c1b0", bg: "#ffffff", ink: "#141118", bt: "#2f6bff", bi: "#fff", tile: "#ffd91a", stem: "#0d8f6f", leaf: "#1fd08a", petal: "#ff4b33", core: "#fff", pot: "#2f6bff", rim: "#6b97ff", soil: "#8a4b2a", ol: "#141118" }, d: { sky: "#5b1fd1", sky2: "#ff3d8b", g: "#00b8a9", bg: "#17101f", ink: "#fff", bt: "#ffe14a", bi: "#17101f", tile: "#5b1fd1", stem: "#12b48a", leaf: "#3be6a4", petal: "#ff5a3c", core: "#fff", pot: "#ffe14a", rim: "#fff0a0", soil: "#8a4b2a", ol: "#0c0714" } },
  deco: { f: "deco", k: 1.1, l: { sky: "#123c36", sky2: "#1b5148", g: "#0f332e", bg: "#123c36", ink: "#fff0c4", bt: "#e3bf6e", bi: "#123c36", tile: "#184a43", stem: "#e3bf6e", leaf: "#c9a052", petal: "#fff0c4", core: "#e3bf6e", pot: "#e3bf6e", rim: "#fff0c4", soil: "#a07a34", ol: "#123c36", gr: "#a07a34" }, d: { sky: "#0d0f14", sky2: "#1b2130", g: "#0a0c10", bg: "#0d0f14", ink: "#f6e3ac", bt: "#d9b25f", bi: "#0d0f14", tile: "#161b26", stem: "#d9b25f", leaf: "#b8924a", petal: "#f6e3ac", core: "#d9b25f", pot: "#d9b25f", rim: "#f6e3ac", soil: "#8a6a2c", ol: "#0d0f14", gr: "#8a6a2c" } },
};
function drawPlant(w, c, x, y, s, st, q = 3) {
  const sh = plant(x, y, s, st);
  if (w === "pixel") { const xs = sh.flatMap((a) => a[1].map((p) => p[0])), ys = sh.flatMap((a) => a[1].map((p) => p[1])), at = (a, b) => { let r = null; for (const [k, p] of sh) if (inside(p, a, b)) r = k; return r; }, by = {}; for (let b = Math.floor(Math.min(...ys) / q) - 1; b <= Math.ceil(Math.max(...ys) / q); b++) for (let a = Math.floor(Math.min(...xs) / q) - 1; a <= Math.ceil(Math.max(...xs) / q); a++) { const X = (a + .5) * q, Y = (b + .5) * q, r = at(X, Y); const col = r ? c[r] : at(X - q, Y) || at(X + q, Y) || at(X, Y - q) || at(X, Y + q) ? c.ol : null; if (col) (by[col] ??= []).push(`M${a * q} ${b * q}h${q}v${q}h-${q}z`); } return `<g shape-rendering="crispEdges">${Object.entries(by).map(([k, v]) => `<path fill="${k}" d="${v.join("")}"/>`).join("")}</g>`; }
  if (w === "blue") return `<g fill="${c.bg}" stroke="${c.ol}" stroke-width="${r1(Math.max(1.1, 1.5 * Math.sqrt(s)))}" stroke-linejoin="round">${sh.map(([, p]) => `<path d="${P(p)}"/>`).join("")}</g>`;
  const sw = w === "pop" ? 3.2 : w === "print" ? 1.9 : 0, k = Math.min(1, .45 + s * .4), sd = w === "pop" ? `<g transform="translate(${3.5 * k} ${3.5 * k})" fill="${c.ol}" stroke="${c.ol}" stroke-width="${r1(sw * k)}">${sh.map(([, p]) => `<path d="${P(p)}"/>`).join("")}</g>` : "";
  return `${sd}<g stroke="${sw ? c.ol : "none"}" stroke-width="${r1(sw * k)}" stroke-linejoin="round">${sh.map(([r, p]) => `<path d="${P(p)}" fill="${c[r]}"/>`).join("")}</g>`;
}
function ground(w, c, W, H, gy, id, sx) { // the hero area's background
  const base = `<rect width="${W}" height="${H}" fill="${c.sky}"/>`;
  if (w === "pixel") { let d = "", e = ""; const q = 6; for (let y = 0; y < 3; y++) for (let x = 0; x * q < W; x++) if ((x + y) % 2) d += `M${x * q} ${gy - 60 + y * q}h${q}v${q}h-${q}z`; for (let x = 0; x * 12 < W; x++) e += `M${x * 12} ${gy}v${-[6, 12, 18, 18, 12, 6][x % 6]}h12v18z`; return `${base}<g shape-rendering="crispEdges"><path d="${d}M0 ${gy - 42}H${W}V${gy}H0z" fill="${c.sky2}"/><rect y="${gy - 2}" width="${W}" height="${H - gy + 2}" fill="${c.g}"/><path d="M${sx} 14h18v18h-18zM${sx - 6} 20h30v6h-30z" fill="#fff3b0"/></g>`; }
  if (w === "print") { let v = ""; for (let i = 0; i < 3; i++) { v += `M${-20 + i * 9} ${gy + 6 + i * 7}`; for (let x = 0; x < W + 40; x += 30) v += "q8 -9 15 0t15 0"; } return `<defs><linearGradient id="${id}" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${c.sky}"/><stop offset=".7" stop-color="${c.sky2}"/></linearGradient></defs><rect width="${W}" height="${H}" fill="url(#${id})"/><circle cx="${sx + 6}" cy="30" r="15" fill="${c.bt}"/><rect y="${gy - 2}" width="${W}" height="${H}" fill="${c.pot}" opacity=".9"/><path d="${v}" fill="none" stroke="${c.sky2}" stroke-width="1.6"/><path d="M0 ${gy - 2}H${W}" stroke="${c.ol}" stroke-width="1.8"/>`; }
  if (w === "blue") { let d = ""; for (let x = 0; x < W; x += 14) d += `M${x} 0V${H}`; for (let y = 0; y < H; y += 14) d += `M0 ${y}H${W}`; return `${base}<path d="${d}" stroke="${c.gr}" stroke-width=".8"/><path d="M0 ${gy}H${W}" stroke="${c.ol}" stroke-width="1.6"/>`; }
  let r = ""; const n = w === "pop" ? 12 : 20, cx = sx, cy = gy; for (let i = 0; i < n; i++) { const a = Math.PI + i / n * Math.PI, b = a + Math.PI / n / 2; r += `M${cx} ${cy}L${r1(cx + Math.cos(a) * 700)} ${r1(cy + Math.sin(a) * 700)}L${r1(cx + Math.cos(b) * 700)} ${r1(cy + Math.sin(b) * 700)}Z`; }
  return `${base}<path d="${r}" fill="${c.sky2}"/><rect y="${gy}" width="${W}" height="${H}" fill="${c.g}"/><path d="M0 ${gy}H${W}" stroke="${w === "pop" ? c.ol : c.stem}" stroke-width="${w === "pop" ? 3 : 1.6}"/>`;
}
const bars = (x, y, ws, f, h = 5, g = 11) => ws.map((w, i) => `<rect x="${x}" y="${y + i * g}" width="${w}" height="${h}" fill="${f}"/>`).join("");
// the same README, laid out for a desktop (w>200) or a phone
export function page(w, d, W, H, id) {
  const ph = W < 200, g = GH(d);
  if (w === "plain") { const z = ph ? 20 : 30, x = ph ? 12 : 22; let y = ph ? 34 : 46; return `<rect width="${W}" height="${H}" fill="${g.bg}"/>${txt(x, y, z, "sprout", g.ink, 'font-weight="600"')}<path d="M${x} ${y + 12}H${W - x}" stroke="${g.ln}" stroke-width="1.4"/>${bars(x, y + 28, ph ? [96, 88, 60] : [300, 316, 190], g.mu, 5, 13)}${[0, 1, 2].map((i) => `<circle cx="${x + 5}" cy="${y + (ph ? 83.5 : 85.5) + i * 26}" r="3.6" fill="${g.ink}"/>` + bars(x + 18, y + (ph ? 81 : 83) + i * 26, ph ? [[62, 50, 70][i]] : [[150, 190, 120][i]], g.mu)).join("")}${bars(x, y + (ph ? 170 : 172), [ph ? 58 : 84], g.ac)}`; }
  // GitHub decides the page colour, so a look only colours its pictures: the hero, the steps and the button
  const L = LOOK[w], c = L[d ? "d" : "l"], m = ph ? 8 : 16, iw = W - m * 2, hh = ph ? 104 : H - 144, gy = hh - (ph ? 13 : 17), z = (ph ? 21 : 38) * L.k, tw = measure(L.f, "sprout", z), edge = w === "deco" ? c.gr : c.ol, ew = w === "pop" ? 3 : w === "pixel" ? 3 : 1.6;
  const title = (x, y) => (w === "pop" ? line(L.f, "sprout", x, y, z, `fill="${c.ol}" stroke="${c.ol}" stroke-width="130" stroke-linejoin="round"`).svg : "") + line(L.f, "sprout", x, y, z, `fill="${w === "pop" ? "#fff" : c.ink}"${w === "print" ? ` stroke="${c.ink}" stroke-width="22"` : ""}`).svg;
  const pic = (x, y, a, b, body) => `<svg x="${x}" y="${y}" width="${a}" height="${b}">${body}<rect x="${ew / 2}" y="${ew / 2}" width="${a - ew}" height="${b - ew}" fill="none" stroke="${edge}" stroke-width="${ew}"/></svg>`;
  let s = `<rect width="${W}" height="${H}" fill="${g.bg}"/>` + pic(m, m, iw, hh, `${ground(w, c, iw, hh, gy, id, ph ? -90 : iw * .55)}${drawPlant(w, c, ph ? iw / 2 : iw * .77, gy + 4, ph ? .54 : .94, 2, ph ? 2 : 4)}${ph ? title((iw - tw) / 2, 25) : title(22, hh * .52) + bars(22, hh * .52 + 17, [120, 88], w === "pop" ? c.ol : c.ink)}`);
  const tile = (x, y, a, b, st) => `<rect x="${r1(x)}" y="${r1(y)}" width="${a}" height="${b}" rx="${w === "pop" ? 7 : 0}" fill="${c.tile}" stroke="${edge}" stroke-width="${w === "pop" ? 2.4 : w === "pixel" ? 2.4 : 1.4}"/>${drawPlant(w, c, x + a / 2, y + b - 3, ph ? .2 : .38, st, 2)}`;
  const y = m + hh + (ph ? 10 : 14);
  if (ph) { s += bars(m, y, [104, 76], g.mu, 4, 9); const sy = y + 21, sh = H - m - sy, th = 27, gp = (sh - th * 3) / 4; s += pic(m, sy, iw, r1(sh), `<rect width="${iw}" height="${sh}" fill="${c.bg}"/>` + [0, 1, 2].map((i) => tile(8, gp + i * (th + gp), 32, th, i) + bars(48, r1(gp + i * (th + gp) + 9), [[46, 38, 44][i], [32, 40, 28][i]], c.ink, 4, 8)).join("")); return s; }
  s += bars(m, y, [350, 268], g.mu, 5, 11);
  const sy = y + 28, sh = H - 14 - sy, sw = 246;
  s += pic(m, sy, sw, sh, `<rect width="${sw}" height="${sh}" fill="${c.bg}"/>` + [0, 1, 2].map((i) => tile(14 + i * 83, 10, 52, 48, i) + bars(20 + i * 83, 65, [40], c.ink, 4) + (i < 2 ? `<path d="M${72 + i * 83} 34h17m-5 -4.5l5 4.5l-5 4.5" fill="none" stroke="${w === "deco" ? c.stem : c.ink}" stroke-width="${w === "pop" ? 2.6 : 1.8}"/>` : "")).join(""));
  s += bars(280, sy + 6, [100, 84, 94], g.mu, 5, 11);
  return s + `<rect x="281" y="${sy + 48}" width="86" height="27" rx="${w === "pop" ? 13 : 0}" fill="${c.bt}" ${w === "pop" ? `stroke="${c.ol}" stroke-width="2.4"` : ""}/><path d="M315 ${sy + 61.5}h17m-5 -4.5l5 4.5l-5 4.5" fill="none" stroke="${c.bi}" stroke-width="2"/>`;
}
export const LOOKS = ["plain", "pixel", "print", "blue", "pop", "deco"];
