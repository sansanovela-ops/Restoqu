// Pelayan: antar pesanan siap, serahkan take-away, tandai tamu selesai, bersihkan meja.
import { html, setHtml, $, on, toast, since, beep, clock } from '../ui.js';
import { store, dispatch } from '../store.js';
import { findTable } from '../../shared/core.js';
import { readyOrders, dirtyTables } from '../sel.js';

export default {
  title: 'Pelayan', theme: 'light', layout: 'shell', staff: true,
  mount(root) {
    const S = () => store.state;
    let prevReady = readyOrders(S()).length;
    setHtml(root, html`<div class="pl">
      <section><h2>🔔 Siap Diantar <em id="n1"></em></h2><div id="s1" class="pl-grid"></div></section>
      <section><h2>🛍️ Bawa Pulang Siap <em id="n2"></em></h2><div id="s2" class="pl-grid"></div></section>
      <section><h2>🍽️ Sedang Makan <em id="n3"></em></h2><div id="s3" class="pl-grid"></div></section>
      <section><h2>🧹 Perlu Dibersihkan <em id="n4"></em></h2><div id="s4" class="pl-grid"></div></section></div>`);

    const items = (o) => html`<ul class="pl-items">${o.items.map((i) => html`<li><b>${i.qty}×</b> ${i.name}${i.note ? html` <em>(${i.note})</em>` : ''}</li>`)}</ul>`;
    function draw() {
      const s = S();
      const ready = readyOrders(s);
      const dine = ready.filter((o) => o.type === 'dine'), take = ready.filter((o) => o.type === 'take');
      const eating = s.orders.filter((o) => o.type === 'dine' && o.status === 'served').sort((a, b) => a.ts.served - b.ts.served);
      const dirty = dirtyTables(s);
      $('#n1').textContent = dine.length || ''; $('#n2').textContent = take.length || ''; $('#n3').textContent = eating.length || ''; $('#n4').textContent = dirty.length || '';
      setHtml($('#s1'), dine.length ? dine.map((o) => html`<article class="plc ready"><header><b>Meja ${findTable(s, o.tableId).no}</b><span>${o.no} · siap ${since(o.ts.ready)}</span></header>${items(o)}<button class="btn ok lg" data-a="serve" data-id="${o.id}">✓ Sudah Disajikan</button></article>`) : html`<p class="empty">Tidak ada pesanan yang menunggu diantar.</p>`);
      setHtml($('#s2'), take.length ? take.map((o) => html`<article class="plc take"><header><b>${o.no}</b><span>${o.customer || 'Tanpa nama'} · siap ${since(o.ts.ready)}</span></header>${items(o)}${o.paid ? '' : html`<p class="msg bad">Belum dibayar — arahkan ke kasir</p>`}<button class="btn ok lg" data-a="serve" data-id="${o.id}" ${o.paid ? '' : 'disabled'}>✓ Diserahkan ke Tamu</button></article>`) : html`<p class="empty">—</p>`);
      setHtml($('#s3'), eating.length ? eating.map((o) => html`<article class="plc eat"><header><b>Meja ${findTable(s, o.tableId).no}</b><span>${o.no} · tersaji ${clock(o.ts.served)} (${since(o.ts.served)})</span></header>
        ${o.paid ? html`<button class="btn primary" data-a="done" data-id="${o.id}">Tamu Selesai & Meja Ditinggalkan</button>` : html`<p class="msg bad">Belum dibayar</p><a class="btn ghost" href="#/kasir?pay=${o.id}">Ke Kasir →</a>`}</article>`) : html`<p class="empty">—</p>`);
      setHtml($('#s4'), dirty.length ? dirty.map((t) => html`<button class="btn rose xl" data-a="clean" data-id="${t.id}">🧹 Meja ${t.no} sudah bersih</button>`) : html`<p class="empty">Semua meja bersih. ✨</p>`);
    }

    const off = on(root, 'click', '[data-a]', async (e, el) => {
      const a = el.dataset.a, id = el.dataset.id;
      el.disabled = true;
      let r;
      if (a === 'serve') r = await dispatch({ type: 'ORDER_STATUS', id, to: 'served' });
      else if (a === 'done') r = await dispatch({ type: 'ORDER_STATUS', id, to: 'done' });
      else if (a === 'clean') r = await dispatch({ type: 'TABLE_CLEAN', tableId: id });
      if (r && !r.ok) { toast(r.error, 'err'); el.disabled = false; }
    });
    draw();
    return {
      update(s) {
        const n = readyOrders(s).length;
        if (n > prevReady) beep('ready');
        prevReady = n;
        draw();
      },
      destroy: off,
    };
  },
};
