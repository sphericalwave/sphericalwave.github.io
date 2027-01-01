// Shared by the job pages: a small 3D viewer and a few helpers for dimensioned SVG drawings. Inches throughout.
import * as THREE from "three";
import { OrbitControls } from "three/addons/controls/OrbitControls.js";
export { THREE };

// 62.5 -> 5'-2½"; under two feet stays in inches
export function ft(n) {
  let q = Math.round(n * 4), f = 0;
  if (q >= 96) { f = Math.floor(q / 48); q -= f * 48; }
  const w = Math.floor(q / 4), frac = ["", "¼", "½", "¾"][q % 4];
  return (f ? f + "'-" : "") + (w || !frac ? w : "") + frac + '"';
}

/* ---------- 2D ---------- */
const INK = "#1f2a30", DIM = "#1d5a9e";
export const line = (x1, y1, x2, y2, o = "") => `<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${INK}" ${o}/>`;
export const rect = (x, y, w, h, fill = "none", o = "") => `<rect x="${x}" y="${y}" width="${w}" height="${h}" fill="${fill}" stroke="${INK}" ${o}/>`;
export const poly = (pts, fill = "none", o = "") => `<polygon points="${pts.map(p => p.join()).join(" ")}" fill="${fill}" stroke="${INK}" ${o}/>`;
// Everything is sized from the sheet's width, so text stays readable on a phone
export function sheet(el, [x, y, w, h], draw) {
  const u = w / 360;
  const text = (x, y, t, o = "") => `<text x="${x}" y="${y}" font-size="${11.5 * u}" text-anchor="middle" dominant-baseline="middle" fill="${INK}" ${o}>${t}</text>`;
  // dimension line between two points, moved `off` to the right of the way it runs on screen
  const dim = (x1, y1, x2, y2, off, label) => {
    const L = Math.hypot(x2 - x1, y2 - y1), nx = (y1 - y2) / L, ny = (x2 - x1) / L, t = 4 * u;
    const ax = x1 + nx * off, ay = y1 + ny * off, bx = x2 + nx * off, by = y2 + ny * off, mx = (ax + bx) / 2, my = (ay + by) / 2;
    const s = `stroke="${DIM}" stroke-width="${.7 * u}"`, tick = (x, y) => `<line x1="${x - t}" y1="${y + t}" x2="${x + t}" y2="${y - t}" ${s}/>`;
    const turn = Math.abs(y2 - y1) > Math.abs(x2 - x1) ? ` transform="rotate(-90 ${mx} ${my})"` : "";
    label = label || ft(L);
    const bw = label.length * 6.6 * u, fits = bw < L;
    return `<line x1="${x1}" y1="${y1}" x2="${ax}" y2="${ay}" ${s} opacity=".45"/><line x1="${x2}" y1="${y2}" x2="${bx}" y2="${by}" ${s} opacity=".45"/>` +
      `<line x1="${ax}" y1="${ay}" x2="${bx}" y2="${by}" ${s}/>${tick(ax, ay)}${tick(bx, by)}<g${turn}>` +
      `<rect x="${mx - bw / 2}" y="${my - 8 * u - (fits ? 0 : 11 * u)}" width="${bw}" height="${16 * u}" fill="#fbfbf9"/>` +
      text(mx, my - (fits ? 0 : 11 * u), label, `style="fill:${DIM}"`) + "</g>";
  };
  el.innerHTML = `<svg viewBox="${x} ${y} ${w} ${h}" role="img" aria-label="${el.dataset.label}" stroke-width="${.8 * u}" stroke-linejoin="round"><g font-family="Inter, sans-serif">${draw({ u, text, dim })}</g></svg>`;
  el.querySelectorAll("text").forEach(t => t.setAttribute("stroke", "none"));
}

/* ---------- 3D ---------- */
export const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: .85, ...o });
export function box(x0, y0, z0, x1, y1, z1, m) {
  const b = new THREE.Mesh(new THREE.BoxGeometry(x1 - x0, y1 - y0, z1 - z0), m);
  b.position.set((x0 + x1) / 2, (y0 + y1) / 2, (z0 + z1) / 2);
  b.castShadow = b.receiveShadow = true;
  return b;
}
// Flat shape pushed out along x, from [z, y] points
export function slabX(pts, x0, x1, m) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([z, y]) => new THREE.Vector2(-z, y))), { depth: x1 - x0, bevelEnabled: false });
  g.rotateY(Math.PI / 2); g.translate(x0, 0, 0);
  const b = new THREE.Mesh(g, m); b.castShadow = b.receiveShadow = true;
  return b;
}
// Flat shape on the ground, from [x, z] points, pushed up from y0 to y1
export function slabY(pts, y0, y1, m) {
  const g = new THREE.ExtrudeGeometry(new THREE.Shape(pts.map(([x, z]) => new THREE.Vector2(x, -z))), { depth: y1 - y0, bevelEnabled: false });
  g.rotateX(-Math.PI / 2); g.translate(0, y0, 0);
  const b = new THREE.Mesh(g, m); b.castShadow = b.receiveShadow = true;
  return b;
}

/* el holds .sw-job__view and .sw-job__bar. views: {name: {at:[x,y,z], from:[x,y,z]}}. build(scene) returns {state: fn}. */
export function viewer(el, { views, size, build }) {
  const host = el.querySelector(".sw-job__view"), bar = el.querySelector(".sw-job__bar");
  let gl;
  try { gl = new THREE.WebGLRenderer({ antialias: true }); }
  catch { host.textContent = "This browser can't show the 3D model. The drawings below have the same information."; return; }
  gl.setPixelRatio(Math.min(devicePixelRatio, 2));
  gl.shadowMap.enabled = true; gl.shadowMap.type = THREE.PCFSoftShadowMap;
  host.textContent = ""; host.append(gl.domElement);
  const scene = new THREE.Scene(); scene.background = new THREE.Color("#dfe8eb");
  scene.add(new THREE.HemisphereLight("#ffffff", "#8a8f80", 1.9));
  const sun = new THREE.DirectionalLight("#fff3dd", 2.6); sun.position.set(size * .7, size * 1.3, size); sun.castShadow = true;
  sun.shadow.mapSize.set(2048, 2048); sun.shadow.bias = -.0006; sun.shadow.normalBias = .6;
  Object.assign(sun.shadow.camera, { left: -size, right: size, top: size, bottom: -size, near: 1, far: size * 4 });
  scene.add(sun, sun.target);
  const cam = new THREE.PerspectiveCamera(38, 1, 2, size * 20), ctl = new OrbitControls(cam, gl.domElement);
  ctl.maxPolarAngle = Math.PI / 2 - .02; ctl.minDistance = size * .3; ctl.maxDistance = size * 5; ctl.enablePan = false;
  ctl.enableZoom = false;                         // the wheel scrolls the page until the model is clicked
  gl.domElement.style.touchAction = "pan-y";      // a finger moving up or down still scrolls the page
  gl.domElement.addEventListener("pointerdown", e => { if (e.pointerType === "mouse") ctl.enableZoom = true; });
  gl.domElement.addEventListener("pointerleave", () => { ctl.enableZoom = false; });
  let queued = false;
  const draw = () => { if (!queued) { queued = true; requestAnimationFrame(() => { queued = false; gl.render(scene, cam); }); } };
  ctl.addEventListener("change", draw);
  const states = build(scene); sun.target.position.set(...Object.values(views)[0].at);
  let now = Object.keys(views)[0];
  const look = n => {
    now = n; const v = views[n], at = new THREE.Vector3(...v.at), d = new THREE.Vector3(...v.from).normalize();
    ctl.target.copy(at); cam.position.copy(at).addScaledVector(d, size * (v.zoom || 1) * Math.max(1, 1.45 / cam.aspect) * 1.55); ctl.update(); draw();
  };
  const group = (label, names, pick) => {
    const g = document.createElement("div"); g.className = "sw-math__seg"; g.setAttribute("role", "group"); g.setAttribute("aria-label", label);
    names.forEach((n, i) => {
      const b = document.createElement("button"); b.type = "button"; b.textContent = n; b.setAttribute("aria-pressed", i === 0);
      b.onclick = () => { g.querySelectorAll("button").forEach(o => o.setAttribute("aria-pressed", o === b)); pick(n); draw(); };
      g.append(b);
    });
    bar.append(g); pick(names[0]);
  };
  new ResizeObserver(() => {
    const w = host.clientWidth, h = host.clientHeight; if (!w || !h) return;
    gl.setSize(w, h); cam.aspect = w / h; cam.updateProjectionMatrix(); look(now);
  }).observe(host);
  group("What to show", Object.keys(states), n => states[n]());
  group("View", Object.keys(views), look);
}
