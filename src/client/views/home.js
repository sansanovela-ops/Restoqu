import { html, setHtml } from '../ui.js';
import { store, isStaff, canRoute, user, links } from '../store.js';

const PUBLIC = [
  ['@pelanggan', '🛵', 'Pesan Antar', 'Pesan dari rumah, diantar kurir RESTOQU'],
  ['#/order', '🍽️', 'Pesan Sendiri', 'Self order untuk tamu: pilih meja, pesan, bayar'],
  ['#/ambil-antrian', '🎫', 'Ambil Nomor Antrian', 'Kios antrian tamu yang menunggu meja'],
  ['#/tv', '📺', 'Layar Antrian (TV)', 'Tampilan panggilan nomor di TV ruang tunggu'],
];
const STAFF = [
  ['#/monitor', '🧊', 'Monitor Meja 3D', 'Pantau status seluruh meja secara visual'],
  ['#/antrian', '👥', 'Antrian Tamu', 'Panggil dan dudukkan tamu yang menunggu'],
  ['#/kasir', '💳', 'Kasir & Payment', 'Tagihan, tunai, QRIS, kartu, struk'],
  ['#/dapur', '🍳', 'Dapur (KDS)', 'Tiket masuk, diproses, siap saji'],
  ['#/pelayan', '🛎️', 'Pelayan', 'Antar pesanan, bersihkan meja'],
  ['#/admin', '⚙️', 'Admin', 'Menu, meja, laporan, pengaturan, QR meja'],
  ['@antar', '🛵', 'Pesan Antar', 'Konfirmasi, masak, dan tugaskan kurir'],
];

export default {
  title: 'Beranda', theme: 'light', layout: 'bare',
  mount(root) {
    const s = store.state;
    const card = ([href, ic, t, d], lock) => html`<a class="hcard" href="${href}"><span class="ic">${ic}</span><b>${t}${lock ? html` <small class="lock">🔒</small>` : ''}</b><span>${d}</span></a>`;
    setHtml(root, html`<div class="home">
      <div class="home-hero"><span class="logo xl">R</span><h1>${s.settings.name}</h1><p>Pesan Antar · Antrian · Self Order · Payment · Monitoring Meja 3D</p></div>
      <h2>Untuk Tamu</h2>
      <div class="hgrid">${PUBLIC.map((c) => card(c[0] === '@pelanggan' ? [links().pelanggan, ...c.slice(1)] : c, false))}</div>
      <h2>Untuk Staf ${user() ? html`<small class="lock">${user().name} · ${user().roleLabel}</small>` : html`<small class="lock">butuh login</small>`}</h2>
      <div class="hgrid">${STAFF.filter(([h]) => h === '@antar' ? (!user() || !!links().antar) : (!user() || canRoute(h.slice(2)))).map((c) => (c[0] === '@antar' ? [links().antar || (links().base || '') + 'pages/antar.php', ...c.slice(1)] : c)).map((c) => card(user() || store.mode !== 'server' ? c : [links().login + '?next=' + encodeURIComponent(location.pathname + c[0]), ...c.slice(1)], !isStaff()))}</div>
      <p class="home-foot">${store.mode === 'server'
        ? html`Tersambung ke server — semua perangkat melihat data yang sama. ${user() ? html`<a href="${links().logout}">Keluar</a>` : html`<a href="${links().login}">Masuk staf</a>`}`
        : 'Mode demo lokal: data tersimpan di browser ini saja. Buka lewat index.php di server agar sinkron.'}</p>
    </div>`);
    return {};
  },
};
