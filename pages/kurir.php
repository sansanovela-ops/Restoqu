<?php
/** Layar kurir: hanya pesanan yang ditugaskan kepada kurir ini. Ambil, berangkat, kirim lokasi GPS, selesai antar. */
require_once dirname(__DIR__) . '/includes/ui.php';
require_once dirname(__DIR__) . '/includes/antar.php';
requireRole('kurir');

$aktor = antar_aktor_saat_ini();
$profil = kurir_profil($aktor['id']);
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/kurir.php');
    if (($_POST['op'] ?? '') === 'tersedia') {
        kurir_set_tersedia($aktor['id'], !empty($_POST['tersedia']));
        set_flash_message('success', !empty($_POST['tersedia']) ? 'Anda siap menerima tugas.' : 'Status: sedang tidak menerima tugas.');
        redirect('pages/kurir.php');
    }
    if (($_POST['op'] ?? '') === 'profil') {
        $tel = antar_telepon($_POST['telepon'] ?? '') ?? '';
        db_exec('UPDATE kurir SET kendaraan = ?, plat = ?, telepon = ? WHERE id_user = ?',
            [antar_bersih($_POST['kendaraan'] ?? 'Motor', 30) ?: 'Motor', strtoupper(antar_bersih($_POST['plat'] ?? '', 15)), $tel, $aktor['id']]);
        set_flash_message('success', 'Profil kurir disimpan.');
        redirect('pages/kurir.php');
    }
    $id = (int)($_POST['id'] ?? 0);
    $aksi = (string)($_POST['aksi'] ?? '');
    if (!in_array($aksi, ['ambil', 'berangkat', 'terkirim'], true)) {
        set_flash_message('error', 'Aksi tidak dikenal.');
    } else {
        $r = antar_aksi($id, $aksi, $aktor, ['uang_diterima' => !empty($_POST['uang_diterima'])]);
        set_flash_message($r['ok'] ? 'success' : 'error', $r['ok'] ? antar_label_aksi($aksi) . ' tercatat.' : $r['error']);
    }
    redirect('pages/kurir.php#o' . $id);
}

$tugas = antar_list_kurir($aktor['id']);
$riwayat = antar_list_kurir($aktor['id'], false);
$adaJalan = (bool)array_filter($tugas, fn($o) => in_array($o['status'], ['diambil', 'diantar'], true));
$jalanIds = array_map(fn($o) => (int)$o['id'], array_values(array_filter($tugas, fn($o) => in_array($o['status'], ['diambil', 'diantar'], true))));

page_header('Tugas Pengantaran');
?>
<div class="mb-4 flex flex-wrap items-center gap-2">
  <h1 class="mr-auto text-2xl font-extrabold text-[#172554]">🛵 Tugas Saya</h1>
  <form method="post"><?php csrf_input(); ?><input type="hidden" name="op" value="tersedia"><input type="hidden" name="tersedia" value="<?= (int)$profil['tersedia'] ? 0 : 1 ?>">
    <button class="rounded-full px-4 py-2 text-sm font-extrabold <?= (int)$profil['tersedia'] ? 'bg-emerald-600 text-white' : 'bg-gray-200 text-gray-700' ?>"><?= (int)$profil['tersedia'] ? '● Siap menerima tugas' : '○ Sedang off (ketuk untuk siap)' ?></button></form>
</div>

<?php if ($adaJalan): ?>
<div class="mb-4 rounded-3xl bg-indigo-50 p-4 text-sm">
  <b>Berbagi lokasi</b> — pelanggan dapat melihat posisi Anda selama mengantar.
  <span id="gps-status" class="font-bold text-indigo-800">Belum aktif.</span>
  <button id="gps-btn" type="button" class="ml-2 rounded-full bg-indigo-600 px-4 py-2 font-bold text-white">Aktifkan lokasi</button>
  <p class="mt-1 text-xs text-gray-600">Lokasi hanya dikirim saat halaman ini terbuka dan hanya untuk pesanan yang sedang Anda antar.</p>
</div>
<?php endif; ?>

<?php if (!$tugas): ?>
  <div class="rounded-3xl bg-white p-8 text-center text-gray-500">Belum ada tugas. Halaman ini diperbarui otomatis saat restoran menugaskan pesanan.</div>
<?php endif; ?>
<div class="grid gap-4 lg:grid-cols-2">
<?php foreach ($tugas as $o):
    $items = antar_items((int)$o['id']);
    $aksi = antar_aksi_tersedia($o, $aktor);
    $cod = $o['metode_bayar'] === 'cod' && $o['status_bayar'] !== 'lunas';
    ?>
  <article id="o<?= (int)$o['id'] ?>" class="rounded-3xl bg-white p-5 shadow-sm">
    <header class="flex flex-wrap items-center gap-2">
      <h2 class="text-xl font-extrabold text-[#172554]"><?= e($o['no']) ?></h2>
      <span class="inline-block rounded-full px-2.5 py-1 text-xs font-extrabold <?= antar_warna($o['status']) ?>"><?= e(ANTAR_STATUS[$o['status']]) ?></span>
      <?php if ($cod): ?><span class="rounded-full bg-amber-100 px-2.5 py-1 text-xs font-extrabold text-amber-900">TAGIH TUNAI <?= e(rupiah($o['total'])) ?></span>
      <?php else: ?><span class="rounded-full bg-emerald-100 px-2.5 py-1 text-xs font-bold text-emerald-800">Sudah dibayar</span><?php endif; ?>
    </header>
    <p class="mt-3 text-base"><b><?= e($o['penerima']) ?></b><br><?= e($o['alamat']) ?><?= $o['patokan'] !== '' ? '<br><span class="text-sm text-gray-600">Patokan: ' . e($o['patokan']) . '</span>' : '' ?></p>
    <div class="mt-2 flex flex-wrap gap-2 text-sm">
      <a class="rounded-full bg-gray-100 px-3 py-2 font-bold" href="tel:<?= e($o['telepon']) ?>">📞 <?= e($o['telepon']) ?></a>
      <?php if ($o['lat'] !== null): ?><button type="button" class="rounded-full bg-gray-100 px-3 py-2 font-bold" data-nav="<?= (int)$o['id'] ?>" aria-expanded="false">🗺️ Peta & jarak</button><?php endif; ?>
    </div>
    <?php if ($o['lat'] !== null): ?>
      <div id="nav<?= (int)$o['id'] ?>" hidden class="mt-3">
        <div class="rq-map" data-tujuan='<?= e(json_encode(['lat' => (float)$o['lat'], 'lng' => (float)$o['lng']])) ?>' aria-label="Peta tujuan <?= e($o['no']) ?>"></div>
        <p class="mt-1 text-sm font-bold text-indigo-800" data-nav-info aria-live="polite">Mencari posisi Anda…</p>
      </div>
    <?php else: ?>
      <p class="mt-2 text-xs text-gray-500">Pelanggan tidak memasang titik peta. Ikuti alamat & patokan, atau telepon pelanggan.</p>
    <?php endif; ?>
    <ul class="mt-3 text-sm text-gray-700"><?php foreach ($items as $it): ?><li><?= (int)$it['qty'] ?>× <?= e($it['nama']) ?></li><?php endforeach; ?></ul>
    <?php if ($o['catatan'] !== ''): ?><p class="mt-2 rounded-xl bg-yellow-50 px-3 py-2 text-sm">📝 <?= e($o['catatan']) ?></p><?php endif; ?>
    <?php if (!$aksi && in_array($o['status'], ['diterima', 'dimasak'], true)): ?><p class="mt-3 text-sm font-semibold text-gray-500">Menunggu dapur menyelesaikan pesanan…</p><?php endif; ?>
    <div class="mt-3 flex flex-wrap gap-2">
      <?php foreach ($aksi as $a): ?>
        <form method="post" class="flex flex-wrap items-center gap-2" <?= $a === 'terkirim' ? 'onsubmit="return confirm(\'Pesanan sudah diserahkan ke pelanggan?\')"' : '' ?>><?php csrf_input(); ?>
          <input type="hidden" name="id" value="<?= (int)$o['id'] ?>"><input type="hidden" name="aksi" value="<?= e($a) ?>">
          <?php if ($a === 'terkirim' && $cod): ?><label class="flex items-center gap-2 text-sm font-bold"><input type="checkbox" name="uang_diterima" value="1" required class="h-5 w-5"> Uang <?= e(rupiah($o['total'])) ?> sudah diterima</label><?php endif; ?>
          <button class="rounded-full bg-green-600 px-5 py-3 text-base font-extrabold text-white"><?= e(antar_label_aksi($a)) ?></button>
        </form>
      <?php endforeach; ?>
    </div>
  </article>
<?php endforeach; ?>
</div>

<?php if ($riwayat): ?>
<h2 class="mb-2 mt-6 text-lg font-extrabold text-[#172554]">Selesai diantar (2 hari terakhir)</h2>
<div class="rounded-3xl bg-white p-4 text-sm">
  <?php foreach ($riwayat as $o): ?><div class="flex justify-between border-b border-orange-50 py-1.5 last:border-0"><span><?= e($o['no']) ?> · <?= e($o['penerima']) ?></span><span><?= e(ANTAR_STATUS[$o['status']]) ?> · <?= e(date('d/m H:i', strtotime($o['diubah_at']))) ?></span></div><?php endforeach; ?>
</div>
<?php endif; ?>

<details class="mt-6 rounded-3xl bg-white p-5">
  <summary class="cursor-pointer font-extrabold">Profil kurir</summary>
  <form method="post" class="mt-3 grid gap-3 sm:grid-cols-3"><?php csrf_input(); ?><input type="hidden" name="op" value="profil">
    <label class="text-sm font-bold">Kendaraan<input name="kendaraan" maxlength="30" value="<?= e($profil['kendaraan']) ?>" class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2"></label>
    <label class="text-sm font-bold">Plat nomor<input name="plat" maxlength="15" value="<?= e($profil['plat']) ?>" class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2"></label>
    <label class="text-sm font-bold">No. HP (terlihat pelanggan saat mengantar)<input name="telepon" type="tel" value="<?= e($profil['telepon']) ?>" class="mt-1 w-full rounded-xl border border-gray-200 px-3 py-2"></label>
    <button class="rounded-full bg-green-600 px-4 py-2 font-bold text-white sm:col-span-3">Simpan profil</button>
  </form>
</details>

<?php if ($adaJalan): ?>
<script>
(function () {
  var ids = <?= json_encode($jalanIds) ?>, csrf = <?= json_encode(csrf_token()) ?>, api = <?= json_encode(url('api/antar.php?op=lokasi')) ?>;
  var st = document.getElementById('gps-status'), btn = document.getElementById('gps-btn'), last = 0, watch = null;
  function kirim(pos) {
    var now = Date.now(); if (now - last < 15000) return; last = now;
    ids.forEach(function (id) {
      fetch(api, { method: 'POST', credentials: 'same-origin', headers: { 'Content-Type': 'application/json', 'X-CSRF-Token': csrf, Accept: 'application/json' },
        body: JSON.stringify({ id: id, lat: pos.coords.latitude, lng: pos.coords.longitude, akurasi: Math.round(pos.coords.accuracy || 0) }) })
        .then(function (r) { return r.json(); }).then(function (j) { st.textContent = j.ok ? 'Aktif · terkirim ' + new Date().toLocaleTimeString('id-ID') : (j.error || 'Gagal mengirim'); })
        .catch(function () { st.textContent = 'Koneksi terputus, mencoba lagi…'; });
    });
  }
  function mulai() {
    if (!navigator.geolocation) { st.textContent = 'Perangkat tidak mendukung GPS.'; return; }
    if (watch !== null) return;
    st.textContent = 'Meminta izin lokasi…';
    try { sessionStorage.setItem('rq_gps', '1'); } catch (e) {}
    watch = navigator.geolocation.watchPosition(kirim, function (e) {
      st.textContent = e.code === 1 ? 'Izin lokasi ditolak. Aktifkan di pengaturan browser.' : 'GPS belum mendapat sinyal…';
      if (e.code === 1) { try { sessionStorage.removeItem('rq_gps'); } catch (x) {} navigator.geolocation.clearWatch(watch); watch = null; btn.hidden = false; }
    }, { enableHighAccuracy: true, maximumAge: 10000, timeout: 30000 });
    btn.hidden = true;
  }
  btn.addEventListener('click', mulai);
  try { if (sessionStorage.getItem('rq_gps') === '1') mulai(); } catch (e) {} // lanjutkan setelah halaman dimuat ulang
})();
</script>
<?php endif; ?>
<?= antar_peta_assets() ?>
<script>
(function () {
  var opsi = <?= json_encode(antar_peta_opsi(), JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?>, petas = {}, watch = null, lastPos = null;
  var resto = opsi.center ? { lat: opsi.center[0], lng: opsi.center[1] } : null;
  function feed(p) { lastPos = p; Object.keys(petas).forEach(function (k) { petas[k].update(p.coords.latitude, p.coords.longitude); }); }
  document.querySelectorAll('[data-nav]').forEach(function (b) {
    b.addEventListener('click', function () {
      var box = document.getElementById('nav' + b.dataset.nav), open = box.hidden;
      box.hidden = !open; b.setAttribute('aria-expanded', open ? 'true' : 'false');
      if (!open || petas[b.dataset.nav]) return;
      var el = box.querySelector('.rq-map'), info = box.querySelector('[data-nav-info]');
      petas[b.dataset.nav] = RQPeta.navigasiKurir(el, Object.assign({}, opsi, { tujuan: JSON.parse(el.dataset.tujuan), resto: resto,
        onInfo: function (x) { info.textContent = 'Jarak lurus ke tujuan: ' + RQPeta.teksJarak(x.jarak); } }));
      if (lastPos) feed(lastPos);
      if (watch === null && navigator.geolocation) watch = navigator.geolocation.watchPosition(feed, function () { info.textContent = 'Aktifkan izin lokasi untuk melihat posisi Anda.'; }, { enableHighAccuracy: true, maximumAge: 5000 });
    });
  });
})();
</script>
<?= antar_poll_js(6000) ?>
<?php page_footer();
