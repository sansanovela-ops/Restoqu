// Scene 3D restoran: meja, kursi, tamu, makanan, dan penanda status per meja (three.js).
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { STATUS_META, tableInfo } from '../shared/core.js';
import { buatFigur, pose, Aktor } from './karakter3d.js';

const SKALA = 0.72; // figur karakter ±1,65 m
const DUDUK = 0.19; // tinggi dudukan relatif untuk pose duduk

const PRESETS = {
  iso: { pos: [11, 17, 18], target: [0, 0, 0] },
  top: { pos: [0, 31, 0.01], target: [0, 0, 0] },
  front: { pos: [0, 7.5, 23], target: [0, 0.5, 0] },
};
const SHIRTS = [0xef4444, 0x3b82f6, 0x10b981, 0xf59e0b, 0x8b5cf6, 0xec4899, 0x14b8a6, 0xf97316];
const hash = (str) => { let h = 0; for (let i = 0; i < str.length; i++) h = (h * 31 + str.charCodeAt(i)) | 0; return Math.abs(h); };

function canvasTex(w, h, draw) {
  const c = document.createElement('canvas'); c.width = w; c.height = h;
  draw(c.getContext('2d'), w, h);
  const t = new THREE.CanvasTexture(c);
  t.colorSpace = THREE.SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}
function rrect(ctx, x, y, w, h, r) {
  ctx.beginPath();
  ctx.moveTo(x + r, y); ctx.arcTo(x + w, y, x + w, y + h, r); ctx.arcTo(x + w, y + h, x, y + h, r);
  ctx.arcTo(x, y + h, x, y, r); ctx.arcTo(x, y, x + w, y, r); ctx.closePath();
}

export class Monitor3D {
  constructor(host, { onPick, onHover } = {}) {
    this.host = host; this.onPick = onPick; this.onHover = onHover;
    this.tables = new Map(); // id -> record
    this.filter = null; this.selected = null; this.hoverId = null;
    this.state = null;
    this.disposed = false;
    this.tween = null;

    this.renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: 'high-performance' });
    this.renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    this.renderer.shadowMap.enabled = true;
    this.renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    this.renderer.toneMapping = THREE.ACESFilmicToneMapping;
    this.renderer.toneMappingExposure = 1.05;
    host.appendChild(this.renderer.domElement);
    this.renderer.domElement.className = 'mon-canvas';

    this.scene = new THREE.Scene();
    this.scene.background = new THREE.Color(0x0a1230);
    this.scene.fog = new THREE.Fog(0x0a1230, 40, 90);
    this.camera = new THREE.PerspectiveCamera(42, 1, 0.1, 200);
    this.controls = new OrbitControls(this.camera, this.renderer.domElement);
    this.controls.enableDamping = true;
    this.controls.dampingFactor = 0.08;
    this.controls.maxPolarAngle = Math.PI / 2.05;
    this.controls.minDistance = 6;
    this.controls.maxDistance = 44;
    this.controls.autoRotateSpeed = 0.7;
    this.setView('iso', false);

    this.matCache = new Map();
    this.geo = {
      chairSeat: new THREE.BoxGeometry(0.55, 0.08, 0.55), chairBack: new THREE.BoxGeometry(0.55, 0.55, 0.07), chairLeg: new THREE.CylinderGeometry(0.05, 0.05, 0.42, 8),
      body: new THREE.CapsuleGeometry(0.19, 0.42, 4, 10), head: new THREE.SphereGeometry(0.15, 14, 12),
      plate: new THREE.CylinderGeometry(0.24, 0.2, 0.035, 18), food: new THREE.SphereGeometry(0.13, 12, 8), glass: new THREE.CylinderGeometry(0.06, 0.05, 0.16, 10),
      steam: new THREE.SphereGeometry(0.06, 8, 6), coin: new THREE.CylinderGeometry(0.1, 0.1, 0.03, 14),
    };
    this.buildLights();
    this.buildRoom();
    this.buildStaff();
    this.clock = new THREE.Clock();
    this.prevT = 0;
    this.ray = new THREE.Raycaster();
    this.ptr = new THREE.Vector2();

    this.ro = new ResizeObserver(() => this.resize());
    this.ro.observe(host);
    this.resize();
    this.bindPointer();
    this.renderer.setAnimationLoop(() => this.frame());
  }

  mat(color, opts = {}) {
    const key = color + JSON.stringify(opts);
    if (!this.matCache.has(key)) this.matCache.set(key, new THREE.MeshStandardMaterial({ color, roughness: 0.7, metalness: 0.05, ...opts }));
    return this.matCache.get(key);
  }

  buildLights() {
    this.scene.add(new THREE.HemisphereLight(0xcfdcff, 0x241f3a, 1.25));
    const sun = new THREE.DirectionalLight(0xfff1dd, 2.4);
    sun.position.set(9, 18, 9);
    sun.castShadow = true;
    sun.shadow.mapSize.set(2048, 2048);
    const sc = sun.shadow.camera; sc.left = -15; sc.right = 15; sc.top = 11; sc.bottom = -11; sc.near = 1; sc.far = 50;
    sun.shadow.bias = -0.0004; sun.shadow.normalBias = 0.03;
    this.scene.add(sun);
    const warm = new THREE.PointLight(0xffb870, 18, 22, 1.6); warm.position.set(-4, 4, 1);
    this.scene.add(warm);
  }

  buildRoom() {
    const add = (mesh, { cast = true, receive = true } = {}) => { mesh.castShadow = cast; mesh.receiveShadow = receive; this.scene.add(mesh); return mesh; };
    // alas dasar (diorama)
    add(new THREE.Mesh(new THREE.BoxGeometry(25, 0.6, 17), this.mat(0x1b2554, { roughness: 0.9 })), { cast: false }).position.set(0, -0.32, 0);
    const wood = canvasTex(512, 512, (c, w, h) => {
      c.fillStyle = '#b98a5b'; c.fillRect(0, 0, w, h);
      for (let y = 0; y < h; y += 64) {
        c.fillStyle = `hsl(${28 + (y / 64) % 3 * 3},42%,${46 + ((y / 64) % 2) * 4}%)`; c.fillRect(0, y, w, 62);
        c.strokeStyle = 'rgba(60,35,15,.35)'; c.lineWidth = 2; c.beginPath(); c.moveTo(0, y + 63); c.lineTo(w, y + 63); c.stroke();
        for (let i = 0; i < 4; i++) { c.fillStyle = 'rgba(60,35,15,.10)'; c.fillRect(Math.random() * w, y + 8 + Math.random() * 40, 60 + Math.random() * 120, 2); }
      }
    });
    wood.wrapS = wood.wrapT = THREE.RepeatWrapping; wood.repeat.set(4, 3);
    const stone = canvasTex(256, 256, (c, w, h) => {
      c.fillStyle = '#8d97a3'; c.fillRect(0, 0, w, h);
      c.strokeStyle = 'rgba(40,50,60,.45)'; c.lineWidth = 3;
      for (let i = 0; i <= w; i += 128) { c.beginPath(); c.moveTo(i, 0); c.lineTo(i, h); c.stroke(); c.beginPath(); c.moveTo(0, i); c.lineTo(w, i); c.stroke(); }
    });
    stone.wrapS = stone.wrapT = THREE.RepeatWrapping; stone.repeat.set(3, 4);
    const indoor = add(new THREE.Mesh(new THREE.PlaneGeometry(17.2, 16), new THREE.MeshStandardMaterial({ map: wood, roughness: 0.75 })), { cast: false });
    indoor.rotation.x = -Math.PI / 2; indoor.position.set(-3.4, 0, 0);
    const teras = add(new THREE.Mesh(new THREE.PlaneGeometry(6.8, 16), new THREE.MeshStandardMaterial({ map: stone, roughness: 0.9 })), { cast: false });
    teras.rotation.x = -Math.PI / 2; teras.position.set(8.6, 0, 0);

    // dinding belakang & kiri
    const wallMat = this.mat(0xe8dcc6, { roughness: 0.9 });
    add(new THREE.Mesh(new THREE.BoxGeometry(17.4, 2.8, 0.3), wallMat)).position.set(-3.3, 1.4, -8.1);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.3, 2.8, 16.4), wallMat)).position.set(-12.1, 1.4, 0);
    add(new THREE.Mesh(new THREE.BoxGeometry(6.8, 0.9, 0.2), this.mat(0xcbd2dc))).position.set(8.6, 0.45, -8.05);
    // sekat kaca indoor/teras
    const glass = new THREE.MeshPhysicalMaterial({ color: 0xaad4ff, transparent: true, opacity: 0.18, roughness: 0.05, side: THREE.DoubleSide });
    add(new THREE.Mesh(new THREE.BoxGeometry(0.06, 1.7, 14), glass), { cast: false }).position.set(5.2, 0.85, -0.6);
    for (const z of [-7.6, -4, -0.6, 2.8, 6.2]) add(new THREE.Mesh(new THREE.BoxGeometry(0.14, 1.8, 0.14), this.mat(0x334155, { metalness: 0.6 }))).position.set(5.2, 0.9, z);

    // dapur (pass counter) di belakang kiri
    const k = add(new THREE.Mesh(new THREE.BoxGeometry(8.6, 1.0, 1.1), this.mat(0xaeb8c4, { metalness: 0.5, roughness: 0.35 })));
    k.position.set(-7.4, 0.5, -6.7);
    add(new THREE.Mesh(new THREE.BoxGeometry(8.6, 0.06, 1.2), this.mat(0x475569, { metalness: 0.6, roughness: 0.3 }))).position.set(-7.4, 1.02, -6.7);
    for (let i = 0; i < 4; i++) { const hood = add(new THREE.Mesh(new THREE.BoxGeometry(1.4, 0.5, 0.9), this.mat(0x64748b, { metalness: 0.7, roughness: 0.3 }))); hood.position.set(-10.2 + i * 2.2, 2.5, -7.55); }
    this.addSign('DAPUR', -7.4, 3.15, -7.9, 0xfb923c, 2.6);
    // piring siap saji di atas pass
    for (let i = 0; i < 5; i++) { const pl = add(new THREE.Mesh(this.geo.plate, this.mat(0xf8fafc, { roughness: 0.3 }))); pl.position.set(-9.6 + i * 1.1, 1.07, -6.45); const fd = add(new THREE.Mesh(this.geo.food, this.mat([0xd97706, 0xdc2626, 0x65a30d][i % 3]))); fd.scale.y = 0.6; fd.position.set(-9.6 + i * 1.1, 1.13, -6.45); }

    // kasir
    add(new THREE.Mesh(new THREE.BoxGeometry(3.2, 1.0, 1.1), this.mat(0x7c4a2a))).position.set(2.6, 0.5, 6.9);
    add(new THREE.Mesh(new THREE.BoxGeometry(0.5, 0.35, 0.4), this.mat(0x1e293b))).position.set(3.3, 1.2, 6.9);
    this.addSign('KASIR', 2.6, 2.0, 6.9, 0x2dd4bf, 1.8);

    // pintu masuk
    const mat = add(new THREE.Mesh(new THREE.BoxGeometry(2.6, 0.04, 1.2), this.mat(0x7f1d1d)), { cast: false }); mat.position.set(-3.8, 0.03, 7.4);
    this.addSign('PINTU MASUK', -3.8, 0.9, 8.0, 0x93c5fd, 2.4);

    // tanaman
    const plant = (x, z, s = 1) => {
      add(new THREE.Mesh(new THREE.CylinderGeometry(0.35 * s, 0.28 * s, 0.5 * s, 12), this.mat(0xb45309))).position.set(x, 0.25 * s, z);
      for (let i = 0; i < 3; i++) { const b = add(new THREE.Mesh(new THREE.SphereGeometry((0.45 - i * 0.08) * s, 12, 10), this.mat(0x2f855a, { roughness: 0.9 }))); b.position.set(x + (i - 1) * 0.12, (0.85 + i * 0.28) * s, z); }
    };
    plant(-11.3, -7.2); plant(-11.3, 7.2); plant(11.3, -7.2, 1.2); plant(11.3, 7.2, 1.2); plant(5.2, 7.3, 0.9);
    this.addFloorLabel('INDOOR', -9.5, 7.3); this.addFloorLabel('TERAS', 10.4, -7.3);
  }

  addSign(text, x, y, z, color, w) {
    const tex = canvasTex(512, 128, (c, cw, ch) => {
      c.fillStyle = 'rgba(10,18,48,.85)'; rrect(c, 4, 4, cw - 8, ch - 8, 24); c.fill();
      c.strokeStyle = '#' + color.toString(16).padStart(6, '0'); c.lineWidth = 6; rrect(c, 4, 4, cw - 8, ch - 8, 24); c.stroke();
      c.fillStyle = '#fff'; c.font = '700 64px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text, cw / 2, ch / 2 + 4);
    });
    const sp = new THREE.Sprite(new THREE.SpriteMaterial({ map: tex, depthWrite: false }));
    sp.scale.set(w, w / 4, 1); sp.position.set(x, y, z);
    this.scene.add(sp);
  }
  addFloorLabel(text, x, z) {
    const tex = canvasTex(256, 64, (c, w, h) => { c.fillStyle = 'rgba(255,255,255,.55)'; c.font = '800 44px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(text.split('').join(' '), w / 2, h / 2); });
    const m = new THREE.Mesh(new THREE.PlaneGeometry(4, 1), new THREE.MeshBasicMaterial({ map: tex, transparent: true, depthWrite: false }));
    m.rotation.x = -Math.PI / 2; m.position.set(x, 0.02, z); this.scene.add(m);
  }

  // ───────── meja ─────────
  chairSlots(t) {
    const n = t.seats; const out = [];
    if (t.shape === 'round') {
      for (let i = 0; i < n; i++) { const a = (i / n) * Math.PI * 2 + Math.PI / 2; out.push([Math.cos(a) * 1.3, Math.sin(a) * 1.3]); }
    } else if (t.shape === 'square') {
      const pos = [[0, 1.3], [0, -1.3], [-1.3, 0], [1.3, 0]];
      for (let i = 0; i < Math.min(n, 4); i++) out.push(pos[i]);
      for (let i = 4; i < n; i++) out.push([((i % 2) ? 0.6 : -0.6), (i % 4 < 2 ? 1.3 : -1.3)]);
    } else {
      const top = Math.ceil(n / 2), bot = n - top;
      const row = (c, z) => { for (let i = 0; i < c; i++) out.push([c === 1 ? 0 : -1.25 + (2.5 * i) / (c - 1), z]); };
      row(top, 1.05); row(bot, -1.05);
    }
    return out;
  }

  makeTable(t) {
    const g = new THREE.Group();
    g.userData.tableId = t.id;
    const wood = this.mat(0x8a5a35, { roughness: 0.55 });
    let top;
    if (t.shape === 'round') top = new THREE.Mesh(new THREE.CylinderGeometry(0.95, 0.95, 0.08, 36), wood);
    else if (t.shape === 'square') top = new THREE.Mesh(new THREE.BoxGeometry(1.8, 0.08, 1.8), wood);
    else top = new THREE.Mesh(new THREE.BoxGeometry(3.4, 0.08, 1.4), wood);
    top.position.y = 0.8; top.castShadow = top.receiveShadow = true; g.add(top);
    const legM = this.mat(0x2b2f3a, { metalness: 0.4 });
    if (t.shape === 'long') { for (const sx of [-1.3, 1.3]) { const l = new THREE.Mesh(new THREE.BoxGeometry(0.12, 0.78, 1.0), legM); l.position.set(sx, 0.39, 0); l.castShadow = true; g.add(l); } }
    else { const l = new THREE.Mesh(new THREE.CylinderGeometry(0.1, 0.18, 0.78, 12), legM); l.position.y = 0.39; l.castShadow = true; g.add(l); }

    // kursi
    const chairM = this.mat(0x3b4252, { roughness: 0.6 });
    const slots = this.chairSlots(t);
    const chairs = [];
    slots.forEach(([cx, cz]) => {
      const c = new THREE.Group();
      const seat = new THREE.Mesh(this.geo.chairSeat, chairM); seat.position.y = 0.48; c.add(seat);
      const back = new THREE.Mesh(this.geo.chairBack, chairM); back.position.set(0, 0.78, -0.24); c.add(back);
      const leg = new THREE.Mesh(this.geo.chairLeg, legM); leg.position.y = 0.24; c.add(leg);
      c.children.forEach((m) => { m.castShadow = true; m.receiveShadow = true; });
      c.position.set(cx, 0, cz);
      c.rotation.y = Math.atan2(-cx, -cz); // sisi depan kursi (+z lokal) menghadap meja, sandaran di luar
      g.add(c); chairs.push({ x: cx, z: cz, ry: c.rotation.y });
    });

    // tamu (disembunyikan sampai dibutuhkan)
    const guests = new THREE.Group(); g.add(guests);
    const shirtBase = hash(t.id);
    const rigs = [];
    chairs.forEach((ch, i) => {
      const p = new THREE.Group();
      const rig = buatFigur({ seed: t.id + ':' + i, shirt: SHIRTS[(shirtBase + i * 3) % SHIRTS.length] });
      rig.figure.scale.setScalar(SKALA); p.add(rig.figure);
      p.position.set(ch.x, 0, ch.z); p.rotation.y = ch.ry; p.visible = false;
      guests.add(p); rigs.push(rig);
    });

    // hidangan di meja
    const dishes = new THREE.Group(); dishes.position.y = 0.85; g.add(dishes);
    const foodHue = [0xd97706, 0x92400e, 0xdc2626, 0x65a30d];
    chairs.forEach((ch, i) => {
      const d = new THREE.Group();
      const plate = new THREE.Mesh(this.geo.plate, this.mat(0xf8fafc, { roughness: 0.3 })); d.add(plate);
      const food = new THREE.Mesh(this.geo.food, this.mat(foodHue[(shirtBase + i) % 4])); food.scale.y = 0.6; food.position.y = 0.06; d.add(food);
      const glass = new THREE.Mesh(this.geo.glass, new THREE.MeshStandardMaterial({ color: 0x9ad0ff, transparent: true, opacity: 0.55, roughness: 0.1 })); glass.position.set(0.25, 0.09, -0.12); d.add(glass);
      d.position.set(ch.x * 0.42, 0, ch.z * 0.42); d.children.forEach((m) => { m.castShadow = true; });
      d.visible = false; dishes.add(d);
    });

    // koin (sudah bayar) & lonceng (siap diantar)
    const coins = new THREE.Group(); coins.position.set(0, 0.88, 0);
    for (let i = 0; i < 4; i++) { const c = new THREE.Mesh(this.geo.coin, this.mat(0xfacc15, { metalness: 0.8, roughness: 0.25 })); c.position.y = i * 0.032; coins.add(c); }
    coins.visible = false; g.add(coins);
    const bell = new THREE.Group();
    const dome = new THREE.Mesh(new THREE.SphereGeometry(0.28, 18, 12, 0, Math.PI * 2, 0, Math.PI / 2), this.mat(0xfacc15, { metalness: 0.9, roughness: 0.2, emissive: 0x7a5a00, emissiveIntensity: 0.6 }));
    const base = new THREE.Mesh(new THREE.CylinderGeometry(0.34, 0.34, 0.05, 18), this.mat(0xfacc15, { metalness: 0.9, roughness: 0.2 }));
    base.position.y = -0.02; bell.add(dome, base); bell.visible = false; g.add(bell);
    // uap (sedang diproses)
    const steam = new THREE.Group(); steam.position.set(0, 1, 0);
    const steamM = new THREE.MeshBasicMaterial({ color: 0xffe0c2, transparent: true, opacity: 0.5, depthWrite: false });
    for (let i = 0; i < 5; i++) { const s = new THREE.Mesh(this.geo.steam, steamM); s.userData.phase = i / 5; steam.add(s); }
    steam.visible = false; g.add(steam);

    // cincin status
    const ringR = t.shape === 'long' ? 2.3 : t.shape === 'square' ? 2.05 : 1.95;
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.9, side: THREE.DoubleSide, depthWrite: false });
    const ring = new THREE.Mesh(new THREE.RingGeometry(ringR - 0.14, ringR, 56), ringMat);
    ring.rotation.x = -Math.PI / 2; ring.position.y = 0.035;
    const glowMat = new THREE.MeshBasicMaterial({ color: 0x94a3b8, transparent: true, opacity: 0.16, side: THREE.DoubleSide, depthWrite: false });
    const glow = new THREE.Mesh(new THREE.CircleGeometry(ringR - 0.14, 56), glowMat);
    glow.rotation.x = -Math.PI / 2; glow.position.y = 0.03;
    if (t.shape === 'long') { ring.scale.x = 1.45; glow.scale.x = 1.45; }
    g.add(ring, glow);
    // cincin pilihan
    const selMat = new THREE.MeshBasicMaterial({ color: 0xffffff, transparent: true, opacity: 0.95, side: THREE.DoubleSide, depthWrite: false });
    const sel = new THREE.Mesh(new THREE.RingGeometry(ringR + 0.12, ringR + 0.3, 56, 1, 0, Math.PI * 1.5), selMat);
    sel.rotation.x = -Math.PI / 2; sel.position.y = 0.045; sel.visible = false;
    if (t.shape === 'long') sel.scale.x = 1.45;
    g.add(sel);

    // label
    const spMat = new THREE.SpriteMaterial({ transparent: true, depthWrite: false, depthTest: false });
    const label = new THREE.Sprite(spMat);
    label.scale.set(1.9, 0.95, 1); label.position.y = 2.45; label.renderOrder = 10;
    g.add(label);

    // hitbox untuk klik
    const hbG = t.shape === 'long' ? new THREE.BoxGeometry(4.4, 2.2, 2.8) : new THREE.CylinderGeometry(1.8, 1.8, 2.2, 14);
    const hb = new THREE.Mesh(hbG, new THREE.MeshBasicMaterial({ transparent: true, opacity: 0, depthWrite: false }));
    hb.position.y = 1.1; hb.userData.hit = true; g.add(hb);

    g.position.set(t.x, 0, t.z); g.rotation.y = (-t.rot * Math.PI) / 180;
    this.scene.add(g);
    return { g, t, guests, rigs, dishes, coins, bell, steam, ring, glow, sel, label, hb, key: '', n: slots.length };
  }

  labelTexture(t, info, m) {
    const mins = info.since ? Math.floor((Date.now() - info.since) / 60000) : null;
    return canvasTex(320, 160, (c, w, h) => {
      c.fillStyle = 'rgba(8,14,40,.92)'; rrect(c, 6, 6, w - 12, h - 12, 28); c.fill();
      c.fillStyle = m.color; rrect(c, 6, 6, w - 12, 34, 28); c.fill(); c.fillRect(6, 24, w - 12, 16);
      c.fillStyle = '#0b1230'; c.font = '800 24px system-ui, sans-serif'; c.textAlign = 'center'; c.textBaseline = 'middle'; c.fillText(m.label.toUpperCase(), w / 2, 24);
      c.fillStyle = '#fff'; c.font = '800 54px system-ui, sans-serif'; c.fillText('Meja ' + t.no, w / 2, 86);
      c.fillStyle = '#c7d2fe'; c.font = '600 26px system-ui, sans-serif';
      const extra = [];
      if (mins != null) extra.push('⏱ ' + mins + ' mnt');
      if (info.unpaid.length) extra.push('belum bayar');
      else if (info.orders.length) extra.push('lunas');
      c.fillText(extra.join(' · ') || t.seats + ' kursi', w / 2, 132);
    });
  }

  setState(state) {
    this.state = state;
    const ids = new Set(state.tables.map((t) => t.id));
    for (const [id, rec] of this.tables) if (!ids.has(id)) { this.scene.remove(rec.g); this.tables.delete(id); }
    for (const t of state.tables) {
      let rec = this.tables.get(t.id);
      const sig = [t.shape, t.seats, t.x, t.z, t.rot].join();
      if (rec && rec.sig !== sig) { this.scene.remove(rec.g); this.tables.delete(t.id); rec = null; }
      if (!rec) { rec = this.makeTable(t); rec.sig = sig; this.tables.set(t.id, rec); }
      rec.t = t;
    }
    this.refresh();
  }

  refresh() {
    if (!this.state) return;
    for (const rec of this.tables.values()) {
      const info = tableInfo(this.state, rec.t);
      const m = STATUS_META[info.status];
      rec.status = info.status; rec.info = info;
      const col = new THREE.Color(m.color);
      rec.ring.material.color.copy(col); rec.glow.material.color.copy(col);
      const occupied = ['seated', 'ordered', 'paid', 'cooking', 'ready', 'served'].includes(info.status);
      const nG = occupied ? Math.max(1, Math.min(rec.n, info.pax || Math.ceil(rec.t.seats * 0.6))) : 0;
      rec.guests.children.forEach((p, i) => { p.visible = i < nG; });
      const showDishes = info.status === 'served' || info.status === 'dirty';
      rec.dishes.children.forEach((d, i) => {
        d.visible = showDishes && i < Math.max(1, nG || Math.ceil(rec.t.seats * 0.6));
        const plate = d.children[0], food = d.children[1];
        food.visible = info.status === 'served';
        plate.material = info.status === 'dirty' ? this.mat(0xcbd5e1, { roughness: 0.5 }) : this.mat(0xf8fafc, { roughness: 0.3 });
      });
      rec.coins.visible = info.status === 'paid';
      rec.bell.visible = info.hasReady;
      rec.steam.visible = info.status === 'cooking';
      const mins = info.since ? Math.floor((Date.now() - info.since) / 60000) : -1;
      const key = [rec.t.no, info.status, mins, info.unpaid.length, info.orders.length].join('|');
      if (key !== rec.key) {
        rec.key = key;
        const old = rec.label.material.map;
        rec.label.material.map = this.labelTexture(rec.t, info, m);
        rec.label.material.needsUpdate = true;
        if (old) old.dispose();
      }
    }
  }

  // ───────── staf: koki, pelayan, pembersih, kasir, kurir ─────────
  buildStaff() {
    const add = (rig, x, z, h) => { const a = new Aktor(rig, SKALA, x, z, h); a.g.traverse((o) => { if (o.isMesh && o.castShadow) o.receiveShadow = true; }); this.scene.add(a.g); return a; };
    this.cooks = [-9.9, -7.4, -4.9].map((x, i) => { const a = add(buatFigur({ seed: 'koki' + i, role: 'koki', shirt: 0xffffff }), x, -7.55, 0); a.mode = 'cook'; return a; });
    this.home = [[-6.6, -5.5], [-4.2, -5.5]];
    this.waiters = this.home.map(([x, z], i) => { const a = add(buatFigur({ seed: 'pelayan' + i, role: 'pelayan', shirt: 0x111827, gender: i ? 'female' : 'male' }), x, z, Math.PI); a.idx = i; a.speed = 2.4; a.cool = i * 1.5; return a; });
    this.busser = add(buatFigur({ seed: 'bersih', role: 'pembersih', shirt: 0x0ea5e9, gender: 'male' }), -1.6, -5.5, Math.PI);
    this.busser.cool = 2; this.busserHome = [-1.6, -5.5];
    this.cashier = add(buatFigur({ seed: 'kasir', role: 'kasir', shirt: 0x0d9488, gender: 'female' }), 2.6, 7.75, Math.PI);
    this.cashier.mode = 'till';
    this.courier = add(buatFigur({ seed: 'kurir', role: 'kurir', shirt: 0x15803d, gender: 'male' }), -2.4, 7.2, 0);
    this.courier.mode = 'hp'; this.courier.cool = 6;
    this.claimed = new Set(); this.lastVisit = new Map();
  }

  // Titik berdiri di samping meja dan jalur dari lorong dapur (tidak memotong meja lain).
  routeTo(t) {
    const zc = Math.max(-5.2, Math.min(6.2, t.z));
    if (t.x > 5.2) return [[0.9, -5.5], [0.9, 6.0], [4.6, 6.0], [4.6, 6.75], [5.9, 6.75], [5.9, zc]];
    const ok = [-7.3, -3.5, 0.9].filter((c) => Math.abs(c - t.x) >= 1.4);
    const cx = (ok.length ? ok : [0.9]).reduce((m, c) => (Math.abs(c - t.x) < Math.abs(m - t.x) ? c : m));
    return [[cx, -5.5], [cx, zc]];
  }
  goJob(a, rec, kind, home) {
    const path = this.routeTo(rec.t), end = path[path.length - 1];
    this.claimed.add(rec.t.id + kind);
    a.walk([[a.g.position.x, -5.5], ...path], () => {
      a.heading = Math.atan2(rec.t.x - end[0], rec.t.z - end[1]);
      a.mode = kind === 'antar' ? 'pay' : kind === 'catat' ? 'note' : 'wipe';
      a.wait = kind === 'bersih' ? 4.5 : 2.8;
      a.after = () => {
        const back = [...path].reverse();
        a.mode = 'walk';
        a.walk([...back, [home[0], -5.5], home], () => { a.mode = 'stand'; a.heading = Math.PI; a.cool = 1.2; this.claimed.delete(rec.t.id + kind); });
      };
    }, kind === 'antar' ? 'carry' : 'walk');
    this.lastVisit.set(rec.t.id + kind, this.prevT);
  }
  pickJob(kinds) {
    let best = null, bestAge = -1;
    for (const rec of this.tables.values()) {
      for (const [kind, ok] of kinds) {
        if (!ok(rec) || this.claimed.has(rec.t.id + kind)) continue;
        const age = this.prevT - (this.lastVisit.get(rec.t.id + kind) ?? -99);
        if (age < (kind === 'antar' ? 6 : 14)) continue;
        if (age > bestAge) { best = [rec, kind]; bestAge = age; }
      }
    }
    return best;
  }
  stepStaff(t, dt) {
    if (!this.waiters) return;
    const idle = (a) => !a.busy && a.wait <= 0;
    const tick = (a) => { if (a.wait > 0) { a.wait -= dt; if (a.wait <= 0 && a.after) { const f = a.after; a.after = null; f(); } } else if (!a.busy) a.cool -= dt; };
    for (const a of this.waiters) {
      tick(a);
      if (idle(a) && a.cool <= 0 && this.state) {
        const job = this.pickJob([['antar', (r) => r.info && r.info.hasReady], ['catat', (r) => r.status === 'seated']]);
        if (job) this.goJob(a, job[0], job[1], this.home[a.idx]); else a.cool = 1.5;
      }
      a.step(t, dt);
    }
    const b = this.busser; tick(b);
    if (idle(b) && b.cool <= 0) { const job = this.pickJob([['bersih', (r) => r.status === 'dirty']]); if (job) this.goJob(b, job[0], 'bersih', this.busserHome); else b.cool = 2; }
    b.step(t, dt);
    for (const c of this.cooks) c.step(t, dt);
    this.cashier.step(t, dt);
    // kurir: menunggu di pintu, mengambil pesanan antar di kasir, lalu kembali
    const k = this.courier; tick(k);
    if (idle(k) && k.cool <= 0) {
      k.walk([[-2.4, 6.6], [0.8, 6.6], [0.8, 6.0], [2.6, 6.0]], () => {
        k.heading = 0; k.mode = 'pay'; k.wait = 3;
        k.after = () => k.walk([[0.8, 6.0], [0.8, 6.6], [-2.4, 6.6], [-2.4, 7.2]], () => { k.mode = 'hp'; k.heading = 0; k.cool = 9; });
      });
    }
    k.step(t, dt);
  }

  setFilter(status) { this.filter = status; }
  setZone(zone) { this.zone = zone || null; }
  setSelected(id) { this.selected = id; }
  setAutoRotate(v) { this.controls.autoRotate = v; }

  setView(name, animate = true) {
    const p = PRESETS[name]; if (!p) return;
    if (!animate) { this.camera.position.set(...p.pos); this.controls.target.set(...p.target); this.controls.update(); return; }
    this.tween = { t0: performance.now(), dur: 700, fromP: this.camera.position.clone(), fromT: this.controls.target.clone(), toP: new THREE.Vector3(...p.pos), toT: new THREE.Vector3(...p.target) };
  }
  focusTable(id) {
    const rec = this.tables.get(id); if (!rec) return;
    const t = rec.t;
    this.tween = { t0: performance.now(), dur: 650, fromP: this.camera.position.clone(), fromT: this.controls.target.clone(), toP: new THREE.Vector3(t.x + 4.5, 8.5, t.z + 8), toT: new THREE.Vector3(t.x, 0.6, t.z) };
  }

  bindPointer() {
    const el = this.renderer.domElement;
    let down = null;
    this.onDown = (e) => { down = { x: e.clientX, y: e.clientY, t: performance.now() }; };
    this.onUp = (e) => {
      if (!down) return;
      const moved = Math.hypot(e.clientX - down.x, e.clientY - down.y);
      const dt = performance.now() - down.t; down = null;
      if (moved < 6 && dt < 600) { const id = this.pick(e); this.onPick && this.onPick(id); }
    };
    this.onMove = (e) => {
      if (e.buttons) return;
      const id = this.pick(e);
      if (id !== this.hoverId) { this.hoverId = id; el.style.cursor = id ? 'pointer' : 'grab'; this.onHover && this.onHover(id); }
    };
    el.addEventListener('pointerdown', this.onDown);
    el.addEventListener('pointerup', this.onUp);
    el.addEventListener('pointermove', this.onMove);
  }
  pick(e) {
    const r = this.renderer.domElement.getBoundingClientRect();
    this.ptr.set(((e.clientX - r.left) / r.width) * 2 - 1, -((e.clientY - r.top) / r.height) * 2 + 1);
    this.ray.setFromCamera(this.ptr, this.camera);
    const hits = this.ray.intersectObjects([...this.tables.values()].map((x) => x.hb), false);
    return hits.length ? hits[0].object.parent.userData.tableId : null;
  }

  resize() {
    const w = this.host.clientWidth || 800, h = this.host.clientHeight || 500;
    this.renderer.setSize(w, h, false);
    this.renderer.domElement.style.width = '100%'; this.renderer.domElement.style.height = '100%';
    this.camera.aspect = w / h;
    // layar sempit (portrait): mundurkan kamera agar seluruh ruangan terlihat
    this.camera.fov = w / h < 1 ? 62 : 42;
    this.camera.updateProjectionMatrix();
  }

  frame() {
    if (this.disposed) return;
    const t = this.clock.getElapsedTime();
    const dt = Math.min(0.1, t - this.prevT); this.prevT = t;
    if (this.tween) {
      const k = Math.min(1, (performance.now() - this.tween.t0) / this.tween.dur);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      this.camera.position.lerpVectors(this.tween.fromP, this.tween.toP, e);
      this.controls.target.lerpVectors(this.tween.fromT, this.tween.toT, e);
      if (k >= 1) this.tween = null;
    }
    for (const rec of this.tables.values()) {
      const dim = (this.filter && this.filter !== rec.status) || (this.zone && rec.t.zone !== this.zone);
      const hov = this.hoverId === rec.t.id;
      let pulse = 1, base = 0.9;
      if (rec.status === 'cooking') pulse = 1 + 0.05 * Math.sin(t * 5);
      else if (rec.status === 'ready') pulse = 1 + 0.08 * Math.sin(t * 7);
      else if (rec.status === 'dirty') pulse = 1 + 0.03 * Math.sin(t * 2.5);
      const sx = rec.t.shape === 'long' ? 1.45 : 1;
      rec.ring.scale.set(pulse * sx * (hov ? 1.04 : 1), pulse * (hov ? 1.04 : 1), 1);
      rec.ring.material.opacity = dim ? 0.15 : hov ? 1 : base;
      rec.glow.material.opacity = dim ? 0.04 : hov ? 0.3 : (rec.status === 'free' ? 0.07 : 0.17);
      rec.label.material.opacity = dim ? 0.3 : 1;
      rec.label.position.y = 2.45 + (hov ? 0.12 : 0);
      if (rec.bell.visible) { rec.bell.position.set(0, 1.55 + Math.abs(Math.sin(t * 4)) * 0.28, 0); rec.bell.rotation.z = Math.sin(t * 16) * 0.12; }
      if (rec.steam.visible) rec.steam.children.forEach((s) => { const k = (t * 0.45 + s.userData.phase) % 1; s.position.set(Math.sin(k * 9 + s.userData.phase * 6) * 0.18, k * 1.1, Math.cos(k * 7 + s.userData.phase * 4) * 0.18); s.scale.setScalar(0.7 + k * 1.4); });
      if (rec.coins.visible) rec.coins.rotation.y = t * 1.4;
      rec.rigs.forEach((rig, i) => {
        if (!rec.guests.children[i].visible) return;
        const st = rec.status;
        const nm = st === 'served' ? (i % 3 === 2 ? 'chat' : 'eat') : st === 'seated' ? (i % 2 ? 'chat' : 'sit') : (i % 3 === 1 ? 'phone' : i % 3 === 2 ? 'chat' : 'sit');
        pose(rig, nm, t, dt, DUDUK);
      });
      rec.sel.visible = this.selected === rec.t.id;
      if (rec.sel.visible) rec.sel.rotation.z = t * 1.2;
    }
    this.stepStaff(t, dt);
    this.controls.update();
    this.renderer.render(this.scene, this.camera);
  }

  dispose() {
    this.disposed = true;
    this.renderer.setAnimationLoop(null);
    this.ro.disconnect();
    const el = this.renderer.domElement;
    el.removeEventListener('pointerdown', this.onDown); el.removeEventListener('pointerup', this.onUp); el.removeEventListener('pointermove', this.onMove);
    this.controls.dispose();
    this.scene.traverse((o) => {
      if (o.geometry) o.geometry.dispose();
      const ms = o.material ? (Array.isArray(o.material) ? o.material : [o.material]) : [];
      ms.forEach((m) => { if (m.map) m.map.dispose(); m.dispose(); });
    });
    this.renderer.dispose();
    el.remove();
  }
}
