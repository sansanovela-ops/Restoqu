<?php
/** Potongan form tambah alamat. Variabel: $alamatErrors, $formAlamat, $p (pelanggan). Tidak bisa dibuka langsung. */
if (!isset($p) || !function_exists('alamat_simpan')) { http_response_code(404); exit; }
$v = fn($k, $d = '') => e(is_string($formAlamat[$k] ?? null) ? $formAlamat[$k] : $d);
$inv = fn($k) => isset($alamatErrors[$k]) ? ' aria-invalid="true" aria-describedby="' . $k . '-err"' : '';
?>
<form method="post" class="mt-3 grid gap-3">
  <?php csrf_input(); ?>
  <input type="hidden" name="op" value="alamat">
  <label class="block"><span class="text-sm font-bold">Label</span><input class="inp mt-1" name="label" maxlength="30" value="<?= $v('label', 'Rumah') ?>"></label>
  <label class="block"><span class="text-sm font-bold">Nama penerima</span><input class="inp mt-1" name="penerima" maxlength="80" autocomplete="name" value="<?= $v('penerima', $p['nama']) ?>"<?= $inv('penerima') ?>><?= field_err($alamatErrors, 'penerima') ?></label>
  <label class="block"><span class="text-sm font-bold">No. HP penerima</span><input class="inp mt-1" name="telepon" type="tel" autocomplete="tel" value="<?= $v('telepon', $p['telepon']) ?>"<?= $inv('telepon') ?>><?= field_err($alamatErrors, 'telepon') ?></label>
  <label class="block"><span class="text-sm font-bold">Alamat lengkap</span><textarea class="inp mt-1" name="alamat" rows="3" maxlength="300" autocomplete="street-address" placeholder="Jalan, nomor rumah, RT/RW, kelurahan, kecamatan"<?= $inv('alamat') ?>><?= $v('alamat') ?></textarea><?= field_err($alamatErrors, 'alamat') ?></label>
  <label class="block"><span class="text-sm font-bold">Patokan (opsional)</span><input class="inp mt-1" name="patokan" maxlength="150" value="<?= $v('patokan') ?>" placeholder="Dekat masjid, rumah cat biru"></label>
  <input type="hidden" name="lat" value="<?= $v('lat') ?>"><input type="hidden" name="lng" value="<?= $v('lng') ?>">
  <div>
    <span class="text-sm font-bold">Titik lokasi di peta (disarankan)</span>
    <p class="text-xs text-gray-500">Ketuk peta atau geser pin ke rumah Anda agar kurir bisa melacak tujuan.</p>
    <div class="rq-map mt-2" data-pilih-lokasi aria-label="Peta pemilih lokasi"></div>
    <div class="mt-2 flex flex-wrap items-center gap-2"><button type="button" class="btn btn-g" data-gps>📍 Pakai lokasi saya</button><span class="text-xs text-gray-600" data-lokasi-info><?= $v('lat') !== '' ? 'Titik tersimpan.' : 'Belum ada titik.' ?></span></div>
  </div>
  <button class="btn btn-o">Simpan alamat</button>
</form>
<?= antar_peta_assets() ?>
<script>
(function () {
  document.querySelectorAll('[data-pilih-lokasi]').forEach(function (el) {
    var f = el.closest('form'), info = f.querySelector('[data-lokasi-info]');
    var o = <?= json_encode(antar_peta_opsi(), JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?>;
    o.lat = f.lat.value; o.lng = f.lng.value;
    o.onChange = function (p) { f.lat.value = p.lat; f.lng.value = p.lng; info.textContent = 'Titik tersimpan: ' + p.lat.toFixed(5) + ', ' + p.lng.toFixed(5); };
    var picker = null;
    var start = function () { if (!picker) picker = RQPeta.pilihLokasi(el, o); };
    // Peta di dalam <details> baru dibuat saat terlihat (agar ukurannya benar).
    var det = el.closest('details');
    if (det && !det.open) det.addEventListener('toggle', function () { if (det.open) start(); }, { once: true }); else start();
    f.querySelector('[data-gps]').addEventListener('click', function () { start(); info.textContent = 'Mencari lokasi…'; picker.keGps().catch(function (e) { info.textContent = e.message; }); });
  });
})();
</script>
