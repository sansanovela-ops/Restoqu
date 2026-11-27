// Self Order: tamu memilih meja/bawa pulang, memesan, membayar (QRIS) dan memantau status pesanan.
import { html, setHtml, $, on, rp, toast, modal, esc, clock } from '../ui.js';
import { store, dispatch, isStaff } from '../store.js';
import { uid, tableInfo, billOrders, STATUS_META, findTable, stageOf, zonesOf } from '../../shared/core.js';
import { qrSvg } from '../qr.js';

const SS_MY = 'rq_my_orders';
const loadMy = () => { try { return JSON.parse(sessionStorage.getItem(SS_MY)) || []; } catch { return []; } };
const saveMy = (a) => { try { sessionStorage.setItem(SS_MY, JSON.stringify(a.slice(-12))); } catch { /* abaikan */ } };

const STEPS = [['Pesanan masuk', '📝'], ['Dibayar', '💳'], ['Diproses', '🔥'], ['Siap', '🔔'], ['Tersaji', '🍽️']];
export function stepperFlags(o) {
  const st = o.status;
  return [true, !!o.paid, ['cooking', 'ready', 'served', 'done'].includes(st), ['ready', 'served', 'done'].includes(st), ['served', 'done'].includes(st)];
}
export function stepper(o) {
  const f = stepperFlags(o);
  const cur = f.findIndex((x) => !x);
  const labels = STEPS.map(([l], i) => (i === 4 && o.type === 'take' ? 'Diserahkan' : l));
  return html`<ol class="stepper">${STEPS.map(([, ic], i) => html`<li class="${f[i] ? 'done' : ''} ${i === cur ? 'cur' : ''}"><span>${f[i] ? '✓' : ic}</span><em>${labels[i]}</em></li>`)}</ol>`;
}

export default {
  title: 'Pesan Sendiri', theme: 'light', layout: 'bare',
  mount(root, { query }) {
    const staff = !!query.staff && isStaff();
    const S = () => store.state;
    let step = 'welcome', type = null, tableId = null, payId = null;
    let cat = 'Semua', search = '';
    const cart = new Map(); // menuId -> {qty, note}
    let note = '', customer = '', payChoice = 'qris';
    let my = loadMy();

    if (query.meja) {
      const t = S().tables.find((x) => x.id === query.meja || x.no === query.meja);
      if (t) { tableId = t.id; type = 'dine'; step = 'menu'; }
    }
    if (query.track) step = 'track';

    const cartQty = () => [...cart.values()].reduce((a, i) => a + i.qty, 0);
    const cartSub = () => [...cart].reduce((a, [id, i]) => { const m = S().menu.find((x) => x.id === id); return a + (m ? m.price * i.qty : 0); }, 0);
    const bill = (sub) => billOrders([{ subtotal: sub, rates: { tax: S().settings.tax, service: S().settings.service } }], null, S().settings.rounding);
    const myOrders = () => my.map((id) => S().orders.find((o) => o.id === id)).filter(Boolean).reverse();
    const tableName = () => (tableId && findTable(S(), tableId) ? 'Meja ' + findTable(S(), tableId).no : '');
    const staffBar = () => (staff ? html`<div class="staffbar">Mode staf — input pesanan untuk tamu · <a href="#/kasir">← Kembali ke Kasir</a></div>` : '');

    // ───────── layar ─────────
    function drawWelcome() {
      const active = myOrders().filter((o) => !['done', 'cancelled'].includes(o.status));
      setHtml(root, html`<div class="so welcome">${staffBar()}
        <div class="so-hero"><span class="logo xl">R</span><h1>Selamat datang di ${S().settings.name}</h1><p>Pesan sendiri dari meja Anda — tanpa antre.</p></div>
        <div class="so-choices">
          <button class="bigchoice" data-a="type" data-v="dine"><span>🍽️</span><b>Makan di Tempat</b><small>Pilih nomor meja</small></button>
          <button class="bigchoice" data-a="type" data-v="take"><span>🛍️</span><b>Bawa Pulang</b><small>Dipanggil saat pesanan siap</small></button>
        </div>
        ${myOrders().length ? html`<button class="btn ghost lg" data-a="track">📋 Lihat Status Pesanan Saya ${active.length ? html`<span class="pill">${active.length}</span>` : ''}</button>` : ''}
        <p class="so-foot"><a href="#/ambil-antrian">Belum dapat meja? Ambil nomor antrian</a></p></div>`);
    }

    function drawTables() {
      const s = S();
      const zl = zonesOf(s).filter((z) => s.tables.some((t) => t.zone === z.name));
      const zones = zl.map((z) => z.name);
      const zicon = Object.fromEntries(zl.map((z) => [z.name, z.icon]));
      setHtml(root, html`<div class="so">${staffBar()}
        <header class="so-h"><button class="btn ghost" data-a="home">←</button><div><b>Pilih Meja Anda</b><small>Nomor meja tertera di meja</small></div></header>
        <div class="so-body">${zones.map((z) => html`<h3 class="zone">${zicon[z] || ''} ${z}</h3><div class="tgrid">${s.tables.filter((t) => t.zone === z).map((t) => {
          const i = tableInfo(s, t); const m = STATUS_META[i.status];
          const ok = staff ? i.status !== 'dirty' : ['free', 'seated'].includes(i.status);
          return html`<button class="tcard ${ok ? '' : 'off'}" data-a="table" data-id="${t.id}" ${ok ? '' : 'disabled'} style="--c:${m.color}"><b>${t.no}</b><small>${t.seats} kursi</small><em>${ok ? (i.status === 'free' ? 'Kosong' : m.label) : m.label}</em></button>`;
        })}</div>`)}</div></div>`);
    }

    function drawMenu() {
      setHtml(root, html`<div class="so menu">${staffBar()}
        <header class="so-h"><button class="btn ghost" data-a="back">←</button>
          <div><b>${type === 'dine' ? tableName() : 'Bawa Pulang'}</b><small>${S().settings.name}</small></div>
          <button class="btn ghost sm" data-a="track">📋 Pesanan${myOrders().length ? html` <span class="pill">${myOrders().length}</span>` : ''}</button></header>
        <div class="so-tools"><input id="q" class="input" type="search" placeholder="🔍 Cari menu…" value="${search}" autocomplete="off"><div id="chips" class="chips"></div></div>
        <div id="grid" class="mgrid"></div><div id="cartbar"></div></div>`);
      $('#q').oninput = (e) => { search = e.target.value; drawGrid(); };
      drawChips(); drawGrid(); drawCartBar();
    }
    function drawChips() {
      const el = $('#chips'); if (!el) return;
      setHtml(el, ['Semua', ...S().cats.filter((c) => S().menu.some((m) => m.cat === c))].map((c) => html`<button class="chip ${c === cat ? 'on' : ''}" data-a="cat" data-v="${c}">${c}</button>`));
    }
    function drawGrid() {
      const el = $('#grid'); if (!el) return;
      const q = search.trim().toLowerCase();
      const items = S().menu.filter((m) => (cat === 'Semua' || m.cat === cat) && (!q || (m.name + ' ' + m.desc).toLowerCase().includes(q)));
      setHtml(el, items.length ? items.map((m) => {
        const c = cart.get(m.id);
        return html`<article class="mcard ${m.avail ? '' : 'sold'}"><div class="em">${m.emoji}</div><div class="mi"><b>${m.name}</b><small>${m.desc}</small><strong>${rp(m.price)}</strong></div>
          ${!m.avail ? html`<span class="soldtag">Habis</span>` : c ? html`<div class="qty"><button data-a="dec" data-id="${m.id}" aria-label="Kurangi">−</button><span>${c.qty}</span><button data-a="inc" data-id="${m.id}" aria-label="Tambah">+</button></div>` : html`<button class="btn primary add" data-a="inc" data-id="${m.id}">+ Tambah</button>`}</article>`;
      }) : html`<p class="empty">Menu tidak ditemukan.</p>`);
    }
    function drawCartBar() {
      const el = $('#cartbar'); if (!el) return;
      const n = cartQty();
      setHtml(el, n ? html`<button class="cartbar" data-a="cart"><span>🛒 ${n} item</span><b>${rp(cartSub())}</b><em>Lihat Pesanan →</em></button>` : '');
    }

    function drawPay() {
      const o = S().orders.find((x) => x.id === payId);
      if (!o || o.paid || o.status === 'cancelled') { step = 'track'; return draw(); }
      const b = billOrders([o], null, S().settings.rounding);
      setHtml(root, html`<div class="so pay">
        <header class="so-h"><div><b>Pembayaran QRIS</b><small>Pesanan ${o.no}${o.tableId ? ' · ' + tableName() : ''}</small></div></header>
        <div class="so-body center">
          <div class="amt">${rp(b.total)}</div>
          <div class="qrbox">${qrSvg(`QRIS|${S().settings.name}|${o.no}|${b.total}`)}</div>
          <p class="hint">Scan dengan aplikasi bank atau e-wallet Anda.</p>
          ${S().settings.demoQris ? html`<button class="btn ok lg" data-a="demopay">✅ Simulasikan pembayaran berhasil <small>(DEMO)</small></button>` : html`<p class="hint">Menunggu konfirmasi pembayaran… halaman ini otomatis berpindah.</p>`}
          <button class="btn ghost" data-a="track">Bayar di kasir saja</button>
        </div></div>`);
    }

    function drawTrack() {
      const list = myOrders();
      setHtml(root, html`<div class="so track">
        <header class="so-h"><button class="btn ghost" data-a="home">←</button><div><b>Status Pesanan</b><small>Diperbarui otomatis</small></div></header>
        <div class="so-body">${list.length ? list.map((o) => {
          const b = billOrders([o], null, S().settings.rounding);
          const needPay = !o.paid && o.status !== 'cancelled';
          return html`<section class="tk ${o.status === 'cancelled' ? 'cancelled' : ''}">
            <div class="tk-h"><div class="tk-no">${o.no}</div><div><b>${o.type === 'dine' ? 'Meja ' + (findTable(S(), o.tableId) || {}).no : 'Bawa Pulang'}</b><small>${clock(o.ts.created)}${o.customer ? ' · ' + o.customer : ''}</small></div>
              <span class="badge" style="--c:${o.paid ? '#16a34a' : '#f59e0b'}"><i></i>${o.status === 'cancelled' ? 'Dibatalkan' : o.paid ? 'Lunas' : 'Belum bayar'}</span></div>
            ${o.status === 'cancelled' ? html`<p class="msg bad">Pesanan dibatalkan: ${o.cancel && o.cancel.reason}. ${o.paid ? 'Dana akan dikembalikan oleh kasir.' : ''}</p>` : stepper(o)}
            ${o.type === 'take' && o.status === 'ready' ? html`<p class="msg ok">🔔 Pesanan Anda siap! Ambil di kasir dengan nomor <b>${o.no}</b>.</p>` : ''}
            ${o.status === 'served' ? html`<p class="msg ok">🍽️ Selamat menikmati!</p>` : ''}
            <ul class="tk-items">${o.items.map((i) => html`<li><span>${i.qty}× ${i.name}${i.note ? html` <em>— ${i.note}</em>` : ''}</span><span>${rp(i.price * i.qty)}</span></li>`)}</ul>
            <div class="tk-total"><span>Total (termasuk pajak & service)</span><b>${rp(b.total)}</b></div>
            ${needPay ? html`<div class="tk-pay">${S().settings.payFirst ? html`<p>Pesanan diproses dapur setelah pembayaran.</p>` : html`<p>Bayar di kasir setelah selesai makan.</p>`}
              <div class="row"><button class="btn primary" data-a="payqris" data-id="${o.id}">📱 Bayar QRIS</button><span class="hint">atau tunjukkan nomor <b>${o.no}</b> di kasir</span></div></div>` : ''}
          </section>`;
        }) : html`<p class="empty">Belum ada pesanan.</p>`}
        </div>
        <div class="so-actions"><button class="btn primary lg" data-a="more">➕ Pesan Lagi</button><button class="btn ghost lg" data-a="done">Selesai</button></div></div>`);
    }

    function draw() {
      ({ welcome: drawWelcome, tables: drawTables, menu: drawMenu, pay: drawPay, track: drawTrack }[step])();
    }

    // ───────── keranjang (sheet) ─────────
    function openCart() {
      const s = S();
      const body = () => {
        const rows = [...cart].map(([id, c]) => { const m = s.menu.find((x) => x.id === id); return m ? { id, m, c } : null; }).filter(Boolean);
        const b = bill(cartSub());
        return { rows, b };
      };
      const drawItems = (w) => {
        const { rows, b } = body();
        setHtml($('#cs-items', w), rows.length ? rows.map(({ id, m, c }) => html`<div class="cs-row"><div class="em">${m.emoji}</div><div class="cs-i"><b>${m.name}</b><small>${rp(m.price)}</small>
          <input class="input sm" data-note="${id}" placeholder="Catatan (mis. tidak pedas)" maxlength="120" value="${c.note}"></div>
          <div class="qty"><button data-q="dec" data-id="${id}" aria-label="Kurangi">−</button><span>${c.qty}</span><button data-q="inc" data-id="${id}" aria-label="Tambah">+</button></div></div>`) : html`<p class="empty">Keranjang kosong.</p>`);
        setHtml($('#cs-totals', w), html`<dl class="tot"><div><dt>Subtotal</dt><dd>${rp(b.subtotal)}</dd></div>
          ${s.settings.service ? html`<div><dt>Service ${s.settings.service}%</dt><dd>${rp(b.service)}</dd></div>` : ''}
          ${s.settings.tax ? html`<div><dt>Pajak PB1 ${s.settings.tax}%</dt><dd>${rp(b.tax)}</dd></div>` : ''}
          ${b.rounding ? html`<div><dt>Pembulatan</dt><dd>${rp(b.rounding)}</dd></div>` : ''}
          <div class="grand"><dt>Total</dt><dd>${rp(b.total)}</dd></div></dl>`);
        const btn = $('[data-send]', w); if (btn) btn.disabled = !rows.length;
      };
      const showChoice = !staff && s.settings.payFirst;
      modal({
        title: 'Pesanan Anda', sheet: true, wide: true,
        body: html`<div id="cs-items"></div>
          <label class="field"><span>Catatan untuk dapur (opsional)</span><textarea id="cs-note" class="input" rows="2" maxlength="200">${note}</textarea></label>
          <label class="field"><span>Nama ${type === 'take' ? '(wajib, untuk dipanggil)' : '(opsional)'}</span><input id="cs-name" class="input" maxlength="40" value="${customer}" autocomplete="off"></label>
          <div id="cs-totals"></div>
          ${showChoice ? html`<div class="paychoice"><b>Pembayaran</b>
            <label class="opt"><input type="radio" name="pc" value="qris" ${payChoice === 'qris' ? 'checked' : ''}><span>📱 Bayar QRIS sekarang<small>Pesanan langsung masuk dapur setelah lunas</small></span></label>
            <label class="opt"><input type="radio" name="pc" value="cashier" ${payChoice === 'cashier' ? 'checked' : ''}><span>🧾 Bayar di kasir<small>Tunjukkan nomor pesanan ke kasir</small></span></label></div>`
            : !staff ? html`<p class="hint">Pembayaran dilakukan di kasir setelah selesai makan.</p>` : ''}`,
        actions: [
          { label: 'Tambah Menu', kind: 'ghost', value: false },
          {
            label: staff ? 'Kirim & Bayar di Kasir' : 'Kirim Pesanan', kind: 'primary',
            onClick: async (w, close) => {
              const btn = $('.modal-f .btn.primary', w);
              note = $('#cs-note', w).value; customer = $('#cs-name', w).value.trim();
              const pc = w.querySelector('input[name=pc]:checked'); if (pc) payChoice = pc.value;
              if (type === 'take' && customer.length < 2) { toast('Isi nama untuk dipanggil saat pesanan siap', 'err'); $('#cs-name', w).focus(); return false; }
              if (!cart.size) return false;
              btn.disabled = true;
              const id = uid('o');
              const r = await dispatch({
                type: 'ORDER_CREATE', id, orderType: type, tableId, customer, note,
                items: [...cart].map(([menuId, c]) => ({ menuId, qty: c.qty, note: c.note })),
              });
              if (!r.ok) { btn.disabled = false; toast(r.error, 'err'); return false; }
              cart.clear(); note = ''; my.push(id); saveMy(my);
              close(true);
              if (staff) { location.hash = '#/kasir?pay=' + id; return; }
              if (S().settings.payFirst && payChoice === 'qris') { payId = id; step = 'pay'; } else step = 'track';
              toast('Pesanan terkirim ✓', 'ok');
              draw();
            },
          },
        ],
        onMount: (w) => {
          drawItems(w);
          w.addEventListener('click', (e) => {
            const b = e.target.closest('[data-q]'); if (!b) return;
            const c = cart.get(b.dataset.id); if (!c) return;
            c.qty += b.dataset.q === 'inc' ? 1 : -1;
            if (c.qty > 99) c.qty = 99;
            if (c.qty <= 0) cart.delete(b.dataset.id);
            drawItems(w); drawGrid(); drawCartBar();
            if (!cart.size) setTimeout(() => w.querySelector('[data-close]') && w.querySelector('[data-close]').click(), 150);
          });
          w.addEventListener('input', (e) => {
            const n = e.target.closest('[data-note]');
            if (n && cart.get(n.dataset.note)) cart.get(n.dataset.note).note = n.value;
          });
        },
      });
    }

    // ───────── aksi ─────────
    const off = on(root, 'click', '[data-a]', async (e, el) => {
      const a = el.dataset.a, id = el.dataset.id;
      if (a === 'type') {
        type = el.dataset.v;
        if (type === 'dine') { if (tableId) { step = 'menu'; } else step = 'tables'; } else { tableId = null; step = 'menu'; }
        draw();
      } else if (a === 'table') { tableId = id; step = 'menu'; draw(); }
      else if (a === 'home') { if (staff) location.hash = '#/kasir'; else { step = 'welcome'; draw(); } }
      else if (a === 'back') { step = type === 'dine' && !query.meja ? 'tables' : 'welcome'; draw(); }
      else if (a === 'cat') { cat = el.dataset.v; drawChips(); drawGrid(); }
      else if (a === 'inc') { const m = S().menu.find((x) => x.id === id); if (!m || !m.avail) return; const c = cart.get(id) || { qty: 0, note: '' }; c.qty = Math.min(99, c.qty + 1); cart.set(id, c); drawGrid(); drawCartBar(); }
      else if (a === 'dec') { const c = cart.get(id); if (!c) return; c.qty--; if (c.qty <= 0) cart.delete(id); drawGrid(); drawCartBar(); }
      else if (a === 'cart') openCart();
      else if (a === 'track') { step = 'track'; draw(); }
      else if (a === 'payqris') { payId = id; step = 'pay'; draw(); }
      else if (a === 'demopay') {
        el.disabled = true;
        const r = await dispatch({ type: 'ORDER_PAY', id: uid('p'), ids: [payId], method: 'qris', demo: true, by: 'self-order' });
        if (!r.ok) { el.disabled = false; toast(r.error, 'err'); } else { step = 'track'; draw(); toast('Pembayaran berhasil ✓', 'ok'); }
      }
      else if (a === 'more') {
        const last = myOrders()[0];
        if (last && !type) { type = last.type; tableId = last.tableId; }
        step = type ? 'menu' : 'welcome'; draw();
      }
      else if (a === 'done') { step = 'welcome'; type = query.meja ? 'dine' : null; if (!query.meja) tableId = null; draw(); }
    });

    draw();
    return {
      update() {
        if (step === 'menu') { drawChips(); drawGrid(); drawCartBar(); }
        else if (step === 'pay') drawPay();
        else if (step === 'track') drawTrack();
        else if (step === 'tables') drawTables();
      },
      destroy() { off(); },
    };
  },
};
