<?php
/** Pengaturan layanan pesan antar dan profil kurir (admin & manajer). */
require_once dirname(__DIR__) . '/includes/ui.php';
require_once dirname(__DIR__) . '/includes/antar.php';
requireRole(['admin', 'manajer']);

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/pengaturan_antar.php');
    $op = (string)($_POST['op'] ?? '');
    if ($op === 'umum') {
        $ongkir = filter_var($_POST['ongkir'] ?? '', FILTER_VALIDATE_INT, ['options' => ['min_range' => 0, 'max_range' => 1000000]]);
        $min = filter_var($_POST['min_order'] ?? '', FILTER_VALIDATE_INT, ['options' => ['min_range' => 0, 'max_range' => 10000000]]);
        if ($ongkir === false || $min === false) {
            set_flash_message('error', 'Ongkir dan minimal belanja harus angka rupiah (tanpa titik).');
        } else {
            setting_set('antar.aktif', !empty($_POST['aktif']) ? '1' : '0', 'antar');
            setting_set('antar.ongkir', (string)$ongkir, 'antar');
            setting_set('antar.min_order', (string)$min, 'antar');
            setting_set('antar.catatan_area', antar_bersih($_POST['catatan_area'] ?? '', 200), 'antar');
            $lat = filter_var($_POST['resto_lat'] ?? '', FILTER_VALIDATE_FLOAT);
            $lng = filter_var($_POST['resto_lng'] ?? '', FILTER_VALIDATE_FLOAT);
            $ok = $lat !== false && $lng !== false && $lat >= -90 && $lat <= 90 && $lng >= -180 && $lng <= 180;
            setting_set('antar.resto_lat', $ok ? (string)round($lat, 7) : '', 'antar');
            setting_set('antar.resto_lng', $ok ? (string)round($lng, 7) : '', 'antar');
            $rad = filter_var($_POST['radius_km'] ?? '0', FILTER_VALIDATE_FLOAT);
            setting_set('antar.radius_km', (string)($rad !== false ? max(0, min(100, $rad)) : 0), 'antar');
            $tile = trim((string)($_POST['tile_url'] ?? ''));
            // Hanya https dengan placeholder {z}/{x}/{y}; kosong = OpenStreetMap.
            $tileOk = $tile === '' || (str_starts_with($tile, 'https://') && str_contains($tile, '{z}') && str_contains($tile, '{x}') && str_contains($tile, '{y}') && strlen($tile) <= 200 && !preg_match('/[\s"\'<>]/', $tile));
            setting_set('antar.tile_url', $tileOk ? $tile : '', 'antar');
            setting_set('antar.tile_attr', antar_bersih($_POST['tile_attr'] ?? '', 120), 'antar');
            if (!$tileOk) set_flash_message('error', 'Alamat server peta tidak valid (harus https dan memuat {z}/{x}/{y}); dikembalikan ke OpenStreetMap.');
            audit_log('antar:pengaturan', 'pengaturan', 'antar', ['aktif' => !empty($_POST['aktif']), 'ongkir' => $ongkir, 'min' => $min]);
            antar_bump_rev();
            if (!isset($_SESSION['flash_message'])) set_flash_message('success', 'Pengaturan pesan antar disimpan.');
        }
    } elseif ($op === 'rekening') {
        $rows = [];
        $bad = false;
        foreach ((array)($_POST['rek'] ?? []) as $r) {
            if (!is_array($r)) continue;
            $bank = antar_bersih($r['bank'] ?? '', 40); $no = trim((string)($r['no'] ?? '')); $nama = antar_bersih($r['nama'] ?? '', 60);
            if ($bank === '' && $no === '' && $nama === '') continue;
            if ($bank === '' || $nama === '' || !preg_match('/^[0-9][0-9 \-]{4,29}$/', $no)) { $bad = true; continue; }
            $rows[] = ['bank' => $bank, 'no' => $no, 'nama' => $nama];
        }
        setting_set('antar.rekening', json_encode(array_slice($rows, 0, 5), JSON_UNESCAPED_UNICODE), 'antar');
        audit_log('antar:rekening', 'pengaturan', 'antar', ['jumlah' => count($rows)]);
        set_flash_message($bad ? 'error' : 'success', $bad ? 'Sebagian baris tidak disimpan: isi nama bank, nomor rekening (angka), dan atas nama.' : (count($rows) ? 'Rekening transfer disimpan.' : 'Rekening dikosongkan: pelanggan hanya bisa membayar tunai (COD).'));
    } elseif ($op === 'kurir') {
        $id = (string)($_POST['id_user'] ?? '');
        if (!db_val("SELECT COUNT(*) FROM user WHERE id_user = ? AND LOWER(akses) = 'kurir'", [$id])) {
            set_flash_message('error', 'Kurir tidak ditemukan.');
        } else {
            kurir_profil($id);
            db_exec('UPDATE kurir SET kendaraan = ?, plat = ?, telepon = ? WHERE id_user = ?', [
                antar_bersih($_POST['kendaraan'] ?? 'Motor', 30) ?: 'Motor', strtoupper(antar_bersih($_POST['plat'] ?? '', 15)),
                antar_telepon($_POST['telepon'] ?? '') ?? '', $id,
            ]);
            set_flash_message('success', 'Profil kurir disimpan.');
        }
    }
    redirect('pages/pengaturan_antar.php');
}
$set = antar_settings();
$kurir = kurir_list(false);
page_header('Pengaturan Pesan Antar');
$inp = 'mt-1 w-full rounded-2xl border border-gray-200 px-3 py-2.5';
?>
<h1 class="mb-4 text-2xl font-extrabold text-[#172554]">⚙️ Pengaturan Pesan Antar</h1>
<section class="mb-6 rounded-3xl bg-white p-6">
  <form method="post" class="grid gap-4 sm:grid-cols-2"><?php csrf_input(); ?><input type="hidden" name="op" value="umum">
    <label class="flex items-center gap-3 font-bold sm:col-span-2"><input type="checkbox" name="aktif" value="1" class="h-5 w-5" <?= $set['aktif'] ? 'checked' : '' ?>> Layanan pesan antar BUKA (pelanggan bisa memesan)</label>
    <label class="text-sm font-bold">Ongkos kirim flat (Rp)<input name="ongkir" inputmode="numeric" value="<?= (int)$set['ongkir'] ?>" class="<?= $inp ?>"></label>
    <label class="text-sm font-bold">Minimal belanja (Rp, 0 = tanpa minimal)<input name="min_order" inputmode="numeric" value="<?= (int)$set['min_order'] ?>" class="<?= $inp ?>"></label>
    <label class="text-sm font-bold sm:col-span-2">Info area pengantaran (tampil di halaman menu)<input name="catatan_area" maxlength="200" value="<?= e($set['catatan_area']) ?>" placeholder="Contoh: Melayani area Kec. Kretek dan sekitarnya, maks. 5 km" class="<?= $inp ?>"></label>
    <fieldset class="rounded-2xl border border-gray-200 p-4 sm:col-span-2">
      <legend class="px-2 text-sm font-extrabold">📍 Lokasi restoran & area antar (live tracking)</legend>
      <p class="mb-2 text-xs text-gray-600">Ketuk peta atau geser pin ke lokasi restoran. Dipakai di peta pelacakan pelanggan, layar kurir, dan pengecekan radius.</p>
      <div id="peta-resto" class="rq-map" aria-label="Peta lokasi restoran"></div>
      <div class="mt-2 grid gap-3 sm:grid-cols-3">
        <label class="text-sm font-bold">Latitude<input name="resto_lat" id="rlat" value="<?= e((string)($set['resto_lat'] ?? '')) ?>" class="<?= $inp ?>" inputmode="decimal"></label>
        <label class="text-sm font-bold">Longitude<input name="resto_lng" id="rlng" value="<?= e((string)($set['resto_lng'] ?? '')) ?>" class="<?= $inp ?>" inputmode="decimal"></label>
        <label class="text-sm font-bold">Radius antar maks. (km, 0 = bebas)<input name="radius_km" value="<?= e((string)$set['radius_km']) ?>" class="<?= $inp ?>" inputmode="decimal"></label>
      </div>
      <button type="button" id="gps-resto" class="mt-2 rounded-full bg-gray-100 px-4 py-2 text-sm font-bold">📍 Pakai lokasi perangkat ini</button>
      <details class="mt-3 text-sm"><summary class="cursor-pointer font-bold">Server peta (opsional)</summary>
        <p class="mt-2 text-xs text-gray-600">Peta memakai Leaflet (tersimpan di server Anda) dengan latar OpenStreetMap, tanpa Google Maps. Untuk trafik tinggi, isi alamat server tile milik sendiri atau penyedia lain (format <code>https://…/{z}/{x}/{y}.png</code>).</p>
        <div class="mt-2 grid gap-3 sm:grid-cols-2">
          <label class="text-sm font-bold">URL tile<input name="tile_url" value="<?= e(setting('antar.tile_url', '')) ?>" placeholder="https://tile.openstreetmap.org/{z}/{x}/{y}.png" class="<?= $inp ?>"></label>
          <label class="text-sm font-bold">Atribusi<input name="tile_attr" value="<?= e(setting('antar.tile_attr', '')) ?>" placeholder="&copy; OpenStreetMap" class="<?= $inp ?>"></label>
        </div></details>
    </fieldset>
    <p class="text-sm text-gray-600 sm:col-span-2">Pajak (<?= e((string)$set['tax']) ?>%) dan pembulatan (Rp <?= (int)$set['rounding'] ?>) mengikuti pengaturan di layar <a class="font-bold text-orange-700 underline" href="<?= e(url('index.php#/admin')) ?>">Admin dine-in</a>. Menu & harga juga dikelola di sana dan berlaku untuk pesan antar.</p>
    <button class="rounded-full bg-green-600 px-5 py-3 font-extrabold text-white sm:col-span-2">Simpan pengaturan</button>
  </form>
</section>

<section class="mb-6 rounded-3xl bg-white p-6">
  <h2 class="text-lg font-extrabold text-[#172554]">🏦 Pembayaran pesan antar</h2>
  <p class="mb-4 text-sm text-gray-600">Pelanggan bisa memilih <b>bayar di tempat (COD)</b> atau <b>transfer rekening</b>. Transfer hanya muncul di checkout bila minimal satu rekening diisi. Setelah transfer, pelanggan mengunggah foto bukti; kasir mencocokkan dengan mutasi lalu menekan <b>Tandai lunas</b> atau <b>Tolak bukti</b>.</p>
  <form method="post" class="space-y-3"><?php csrf_input(); ?><input type="hidden" name="op" value="rekening">
    <?php $rek = $set['rekening']; for ($i = 0; $i < 5; $i++): $r = $rek[$i] ?? ['bank' => '', 'no' => '', 'nama' => '']; ?>
      <div class="grid gap-2 sm:grid-cols-[1fr_1.2fr_1.4fr] <?= $i >= max(2, count($rek) + 1) ? 'hidden' : '' ?>" data-rek-row>
        <label class="text-xs font-bold">Bank / e-wallet<input name="rek[<?= $i ?>][bank]" maxlength="40" value="<?= e($r['bank']) ?>" placeholder="BCA" class="<?= $inp ?>"></label>
        <label class="text-xs font-bold">Nomor rekening<input name="rek[<?= $i ?>][no]" maxlength="30" inputmode="numeric" value="<?= e($r['no']) ?>" placeholder="1234567890" class="<?= $inp ?>"></label>
        <label class="text-xs font-bold">Atas nama<input name="rek[<?= $i ?>][nama]" maxlength="60" value="<?= e($r['nama']) ?>" placeholder="PT Restoran Kita" class="<?= $inp ?>"></label>
      </div>
    <?php endfor; ?>
    <div class="flex flex-wrap gap-2">
      <button type="button" class="rounded-full bg-gray-100 px-4 py-2 text-sm font-bold" onclick="var h=document.querySelector('[data-rek-row].hidden');if(h)h.classList.remove('hidden');else this.disabled=true">+ Tambah rekening</button>
      <button class="rounded-full bg-green-600 px-5 py-2 text-sm font-extrabold text-white">Simpan rekening</button>
    </div>
  </form>
</section>

<h2 class="mb-2 text-lg font-extrabold text-[#172554]">Kurir</h2>
<p class="mb-3 text-sm text-gray-600">Akun kurir dibuat di <a class="font-bold text-orange-700 underline" href="<?= e(url('pages/users.php')) ?>">Pengguna</a> dengan peran <b>Kurir</b> (khusus admin). Di sini Anda melengkapi data kendaraannya.</p>
<?php if (!$kurir): ?><div class="rounded-3xl bg-white p-6 text-center text-gray-500">Belum ada akun kurir.</div><?php endif; ?>
<div class="grid gap-3 lg:grid-cols-2">
  <?php foreach ($kurir as $k): ?>
    <form method="post" class="grid gap-2 rounded-3xl bg-white p-4 sm:grid-cols-3"><?php csrf_input(); ?><input type="hidden" name="op" value="kurir"><input type="hidden" name="id_user" value="<?= e($k['id_user']) ?>">
      <div class="sm:col-span-3"><b><?= e($k['nama'] ?: $k['username']) ?></b> <span class="text-sm text-gray-500">@<?= e($k['username']) ?> · <?= (int)$k['aktif'] ? ((int)$k['tersedia'] ? 'siap' : 'off') : 'akun nonaktif' ?> · <?= (int)$k['tugas'] ?> tugas aktif</span></div>
      <label class="text-xs font-bold">Kendaraan<input name="kendaraan" value="<?= e($k['kendaraan'] ?: 'Motor') ?>" class="<?= $inp ?>"></label>
      <label class="text-xs font-bold">Plat<input name="plat" value="<?= e($k['plat']) ?>" class="<?= $inp ?>"></label>
      <label class="text-xs font-bold">No. HP<input name="telepon" type="tel" value="<?= e($k['telepon']) ?>" class="<?= $inp ?>"></label>
      <button class="rounded-full bg-gray-900 px-4 py-2 text-sm font-bold text-white sm:col-span-3">Simpan</button>
    </form>
  <?php endforeach; ?>
</div>
<?= antar_peta_assets() ?>
<script>
(function () {
  var o = <?= json_encode(antar_peta_opsi(), JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?>, la = document.getElementById('rlat'), ln = document.getElementById('rlng');
  o.lat = la.value; o.lng = ln.value;
  o.onChange = function (p) { la.value = p.lat; ln.value = p.lng; };
  var pk = RQPeta.pilihLokasi(document.getElementById('peta-resto'), o);
  document.getElementById('gps-resto').addEventListener('click', function () { pk.keGps().catch(function (e) { alert(e.message); }); });
})();
</script>
<?php page_footer();
