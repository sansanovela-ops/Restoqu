<?php
/** Peta live semua pengantaran yang sedang berjalan (staf restoran). Tanpa Google Maps. */
require_once dirname(__DIR__) . '/includes/ui.php';
require_once dirname(__DIR__) . '/includes/antar.php';
requireRole(ANTAR_STAF_RESTO);

$set = antar_settings();
page_header('Live Tracking Kurir');
?>
<div class="mb-3 flex flex-wrap items-center gap-2">
  <h1 class="mr-auto text-2xl font-extrabold text-[#172554]">🗺️ Live Tracking Kurir</h1>
  <a href="<?= e(url('pages/antar.php')) ?>" class="rounded-full bg-white px-4 py-2 text-sm font-bold">← Pesanan Antar</a>
</div>
<?php if ($set['resto_lat'] === null): ?>
  <p class="mb-3 rounded-2xl bg-amber-50 p-3 text-sm text-amber-900">Lokasi restoran belum diatur. Admin/manajer dapat mengaturnya di <a class="font-bold underline" href="<?= e(url('pages/pengaturan_antar.php')) ?>">Pengaturan Antar</a>.</p>
<?php endif; ?>
<div class="grid gap-4 lg:grid-cols-[1fr_320px]">
  <div id="peta" class="rq-map tall" role="region" aria-label="Peta semua kurir"></div>
  <aside class="rounded-3xl bg-white p-4">
    <h2 class="mb-2 font-extrabold">Sedang diantar</h2>
    <ul id="daftar" class="space-y-2 text-sm" aria-live="polite"><li class="text-gray-500">Memuat…</li></ul>
    <p class="mt-3 text-xs text-gray-500">Posisi diperbarui otomatis tiap 5 detik selama kurir membuka layar tugasnya dengan lokasi aktif.</p>
  </aside>
</div>
<?= antar_peta_assets() ?>
<script>
(function () {
  var o = <?= json_encode(antar_peta_opsi(), JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?>;
  var ul = document.getElementById('daftar');
  function li(txt, cls) { var x = document.createElement('li'); x.className = cls || ''; x.textContent = txt; return x; }
  o.onData = function (list) {
    ul.textContent = '';
    if (!list.length) { ul.appendChild(li('Tidak ada pengantaran yang sedang berjalan.', 'text-gray-500')); return; }
    list.forEach(function (p) {
      var t = p.no + ' · ' + p.kurir + ' · ' + p.label + (p.lokasi ? ' · update ' + p.lokasi.waktu.slice(11, 16) : ' · lokasi belum aktif');
      ul.appendChild(li(t, 'rounded-2xl bg-orange-50 px-3 py-2 font-semibold'));
    });
  };
  RQPeta.lacakSemua(document.getElementById('peta'), o);
})();
</script>
<?php page_footer();
