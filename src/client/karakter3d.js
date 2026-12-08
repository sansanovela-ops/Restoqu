// Karakter 3D low-poly untuk monitor meja (tamu, pelayan, koki, kasir, kurir).
//
// Bentuk tubuh, gaya rambut dan pose diadaptasi dari kantor-ai-hermes
// (https://github.com/bagusk99/kantor-ai-hermes, berkas public/office.js),
// MIT License, Copyright (c) 2026 Kangkung Mozzarella. Teks lisensi lengkap ada
// di THIRD-PARTY-NOTICES.md. Perubahan: dipindah ke modul ES three r170,
// ditambah atribut kerja restoran (topi koki, celemek, nampan, helm & box kurir),
// dan pose baru (makan, menulis pesanan, mengelap meja, memasak).
import * as THREE from 'three';

const SKIN = 0xe5ba91, HAIR = 0x2f2925, TROUSERS = 0x38414c, SHOES = 0x2a2622;
const SKIN_TONES = [0xe5ba91, 0xd9a47c, 0xc48c66, 0xeec9a5];

const mats = new Map();
function mat(color, opts) {
  const key = color + (opts ? JSON.stringify(opts) : '');
  if (!mats.has(key)) mats.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.78, metalness: 0, ...(opts || {}) }));
  return mats.get(key);
}
const soft = new Map();
function softBox(w, h, d) {
  const key = [w, h, d].join('/'); if (soft.has(key)) return soft.get(key);
  const r = Math.min(w, h, d) * 0.22, g = new THREE.BoxGeometry(w, h, d, 3, 3, 3);
  const p = g.attributes.position, inner = new THREE.Vector3(), v = new THREE.Vector3();
  for (let i = 0; i < p.count; i++) {
    v.fromBufferAttribute(p, i);
    inner.set(Math.max(-w / 2 + r, Math.min(w / 2 - r, v.x)), Math.max(-h / 2 + r, Math.min(h / 2 - r, v.y)), Math.max(-d / 2 + r, Math.min(d / 2 - r, v.z)));
    v.sub(inner).normalize().multiplyScalar(r).add(inner); p.setXYZ(i, v.x, v.y, v.z);
  }
  g.computeVertexNormals(); soft.set(key, g); return g;
}
const BALL = new THREE.SphereGeometry(1, 12, 9);
const CAP = new THREE.SphereGeometry(1, 18, 12, 0, Math.PI * 2, 0, Math.PI * 0.6);
const curtains = new Map();

function part(geo, color, x, y, z, parent, shadow = false) {
  const m = new THREE.Mesh(geo, typeof color === 'number' ? mat(color) : color);
  m.position.set(x, y, z); m.castShadow = shadow; parent.add(m); return m;
}
function oval(w, h, d, color, x, y, z, parent) { const m = part(BALL, color, x, y, z, parent); m.scale.set(w / 2, h / 2, d / 2); return m; }
function joint(parent, x, y, z, len, w, color) {
  const pivot = new THREE.Group(); pivot.position.set(x, y, z); parent.add(pivot);
  part(softBox(w, len, w * 0.92), color, 0, -len / 2, 0, pivot, true);
  return pivot;
}

// ── rambut ──
const hairMat = (c) => mat(c, { roughness: 0.9, side: THREE.DoubleSide });
function hairPiece(geo, c, x, y, z, h, s) { const m = new THREE.Mesh(geo, hairMat(c)); m.position.set(x, y, z); m.scale.set(...s); h.add(m); return m; }
const cap = (h, c, s = 1) => { hairPiece(CAP, c, 0, 0.07, -0.02, h, [0.375 * s, 0.37 * s, 0.345 * s]).rotation.x = -0.6; };
function curtain(h, c, len, flare) {
  const key = len + '/' + flare;
  if (!curtains.has(key)) curtains.set(key, new THREE.CylinderGeometry(1, flare, len, 18, 1, true, 1.1, Math.PI * 2 - 2.2).translate(0, -len / 2, 0));
  hairPiece(curtains.get(key), c, 0, 0.12, -0.01, h, [0.37, 1, 0.345]);
}
const fringe = (h, c) => hairPiece(BALL, c, 0, 0.24, 0.2, h, [0.3, 0.11, 0.13]);
const HAIR_STYLES = {
  crop: (h, c) => cap(h, c),
  buzz: (h, c) => cap(h, new THREE.Color(c).lerp(new THREE.Color(SKIN), 0.35).getHex(), 0.97),
  sidepart: (h, c) => { cap(h, c); hairPiece(BALL, c, -0.06, 0.37, 0.12, h, [0.27, 0.09, 0.2]).rotation.z = 0.25; },
  quiff: (h, c) => { cap(h, c); hairPiece(BALL, c, 0, 0.38, 0.16, h, [0.2, 0.12, 0.17]).rotation.x = -0.5; },
  curly: (h, c) => { cap(h, c); for (let i = 0; i < 9; i++) { const a = (i / 9) * Math.PI * 2; hairPiece(BALL, c, Math.cos(a) * 0.25, 0.33, Math.sin(a) * 0.22 - 0.03, h, [0.1, 0.1, 0.1]); } },
  bob: (h, c) => { cap(h, c); curtain(h, c, 0.42, 1.1); fringe(h, c); return true; },
  long: (h, c) => { cap(h, c); curtain(h, c, 0.7, 1.05); return true; },
  ponytail: (h, c) => { cap(h, c); hairPiece(BALL, c, 0, 0.2, -0.35, h, [0.09, 0.09, 0.08]); hairPiece(BALL, c, 0, 0.02, -0.45, h, [0.1, 0.22, 0.09]).rotation.x = 0.35; },
  bun: (h, c) => { cap(h, c); hairPiece(BALL, c, 0, 0.36, -0.22, h, [0.15, 0.14, 0.14]); },
  hijab: (h, c) => { hairPiece(CAP, c, 0, 0.05, -0.02, h, [0.4, 0.42, 0.37]).rotation.x = -0.35; curtain(h, c, 0.62, 1.25); return true; },
};
const HAIR_BY_GENDER = { female: ['bob', 'long', 'ponytail', 'bun', 'hijab', 'hijab'], male: ['crop', 'sidepart', 'quiff', 'curly', 'buzz'] };
const HAIR_COLORS = [0x2f2925, 0x1c1816, 0x4a3426, 0x6b4a33, 0x1c1816];
const HIJAB_COLORS = [0x0f766e, 0x9d174d, 0x1e3a8a, 0xb45309, 0x6d28d9, 0x334155];
export const hashStr = (s) => [...String(s)].reduce((h, ch) => Math.imul(h ^ ch.charCodeAt(0), 16777619) >>> 0, 2166136261);

/**
 * Buat satu figur. opsi: { seed, shirt, gender, role: 'tamu'|'pelayan'|'koki'|'kasir'|'kurir'|'pembersih' }
 * Skala 1 = tinggi ±2,3 unit; monitor memakai skala ±0,72 agar pas dengan meja 0,8 m.
 */
export function buatFigur({ seed = 'x', shirt = 0x3b82f6, gender, role = 'tamu' } = {}) {
  const h = hashStr(seed);
  gender = gender || (h % 2 ? 'female' : 'male');
  const skin = SKIN_TONES[(h >>> 4) % SKIN_TONES.length];
  const figure = new THREE.Group();
  const body = new THREE.Group(); figure.add(body);
  const hips = new THREE.Group(); hips.position.y = 0.88; body.add(hips);
  const trousers = role === 'koki' ? 0x475569 : TROUSERS;
  part(softBox(0.55, 0.17, 0.35), trousers, 0, 0.015, 0, hips, true);
  part(softBox(0.62, 0.7, 0.4), shirt, 0, 0.38, 0, hips, true);
  part(softBox(0.13, 0.14, 0.13), skin, 0, 0.75, 0, hips);
  if (role === 'pelayan' || role === 'koki' || role === 'kasir') {
    // celemek
    part(softBox(0.5, 0.62, 0.04), role === 'koki' ? 0xf8fafc : 0x7c2d12, 0, 0.2, 0.2, hips);
  }
  if (role === 'pelayan') part(softBox(0.16, 0.08, 0.05), 0x111827, 0, 0.72, 0.19, hips); // dasi kupu-kupu
  const head = new THREE.Group(); head.position.y = 1.02; hips.add(head);
  oval(0.68, 0.7, 0.61, skin, 0, 0.03, 0, head).castShadow = true;
  const ears = [];
  for (const side of [-1, 1]) {
    ears.push(oval(0.12, 0.19, 0.13, skin, side * 0.33, 0, 0, head));
    oval(0.058, 0.088, 0.03, HAIR, side * 0.13, 0.025, 0.293, head);
    oval(0.016, 0.023, 0.012, 0xffffff, side * 0.13 - 0.01, 0.043, 0.31, head);
    oval(0.1, 0.04, 0.016, 0xd59a80, side * 0.19, -0.09, 0.275, head);
  }
  oval(0.085, 0.065, 0.08, skin, 0, -0.04, 0.3, head);
  oval(0.09, 0.026, 0.02, 0x895d4c, 0, -0.15, 0.286, head);
  const hair = new THREE.Group(); head.add(hair);
  const styles = HAIR_BY_GENDER[gender];
  let style = styles[(h >>> 8) % styles.length];
  if (role === 'koki' || role === 'kurir') style = gender === 'female' ? 'bun' : 'crop';
  const hairColor = style === 'hijab' ? HIJAB_COLORS[(h >>> 12) % HIJAB_COLORS.length] : HAIR_COLORS[(h >>> 12) % HAIR_COLORS.length];
  const covered = HAIR_STYLES[style](hair, hairColor);
  ears.forEach((e) => { e.visible = !covered; });
  if (role === 'koki') { // topi koki
    part(new THREE.CylinderGeometry(0.3, 0.3, 0.22, 16), 0xffffff, 0, 0.36, -0.02, head);
    oval(0.7, 0.36, 0.66, 0xffffff, 0, 0.55, -0.02, head);
  }
  if (role === 'kurir') { // helm
    const helm = part(CAP, 0x16a34a, 0, 0.07, -0.02, head); helm.scale.set(0.4, 0.42, 0.38); helm.rotation.x = -0.4;
    part(softBox(0.5, 0.06, 0.2), 0x0f172a, 0, 0.12, 0.27, head).rotation.x = 0.3;
  }
  const legs = [-1, 1].map((sx) => {
    const thigh = joint(hips, sx * 0.155, -0.03, 0, 0.38, 0.25, trousers);
    const knee = joint(thigh, 0, -0.38, 0, 0.39, 0.24, trousers);
    part(softBox(0.27, 0.12, 0.38), SHOES, 0, -0.41, 0.055, knee);
    return { thigh, knee };
  });
  const sleeve = role === 'koki' ? 0xf8fafc : shirt;
  const arms = [-1, 1].map((sx) => {
    const shoulder = joint(hips, sx * 0.425, 0.65, 0, 0.33, 0.23, sleeve);
    const elbow = joint(shoulder, 0, -0.33, 0, 0.29, 0.2, skin);
    oval(0.23, 0.22, 0.23, skin, 0, -0.31, 0, elbow);
    return { shoulder, elbow };
  });
  // properti di tangan kanan (arms[1])
  const props = {};
  const hand = arms[1].elbow;
  props.phone = part(softBox(0.045, 0.25, 0.14), 0x111827, -0.1, -0.34, 0, hand);
  props.spoon = part(new THREE.CylinderGeometry(0.02, 0.02, 0.36, 6), 0xcbd5e1, 0, -0.38, 0.12, hand); props.spoon.rotation.x = 1.2;
  props.note = part(softBox(0.2, 0.26, 0.03), 0xfef3c7, -0.05, -0.36, 0.1, arms[0].elbow);
  props.cloth = part(softBox(0.24, 0.05, 0.2), 0x38bdf8, 0, -0.42, 0.05, hand);
  props.pan = new THREE.Group(); props.pan.position.set(0, -0.42, 0.15); hand.add(props.pan);
  part(new THREE.CylinderGeometry(0.22, 0.2, 0.06, 16), 0x1f2937, 0, 0, 0.3, props.pan);
  part(new THREE.CylinderGeometry(0.025, 0.025, 0.3, 6), 0x1f2937, 0, 0, 0.08, props.pan).rotation.x = Math.PI / 2;
  // nampan dibawa di depan dada (anak hips, bukan tangan, supaya stabil saat berjalan)
  props.tray = new THREE.Group(); props.tray.position.set(0.18, 0.5, 0.48); hips.add(props.tray);
  part(new THREE.CylinderGeometry(0.34, 0.34, 0.03, 20), 0x94a3b8, 0, 0, 0, props.tray);
  part(new THREE.CylinderGeometry(0.15, 0.12, 0.04, 14), 0xffffff, -0.1, 0.035, 0, props.tray);
  oval(0.18, 0.1, 0.18, 0xd97706, -0.1, 0.08, 0, props.tray);
  part(new THREE.CylinderGeometry(0.05, 0.045, 0.16, 10), 0x9ad0ff, 0.15, 0.09, 0.05, props.tray);
  props.box = new THREE.Group(); props.box.position.set(0, 0.42, -0.34); hips.add(props.box); // tas antar di punggung
  part(softBox(0.62, 0.6, 0.4), 0x16a34a, 0, 0, 0, props.box, true);
  part(softBox(0.4, 0.14, 0.02), 0xfacc15, 0, 0.05, -0.21, props.box);
  Object.values(props).forEach((p) => { p.visible = false; });
  if (role === 'kurir') props.box.visible = true;
  const rig = { figure, body, hips, head, legs, arms, props, role, posed: false, phase: (h % 1000) / 160 };
  return rig;
}

function blendPose(rig, leg, arm, y, z, lean, dt, sway = 0) {
  const k = rig.posed ? 1 - Math.exp(-dt * 12) : 1; rig.posed = true;
  const e = (o, key, v) => { o[key] += (v - o[key]) * k; };
  rig.legs.forEach(({ thigh, knee }, i) => { e(thigh.rotation, 'x', leg[i][0]); e(knee.rotation, 'x', leg[i][1]); });
  rig.arms.forEach(({ shoulder, elbow }, i) => { e(shoulder.rotation, 'x', arm[i][0]); e(shoulder.rotation, 'z', (i ? 1 : -1) * arm[i][1]); e(elbow.rotation, 'x', arm[i][2]); });
  e(rig.body.position, 'y', y); e(rig.body.position, 'z', z); e(rig.hips.rotation, 'x', lean); e(rig.hips.rotation, 'z', sway);
}

/**
 * Pose: stand, walk, sit, eat, phone, chat, note (catat pesanan), wipe, cook, till, carry, pay.
 * `seat` = tinggi dudukan relatif (dipakai pose duduk).
 */
export function pose(rig, name, t, dt, seat = 0.21) {
  t += rig.phase;
  let leg = [[0, 0], [0, 0]], arm = [[0.02, 0.07, -0.15], [0.02, 0.07, -0.15]], y = 0, z = 0, lean = 0;
  let sway = Math.sin(t * 1.4) * 0.008, nod = Math.sin(t * 0.9) * 0.04, turn = 0;
  const p = rig.props;
  const walking = name === 'walk' || name === 'carry';
  const seated = name === 'sit' || name === 'eat' || name === 'phone' || name === 'chat';
  if (walking) {
    const w = t * 8;
    leg = [[Math.sin(w) * 0.5, Math.max(0, Math.sin(w + 1.3)) * 0.75], [-Math.sin(w) * 0.5, Math.max(0, -Math.sin(w + 1.3)) * 0.75]];
    arm = [[-Math.sin(w) * 0.4, 0.07, -0.25], [Math.sin(w) * 0.4, 0.07, -0.25]];
    y = Math.abs(Math.sin(w)) * 0.03; sway = Math.sin(w) * 0.035;
    if (name === 'carry') { arm = [[-1.1, 0.1, -0.7], [-1.1, 0.1, -0.7]]; }
  } else if (seated) {
    leg = [[-Math.PI / 2, Math.PI / 2], [-Math.PI / 2, Math.PI / 2]]; y = -0.29 + seat; z = 0.2;
    arm = [[-0.35, 0.1, -0.95], [-0.35, 0.1, -0.95]];
    if (name === 'eat') { const s = (Math.sin(t * 2.2) + 1) / 2; arm[1] = [-0.6 - s * 0.7, 0.12, -1.0 - s * 0.9]; lean = 0.08; nod = s * 0.12; }
    if (name === 'phone') { arm[1] = [-0.9, 0.05, -1.5]; nod = 0.25; }
    if (name === 'chat') { const g = Math.sin(t * 3); arm[1] = [-0.7 + g * 0.2, 0.2, -1.2]; turn = Math.sin(t * 0.7) * 0.4; }
  } else if (name === 'note') { arm = [[-1.0, 0.05, -1.3], [-0.9 + Math.sin(t * 9) * 0.05, -0.1, -1.4]]; nod = 0.18; lean = 0.05; }
  else if (name === 'wipe') { const s = Math.sin(t * 6); arm[1] = [-1.2, 0.25 + s * 0.25, -0.4]; arm[0] = [-0.5, 0.1, -0.6]; lean = 0.38; nod = 0.2; }
  else if (name === 'cook') { const s = Math.sin(t * 5); arm = [[-0.9, 0.1, -0.8], [-1.0 + s * 0.15, 0.05, -0.7 - s * 0.2]]; lean = 0.1; nod = 0.15; }
  else if (name === 'till') { const k = Math.sin(t * 9) * 0.08; arm = [[-0.85 + k, 0.1, -0.6], [-0.85 - k, 0.1, -0.6]]; lean = 0.08; }
  else if (name === 'pay') { arm[1] = [-1.2, 0.08, -0.35]; }
  else if (name === 'hp') { arm[1] = [-0.9, 0.05, -1.5]; nod = 0.25; }
  else if (name === 'wave') { arm[1] = [-2.6, 0.3 + Math.sin(t * 8) * 0.25, -0.5]; }
  blendPose(rig, leg, arm, y, z, lean, dt, sway);
  rig.head.rotation.x += (nod - rig.head.rotation.x) * Math.min(1, dt * 6);
  rig.head.rotation.y += (turn - rig.head.rotation.y) * Math.min(1, dt * 4);
  p.phone.visible = name === 'phone' || name === 'hp';
  p.spoon.visible = name === 'eat';
  p.note.visible = name === 'note';
  p.cloth.visible = name === 'wipe';
  p.pan.visible = name === 'cook' && rig.role === 'koki';
  p.tray.visible = name === 'carry';
  if (p.pan.visible) p.pan.rotation.z = Math.sin(t * 5) * 0.15;
}

const wrap = (a) => Math.atan2(Math.sin(a), Math.cos(a));

/** Aktor yang bisa berjalan mengikuti titik-titik jalur. */
export class Aktor {
  constructor(rig, scale, x, z, heading = 0) {
    this.rig = rig; this.g = new THREE.Group(); this.g.add(rig.figure);
    rig.figure.scale.setScalar(scale);
    this.g.position.set(x, 0, z); this.g.rotation.y = heading; this.heading = heading;
    this.path = []; this.then = null; this.mode = 'stand'; this.speed = 2.2; this.walkPose = 'walk'; this.wait = 0;
  }
  walk(points, then, walkPose = 'walk') { this.path = points.map(([x, z]) => new THREE.Vector3(x, 0, z)); this.then = then || null; this.walkPose = walkPose; }
  get busy() { return this.path.length > 0; }
  step(t, dt) {
    if (this.path.length) {
      let dist = dt * this.speed;
      while (this.path.length && dist > 0) {
        const target = this.path[0], p = this.g.position, d = p.distanceTo(target);
        if (d > 0.001) this.heading = Math.atan2(target.x - p.x, target.z - p.z);
        if (d <= dist) { p.copy(target); dist -= d; this.path.shift(); } else { p.addScaledVector(target.clone().sub(p), dist / d); dist = 0; }
      }
      pose(this.rig, this.walkPose, t, dt);
      if (!this.path.length && this.then) { const f = this.then; this.then = null; f(); }
    } else pose(this.rig, this.mode, t, dt);
    this.g.rotation.y += wrap(this.heading - this.g.rotation.y) * Math.min(1, dt * 8);
  }
}
