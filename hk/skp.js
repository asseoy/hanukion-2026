// The real structures, from the tribe's own SketchUp plan of the event (מפת חנוכיון 2026.skp): every panel, edge and position. Colours follow the photographs.
import * as THREE from 'three';
import { V, C } from './kit.js';
import { flake } from './yeti.js';
const HERE = new URL('./', import.meta.url).href;
let D = null; export const loadPlan = async () => D || (D = await fetch(HERE + 'hk_plan.json').then(r => r.json()));

// cloth, sticks and poles of one structure
export function plan(k, name, o = {}) {
  const S = D[name], P = []; for (let i = 0; i < S.v.length; i += 3) P.push(V(S.v[i] / 100, S.v[i + 1] / 100, S.v[i + 2] / 100)); const col = S.c.map(c => C(c));
  for (const f of S.f) { const rim = f[0] & 1, c = col[f[0] >> 1], pts = []; for (let i = 1; i < f.length; i++) pts.push(P[f[i]].clone()); const n = k.nrm(pts), h = Math.abs(Math.sin(n.x * 91.7 + n.y * 47.3 + n.z * 23.1 + (f[0] >> 1) * 1.7)), j = rim ? 1 + .07 * (k.rnd() * 2 - 1) : 1; k.faces.push({ P: pts, c: [c.r * j, c.g * j, c.b * j], uv: null, g: o.g || 0, t: o.t ?? .6, seed: rim ? k.rnd() : h, rim }); }
  const tied = new Set(); for (let i = 0; i < S.e.length; i += 3) { const a = P[S.e[i]], b = P[S.e[i + 1]]; if (!S.e[i + 2]) { k.edge(a, b, 's'); continue; }
    const r = o.r || .034; k.poles.push({ a, b, r: r * (.85 + .35 * k.rnd()), s: k.rnd() }); const d = b.clone().sub(a).normalize(); for (const [q, id] of [[a, S.e[i]], [b, S.e[i + 1]]]) if (!tied.has(id)) { tied.add(id); k.lash(q, d, r); } }
  return P;
}
// ---- what the plan leaves out and the photographs show: inner towers of lashed poles, ladder, guy ropes, lights ----
const near = (nm, p) => { const v = D[nm].v; let q = null, m = 9e9; for (let i = 0; i < v.length; i += 3) { const d = (v[i] / 100 - p[0]) ** 2 + (v[i + 1] / 100 - p[1]) ** 2 + (v[i + 2] / 100 - p[2]) ** 2; if (d < m) { m = d; q = [v[i] / 100, v[i + 1] / 100, v[i + 2] / 100]; } } return q; };
export const gate = k => {
  plan(k, 'gate', { t: .9, r: .038 }); for (const [x, y, z, r] of D.flakes) flake(k, x, y, z, r, r > .42 ? '#9fd4f3' : '#eef5fa');
  k.at(-18.3, 0, 0); k.tower(-.95, .95, 31.0, 32.2, [0, 1.35, 2.7, 3.9], .052, { x: 1 }); k.at(-21.6, 0, 0); k.tower(-1.0, 1.0, 31.2, 32.4, [0, 1.3, 2.6], .05, { x: 1 }); k.at();
  for (const z of [32.6, 30.6]) k.leds.push([V(-15.3, 2.75, z), '#bfe4ff', 3]);
  for (const [a, b] of [[[-13.6, 4.4, 34.0], [-9.9, 1.9, 33.95]], [[-13.6, 4.4, 34.0], [-11.9, .1, 35.7]], [[-20.6, 4.6, 32.9], [-24.7, .05, 34.6]], [[-21.8, 3.9, 30.6], [-24.6, .05, 30.4]], [[-16.2, 3.7, 31.4], [-13.5, 3.2, 29.6]]]) k.ropeW(near('gate', a), b, .10, .011);
};
export const nianP = k => { plan(k, 'nian', { r: .032 }); k.at(-3.1, 0, -21.6); k.tower(-1.0, 1.0, -.7, .7, [0, 1.35, 2.7, 3.9], .058, { x: 1 }); k.at(-3.1, 0, -26.6); k.tower(-.9, .9, -1, 1, [0, 1.5, 2.9], .055, { x: 1 }); k.at();
  for (const s of [-1, 1]) k.pole([-3.55 + s * .21, 0, -18.9], [-3.5 + s * .19, 3.05, -20.3], .034, { l: 0, c: '#a08468' }); for (let i = 1; i < 10; i++) k.box(.44, .045, .045, '#b08f6c', -3.55 + i * .005, i * .3, -18.9 - i * .138); };
export const baseP = k => { const P = plan(k, 'base', { r: .035 }), S = D.base; for (let i = 0; i < S.e.length; i += 3) if (S.e[i + 2]) { const a = P[S.e[i]], b = P[S.e[i + 1]]; if (a.z > -18.6 && b.z > -18.6 && a.distanceTo(b) > .8) k.led(a.clone().add(V(0, .05, .05)), b.clone().add(V(0, .05, .05)), .16, i % 2 ? '#ffb347' : '#ff6a3a'); } };
export const warriorP = k => { plan(k, 'warrior', { r: .032 }); k.at(-9.25, 0, -22.2); k.tower(-1.05, 1.05, -.95, .75, [0, 1.3, 2.6, 3.7], .064, { x: 1 }); k.at(); };
export const ribbonP = k => { const P = plan(k, 'ribbon', { r: .04, t: 1.6, g: .06 }), S = D.ribbon; for (let i = 0; i < S.e.length; i += 3) { const a = P[S.e[i]], b = P[S.e[i + 1]]; if (Math.abs(a.x - b.x) > .9 && a.y > 2) k.led(a.clone().add(V(0, .05, .05)), b.clone().add(V(0, .05, .05)), .2, i % 2 ? '#ffd26a' : '#ff6a3a'); } k.at(-6.1, 0, -25.6); k.tower(-.6, .6, -.6, .6, [0, 1.6, 3.2, 4.7], .055, { x: 1 }); k.at(); };
export const rhinoP = k => { plan(k, 'rhino', { r: .03 }); k.at(3.9, 0, -21.4); k.tower(-.9, .9, -.7, .7, [0, 1.3, 2.6], .056, { x: 1 }); k.at(5.5, 0, -25.6); k.tower(-.8, .8, -.9, .9, [0, 1.3, 2.4], .054, { x: 1 }); k.at(); };
export const shrinesP = k => { const P = plan(k, 'shrines'); for (const [x, z, a] of [[-13.27, -17.95, .12], [7.4, -17.7, -.12]]) { k.leds.push([V(x - .55, 2.0, z + .5), '#ff6a30', 3], [V(x + .55, 2.0, z + .5), '#ff6a30', 3]); } };
export const ropes = k => {
  k.at(); const w = [[-10.9, 4.4, -20.9], [-7.6, 4.4, -21.0], [-10.2, 6.1, -20.4], [-8.3, 6.1, -20.4], [-7.0, 5.0, -20.6]], n = [[-4.9, 4.3, -20.4], [-1.5, 4.3, -20.4], [-4.6, 5.5, -20.4], [-1.6, 5.5, -20.4], [-4.7, 4.2, -24.5], [-1.4, 4.2, -24.5]], r = [[2.5, 4.1, -20.0], [4.6, 4.2, -20.2], [3.2, 4.8, -20.4], [6.6, 3.6, -23.5], [2.6, 3.2, -22.5]];
  const L = [[w[0], [-15.6, 0, -15.4]], [w[0], [-16.2, 0, -19.8]], [w[2], [-16.6, 0, -24.8]], [w[2], [-14.6, 0, -28.6]], [w[3], [-9.4, 0, -29.6]], [w[0], [-17.45, 1.35, -13.35]], [w[0], [-17.45, 1.6, -13.35]], [w[1], [-7.4, 0, -15.0]], [w[4], [-5.6, 0, -15.2]], [w[4], [-6.9, 0, -15.1]], [w[1], [-8.6, 0, -15.0]],
    [n[0], [-9.3, 0, -15.3]], [n[0], [-7.9, 0, -15.0]], [n[2], [-10.4, 0, -27.2]], [n[4], [-8.0, 0, -29.6]], [n[1], [2.9, 0, -15.1]], [n[1], [1.6, 0, -14.9]], [n[3], [1.3, 0, -28.4]], [n[5], [.6, 0, -30.0]], [r[0], [-.9, 0, -15.0]], [r[0], [.2, 0, -14.9]], [r[4], [.5, 0, -25.4]], [r[1], [13.75, 1.3, -13.4]], [r[1], [13.75, 1.55, -13.4]], [r[2], [9.9, 0, -15.0]], [r[3], [11.6, 0, -20.6]], [r[3], [11.9, 0, -25.8]], [r[3], [9.4, 0, -29.6]], [[-6.1, 5.6, -25.6], [-6.6, 0, -31.0]], [[1.4, 5.0, -24.6], [1.9, 0, -31.0]]];
  // every rope starts at a real corner of the figure
  const st = new Set(); for (const [a0, b] of L) { const a = near(w.includes(a0) ? 'warrior' : n.includes(a0) ? 'nian' : r.includes(a0) ? 'rhino' : 'ribbon', a0); k.ropeW([a[0] + k.rnd(-.06, .06), a[1] + k.rnd(-.12, .06), a[2]], b, k.rnd(.05, .22), k.rnd(.011, .015), k.rnd() < .5 ? '#ddcfa9' : '#cdbd95'); if (k.rnd() < .45) k.ropeW([a[0] + k.rnd(-.1, .1), a[1] - .25, a[2]], [b[0] + .06, b[1], b[2] + .04], k.rnd(.1, .3), .011, '#d3c39c'); const q = b.join(); if (b[1] < .1 && !st.has(q)) { st.add(q); k.pole([b[0], -.05, b[2]], [b[0] + (b[0] - a[0]) * .03, .34, b[2] + (b[2] - a[2]) * .03], .035, { l: 0 }); k.lashAt([b[0], .12, b[2]], [0, 1, 0], .035); } }
};

// the second stage under the big roof, the flame gate on the way to the lawn, and the festival field: all from the plan
const glow = (k, from, test, g) => { for (let i = from; i < k.faces.length; i++) if (test(k.faces[i])) k.faces[i].g = g; };
export const cstageP = k => { plan(k, 'cstage', { r: .03, t: .8, g: -.15 });      // deep in the shade of the big roof: its own lamps are on in the day too
  for (const z of [-10.1, -8.9, -7.6, -2.9, -1.6, -.3]) k.leds.push([V(7.95, 1.75, z), '#ff7a30', 2.4]); };
export const flameP = k => { const n = k.faces.length; plan(k, 'flame', { r: .038, t: .9 }); glow(k, n, f => f.c[0] > .6 && f.c[1] > .12, .42); };
export const eastP = k => { const n = k.faces.length; plan(k, 'east', { r: .034, t: .9 }); glow(k, n, f => f.c[0] > .6 && f.c[1] > .15 && f.c[2] < .06, .12); };
