// Front porch and steps, drawn from the site measurements. x across, y up, z out from the wall. Inches.
import { THREE, box, slabX, mat, viewer, sheet, rect, poly, ft } from "./kit.js";

const W = 94, H = 37.5, D = 41;                 // overall width, landing height, landing depth
const RISE = 6.45, RUN = 10.75, RISERS = 6;     // five treads below the landing
const DOOR = 36, FRAME = 72, DOOR_H = 82;
const POST = 5.25, POST_Z = [3.5, 37.5], RAIL = 36, DECK = 1, RIM = 7.25, STRINGERS = 7;
const BACK = 1.6;                               // stringers stop this far behind the tread edge, leaving room for the riser board
const TREADS = Array.from({ length: RISERS - 1 }, (_, i) => ({ y: H - RISE * (i + 1), z: D + RUN * i }));
const FRONT = D + RUN * (RISERS - 1), LOW = TREADS.at(-1).y, NEWEL_Z = FRONT - 5;
const PX = W / 2 - POST / 2 - .6;               // middle of the posts, each side
const slope = z => H + RAIL - 2 - (z - POST_Z[1]) * RISE / RUN;    // top of the stair rail
// Steps in outline, [z, y] down to the ground: the shape of a stringer
const stringer = () => {
  const p = [[D, H - RISE - DECK]];
  TREADS.forEach((t, i) => { p.push([t.z + RUN - BACK, t.y - DECK]); if (TREADS[i + 1]) p.push([t.z + RUN - BACK, TREADS[i + 1].y - DECK]); });
  return [...p, [FRONT - BACK, 0], [FRONT - 9, 0], [D, H - RISE - DECK - 9]];
};
const balusters = (a, b, n) => Array.from({ length: n }, (_, i) => a + (b - a) * (i + 1) / (n + 1));
const LAND_B = balusters(POST_Z[0] + POST / 2, POST_Z[1] - POST / 2, 5), STAIR_B = balusters(POST_Z[1] + POST / 2, NEWEL_Z - POST / 2, 8);

function build(scene) {
  const cedar = mat("#c98f55"), cedar2 = mat("#d8a268"), cedar3 = mat("#bd8248"), frame = mat("#b9a77c"), brick = mat("#7d4a3c"), white = mat("#f4f4f0"), glass = mat("#5b7280", { roughness: .2 }), stone = mat("#a9a59b"), grass = mat("#6d8a4c"), conc = mat("#b5b3ad");
  const skin = new THREE.Group(), bones = new THREE.Group(), site = new THREE.Group(); scene.add(skin, bones, site);
  // house and ground
  site.add(box(-110, 0, -6, -FRAME / 2, 150, 0, brick), box(FRAME / 2, 0, -6, 110, 150, 0, brick), box(-FRAME / 2, H + 1 + DOOR_H, -6, FRAME / 2, 150, 0, brick), box(-FRAME / 2, 0, -6, FRAME / 2, H + 1, 0, brick));
  site.add(box(-FRAME / 2, H + 1, -5, FRAME / 2, H + 1 + DOOR_H, -2.5, white), box(-DOOR / 2, H + 2, -3, DOOR / 2, H + DOOR_H - 3, -1.6, white), box(-11, H + 58, -2, 11, H + 72, -1.2, glass));
  for (const s of [-1, 1]) site.add(box(s * 27 - 4, H + 10, -3, s * 27 + 4, H + 74, -2, glass), box(s * 21 - 1, H + 1, -3, s * 21 + 1, H + DOOR_H, -1, white));
  for (let y = 2.7; y < 150; y += 2.7) for (const [a, b] of y > H + 1 && y < H + 1 + DOOR_H ? [[-110, -FRAME / 2], [FRAME / 2, 110]] : [[-110, 110]]) { const m = box(a, y - .2, -.3, b, y + .2, .08, mat("#b9a498")); m.castShadow = false; site.add(m); }
  site.add(box(-110, -4, -6, 110, -.1, FRONT + 44, stone), box(-110, -4, FRONT + 44, 110, .3, FRONT + 90, grass));
  // frame
  for (const s of [-1, 1]) for (const z of POST_Z) {
    bones.add(box(s * PX - 1.75, 2, z - 1.75, s * PX + 1.75, H + RAIL + 2, z + 1.75, frame));
    const pier = new THREE.Mesh(new THREE.CylinderGeometry(5, 5, 3, 24), conc); pier.position.set(s * PX, .8, z); pier.castShadow = true; bones.add(pier);
  }
  const top = H - DECK, bot = top - RIM;
  bones.add(box(-W / 2 + 1, bot, 1, W / 2 - 1, top, 2.5, frame), box(-W / 2 + 1, bot, D - 2.5, W / 2 - 1, top, D - 1, frame));
  for (let i = 0; i < 7; i++) { const x = -W / 2 + 1.75 + i * (W - 3.5) / 6; bones.add(box(x - .75, bot, 2.5, x + .75, top, D - 2.5, frame)); }
  for (let i = 0; i < STRINGERS; i++) { const x = -W / 2 + 2 + i * (W - 4) / (STRINGERS - 1); bones.add(slabX(stringer(), x - .75, x + .75, frame)); }
  for (const s of [-1, 1]) bones.add(box(s * PX - 1.75, LOW - 5, NEWEL_Z - 1.75, s * PX + 1.75, slope(NEWEL_Z) + 2, NEWEL_Z + 1.75, frame));
  // cedar
  const n = Math.round(D / 5.9); for (let i = 0; i < n; i++) skin.add(box(-W / 2, H - DECK, i * D / n + .1, W / 2, H, (i + 1) * D / n - .1, i % 2 ? cedar : cedar2));
  for (const t of TREADS) for (const k of [0, 1]) skin.add(box(-W / 2, t.y - DECK, t.z - .6 + k * RUN / 2, W / 2, t.y, t.z + (k + 1) * RUN / 2 - .15, k ? cedar2 : cedar));
  [H, ...TREADS.map(t => t.y)].forEach((y, i) => { const z = D + RUN * i - .8, y0 = i < TREADS.length ? TREADS[i].y : 0; skin.add(box(-W / 2 + .3, y0, z - .8, W / 2 - .3, y - DECK, z, cedar3)); });
  for (const s of [-1, 1]) {
    const x = s * (W / 2 - .5);
    for (let y = .6; y < H - DECK - 1; y += 5.9) skin.add(box(x - .4, y, 1, x + .4, Math.min(y + 5.6, H - DECK), D - 1, y % 2 > 1 ? cedar : cedar3));
    const side = stringer(); side.pop(); side.splice(-1, 1, [D, 0]); skin.add(slabX(side, x - .4, x + .4, cedar3));
    for (const [z, y0, y1] of [...POST_Z.map(z => [z, H, H + RAIL + 2]), [NEWEL_Z, LOW, slope(NEWEL_Z) + 2]]) {
      const c = s * PX; skin.add(box(c - POST / 2, y0, z - POST / 2, c + POST / 2, y1, z + POST / 2, cedar2), box(c - 3.5, y1, z - 3.5, c + 3.5, y1 + 1.4, z + 3.5, cedar), box(c - 2.4, y1 + 1.4, z - 2.4, c + 2.4, y1 + 2.4, z + 2.4, cedar));
    }
    for (const y of [H + 3.5, H + RAIL - 1.5]) skin.add(box(s * PX - 1.2, y, POST_Z[0], s * PX + 1.2, y + 1.5, POST_Z[1], cedar));
    for (const d of [0, -30]) { const a = POST_Z[1], b = NEWEL_Z; skin.add(slabX([[a, slope(a) + d], [b, slope(b) + d], [b, slope(b) + d - 1.8], [a, slope(a) + d - 1.8]], s * PX - 1.2, s * PX + 1.2, cedar)); }
    for (const z of LAND_B) skin.add(box(s * PX - .7, H + 4, z - .7, s * PX + .7, H + RAIL - 1, z + .7, cedar2));
    for (const z of STAIR_B) skin.add(box(s * PX - .7, slope(z) - 31, z - .7, s * PX + .7, slope(z) - 1, z + .7, cedar2));
  }
  return { "Finished": () => { skin.visible = true; }, "Frame only": () => { skin.visible = false; } };
}
const at = [0, 36, 46];
viewer(document.getElementById("model"), { size: 138, build, views: {
  "Corner": { at, from: [-.75, .5, 1], zoom: 1.12 }, "Front": { at, from: [0, .12, 1] }, "Side": { at, from: [1, .1, .12] }, "Above": { at, from: [0, 1, .35] } } });

/* ---------- drawings ---------- */
const WOOD = "#e9cfa9", WOOD2 = "#f2dfc2", PALE = "#eceae4", GROUND = "#d8d6cf";
const $ = id => document.getElementById(id);
sheet($("plan"), [-92, -26, 184, 170], ({ u, text, dim }) => {
  let o = rect(-92, -26, 184, 26, PALE) + text(0, -13, "House");
  const n = Math.round(D / 5.9); for (let i = 0; i < n; i++) o += rect(-W / 2, i * D / n, W, D / n, WOOD2);
  TREADS.forEach(t => { o += rect(-W / 2, t.z, W, RUN, WOOD); });
  for (const s of [-1, 1]) { o += rect(s * PX - 1, POST_Z[0], 2, NEWEL_Z - POST_Z[0], "#fff"); for (const z of [...POST_Z, NEWEL_Z]) o += rect(s * PX - POST / 2, z - POST / 2, POST, POST, "#fff"); }
  o += text(0, D / 2, "Landing", 'paint-order="stroke"') + text(0, D + RUN * 2.5, "Down", 'paint-order="stroke"');
  return o + dim(W / 2, FRONT, -W / 2, FRONT, -15) + dim(-W / 2, D, -W / 2, 0, -20) + dim(-W / 2, FRONT, -W / 2, D, -20) + dim(W / 2, 0, W / 2, FRONT, -20) +
    text(0, FRONT + 33, `Five treads, ${ft(RUN)} deep`);
});
sheet($("front"), [-92, -130, 184, 158], ({ text, dim }) => {
  const r = (x, y, w, h, f) => rect(x, -y - h, w, h, f);           // y up
  let o = rect(-92, 0, 184, 3, GROUND) + r(-FRAME / 2, H + 1, FRAME, DOOR_H, "#fff") + r(-DOOR / 2, H + 1, DOOR, DOOR_H - 2, PALE);
  for (const s of [-1, 1]) o += r(s * 27 - 4, H + 10, 8, 64, "#cdd8de");
  [H, ...TREADS.map(t => t.y)].forEach((y, i) => { const y0 = i < TREADS.length ? TREADS[i].y : 0; o += r(-W / 2, y0, W, y - y0, WOOD) + r(-W / 2, y - DECK, W, DECK, WOOD2); });
  for (const s of [-1, 1]) for (const [z, y0, y1] of [[1, H, H + RAIL + 2], [2, LOW, slope(NEWEL_Z) + 2]]) o += r(s * PX - POST / 2, y0, POST, y1 - y0, z > 1 ? WOOD2 : "#fff") + r(s * PX - 3.5, y1, 7, 1.5, WOOD);
  return o + dim(W / 2, 0, -W / 2, 0, -16) + dim(-W / 2, 0, -W / 2, -H, -20) + dim(W / 2, -H, W / 2, -(H + RAIL), 20) + text(0, -H - 46, "36\" door");
});
sheet($("side"), [-14, -92, 154, 122], ({ text, dim }) => {
  const r = (x, y, w, h, f) => rect(x, -y - h, w, h, f), up = p => p.map(([z, y]) => [z, -y]);
  let o = rect(-14, 0, 154, 3, GROUND) + r(-8, 0, 8, 90, PALE);
  for (const z of POST_Z) o += r(z - 1.75, 0, 3.5, H - DECK, WOOD2) + rect(z - 5, 0, 10, 14, "#dcdad4");
  o += r(1, H - DECK - RIM, D - 2, RIM, WOOD) + r(0, H - DECK, D, DECK, WOOD2) + poly(up(stringer()), WOOD);
  TREADS.forEach(t => { o += r(t.z - .6, t.y - DECK, RUN + .5, DECK, WOOD2); });
  for (const [z, y0, y1] of [...POST_Z.map(z => [z, H, H + RAIL + 2]), [NEWEL_Z, LOW, slope(NEWEL_Z) + 2]]) o += r(z - POST / 2, y0, POST, y1 - y0, "#fff") + r(z - 3.5, y1, 7, 1.5, WOOD);
  for (const y of [H + 3.5, H + RAIL - 1.5]) o += r(POST_Z[0] + POST / 2, y, POST_Z[1] - POST_Z[0] - POST, 1.5, WOOD2);
  const a = POST_Z[1] + POST / 2, b = NEWEL_Z - POST / 2; for (const d of [0, -30]) o += poly(up([[a, slope(a) + d], [b, slope(b) + d], [b, slope(b) + d - 1.8], [a, slope(a) + d - 1.8]]), WOOD2);
  for (const z of LAND_B) o += r(z - .7, H + 5, 1.4, RAIL - 6.5, "#fff");
  for (const z of STAIR_B) o += r(z - .7, slope(z) - 30, 1.4, 28, "#fff");
  return o + dim(0, 0, D, 0, 20) + dim(D, 0, FRONT, 0, 20) + dim(FRONT, 0, FRONT, -H, 16);
});
sheet($("stringer"), [D - 14, -38, 86, 54], ({ text, dim }) => {
  const s = stringer().map(([z, y]) => [z, -y]), t = TREADS[1], top = TREADS[0].y - DECK;
  return poly(s, WOOD) + dim(t.z + RUN - BACK, -(t.y - DECK), t.z - BACK, -(t.y - DECK), 4.5, ft(RUN)) +
    dim(TREADS[2].z + RUN - BACK, -(TREADS[3].y - DECK), TREADS[2].z + RUN - BACK, -(TREADS[2].y - DECK), 6, ft(RISE)) +
    dim(D, 0, FRONT - BACK, 0, 8) + dim(D, 0, D, -top, -6);
});
