// Stone patio, drawn from the site measurements. x along the house, z out from the wall, y up. Inches.
import { THREE, box, slabY, mat, viewer, sheet, line, rect, poly, ft } from "./kit.js";

const PW = 270, PD = 163, R = 36, B = 8;        // patio, rounded corners, border
const POSTS = [38, 121, 212], POST_Z = 144;
const DOOR = { x: 226, w: 44, d: 47 };          // kerbed step at the basement door
const WALK = { cx: 3, cz: 39, r0: 43, r1: 86 }, CURB = { z: 81, len: 44, w: 8 };
const PAVER = 2.375, CHIP = 1, STONE = 6;       // layers, top to bottom
// The site is set out below from the door end. Seen facing the house it runs the other way, so it is drawn through
// flip(). The paver pattern is not flipped: it turns the way it was laid.
const flip = x => PW - x, flipAll = pts => pts.map(([x, z]) => [flip(x), z]);
const FALL = .25 / 12;                          // a quarter inch per foot, away from the house
const COL = { port: "#8d8f93", terra: "#a99a90", old: "#8a7068" };

// One 24" pinwheel: four 12x8, four 4x8 and an 8x8 in the middle
const UNIT = [["old", 0, 0, 8, 4], ["port", 0, 4, 8, 12], ["port", 8, 0, 12, 8], ["old", 20, 0, 4, 8], ["terra", 8, 8, 8, 8],
  ["port", 16, 8, 8, 12], ["old", 16, 20, 8, 4], ["old", 0, 16, 4, 8], ["port", 4, 16, 12, 8]];
// Patio outline set in by `i`, house side last
const outline = (i, step = 6) => {
  const p = [[i, 0]], r = R - i, arc = (cx, cz, a) => { for (let k = 0; k <= step; k++) { const t = a + Math.PI / 2 * k / step; p.push([cx + r * Math.cos(t), cz + r * Math.sin(t)]); } };
  // walk from the house down one side, round both corners and back
  p.length = 0; p.push([PW - i, 0]); arc(PW - R, PD - R, 0); arc(R, PD - R, Math.PI / 2); p.push([i, 0]);
  return p;
};
// Cut a polygon to a convex outline (Sutherland-Hodgman)
function clip(pts, edge) {
  for (let i = 0; i < edge.length && pts.length; i++) {
    const [ax, az] = edge[i], [bx, bz] = edge[(i + 1) % edge.length], side = ([x, z]) => (bx - ax) * (z - az) - (bz - az) * (x - ax);
    if (Math.hypot(bx - ax, bz - az) < 1e-6) continue;
    const out = [];
    pts.forEach((p, k) => { const q = pts[(k + 1) % pts.length], a = side(p), b = side(q); if (a >= -1e-6) out.push(p); if ((a > 1e-6 && b < -1e-6) || (a < -1e-6 && b > 1e-6)) { const t = a / (a - b); out.push([p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])]); } });
    pts = out;
  }
  return pts;
}
const area = p => Math.abs(p.reduce((s, [x, z], i) => { const [u, v] = p[(i + 1) % p.length]; return s + x * v - u * z; }, 0)) / 2;
const J = .18;                                  // half a joint
const stones = [];                              // {k: kind, p: [[x, z]...], up: height above the patio}
const inner = outline(B, 10);
for (let gx = B; gx < PW; gx += 24) for (let gz = 0; gz < PD; gz += 24) for (const [k, x, z, w, h] of UNIT) {
  const a = gx + x + J, b = gz + z + J, c = gx + x + w - J, d = gz + z + h - J;
  const p = clip([[a, b], [c, b], [c, d], [a, d]], inner);
  if (p.length > 2 && area(p) > 3) stones.push({ k, p, up: 0 });
}
// border, one course round the three open sides
{
  const pts = []; let prev;
  const walk = (from, to) => { const L = Math.hypot(to[0] - from[0], to[1] - from[1]), n = Math.round(L / 8); for (let i = 0; i < n; i++) pts.push([from, to].reduce((_, __, k, a) => [a[0][0] + (a[1][0] - a[0][0]) * i / n, a[0][1] + (a[1][1] - a[0][1]) * i / n])); };
  const turn = (cx, cz, a) => { const n = Math.round(R * Math.PI / 2 / 8); for (let i = 0; i < n; i++) { const t = a + Math.PI / 2 * i / n; pts.push([cx + R * Math.cos(t), cz + R * Math.sin(t)]); } };
  walk([PW, 0], [PW, PD - R]); turn(PW - R, PD - R, 0); walk([PW - R, PD], [R, PD]); turn(R, PD - R, Math.PI / 2); walk([0, PD - R], [0, 0]); pts.push([0, 0]);
  const inward = ([x, z]) => z <= PD - R ? [x > PW / 2 ? PW - B : B, z] : x >= PW - R || x <= R ? (c => { const d = Math.hypot(x - c, z - PD + R); return [c + (x - c) * (R - B) / d, PD - R + (z - PD + R) * (R - B) / d]; })(x > PW / 2 ? PW - R : R) : [x, PD - B];
  const mix = (p, q, t) => [p[0] + (q[0] - p[0]) * t, p[1] + (q[1] - p[1]) * t];
  for (let i = 0; i + 1 < pts.length; i++) { const a = pts[i], b = pts[i + 1], c = inward(b), d = inward(a), e = J / 8; stones.push({ k: "terra", p: [mix(a, b, e), mix(b, a, e), mix(c, d, e), mix(d, c, e)], up: 0 }); }
}
// curved walkway: rings of stone cut to the curve, with a straight end
{
  const rings = [[WALK.r0, 8], [WALK.r0 + 8, 13.5], [WALK.r0 + 21.5, 13.5], [WALK.r0 + 35, 8]], end = Math.PI - .0, start = Math.PI / 2 + .13;
  rings.forEach(([r, w], n) => {
    const m = Math.max(4, Math.round((end - start) * (r + w / 2) / (n % 3 ? 11 : 8))), at = (q, t) => [WALK.cx + q * Math.cos(t), WALK.cz + q * Math.sin(t)];
    for (let i = 0; i < m; i++) { const g = J / r, a = start + (end - start) * i / m + g, b = start + (end - start) * (i + 1) / m - g; stones.push({ k: n % 3 ? ["port", "old", "port"][i % 3] : "terra", p: [at(r + J, a), at(r + w - J, a), at(r + w - J, b), at(r + J, b)], up: 4 }); }
    const x = WALK.cx - r - w, rows = n % 3 ? 4 : 5; for (let i = 0; i < rows; i++) stones.push({ k: n % 3 ? ["port", "port", "old"][i % 3] : "terra", p: [[x + J, 39 * i / rows + J], [x + w - J, 39 * i / rows + J], [x + w - J, 39 * (i + 1) / rows - J], [x + J, 39 * (i + 1) / rows - J]], up: 4 });
  });
}
const walkShape = () => { const p = [], a0 = Math.PI / 2 + .13; for (let i = 0; i <= 14; i++) { const t = a0 + (Math.PI - a0) * i / 14; p.push([WALK.cx + WALK.r1 * Math.cos(t), WALK.cz + WALK.r1 * Math.sin(t)]); } p.push([WALK.cx - WALK.r1, 0], [WALK.cx - WALK.r0, 0]); for (let i = 14; i >= 0; i--) { const t = a0 + (Math.PI - a0) * i / 14; p.push([WALK.cx + WALK.r0 * Math.cos(t), WALK.cz + WALK.r0 * Math.sin(t)]); } return p; };

// all the stones of one kind as a single mesh
function prisms(list, y0, y1, m) {
  const v = [];
  for (const { p, up } of list) {
    const cw = p.reduce((s, [x, z], i) => { const [u, w] = p[(i + 1) % p.length]; return s + x * w - u * z; }, 0) > 0 ? p : [...p].reverse();
    const T = ([x, z]) => [x, y1 + up - z * FALL * !up, z], L = ([x, z]) => [x, y0 + up - z * FALL * !up, z];
    for (let i = 1; i + 1 < cw.length; i++) v.push(...T(cw[0]), ...T(cw[i + 1]), ...T(cw[i]));
    cw.forEach((a, i) => { const b = cw[(i + 1) % cw.length]; v.push(...T(a), ...T(b), ...L(a), ...T(b), ...L(b), ...L(a)); });
  }
  const g = new THREE.BufferGeometry(); g.setAttribute("position", new THREE.Float32BufferAttribute(v, 3)); g.computeVertexNormals();
  const o = new THREE.Mesh(g, m); o.castShadow = o.receiveShadow = true; return o;
}

function build(scene) {
  const brick = mat("#6f3d33"), red = mat("#6b2f25"), conc = mat("#b9b6ae"), kerb = mat("#a39e96"), white = mat("#f4f4f0"), glass = mat("#5b7280", { roughness: .2 }), grass = mat("#6d8a4c"), sand = mat("#4e4a46"), chip = mat("#8c959b"), base = mat("#6c747a"), earth = mat("#6b5743");
  const pave = new THREE.Group(), walk = new THREE.Group(), deck = new THREE.Group(), house = new THREE.Group(), layers = new THREE.Group(), lawn = new THREE.Group(); scene.add(pave, walk, deck, house, layers, lawn);
  const flat = { side: THREE.DoubleSide };
  for (const k in COL) { pave.add(prisms(stones.filter(s => s.k === k && !s.up), -PAVER, 0, mat(COL[k], flat))); walk.add(prisms(stones.filter(s => s.k === k && s.up), -PAVER, 0, mat(COL[k], flat))); }
  const under = slabY(outline(.3), -PAVER, -.5, sand); under.rotation.x = FALL; pave.add(under);
  walk.add(slabY(walkShape(), -4, 3.4, sand), box(-CURB.w, -4, CURB.z, 0, 6, CURB.z + CURB.len, kerb));
  // kerbed step at the door
  const { x, w, d } = DOOR; for (const q of [[x, -8, x + w, 0], [x, -d, x + w, -d + 8], [x, -d + 8, x + 8, -8], [x + w - 8, -d + 8, x + w, -8]]) walk.add(box(q[0], -4, q[1], q[2], 6, q[3], kerb));
  walk.add(box(x + 8, -4, -d + 8, x + w - 8, 5, -8, conc));
  // house: wall behind the patio, stepping back at the door
  house.add(box(-10, -6, -8, x, 92, 0, brick), box(x - 8, -6, -d - 8, x, 92, 0, brick), box(x - 8, -6, -d - 8, x + w + 40, 92, -d, brick), box(x + 5, 6, -d - 1, x + w - 5, 84, -d + 1, white));
  house.add(box(76, 26, -2, 150, 72, 1.5, white)); for (const q of [79, 103.5, 128]) house.add(box(q, 29, 0, q + 19.5, 69, 2, glass));
  // deck on three posts
  for (const q of POSTS) { const c = new THREE.Mesh(new THREE.CylinderGeometry(5.5, 5.5, 14, 24), conc); c.position.set(q, 1, POST_Z); c.castShadow = true; deck.add(c, box(q - 2.75, 8, POST_Z - 2.75, q + 2.75, 76, POST_Z + 2.75, red)); }
  deck.add(box(0, 76, POST_Z - 3, 242, 86, POST_Z + 3, red)); for (let q = 0; q <= 242; q += 16) deck.add(box(q - .75, 78, 0, q + .75, 86, 160, red));
  for (let z = 0; z < 160; z += 5.7) deck.add(box(-1, 86, z, 243, 87.2, z + 5.4, red));
  // base layers, pulled apart
  const at = (y0, y1, m) => layers.add(slabY(outline(0), y0, y1, m)); at(-PAVER - 9 - CHIP, -PAVER - 9, chip); at(-PAVER - 19 - STONE, -PAVER - 19, base); at(-PAVER - 38, -PAVER - 34, earth);
  lawn.add(box(-160, -8, 0, 330, -5.5, 250, grass), box(x, -8, -d, 330, -5.5, 0, grass), box(-160, -8, -50, -10, -5.5, 0, grass));
  for (const g of [walk, deck, house, lawn]) { g.scale.x = -1; g.position.x = PW; }
  const show = (...on) => () => [pave, walk, deck, house, layers, lawn].forEach(g => { g.visible = on.includes(g); });
  return { "Patio": show(pave, walk, house, lawn), "With the deck": show(pave, walk, house, lawn, deck), "Layers": show(pave, layers) };
}
const at = [160, 0, 70];
viewer(document.getElementById("model"), { size: 240, build, views: {
  "Corner": { at, from: [-.55, .8, 1], zoom: 1.12 }, "Above": { at, from: [0, 1, .02] }, "Walkway": { at: [280, 0, 75], from: [1, .9, .9], zoom: .7 }, "Low": { at, from: [.35, .22, 1] } } });

/* ---------- drawings ---------- */
const PALE = "#eceae4", LIGHT = { port: "#cfd4da", terra: "#e6dbd1", old: "#cbb3aa" };
const $ = id => document.getElementById(id), stone = s => poly(s.p.map(q => q.map(n => +n.toFixed(1))), LIGHT[s.k], 'stroke-width=".5"');
sheet($("plan"), [-42, -96, 444, 304], ({ text, dim }) => {
  const box2 = (x, z, w, h, fill) => rect(flip(x + w), z, w, h, fill);
  let o = poly(flipAll([[-10, 0], [-10, -76], [312, -76], [312, -DOOR.d], [DOOR.x, -DOOR.d], [DOOR.x, 0]]), PALE) + text(flip(108), -38, "House");
  o += stones.map(s => stone(s.up ? { ...s, p: flipAll(s.p) } : s)).join("") + box2(-CURB.w, CURB.z, CURB.w, CURB.len, "#dcdad4") + box2(DOOR.x, -DOOR.d, DOOR.w, DOOR.d, "#dcdad4") + box2(DOOR.x + 8, -DOOR.d + 8, DOOR.w - 16, DOOR.d - 16, PALE);
  for (const x of POSTS) o += `<circle cx="${flip(x)}" cy="${POST_Z}" r="5.5" fill="#fff" stroke="#1f2a30"/>`;
  return o + dim(PW, PD, 0, PD, -26) + dim(0, PD, 0, 0, -24) + dim(flip(WALK.cx - WALK.r0), 0, flip(WALK.cx - WALK.r1), 0, -18) + dim(0, 0, 0, -DOOR.d, -24, DOOR.d + '"');
});
sheet($("unit"), [-9, -9, 42, 42], ({ text, dim }) => UNIT.map(([k, x, z, w, h]) => rect(x, z, w, h, LIGHT[k]) + text(x + w / 2, z + h / 2, w * h === 32 ? "4×8" : w * h === 64 ? "8×8" : "12×8", w * h === 32 && h > w ? `transform="rotate(-90 ${x + w / 2} ${z + h / 2})"` : "")).join("") + dim(24, 24, 0, 24, -4.5) + dim(0, 24, 0, 0, -4.5));
// Section: heights drawn four times as tall as lengths, so the layers and the fall can be seen
sheet($("section"), [-34, -66, 226, 142], ({ u, text, dim }) => {
  const k = 4, y = (x, h) => (h + x * FALL) * k, band = (a, b, f) => poly([[0, y(0, a)], [PD, y(PD, a)], [PD, y(PD, b)], [0, y(0, b)]], f);
  let o = rect(-20, -44, 20, 92, PALE) + text(-10, -8, "House", 'transform="rotate(-90 -10 -8)"') + band(0, PAVER, LIGHT.port) + band(PAVER, PAVER + CHIP, "#b9c2c8") + band(PAVER + CHIP, PAVER + CHIP + STONE, "#98a2a9");
  for (let x = 8; x < PD; x += 8) o += line(x, y(x, 0), x, y(x, PAVER));
  const note = (x, h, tx, ty, t) => line(x, y(x, h), tx, ty + 5 * u, 'stroke-dasharray="1.5 1.5"') + text(tx, ty, t);
  o += note(28, 1.2, 46, -46, "Pavers, 2⅜\"") + note(66, PAVER + .5, 84, -29, "⅜\" chip stone, 1\" deep") + text(PD / 2, y(PD / 2, PAVER + CHIP + 3), "¾\" stone, 6\" deep, compacted");
  return o + text(128, -8, "falls ¼\" per foot →") + dim(0, y(0, 9.4), PD, y(0, 9.4), 20);
});
