// Section marks: always the same README page, with the part this section is about picked out in its colour.
import { GH } from "./looks.mjs";
export const ACC = [["#cf3f2c", "#ff8a75"], ["#b0541f", "#f2a65a"], ["#1f7a4d", "#58c98a"], ["#8a6414", "#e3bf6e"], ["#1c57b5", "#8fbcff"], ["#4c6f64", "#8fc7b9"], ["#1f4e79", "#7fb2dd"], ["#c4301f", "#ff7f6e"], ["#a03468", "#f09ac0"], ["#0f7285", "#6fc7d6"]];
export function mark(i, d, x, y) {
  const g = GH(d), a = ACC[i][d ? 1 : 0], s = `fill="${g.bg}" stroke="${g.ink}" stroke-width="2"`, pg = (x, y, w = 44, h = 54) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="5" ${s}/>`, b = (x, y, w, h = 4, f = g.mu) => `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="1" fill="${f}"/>`;
  const m = [
    () => pg(30, 1) + b(38, 30, 28) + b(38, 38, 28) + b(38, 46, 18) + `<path d="M4 6h44a4 4 0 0 1 4 4v14a4 4 0 0 1 -4 4h-30l-8 8v-8h-6a4 4 0 0 1 -4 -4v-14a4 4 0 0 1 4 -4z" fill="${a}" stroke="${g.bg}" stroke-width="2"/>` + b(9, 13, 32, 3, g.bg) + b(9, 19, 22, 3, g.bg),
    () => pg(14, 1) + b(22, 10, 20) + b(22, 38, 28) + b(22, 46, 18) + b(22, 19, 50, 12, a),
    () => pg(14, 1) + `<path d="M36 12v32" stroke="${a}" stroke-width="2.6"/>` + [12, 28, 44].map((y, k) => `<circle cx="36" cy="${y}" r="5.5" fill="${k === 2 ? a : g.bg}" stroke="${a}" stroke-width="2.6"/>`).join(""),
    () => pg(2, 1, 34) + b(9, 11, 20) + b(9, 19, 20) + b(9, 27, 14) + b(9, 35, 20) + `<rect x="42" y="1" width="34" height="54" rx="5" fill="${a}" stroke="${g.ink}" stroke-width="2"/><circle cx="64" cy="15" r="5" fill="${g.bg}"/><path d="M43 46l11 -16l9 10l5 -6l7 10" fill="none" stroke="${g.bg}" stroke-width="3"/>`,
    () => pg(14, 1) + [10, 24, 38].map((y, k) => `<rect x="21" y="${y}" width="9" height="9" rx="1.5" fill="${k < 2 ? a : g.bg}" stroke="${a}" stroke-width="1.8"/>` + b(35, y + 3, [16, 12, 15][k])).join("") + [10, 24].map((y) => `<path d="M23 ${y + 4.5}l2 2l3.5 -4" fill="none" stroke="${g.bg}" stroke-width="1.6"/>`).join(""),
    () => `<rect x="4" y="33" width="70" height="22" rx="4" ${s}/><rect x="10" y="17" width="26" height="16" rx="3" fill="${a}" stroke="${g.ink}" stroke-width="2"/><rect x="42" y="17" width="26" height="16" rx="3" fill="${g.bg}" stroke="${g.ink}" stroke-width="2"/><rect x="26" y="1" width="26" height="16" rx="3" fill="${a}" stroke="${g.ink}" stroke-width="2"/>` + b(12, 42, 54),
    () => `<rect x="14" y="1" width="44" height="54" rx="5" fill="none" stroke="${g.mu}" stroke-width="2" stroke-dasharray="5 4"/>` + b(22, 12, 20) + b(22, 21, 28) + `<circle cx="54" cy="42" r="12" fill="${g.bg}" stroke="${a}" stroke-width="3.4"/><path d="M47 42h13m-5 -5l5 5l-5 5" fill="none" stroke="${a}" stroke-width="3"/>`,
    () => pg(14, 1) + b(22, 11, 28) + b(22, 19, 28) + b(22, 27, 18) + `<circle cx="47" cy="42" r="9" fill="${a}"/><path d="M42 48v12l5 -4l5 4v-12" fill="${a}"/>`,
    () => pg(14, 1) + `<rect x="21" y="8" width="30" height="13" rx="2" fill="${a}"/><circle cx="27" cy="33" r="5.5" fill="${a}"/><path d="M37 38.500l6.500 -11l6.500 11z" fill="${a}"/>` + b(21, 45, 30),
    () => `<rect x="2" y="5" width="52" height="46" rx="5" ${s}/>` + b(10, 14, 26) + b(10, 23, 32, 11, a) + b(10, 40, 24) + `<rect x="46" y="15" width="26" height="40" rx="5" fill="${g.ink}" stroke="${g.bg}" stroke-width="2"/>` + b(51, 24, 16, 11, a) + b(51, 41, 16, 4, g.bg),
  ][i]();
  return `<g transform="translate(${x} ${y})">${m}</g>`;
}
