// Admin: laporan, menu, tata meja, QR meja, pengaturan.
import { html, setHtml, $, $$, on, rp, num, toast, modal, confirmBox, printHtml, esc, clock } from '../ui.js';
import { store, dispatch, user, links } from '../store.js';
import { uid, PAY_METHODS, findTable, tableInfo, STATUS_META, zonesOf } from '../../shared/core.js';
import { dayOf, todayKey, kitchenSince } from '../sel.js';
import { denahHtml, ROOM } from '../denah.js';
import { qrSvg } from '../qr.js';

const TABS = [['laporan', '📊 Laporan'], ['menu', '🍜 Menu'], ['meja', '🪑 Meja'], ['qr', '🔳 QR Meja'], ['set', '⚙️ Pengaturan']];
const csvCell = (v) => { let s = String(v ?? ''); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return /[",\n]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
function download(name, text, type) {
  const url = URL.createObjectURL(new Blob([text], { type }));
  const a = document.createElement('a'); a.href = url; a.download = name; document.body.appendChild(a); a.click(); a.remove();
  setTimeout(() => URL.revokeObjectURL(url), 2000);
}
const avg = (a) => (a.length ? a.reduce((x, y) => x + y, 0) / a.length : 0);

export default {
  title: 'Admin', theme: 'light', layout: 'shell', staff: true,
  mount(root, { query }) {
    const S = () => store.state;
    let tab = TABS.some((t) => t[0] === query.tab) ? query.tab : 'laporan';
    let date = todayKey(S());
    let drag = null;

    setHtml(root, html`<div class="adm"><div class="tabs adm-tabs">${TABS.map(([k, l]) => html`<button data-a="tab" data-v="${k}">${l}</button>`)}</div><div id="adm-body"></div></div>`);

    /* ───── Laporan ───── */
    function drawReport() {
      const s = S();
      const orders = s.orders.filter((o) => dayOf(s, o.ts.created) === date);
      const valid = orders.filter((o) => o.status !== 'cancelled');
      const pays = s.payments.filter((p) => dayOf(s, p.ts) === date);
      const revenue = pays.reduce((a, p) => a + p.total, 0);
      const target = s.settings.targetMin * 60000;
      const kitchen = valid.filter((o) => o.ts.ready).map((o) => o.ts.ready - kitchenSince(o, s));
      const toServe = valid.filter((o) => o.ts.served || (o.type === 'take' && o.ts.done)).map((o) => (o.ts.served || o.ts.done) - kitchenSince(o, s));
      const onTime = toServe.filter((x) => x <= target).length;
      const guests = s.guests.filter((g) => dayOf(s, g.ts.created) === date);
      const waits = guests.filter((g) => g.ts.seated).map((g) => g.ts.seated - g.ts.created);
      const items = {}; valid.forEach((o) => o.items.forEach((i) => { items[i.name] = items[i.name] || { qty: 0, sum: 0, emoji: i.emoji }; items[i.name].qty += i.qty; items[i.name].sum += i.qty * i.price; }));
      const top = Object.entries(items).sort((a, b) => b[1].qty - a[1].qty).slice(0, 6);
      const byM = {}; pays.forEach((p) => { byM[p.method] = (byM[p.method] || 0) + p.total; });
      const hours = Array(24).fill(0); pays.forEach((p) => { hours[new Date(p.ts + s.settings.tzOffsetMin * 60000).getUTCHours()] += p.total; });
      const maxH = Math.max(1, ...hours); const h0 = Math.max(0, hours.findIndex((v) => v > 0) - 1); const h1 = Math.min(23, 23 - [...hours].reverse().findIndex((v) => v > 0) + 1);
      const m = (ms) => (ms ? Math.round(ms / 60000) + ' mnt' : '—');
      setHtml($('#adm-body'), html`<div class="rep"><div class="rep-h"><h2>Laporan Harian</h2><input class="input sm" type="date" id="rdate" value="${date}"><button class="btn ghost sm" data-a="csv">⬇ Ekspor CSV</button></div>
        <div class="kpis"><div class="kpi"><small>Pendapatan</small><b>${rp(revenue)}</b></div><div class="kpi"><small>Transaksi</small><b>${pays.length}</b></div>
          <div class="kpi"><small>Rata-rata / transaksi</small><b>${rp(pays.length ? revenue / pays.length : 0)}</b></div><div class="kpi"><small>Pesanan (batal ${orders.length - valid.length})</small><b>${valid.length}</b></div>
          <div class="kpi"><small>Waktu dapur (rata-rata)</small><b>${m(avg(kitchen))}</b></div><div class="kpi"><small>Sampai tersaji · tepat target</small><b>${m(avg(toServe))} · ${toServe.length ? Math.round((onTime / toServe.length) * 100) : 0}%</b></div>
          <div class="kpi"><small>Tamu antri · rata-rata tunggu</small><b>${guests.length} · ${m(avg(waits))}</b></div></div>
        <div class="rep-g"><div class="card"><h3>Menu Terlaris</h3>${top.length ? html`<table class="tbl"><tbody>${top.map(([n, v]) => html`<tr><td>${v.emoji} ${n}</td><td class="r">${v.qty}×</td><td class="r">${rp(v.sum)}</td></tr>`)}</tbody></table>` : html`<p class="empty">Belum ada data.</p>`}</div>
          <div class="card"><h3>Metode Pembayaran</h3><table class="tbl"><tbody>${Object.keys(PAY_METHODS).map((k) => html`<tr><td>${PAY_METHODS[k]}</td><td class="r">${rp(byM[k] || 0)}</td></tr>`)}</tbody></table></div></div>
        <div class="card"><h3>Pendapatan per Jam</h3>${revenue ? html`<div class="bars">${hours.slice(h0, h1 + 1).map((v, i) => html`<div class="bar" title="${rp(v)}"><i style="height:${(v / maxH) * 100}%"></i><span>${h0 + i}</span></div>`)}</div>` : html`<p class="empty">Belum ada pembayaran pada tanggal ini.</p>`}</div></div>`);
    }
    function exportCsv() {
      const s = S();
      const rows = [['Tanggal', 'Jam', 'No Pesanan', 'Jenis', 'Meja', 'Nama', 'Status', 'Item', 'Subtotal', 'Total Dibayar', 'Metode', 'Menit ke Dapur Siap', 'Menit ke Tersaji']];
      s.orders.filter((o) => dayOf(s, o.ts.created) === date).forEach((o) => {
        const p = s.payments.find((x) => x.id === o.payId); const t = o.tableId ? findTable(s, o.tableId) : null;
        const k = kitchenSince(o, s);
        rows.push([date, clock(o.ts.created), o.no, o.type === 'dine' ? 'Dine-in' : 'Bawa pulang', t ? t.no : '', o.customer, o.status, o.items.map((i) => i.qty + 'x ' + i.name).join('; '), o.subtotal, p ? p.total : '', p ? PAY_METHODS[p.method] : '', o.ts.ready ? Math.round((o.ts.ready - k) / 60000) : '', o.ts.served ? Math.round((o.ts.served - k) / 60000) : '']);
      });
      download(`laporan-${date}.csv`, '﻿' + rows.map((r) => r.map(csvCell).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
    }

    /* ───── Menu ───── */
    function drawMenu() {
      const s = S();
      setHtml($('#adm-body'), html`<div class="card"><div class="rep-h"><h2>Menu (${s.menu.length})</h2><button class="btn primary" data-a="menu-new">＋ Tambah Menu</button></div>
        ${s.cats.map((c) => { const it = s.menu.filter((m) => m.cat === c); return it.length ? html`<h4 class="zone">${c}</h4><table class="tbl menu-t"><tbody>${it.map((m) => html`<tr class="${m.avail ? '' : 'off'}"><td>${m.emoji} <b>${m.name}</b><small>${m.desc}</small></td><td class="r">${rp(m.price)}</td>
          <td class="r"><button class="btn ${m.avail ? 'ok' : 'ghost'} sm" data-a="avail" data-id="${m.id}">${m.avail ? 'Tersedia' : 'Habis'}</button> <button class="btn ghost sm" data-a="menu-edit" data-id="${m.id}">Ubah</button></td></tr>`)}</tbody></table>` : ''; })}</div>`);
    }
    async function menuForm(m) {
      const s = S();
      const v = m || { name: '', cat: s.cats[0] || '', price: '', emoji: '🍽️', desc: '', prep: 5, avail: true };
      const r = await modal({
        title: m ? 'Ubah Menu' : 'Tambah Menu',
        body: html`<form id="mf" class="form-g"><label class="field"><span>Nama</span><input class="input" name="name" maxlength="60" value="${v.name}" required autofocus></label>
          <label class="field"><span>Kategori</span><input class="input" name="cat" list="cats" value="${v.cat}" maxlength="30"><datalist id="cats">${s.cats.map((c) => html`<option value="${c}">`)}</datalist></label>
          <label class="field"><span>Harga (Rp)</span><input class="input" type="number" name="price" min="0" step="500" value="${v.price}" required></label>
          <label class="field"><span>Emoji</span><input class="input" name="emoji" maxlength="4" value="${v.emoji}"></label>
          <label class="field wide"><span>Deskripsi singkat</span><input class="input" name="desc" maxlength="100" value="${v.desc}"></label>
          <label class="field"><span>Waktu siap (menit)</span><input class="input" type="number" name="prep" min="1" max="120" value="${v.prep}"></label></form>`,
        actions: [...(m ? [{ label: 'Hapus', kind: 'danger', value: 'del' }] : []), { label: 'Batal', kind: 'ghost', value: null },
          { label: 'Simpan', kind: 'primary', onClick: (w, close) => { const f = w.querySelector('#mf'); if (!f.reportValidity()) return false; close(Object.fromEntries(new FormData(f))); } }],
      });
      if (!r) return;
      if (r === 'del') { if (await confirmBox(`Hapus "${m.name}" dari menu? Riwayat pesanan lama tetap utuh.`, { okLabel: 'Hapus', kind: 'danger' })) { const x = await dispatch({ type: 'MENU_DELETE', id: m.id }); if (!x.ok) toast(x.error, 'err'); } return; }
      const x = await dispatch({ type: 'MENU_UPSERT', item: { id: m && m.id, name: r.name, cat: r.cat, price: Number(r.price), emoji: r.emoji, desc: r.desc, prep: Number(r.prep), avail: m ? m.avail : true } });
      x.ok ? toast('Menu disimpan', 'ok') : toast(x.error, 'err');
    }

    /* ───── Meja ───── */
    function drawTables() {
      const s = S();
      const zones = zonesOf(s);
      setHtml($('#adm-body'), html`<div class="mj"><div class="card"><div class="rep-h"><h2>Zona / Kategori Tempat</h2><button class="btn primary" data-a="zone-new">＋ Tambah Zona</button></div>
        <p class="hint">Kelompokkan meja berdasarkan tempat: Indoor, Outdoor, Halaman Depan, Rooftop, Lesehan, VIP, dll. Urutan zona dipakai di layar pesan tamu.</p>
        <div class="zone-list">${zones.map((z, i) => { const n = s.tables.filter((t) => t.zone === z.name).length; return html`<div class="zone-chip"><span class="zi">${z.icon}</span><b>${z.name}</b><small>${n} meja</small>
          <span class="zb"><button class="btn ghost sm" data-a="zone-up" data-v="${z.name}" ${i === 0 ? 'disabled' : ''} aria-label="Naikkan ${z.name}">↑</button><button class="btn ghost sm" data-a="zone-down" data-v="${z.name}" ${i === zones.length - 1 ? 'disabled' : ''} aria-label="Turunkan ${z.name}">↓</button><button class="btn ghost sm" data-a="zone-edit" data-v="${z.name}">Ubah</button><button class="btn ghost sm" data-a="zone-del" data-v="${z.name}" ${n ? 'disabled title="Masih dipakai meja"' : ''}>Hapus</button></span></div>`; })}</div></div>
        <div class="card"><div class="rep-h"><h2>Tata Meja</h2><button class="btn primary" data-a="tbl-new">＋ Tambah Meja</button></div>
        <p class="hint">Seret meja pada denah untuk memindahkan. Klik meja untuk mengubah jumlah kursi, bentuk, atau menghapus.</p>
        <div class="denah-wrap" id="denah">${denahHtml(s, { editable: true })}</div></div></div>`);
    }
    async function tableForm(t) {
      const zones = zonesOf(S());
      const v = t || { no: String(S().tables.length + 1), zone: zones[0] ? zones[0].name : 'Indoor', seats: 4, shape: 'square', x: 0, z: 0, rot: 0 };
      const r = await modal({
        title: t ? 'Ubah Meja ' + t.no : 'Tambah Meja',
        body: html`<form id="tf" class="form-g"><label class="field"><span>Nomor / nama</span><input class="input" name="no" maxlength="6" value="${v.no}" required autofocus></label>
          <label class="field"><span>Zona / tempat</span><select class="input" name="zone">${zones.map((z) => html`<option value="${z.name}" ${z.name === v.zone ? 'selected' : ''}>${z.icon} ${z.name}</option>`)}</select></label>
          <label class="field"><span>Jumlah kursi</span><input class="input" type="number" name="seats" min="1" max="20" value="${v.seats}"></label>
          <label class="field"><span>Bentuk</span><select class="input" name="shape">${[['round', 'Bulat'], ['square', 'Persegi'], ['long', 'Panjang']].map(([k, l]) => html`<option value="${k}" ${v.shape === k ? 'selected' : ''}>${l}</option>`)}</select></label>
          <label class="field"><span>Rotasi (derajat)</span><input class="input" type="number" name="rot" step="15" value="${v.rot}"></label></form>`,
        actions: [...(t ? [{ label: 'Hapus', kind: 'danger', value: 'del' }] : []), { label: 'Batal', kind: 'ghost', value: null },
          { label: 'Simpan', kind: 'primary', onClick: (w, close) => { const f = w.querySelector('#tf'); if (!f.reportValidity()) return false; close(Object.fromEntries(new FormData(f))); } }],
      });
      if (!r) return;
      if (r === 'del') { if (await confirmBox(`Hapus Meja ${t.no}?`, { okLabel: 'Hapus', kind: 'danger' })) { const x = await dispatch({ type: 'TABLE_DELETE', id: t.id }); x.ok ? toast('Meja dihapus', 'ok') : toast(x.error, 'err'); } return; }
      const x = await dispatch({ type: 'TABLE_UPSERT', table: { id: t ? t.id : uid('T'), no: r.no, zone: r.zone, seats: Number(r.seats), shape: r.shape, rot: Number(r.rot), x: v.x, z: v.z } });
      x.ok ? toast('Meja disimpan', 'ok') : toast(x.error, 'err');
    }

    const ZONE_ICONS = ['🏠', '🌳', '☂️', '🌿', '⭐', '🏞️', '🌇', '🪑', '🛋️', '🎤', '🚬', '👨‍👩‍👧', '🌊', '🔥', '❄️', '📍'];
    async function zoneForm(z) {
      const r = await modal({
        title: z ? 'Ubah Zona ' + z.name : 'Tambah Zona',
        body: html`<form id="zf" class="form-g"><label class="field"><span>Nama zona</span><input class="input" name="name" maxlength="20" value="${z ? z.name : ''}" placeholder="mis. Halaman Depan, Rooftop, Lesehan" required autofocus></label>
          <fieldset class="field"><legend>Ikon</legend><div class="icon-pick">${ZONE_ICONS.map((ic, i) => html`<label><input type="radio" name="icon" value="${ic}" ${(z ? z.icon === ic : i === 0) ? 'checked' : ''}><span>${ic}</span></label>`)}</div></fieldset></form>`,
        actions: [{ label: 'Batal', kind: 'ghost', value: null }, { label: 'Simpan', kind: 'primary', onClick: (w, close) => { const f = w.querySelector('#zf'); if (!f.reportValidity()) return false; close(Object.fromEntries(new FormData(f))); } }],
      });
      if (!r) return;
      const x = await dispatch({ type: 'ZONE_UPSERT', old: z ? z.name : '', name: r.name.trim(), icon: r.icon || '📍' });
      x.ok ? toast(z && z.name !== r.name.trim() ? 'Zona diganti; meja ikut dipindahkan' : 'Zona disimpan', 'ok') : toast(x.error, 'err');
    }

    /* ───── QR meja ───── */
    const baseUrl = () => (S().settings.baseUrl || (location.protocol.startsWith('http') ? location.origin : '')).replace(/\/+$/, '');
    const qrLink = (t) => `${baseUrl()}/#/order?meja=${encodeURIComponent(t.id)}`;
    function drawQr() {
      const s = S();
      setHtml($('#adm-body'), html`<div class="card"><div class="rep-h"><h2>QR Meja</h2><button class="btn primary" data-a="qr-print">🖨️ Cetak Semua</button></div>
        <label class="field"><span>Alamat aplikasi (yang dibuka tamu saat scan)</span><div class="row"><input class="input" id="burl" value="${baseUrl()}" placeholder="https://resto.contoh.com/dinein"><button class="btn ghost" data-a="burl">Simpan</button></div></label>
        ${baseUrl() ? '' : html`<p class="msg bad">Alamat belum diketahui. Isi alamat situs Anda (mis. https://resto.contoh.com/dinein) agar HP tamu bisa membuka QR.</p>`}
        <div class="qr-grid">${s.tables.map((t) => html`<div class="qr-card"><b>Meja ${t.no}</b>${baseUrl() ? html`<div class="qrbox sm">${qrSvg(qrLink(t))}</div>` : ''}<small>${qrLink(t)}</small></div>`)}</div></div>`);
    }

    /* ───── Pengaturan ───── */
    function drawSettings() {
      const s = S(); const c = s.settings; const info = store.info;
      setHtml($('#adm-body'), html`<div class="set">
        <form class="card form-g" id="sf"><h2 class="wide">Restoran & Pembayaran</h2>
          <label class="field"><span>Nama restoran</span><input class="input" name="name" maxlength="40" value="${c.name}"></label>
          <label class="field"><span>Target waktu saji (menit)</span><input class="input" type="number" name="targetMin" min="1" max="120" value="${c.targetMin}"></label>
          <label class="field"><span>Service charge (%)</span><input class="input" type="number" name="service" min="0" max="30" step="0.5" value="${c.service}"></label>
          <label class="field"><span>Pajak restoran PB1 (%)</span><input class="input" type="number" name="tax" min="0" max="30" step="0.5" value="${c.tax}"></label>
          <label class="field"><span>Pembulatan total</span><select class="input" name="rounding">${[[0, 'Tanpa pembulatan'], [100, 'Rp 100'], [500, 'Rp 500'], [1000, 'Rp 1.000']].map(([v, l]) => html`<option value="${v}" ${c.rounding === v ? 'selected' : ''}>${l}</option>`)}</select></label>
          <fieldset class="field wide"><legend>Alur pembayaran (SOP)</legend>
            <label class="opt"><input type="radio" name="payFirst" value="1" ${c.payFirst ? 'checked' : ''}><span>Bayar di depan<small>Dapur memasak setelah pesanan lunas. Cocok untuk self-order & antrian cepat.</small></span></label>
            <label class="opt"><input type="radio" name="payFirst" value="0" ${c.payFirst ? '' : 'checked'}><span>Bayar setelah makan<small>Pesanan langsung ke dapur; tamu membayar di kasir sebelum pulang.</small></span></label></fieldset>
          <label class="opt wide"><input type="checkbox" name="demoQris" ${c.demoQris ? 'checked' : ''}><span>Aktifkan tombol "simulasi pembayaran QRIS" di layar tamu<small>Hanya untuk demo/uji coba. Matikan saat sudah memakai payment gateway sungguhan.</small></span></label>
          <div class="wide"><button class="btn primary" type="submit">Simpan Pengaturan</button></div></form>
        <div class="card"><h2>Akun & Keamanan</h2>
          <p>Login sebagai <b>${user() ? user().name : '-'}</b> (${user() ? user().roleLabel : 'demo lokal'}).</p>
          ${store.mode === 'server' ? html`<div class="row wrap"><a class="btn ghost" href="${links().base}pages/ganti_password.php">Ganti password</a>${user() && user().role === 'admin' ? html`<a class="btn ghost" href="${links().base}pages/users.php">Kelola pengguna</a><a class="btn ghost" href="${links().base}pages/audit.php">Log audit</a>` : ''}${user() ? html`<a class="btn ghost" href="${links().base}pages/laporan.php">Laporan lengkap (SQL)</a>` : ''}</div>` : ''}
          <p class="hint">Akun staf memakai username & password per orang dengan peran (admin, manajer, kasir, dapur, pelayan, host). Aksi sensitif dicatat di log audit.</p></div>
        <div class="card"><h2>Data</h2><div class="row wrap"><button class="btn ghost" data-a="backup">⬇ Cadangkan data (JSON)</button><button class="btn ghost" data-a="demo">Muat data demo</button><button class="btn danger" data-a="reset">Reset data kosong</button></div>
          <p class="hint">Reset menghapus semua pesanan, pembayaran, dan antrian. Menu & meja kembali ke bawaan.</p></div></div>`);
    }

    function draw() {
      $$('.adm-tabs button').forEach((b) => b.classList.toggle('on', b.dataset.v === tab));
      ({ laporan: drawReport, menu: drawMenu, meja: drawTables, qr: drawQr, set: drawSettings }[tab])();
    }

    const off = [
      on(root, 'click', '[data-a]', async (e, el) => {
        const a = el.dataset.a, id = el.dataset.id;
        if (a === 'tab') { tab = el.dataset.v; draw(); }
        else if (a === 'csv') exportCsv();
        else if (a === 'menu-new') menuForm(null);
        else if (a === 'menu-edit') menuForm(S().menu.find((m) => m.id === id));
        else if (a === 'avail') { const m = S().menu.find((x) => x.id === id); const r = await dispatch({ type: 'MENU_AVAIL', id, avail: !m.avail }); if (!r.ok) toast(r.error, 'err'); }
        else if (a === 'tbl-new') tableForm(null);
        else if (a === 'zone-new') zoneForm(null);
        else if (a === 'zone-edit') zoneForm(zonesOf(S()).find((z) => z.name === el.dataset.v));
        else if (a === 'zone-up' || a === 'zone-down') { const r = await dispatch({ type: 'ZONE_MOVE', name: el.dataset.v, dir: a === 'zone-up' ? -1 : 1 }); if (!r.ok) toast(r.error, 'err'); }
        else if (a === 'zone-del') { if (await confirmBox(`Hapus zona ${el.dataset.v}?`, { okLabel: 'Hapus', kind: 'danger' })) { const r = await dispatch({ type: 'ZONE_DELETE', name: el.dataset.v }); r.ok ? toast('Zona dihapus', 'ok') : toast(r.error, 'err'); } }
        else if (a === 'burl') { const r = await dispatch({ type: 'SETTINGS_SET', patch: { baseUrl: $('#burl').value.trim() } }); r.ok ? toast('Alamat disimpan', 'ok') : toast(r.error, 'err'); }
        else if (a === 'qr-print') {
          const s = S(); if (!baseUrl()) return toast('Isi alamat aplikasi dulu', 'err');
          printHtml(html`<div class="qr-print">${s.tables.map((t) => html`<div class="qr-sheet"><h2>${s.settings.name}</h2><div class="big">Meja ${t.no}</div><div class="qrbox">${qrSvg(qrLink(t))}</div><p>Scan untuk memesan</p></div>`)}</div>`);
        }
        else if (a === 'backup') download(`restoqu-dinein-${todayKey(S())}.json`, JSON.stringify(S(), null, 2), 'application/json');
        else if (a === 'demo') { if (await confirmBox('Muat data demo? Semua data saat ini akan diganti.', { okLabel: 'Muat demo' })) { const r = await dispatch({ type: 'RESET', mode: 'demo', keepSettings: true }); r.ok ? toast('Data demo dimuat', 'ok') : toast(r.error, 'err'); } }
        else if (a === 'reset') { if (await confirmBox('Hapus SEMUA pesanan, pembayaran, dan antrian? Tindakan ini tidak bisa dibatalkan. Pertimbangkan cadangkan data dulu.', { okLabel: 'Ya, kosongkan', kind: 'danger' })) { const r = await dispatch({ type: 'RESET', mode: 'empty', keepSettings: true }); r.ok ? toast('Data dikosongkan', 'ok') : toast(r.error, 'err'); } }
      }),
      on(root, 'change', '#rdate', (e, el) => { date = el.value || todayKey(S()); drawReport(); }),
      on(root, 'submit', '#sf', async (e, el) => {
        e.preventDefault();
        const f = new FormData(el);
        const patch = { name: f.get('name'), targetMin: Number(f.get('targetMin')), service: Number(f.get('service')), tax: Number(f.get('tax')), rounding: Number(f.get('rounding')), payFirst: f.get('payFirst') === '1', demoQris: f.get('demoQris') === 'on' };
        const r = await dispatch({ type: 'SETTINGS_SET', patch });
        r.ok ? toast('Pengaturan disimpan', 'ok') : toast(r.error, 'err');
      }),
      // seret & lepas meja pada denah
      on(root, 'pointerdown', '#denah .dt', (e, el) => {
        const room = $('#denah [data-room]');
        drag = { el, id: el.dataset.tid, room, moved: false, sx: e.clientX, sy: e.clientY };
        el.setPointerCapture(e.pointerId); el.classList.add('drag');
      }),
    ];
    const mv = (e) => {
      if (!drag) return;
      if (!drag.moved && Math.hypot(e.clientX - drag.sx, e.clientY - drag.sy) < 5) return;
      drag.moved = true;
      const r = drag.room.getBoundingClientRect();
      drag.px = Math.min(0.96, Math.max(0.04, (e.clientX - r.left) / r.width)); drag.pz = Math.min(0.94, Math.max(0.06, (e.clientY - r.top) / r.height));
      drag.el.style.left = drag.px * 100 + '%'; drag.el.style.top = drag.pz * 100 + '%';
    };
    const up = async () => {
      if (!drag) return;
      const d = drag; drag = null; d.el.classList.remove('drag');
      const t = findTable(S(), d.id); if (!t) return;
      if (!d.moved) return tableForm(t);
      const x = Math.round((d.px * ROOM.w - 12) * 2) / 2, z = Math.round((d.pz * ROOM.d - 8) * 2) / 2;
      const r = await dispatch({ type: 'TABLE_UPSERT', table: { ...t, x, z } });
      if (!r.ok) { toast(r.error, 'err'); drawTables(); }
    };
    document.addEventListener('pointermove', mv); document.addEventListener('pointerup', up);

    draw();
    return {
      update() { if (drag) return; if (tab === 'laporan') drawReport(); else if (tab === 'menu') drawMenu(); else if (tab === 'meja') drawTables(); },
      destroy() { off.forEach((f) => f()); document.removeEventListener('pointermove', mv); document.removeEventListener('pointerup', up); },
    };
  },
};
