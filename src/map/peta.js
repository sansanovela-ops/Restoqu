// RESTOQU Peta: live tracking & pemilih lokasi tanpa Google Maps.
// Leaflet dibundel lokal (assets/peta.js); latar peta memakai server tile yang bisa diatur
// (bawaan OpenStreetMap, bisa diganti server tile sendiri di Pengaturan Antar).
import L from 'leaflet';

const DEFAULT_TILE = 'https://tile.openstreetmap.org/{z}/{x}/{y}.png';
const DEFAULT_ATTR = '&copy; <a href="https://www.openstreetmap.org/copyright" target="_blank" rel="noopener">OpenStreetMap</a>';
const INDONESIA = [-2.5, 118];
const esc = (v) => String(v ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]);

function icon(emoji, cls = '') {
  return L.divIcon({ className: 'rq-pin ' + cls, html: `<span><i>${emoji}</i></span>`, iconSize: [40, 40], iconAnchor: [20, 36], popupAnchor: [0, -32] });
}
export const ICONS = { kurir: () => icon('🛵', 'kurir'), rumah: () => icon('🏠', 'rumah'), resto: () => icon('🍽️', 'resto'), saya: () => icon('📍', 'saya') };

/** Jarak dua titik (meter), rumus haversine. */
export function jarak(a, b) {
  if (!a || !b) return null;
  const R = 6371000, r = (x) => (x * Math.PI) / 180;
  const dLat = r(b.lat - a.lat), dLng = r(b.lng - a.lng);
  const h = Math.sin(dLat / 2) ** 2 + Math.cos(r(a.lat)) * Math.cos(r(b.lat)) * Math.sin(dLng / 2) ** 2;
  return 2 * R * Math.asin(Math.sqrt(h));
}
export const teksJarak = (m) => (m == null ? '-' : m < 1000 ? Math.round(m) + ' m' : (m / 1000).toFixed(1).replace('.', ',') + ' km');

export function buatPeta(el, opts = {}) {
  const map = L.map(el, { zoomControl: true, attributionControl: true }).setView(opts.center || INDONESIA, opts.zoom || (opts.center ? 15 : 5));
  const tiles = L.tileLayer(opts.tileUrl || DEFAULT_TILE, { maxZoom: 19, attribution: opts.tileAttr || DEFAULT_ATTR, crossOrigin: true });
  tiles.on('tileerror', () => el.classList.add('rq-notiles'));
  tiles.addTo(map);
  setTimeout(() => map.invalidateSize(), 200);
  return map;
}

/** Gerakkan marker dengan halus ke posisi baru. */
function animasi(marker, to, ms = 1200) {
  const from = marker.getLatLng();
  const t0 = performance.now();
  const step = (t) => {
    const k = Math.min(1, (t - t0) / ms);
    marker.setLatLng([from.lat + (to[0] - from.lat) * k, from.lng + (to[1] - from.lng) * k]);
    if (k < 1) requestAnimationFrame(step);
  };
  requestAnimationFrame(step);
}

/**
 * Live tracking satu pesanan. Mengambil titik baru dari api/antar.php?op=lacak setiap `interval` ms.
 * opts: { api, id, interval, tileUrl, tileAttr, onInfo(info) }
 */
export function lacakPesanan(el, opts) {
  const map = buatPeta(el, opts);
  let kurir = null, rumah = null, resto = null, jejak = L.polyline([], { color: '#F97316', weight: 5, opacity: 0.85 }).addTo(map);
  let garis = L.polyline([], { color: '#172554', weight: 2, dashArray: '6 8', opacity: 0.6 }).addTo(map);
  let setelah = 0, pertama = true, timer = null, berhenti = false;

  async function tarik() {
    if (berhenti || document.hidden) return;
    try {
      const r = await fetch(`${opts.api}?op=lacak&id=${encodeURIComponent(opts.id)}&setelah=${setelah}`, { credentials: 'same-origin', headers: { Accept: 'application/json' } });
      const j = await r.json();
      if (!j.ok) { opts.onInfo && opts.onInfo({ error: j.error }); return; }
      if (j.tujuan && !rumah) rumah = L.marker([j.tujuan.lat, j.tujuan.lng], { icon: ICONS.rumah(), title: 'Tujuan' }).addTo(map).bindPopup('Alamat tujuan');
      if (j.resto && !resto) resto = L.marker([j.resto.lat, j.resto.lng], { icon: ICONS.resto(), title: 'Restoran' }).addTo(map).bindPopup('Restoran');
      for (const p of j.titik) { jejak.addLatLng([p.lat, p.lng]); setelah = Math.max(setelah, p.id); }
      const last = j.terakhir;
      if (last) {
        if (!kurir) kurir = L.marker([last.lat, last.lng], { icon: ICONS.kurir(), title: 'Kurir', zIndexOffset: 1000 }).addTo(map).bindPopup('Kurir');
        else animasi(kurir, [last.lat, last.lng]);
        if (j.tujuan) garis.setLatLngs([[last.lat, last.lng], [j.tujuan.lat, j.tujuan.lng]]);
      }
      if (pertama) {
        const pts = [kurir, rumah, resto].filter(Boolean).map((m) => m.getLatLng());
        if (pts.length > 1) map.fitBounds(L.latLngBounds(pts), { padding: [40, 40], maxZoom: 17 });
        else if (pts.length === 1) map.setView(pts[0], 16);
        pertama = !pts.length;
      }
      opts.onInfo && opts.onInfo(j);
      if (!j.aktif) berhenti = true;
    } catch { opts.onInfo && opts.onInfo({ error: 'Koneksi terputus, mencoba lagi…' }); }
  }
  tarik();
  timer = setInterval(tarik, opts.interval || 5000);
  return { map, berhenti: () => { berhenti = true; clearInterval(timer); }, ikuti: () => kurir && map.setView(kurir.getLatLng(), 17) };
}

/**
 * Peta semua pengantaran aktif (layar restoran). opts: { api, interval, tileUrl, onData(list) }
 */
export function lacakSemua(el, opts) {
  const map = buatPeta(el, opts);
  const layer = new Map();
  let pertama = true;
  async function tarik() {
    if (document.hidden) return;
    try {
      const r = await fetch(`${opts.api}?op=lacak_semua`, { credentials: 'same-origin', headers: { Accept: 'application/json' } });
      const j = await r.json();
      if (!j.ok) return;
      if (j.resto && !layer.has('resto')) layer.set('resto', L.marker([j.resto.lat, j.resto.lng], { icon: ICONS.resto() }).addTo(map).bindPopup('Restoran'));
      const seen = new Set(['resto']);
      for (const o of j.pengantaran) {
        if (o.tujuan) {
          const k = 'r' + o.id; seen.add(k);
          if (!layer.has(k)) layer.set(k, L.marker([o.tujuan.lat, o.tujuan.lng], { icon: ICONS.rumah() }).addTo(map).bindPopup(`${esc(o.no)} · ${esc(o.penerima)}`));
        }
        if (o.lokasi) {
          const k = 'k' + o.id; seen.add(k);
          const label = `<b>${esc(o.no)}</b> · ${esc(o.kurir)}<br>${esc(o.label)}<br>Update ${esc(String(o.lokasi.waktu).slice(11, 16))}`;
          if (!layer.has(k)) layer.set(k, L.marker([o.lokasi.lat, o.lokasi.lng], { icon: ICONS.kurir(), zIndexOffset: 1000 }).addTo(map).bindTooltip(esc(o.no), { permanent: true, direction: 'top', offset: [0, -30], className: 'rq-tip' }).bindPopup(label));
          else { animasi(layer.get(k), [o.lokasi.lat, o.lokasi.lng]); layer.get(k).setPopupContent(label); }
        }
      }
      for (const [k, m] of layer) if (!seen.has(k)) { map.removeLayer(m); layer.delete(k); }
      if (pertama && layer.size) { map.fitBounds(L.latLngBounds([...layer.values()].map((m) => m.getLatLng())), { padding: [50, 50], maxZoom: 16 }); pertama = false; }
      opts.onData && opts.onData(j.pengantaran);
    } catch { /* coba lagi */ }
  }
  tarik();
  setInterval(tarik, opts.interval || 5000);
  return { map };
}

/**
 * Pemilih titik lokasi (alamat pelanggan / lokasi restoran). Klik peta atau seret pin.
 * opts: { lat, lng, center, onChange({lat,lng}), tileUrl }
 */
export function pilihLokasi(el, opts = {}) {
  const ada = opts.lat != null && opts.lng != null && opts.lat !== '' && opts.lng !== '';
  const map = buatPeta(el, { ...opts, center: ada ? [Number(opts.lat), Number(opts.lng)] : opts.center, zoom: ada || opts.center ? 16 : 5 });
  let pin = null;
  const set = (ll, pan) => {
    if (!pin) { pin = L.marker(ll, { icon: ICONS.saya(), draggable: true }).addTo(map); pin.on('dragend', () => set(pin.getLatLng())); }
    else pin.setLatLng(ll);
    if (pan) map.setView(ll, Math.max(map.getZoom(), 16));
    const p = pin.getLatLng();
    opts.onChange && opts.onChange({ lat: Number(p.lat.toFixed(7)), lng: Number(p.lng.toFixed(7)) });
  };
  if (ada) set([Number(opts.lat), Number(opts.lng)]);
  map.on('click', (e) => set(e.latlng));
  return {
    map,
    keGps: () => new Promise((res, rej) => {
      if (!navigator.geolocation) return rej(new Error('Perangkat tidak mendukung lokasi'));
      navigator.geolocation.getCurrentPosition((p) => { set([p.coords.latitude, p.coords.longitude], true); res(); }, () => rej(new Error('Izin lokasi ditolak / sinyal GPS lemah')), { enableHighAccuracy: true, timeout: 15000 });
    }),
  };
}

/**
 * Peta navigasi kurir: posisi kurir sendiri (GPS perangkat) + tujuan, jarak lurus & arah.
 * opts: { tujuan:{lat,lng}, resto, onInfo({jarak}) }
 */
export function navigasiKurir(el, opts) {
  const map = buatPeta(el, { ...opts, center: opts.tujuan ? [opts.tujuan.lat, opts.tujuan.lng] : opts.center, zoom: 15 });
  const tujuan = opts.tujuan ? L.marker([opts.tujuan.lat, opts.tujuan.lng], { icon: ICONS.rumah() }).addTo(map).bindPopup('Tujuan') : null;
  if (opts.resto) L.marker([opts.resto.lat, opts.resto.lng], { icon: ICONS.resto() }).addTo(map);
  const garis = L.polyline([], { color: '#F97316', weight: 4, dashArray: '8 8' }).addTo(map);
  let saya = null, pertama = true;
  const update = (lat, lng) => {
    if (!saya) saya = L.marker([lat, lng], { icon: ICONS.kurir(), zIndexOffset: 1000 }).addTo(map);
    else animasi(saya, [lat, lng], 800);
    if (tujuan) {
      garis.setLatLngs([[lat, lng], tujuan.getLatLng()]);
      opts.onInfo && opts.onInfo({ jarak: jarak({ lat, lng }, { lat: tujuan.getLatLng().lat, lng: tujuan.getLatLng().lng }) });
      if (pertama) { map.fitBounds(L.latLngBounds([[lat, lng], tujuan.getLatLng()]), { padding: [40, 40], maxZoom: 17 }); pertama = false; }
    }
  };
  return { map, update };
}
