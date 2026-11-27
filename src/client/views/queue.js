// Antrian tamu: meja penerima tamu (host), kios ambil nomor, dan layar TV panggilan.
import { html, setHtml, $, on, toast, modal, confirmBox, since, clock, printHtml, speak, beep, unlockAudio, mins } from '../ui.js';
import { store, dispatch, printerHeader } from '../store.js';
import * as PR from '../../printer/printer.js';
import { uid, findTable, tableInfo } from '../../shared/core.js';
import { waitingGuests, suggestTable, freeTables } from '../sel.js';

const ticketDoc = (s, g, ahead) => [{ t: 'title', v: printerHeader().name }, { t: 'center', v: 'Nomor Antrian' }, { t: 'big', v: g.no },
  { t: 'center', v: g.name + ' - ' + g.pax + ' orang' }, { t: 'center', v: new Date(g.ts.created).toLocaleString('id-ID') }, { t: 'center', v: 'Tamu di depan Anda: ' + ahead },
  { t: 'line' }, { t: 'center', v: 'Mohon perhatikan layar/pengumuman.' }];
const printTicket = async (s, g) => { const r = await PR.printDoc(ticketDoc(s, g, aheadOf(s, g))); if (!r.ok) toast('Printer: ' + r.error, 'err'); };
const aheadOf = (s, g) => waitingGuests(s).filter((x) => x.status !== 'skipped' && x.ts.created < g.ts.created).length;

/* ───────────────────────── HOST (staf) ───────────────────────── */
export const host = {
  title: 'Antrian Tamu', theme: 'light', layout: 'shell', staff: true,
  mount(root) {
    const S = () => store.state;
    let pax = 2;
    setHtml(root, html`<div class="qh">
      <section class="card qh-add"><h2>Tambah Antrian</h2>
        <form id="gf" autocomplete="off">
          <label class="field"><span>Nama tamu</span><input class="input" id="gn" maxlength="40" placeholder="mis. Pak Hendra"></label>
          <div class="field"><span>Jumlah orang</span><div class="stepper-n"><button type="button" data-a="pdec">−</button><b id="gp">2</b><button type="button" data-a="pinc">+</button></div></div>
          <button class="btn primary lg" type="submit">Ambil Nomor Antrian</button>
        </form>
        <div class="qh-links"><a class="btn ghost sm" href="#/ambil-antrian" target="_blank" rel="noopener">🎫 Kios antrian</a><a class="btn ghost sm" href="#/tv" target="_blank" rel="noopener">📺 Layar TV</a></div>
        <h3>Meja kosong</h3><div id="free" class="chips"></div>
      </section>
      <section class="card qh-list"><div class="sec-h"><h2 id="qtitle">Antrian</h2><span id="qstat" class="hint"></span></div><div id="list"></div></section>
    </div>`);

    function draw() {
      const s = S();
      const q = waitingGuests(s);
      const active = q.filter((g) => g.status !== 'skipped');
      $('#qtitle').textContent = `Antrian (${active.length})`;
      $('#qstat').textContent = active.length ? `Terlama menunggu ${mins(Date.now() - active[0].ts.created)} menit` : '';
      const free = freeTables(s);
      setHtml($('#free'), free.length ? free.map((t) => html`<span class="chip static">Meja ${t.no} · ${t.seats}</span>`) : html`<span class="hint">Semua meja terisi</span>`);
      setHtml($('#list'), q.length ? q.map((g) => {
        const sug = suggestTable(s, g.pax);
        return html`<article class="qg ${g.status}"><div class="qg-no">${g.no}</div>
          <div class="qg-i"><b>${g.name}</b><small>${g.pax} orang · menunggu ${since(g.ts.created)}</small>
            <small class="${sug ? 'sug' : 'nosug'}">${sug ? `Saran: Meja ${sug.no} (${sug.seats} kursi)` : 'Belum ada meja kosong yang muat'}</small></div>
          <div class="qg-s">${g.status === 'called' ? html`<span class="badge" style="--c:#f59e0b"><i></i>Dipanggil ×${g.calls}</span>` : g.status === 'skipped' ? html`<span class="badge" style="--c:#94a3b8"><i></i>Dilewati</span>` : html`<span class="badge" style="--c:#60a5fa"><i></i>Menunggu</span>`}</div>
          <div class="qg-a"><button class="btn primary sm" data-a="call" data-id="${g.id}">🔊 ${g.status === 'waiting' ? 'Panggil' : 'Panggil lagi'}</button>
            <button class="btn ok sm" data-a="seat" data-id="${g.id}">🪑 Dudukkan</button>
            ${g.status !== 'skipped' ? html`<button class="btn ghost sm" data-a="skip" data-id="${g.id}">Lewati</button>` : ''}
            <button class="btn ghost sm danger-t" data-a="cancel" data-id="${g.id}">Batal</button></div></article>`;
      }) : html`<p class="empty">Tidak ada antrian. 🎉</p>`);
    }

    $('#gf').onsubmit = async (e) => {
      e.preventDefault();
      const name = $('#gn').value.trim();
      const r = await dispatch({ type: 'GUEST_ADD', id: uid('g'), name, pax });
      if (!r.ok) return toast(r.error, 'err');
      $('#gn').value = '';
      const g = store.state.guests.find((x) => x.no === r.result.no);
      toast(`Nomor ${r.result.no} ditambahkan`, 'ok');
      if (g) modal({ title: 'Tiket Antrian', body: html`<div class="ticket-big"><div class="tno">${g.no}</div><b>${g.name}</b><span>${g.pax} orang</span><small>Di depan: ${aheadOf(S(), g)} tamu</small></div>`, actions: [{ label: 'Tutup', kind: 'ghost' }, { label: '🖨️ Cetak Tiket', kind: 'primary', onClick: () => { printTicket(S(), g); return false; } }] });
    };

    const off = on(root, 'click', '[data-a]', async (e, el) => {
      const a = el.dataset.a, id = el.dataset.id;
      if (a === 'pinc') { pax = Math.min(30, pax + 1); $('#gp').textContent = pax; return; }
      if (a === 'pdec') { pax = Math.max(1, pax - 1); $('#gp').textContent = pax; return; }
      const g = S().guests.find((x) => x.id === id);
      if (!g) return;
      if (a === 'call') {
        const sug = suggestTable(S(), g.pax);
        const r = await dispatch({ type: 'GUEST_CALL', id, tableId: sug ? sug.id : null });
        r.ok ? toast(`Memanggil ${g.no}…`, 'ok') : toast(r.error, 'err');
      } else if (a === 'seat') {
        const sug = suggestTable(S(), g.pax);
        const free = freeTables(S());
        if (!free.length) return toast('Belum ada meja kosong', 'err');
        const tid = await modal({
          title: `Dudukkan ${g.no} — ${g.name} (${g.pax} orang)`, wide: true,
          body: html`<div class="tgrid pick">${free.map((t) => html`<button class="tcard ${sug && sug.id === t.id ? 'rec' : ''} ${t.seats < g.pax ? 'small' : ''}" data-pick="${t.id}"><b>${t.no}</b><small>${t.seats} kursi · ${t.zone}</small><em>${sug && sug.id === t.id ? 'Disarankan' : t.seats < g.pax ? 'Kurang kursi' : ''}</em></button>`)}</div>`,
          onMount: (w, close) => { w.addEventListener('click', (ev) => { const b = ev.target.closest('[data-pick]'); if (b) close(b.dataset.pick); }); },
        });
        if (!tid) return;
        const r = await dispatch({ type: 'GUEST_SEAT', id, tableId: tid });
        r.ok ? toast(`${g.name} → Meja ${findTable(S(), tid).no}`, 'ok') : toast(r.error, 'err');
      } else if (a === 'skip') {
        const r = await dispatch({ type: 'GUEST_SKIP', id }); if (!r.ok) toast(r.error, 'err');
      } else if (a === 'cancel') {
        if (await confirmBox(`Batalkan antrian ${g.no} (${g.name})?`, { okLabel: 'Batalkan antrian', kind: 'danger' })) {
          const r = await dispatch({ type: 'GUEST_CANCEL', id }); if (!r.ok) toast(r.error, 'err');
        }
      }
    });
    draw();
    return { update: draw, destroy: off };
  },
};

/* ───────────────────────── KIOS (tamu) ───────────────────────── */
const SS_G = 'rq_my_guest';
export const kiosk = {
  title: 'Ambil Antrian', theme: 'light', layout: 'bare',
  mount(root) {
    const S = () => store.state;
    let pax = 2, name = '';
    const getMy = () => { try { return sessionStorage.getItem(SS_G); } catch { return null; } };
    const setMy = (id) => { try { id ? sessionStorage.setItem(SS_G, id) : sessionStorage.removeItem(SS_G); } catch { /* abaikan */ } };

    function drawForm() {
      setHtml(root, html`<div class="so kiosk"><div class="so-hero"><span class="logo xl">R</span><h1>Ambil Nomor Antrian</h1><p>${S().settings.name} · Berapa orang yang datang?</p></div>
        <div class="paxgrid">${[1, 2, 3, 4, 5, 6, 7, 8].map((n) => html`<button class="pax ${n === pax ? 'on' : ''}" data-a="pax" data-v="${n}">${n}</button>`)}<button class="pax ${pax > 8 ? 'on' : ''}" data-a="paxmore">${pax > 8 ? pax : '9+'}</button></div>
        <label class="field"><span>Nama (opsional)</span><input id="kn" class="input lg" maxlength="40" placeholder="Agar mudah dipanggil" value="${name}" autocomplete="off"></label>
        <button class="btn primary xl" data-a="take">🎫 Ambil Nomor (${pax} orang)</button>
        <p class="so-foot"><a href="#/">← Beranda</a></p></div>`);
    }
    function drawTicket() {
      const s = S();
      const g = s.guests.find((x) => x.id === getMy());
      if (!g) { setMy(null); return drawForm(); }
      const ahead = aheadOf(s, g);
      const t = g.tableId ? findTable(s, g.tableId) : null;
      const stateHtml = g.status === 'seated' ? html`<div class="msg ok">✅ Silakan menuju <b>Meja ${t ? t.no : '-'}</b>. Selamat menikmati!</div>`
        : g.status === 'cancelled' ? html`<div class="msg bad">Antrian dibatalkan.</div>`
        : g.status === 'called' ? html`<div class="msg call">📣 Nomor Anda dipanggil! Silakan menuju petugas penerima tamu.</div>`
        : g.status === 'skipped' ? html`<div class="msg bad">Nomor Anda terlewat. Temui petugas penerima tamu.</div>`
        : html`<div class="msg">Tamu di depan Anda: <b>${ahead}</b>${ahead ? ` · perkiraan ± ${ahead * 5} menit` : ' — Anda berikutnya!'}</div>`;
      setHtml(root, html`<div class="so kiosk"><div class="so-hero"><h1>Nomor Antrian Anda</h1></div>
        <div class="ticket-big"><div class="tno">${g.no}</div><b>${g.name}</b><span>${g.pax} orang</span></div>${stateHtml}
        <div class="so-actions"><button class="btn ghost lg" data-a="print">🖨️ Cetak Tiket</button><button class="btn primary lg" data-a="new">Ambil nomor lain</button></div></div>`);
    }
    const draw = () => (getMy() ? drawTicket() : drawForm());

    const off = on(root, 'click', '[data-a]', async (e, el) => {
      const a = el.dataset.a;
      const nm = $('#kn'); if (nm) name = nm.value;
      if (a === 'pax') { pax = Number(el.dataset.v); drawForm(); }
      else if (a === 'paxmore') { const v = await modal({ title: 'Jumlah orang', body: html`<input id="pn" class="input lg" type="number" min="9" max="30" value="10" autofocus>`, actions: [{ label: 'Batal', kind: 'ghost', value: null }, { label: 'OK', kind: 'primary', onClick: (w, c) => c(Number(w.querySelector('#pn').value)) }] }); if (v >= 1 && v <= 30) { pax = v; drawForm(); } }
      else if (a === 'take') {
        el.disabled = true;
        const id = uid('g');
        const r = await dispatch({ type: 'GUEST_ADD', id, name, pax });
        if (!r.ok) { el.disabled = false; return toast(r.error, 'err'); }
        setMy(id); name = ''; drawTicket();
        const g = S().guests.find((x) => x.id === id);
        if (g && PR.getConfig().auto.antrian && PR.once('antrian-' + id)) printTicket(S(), g);
      }
      else if (a === 'print') { const g = S().guests.find((x) => x.id === getMy()); if (g) printTicket(S(), g); }
      else if (a === 'new') { setMy(null); pax = 2; drawForm(); }
    });
    draw();
    return { update() { if (getMy()) drawTicket(); }, destroy: off };
  },
};

/* ───────────────────────── TV (layar ruang tunggu) ───────────────────────── */
export const tv = {
  title: 'Layar Antrian', theme: 'dark', layout: 'bare',
  mount(root) {
    const S = () => store.state;
    const seen = new Set(S().calls.map((c) => c.id));
    let voice = false, flashId = null, flashTimer = null;

    setHtml(root, html`<div class="tv">
      <header class="tv-h"><div class="brand"><span class="logo">R</span><b>${S().settings.name}</b></div><div class="tv-t" data-clock></div></header>
      <div class="tv-g"><section class="tv-call" id="tv-call"></section>
        <section class="tv-q"><h2>Antrian Menunggu</h2><div id="tv-q"></div></section>
        <section class="tv-o"><h2>Pesanan Bawa Pulang</h2><div id="tv-o"></div></section></div>
      <button class="btn primary tv-voice" id="tv-voice">🔊 Aktifkan suara panggilan</button></div>`);

    $('#tv-voice').onclick = (e) => { unlockAudio(); voice = true; e.target.remove(); speak('Suara panggilan aktif'); };

    function draw() {
      const s = S();
      const last = s.calls[s.calls.length - 1];
      const ref = last && (last.kind === 'guest' ? s.guests.find((g) => g.id === last.ref) : s.orders.find((o) => o.id === last.ref));
      setHtml($('#tv-call'), last ? html`<div class="tv-lbl">${last.kind === 'guest' ? 'MEMANGGIL ANTRIAN' : 'PESANAN SIAP DIAMBIL'}</div>
        <div class="tv-no ${flashId === last.id ? 'flash' : ''}">${ref ? ref.no : ''}</div><div class="tv-tx">${last.text}</div>` : html`<div class="tv-lbl">SELAMAT DATANG</div><div class="tv-tx">Silakan ambil nomor antrian</div>`);
      const q = waitingGuests(s).filter((g) => g.status !== 'skipped');
      setHtml($('#tv-q'), q.length ? [...q.slice(0, 8).map((g) => html`<div class="tv-row ${g.status}"><b>${g.no}</b><span>${g.name}</span><em>${g.pax} org</em></div>`), q.length > 8 ? html`<div class="tv-more">+ ${q.length - 8} antrian lainnya</div>` : ''] : html`<p class="tv-empty">Tidak ada antrian</p>`);
      const take = s.orders.filter((o) => o.type === 'take' && ['ordered', 'cooking', 'ready'].includes(o.status) && (o.paid || !s.settings.payFirst));
      const ready = take.filter((o) => o.status === 'ready'), prep = take.filter((o) => o.status !== 'ready');
      setHtml($('#tv-o'), html`<h3 class="g">SIAP DIAMBIL</h3><div class="tv-nums g">${ready.length ? ready.map((o) => html`<b>${o.no}</b>`) : html`<span class="tv-empty">—</span>`}</div>
        <h3 class="a">SEDANG DISIAPKAN</h3><div class="tv-nums a">${prep.length ? prep.map((o) => html`<b>${o.no}</b>`) : html`<span class="tv-empty">—</span>`}</div>`);
    }
    draw();
    return {
      update(s) {
        const fresh = s.calls.filter((c) => !seen.has(c.id));
        fresh.forEach((c) => seen.add(c.id));
        if (fresh.length) {
          flashId = fresh[fresh.length - 1].id;
          clearTimeout(flashTimer); flashTimer = setTimeout(() => { flashId = null; draw(); }, 8000);
          beep('ready');
          if (voice) fresh.forEach((c) => setTimeout(() => speak(c.spoken || c.text), 900));
        }
        draw();
      },
      destroy() { clearTimeout(flashTimer); if ('speechSynthesis' in window) speechSynthesis.cancel(); },
    };
  },
};
