<?php
/** Branding restoran (admin & manajer): logo, nama, slogan, alamat, kontak, jam buka, warna tema. */
require_once dirname(__DIR__) . '/includes/ui.php';
requireRole(['admin', 'manajer']);

$errors = [];
$old = null;
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/branding.php');
    if (($_POST['op'] ?? '') === 'hapus_logo') {
        brand_logo_hapus();
        audit_log('brand:logo_hapus', 'pengaturan', 'brand');
        set_flash_message('success', 'Logo dihapus. Inisial nama dipakai sebagai gantinya.');
        redirect('pages/branding.php');
    }
    $clean = fn(string $k, int $max) => mb_substr(trim(preg_replace('/[\x00-\x09\x0b-\x1f\x7f]/u', ' ', (string)($_POST[$k] ?? ''))), 0, $max);
    $old = ['nama' => $clean('nama', 60), 'warna' => (string)($_POST['warna'] ?? 'oranye')];
    foreach (BRAND_FIELDS as $k => [, $max]) {
        $old[$k] = $clean($k, $max);
    }
    $old['alamat'] = preg_replace('/\s*\n\s*/', ', ', $old['alamat']);
    $old['instagram'] = ltrim(preg_replace('~^(https?://)?(www\.)?instagram\.com/~i', '', $old['instagram']), '@');
    $old['instagram'] = rtrim($old['instagram'], '/');

    if ($old['nama'] === '') $errors['nama'] = 'Nama restoran wajib diisi.';
    if ($old['email'] !== '' && !filter_var($old['email'], FILTER_VALIDATE_EMAIL)) $errors['email'] = 'Format email tidak valid.';
    if ($old['whatsapp'] !== '' && brand_wa_number($old['whatsapp']) === '') $errors['whatsapp'] = 'Nomor WhatsApp tidak valid (contoh 081234567890).';
    if ($old['telepon'] !== '' && !preg_match('/^[0-9 +()\-.]{5,30}$/', $old['telepon'])) $errors['telepon'] = 'Telepon hanya boleh angka, spasi, +, -, ( ).';
    if ($old['instagram'] !== '' && !preg_match('/^[A-Za-z0-9._]{1,30}$/', $old['instagram'])) $errors['instagram'] = 'Isi nama pengguna Instagram saja, misalnya restoqu.id';
    if ($old['website'] !== '' && !preg_match('~^https?://[^\s<>"]+\.[^\s<>"]+$~i', $old['website'])) $errors['website'] = 'Alamat situs harus diawali http:// atau https://';
    if (!isset(BRAND_PALET[$old['warna']])) $errors['warna'] = 'Pilih warna dari daftar.';

    $adaLogo = ($_FILES['logo']['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_NO_FILE;
    if (!$errors && $adaLogo) {
        $err = brand_logo_simpan($_FILES['logo']);
        if ($err !== null) $errors['logo'] = $err;
    }
    if (!$errors) {
        setting_set('dine.name', json_encode($old['nama'], JSON_UNESCAPED_UNICODE), 'dine');
        foreach (BRAND_FIELDS as $k => $_) {
            setting_set('brand.' . $k, $old[$k], 'brand');
        }
        setting_set('brand.warna', $old['warna'], 'brand');
        // Layar dine-in yang sedang terbuka memuat ulang nama baru.
        try { db_exec("UPDATE dine_meta SET nilai = nilai + 1 WHERE kunci = 'rev'"); } catch (Throwable $e) { /* opsional */ }
        audit_log('brand:simpan', 'pengaturan', 'brand', $adaLogo ? 'dengan logo baru' : '');
        set_flash_message('success', 'Branding disimpan dan langsung dipakai di semua halaman.');
        redirect('pages/branding.php');
    }
}

$b = brand();
$v = $old ?? $b;
page_header('Branding');
$inp = 'mt-1 block w-full rounded-2xl border border-gray-200 bg-white px-3.5 py-2.5 text-[15px] focus:border-green-500 focus:ring-green-500';
$err = fn(string $k) => isset($errors[$k]) ? '<p class="mt-1 text-sm font-semibold text-red-700">' . e($errors[$k]) . '</p>' : '';
?>
<div class="mb-5">
  <h1 class="text-2xl font-extrabold text-[#172554]">🎨 Branding Restoran</h1>
  <p class="text-sm text-gray-600">Identitas yang dilihat pelanggan dan staf: logo, nama, alamat, kontak, dan warna tema. Juga dipakai sebagai kop struk.</p>
</div>
<?php if ($errors): ?><div class="mb-4 rounded-2xl border-l-4 border-red-500 bg-red-50 p-4 text-sm font-semibold text-red-800" role="alert">Periksa kembali isian yang ditandai.</div><?php endif; ?>

<form method="post" enctype="multipart/form-data" class="grid gap-5 lg:grid-cols-[1fr_380px]" id="fb"><?php csrf_input(); ?>
<div class="space-y-5">
  <section class="rounded-3xl bg-white p-6">
    <h2 class="mb-4 text-lg font-extrabold">Logo & nama</h2>
    <div class="flex flex-wrap items-center gap-5">
      <div id="logo-box" class="flex h-28 w-28 items-center justify-center overflow-hidden rounded-3xl border-2 border-dashed border-gray-200 bg-gray-50">
        <?= $b['logo'] ? '<img id="logo-img" src="' . e($b['logo']) . '" alt="Logo saat ini" class="h-full w-full object-contain">' : '<span id="logo-img" class="flex h-full w-full items-center justify-center bg-orange-500 text-4xl font-extrabold text-white">' . e($b['inisial']) . '</span>' ?>
      </div>
      <div class="min-w-0 flex-1">
        <label class="inline-flex cursor-pointer items-center gap-2 rounded-full bg-gray-900 px-4 py-2.5 text-sm font-bold text-white hover:bg-gray-800">
          <input type="file" name="logo" id="logo" accept="image/png,image/jpeg,image/webp" class="sr-only"> ⬆️ <?= $b['logo'] ? 'Ganti logo' : 'Unggah logo' ?></label>
        <?php if ($b['logo']): ?>
          <button type="submit" form="hapus-logo" class="ml-1 rounded-full bg-gray-100 px-4 py-2.5 text-sm font-bold text-gray-700 hover:bg-red-50 hover:text-red-700">Hapus logo</button>
        <?php endif; ?>
        <p class="mt-2 text-xs text-gray-500">PNG transparan paling bagus. Maks. 2 MB (PNG/JPG/WEBP), otomatis dijadikan persegi 512 px. Tanpa logo, huruf depan nama dipakai.</p>
        <p id="logo-nama" class="mt-1 text-xs font-bold text-green-700"></p>
        <?= $err('logo') ?>
      </div>
    </div>
    <div class="mt-5 grid gap-4 sm:grid-cols-2">
      <label class="block text-sm font-bold">Nama restoran *
        <input name="nama" id="f-nama" maxlength="60" required value="<?= e($v['nama']) ?>" class="<?= $inp ?>"><?= $err('nama') ?></label>
      <label class="block text-sm font-bold"><?= e(BRAND_FIELDS['tagline'][0]) ?>
        <input name="tagline" id="f-tagline" maxlength="80" value="<?= e($v['tagline']) ?>" placeholder="<?= e(BRAND_FIELDS['tagline'][2]) ?>" class="<?= $inp ?>"></label>
    </div>
  </section>

  <section class="rounded-3xl bg-white p-6">
    <h2 class="mb-4 text-lg font-extrabold">Alamat & kontak</h2>
    <div class="grid gap-4 sm:grid-cols-2">
      <label class="block text-sm font-bold sm:col-span-2"><?= e(BRAND_FIELDS['alamat'][0]) ?>
        <textarea name="alamat" id="f-alamat" rows="2" maxlength="200" placeholder="<?= e(BRAND_FIELDS['alamat'][2]) ?>" class="<?= $inp ?>"><?= e($v['alamat']) ?></textarea></label>
      <?php foreach (['telepon' => 'tel', 'whatsapp' => 'tel', 'email' => 'email', 'instagram' => 'text', 'website' => 'url', 'jam_buka' => 'text'] as $k => $type): [$label, $max, $contoh] = BRAND_FIELDS[$k]; ?>
        <label class="block text-sm font-bold"><?= e($label) ?>
          <?php if ($k === 'instagram'): ?>
            <span class="mt-1 flex rounded-2xl border border-gray-200 bg-white focus-within:border-green-500"><span class="flex items-center pl-3.5 text-gray-400">@</span><input name="instagram" id="f-instagram" maxlength="40" value="<?= e($v['instagram']) ?>" placeholder="<?= e($contoh) ?>" class="w-full rounded-2xl border-0 bg-transparent px-1.5 py-2.5 text-[15px] focus:ring-0"></span>
          <?php else: ?>
            <input type="<?= $type ?>" name="<?= $k ?>" id="f-<?= $k ?>" maxlength="<?= $max ?>" value="<?= e($v[$k]) ?>" placeholder="<?= e($contoh) ?>" class="<?= $inp ?>" <?= $type === 'tel' ? 'inputmode="tel"' : '' ?>>
          <?php endif; ?>
          <?= $err($k) ?></label>
      <?php endforeach; ?>
    </div>
    <p class="mt-3 text-xs text-gray-500">Kontak yang diisi tampil di halaman pelanggan (tombol WhatsApp, telepon, Instagram). Alamat & telepon juga dicetak di kop struk.</p>
  </section>

  <section class="rounded-3xl bg-white p-6">
    <h2 class="mb-1 text-lg font-extrabold">Warna tema</h2>
    <p class="mb-4 text-sm text-gray-600">Dipakai untuk tombol, sorotan, dan aksen di semua halaman.</p>
    <div class="grid grid-cols-2 gap-2 sm:grid-cols-4" role="radiogroup" aria-label="Warna tema">
      <?php foreach (BRAND_PALET as $k => $p): ?>
        <label class="flex cursor-pointer items-center gap-3 rounded-2xl border-2 border-gray-100 p-3 has-[:checked]:border-gray-900">
          <input type="radio" name="warna" value="<?= $k ?>" class="sr-only" <?= $v['warna'] === $k ? 'checked' : '' ?> data-rgb='<?= e(json_encode($p)) ?>'>
          <span class="h-8 w-8 shrink-0 rounded-full ring-4" style="background:rgb(<?= $p[5] ?>);--tw-ring-color:rgb(<?= $p[1] ?>)"></span>
          <span class="text-sm font-bold"><?= e(BRAND_PALET_LABEL[$k]) ?></span>
        </label>
      <?php endforeach; ?>
    </div>
    <?= $err('warna') ?>
  </section>

  <div class="sticky bottom-3 z-10 flex justify-end">
    <button class="rounded-full bg-green-600 px-7 py-3 text-base font-extrabold text-white shadow-lg shadow-green-200 hover:bg-green-700">Simpan branding</button>
  </div>
</div>

<aside class="space-y-4 lg:sticky lg:top-24 lg:self-start" aria-label="Pratinjau">
  <p class="text-xs font-extrabold uppercase tracking-wider text-gray-500">Pratinjau di HP pelanggan</p>
  <div class="overflow-hidden rounded-[2rem] border-8 border-gray-900 bg-green-50 shadow-xl">
    <div class="m-2 flex items-center gap-2 rounded-2xl bg-white p-2">
      <span id="pv-mark" class="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-orange-500 font-extrabold text-white"><?= $b['logo'] ? '<img src="' . e($b['logo']) . '" alt="" class="h-full w-full bg-white object-contain">' : e($b['inisial']) ?></span>
      <span class="leading-tight"><b id="pv-nama" class="block text-sm text-[#172554]"><?= e($v['nama']) ?></b><span class="text-[11px] font-bold text-emerald-600">● Buka · pesan antar</span></span>
    </div>
    <div class="m-2 rounded-2xl bg-[#172554] p-4 text-white">
      <p id="pv-tagline" class="text-lg font-extrabold leading-tight"><?= e($v['tagline'] ?: 'Lapar? Pesan sekarang, kami antar.') ?></p>
      <span class="mt-3 inline-block rounded-full bg-orange-500 px-3 py-1 text-xs font-extrabold">Pesan sekarang</span>
    </div>
    <div class="m-2 grid grid-cols-2 gap-2">
      <?php foreach (['🍛', '🥤'] as $em): ?>
        <div class="rounded-2xl bg-white p-2"><div class="flex h-14 items-center justify-center rounded-xl bg-orange-100 text-2xl"><?= $em ?></div>
          <div class="mt-1.5 flex items-center justify-between"><span class="text-xs font-extrabold text-orange-700">Rp 25.000</span><span class="flex h-6 w-6 items-center justify-center rounded-full bg-orange-500 text-sm font-bold text-white">+</span></div></div>
      <?php endforeach; ?>
    </div>
    <div class="m-2 rounded-2xl bg-white p-3 text-xs text-gray-700">
      <p>📍 <span id="pv-alamat"><?= e($v['alamat'] ?: 'Alamat restoran') ?></span></p>
      <p class="mt-1">🕘 <span id="pv-jam"><?= e($v['jam_buka'] ?: 'Jam buka') ?></span></p>
    </div>
  </div>
  <p class="text-xs font-extrabold uppercase tracking-wider text-gray-500">Kop struk</p>
  <pre id="pv-struk" class="rounded-2xl bg-white p-4 text-center font-mono text-xs leading-relaxed text-gray-800 shadow-sm"></pre>
</aside>
</form>
<form method="post" id="hapus-logo" onsubmit="return confirm('Hapus logo?')"><?php csrf_input(); ?><input type="hidden" name="op" value="hapus_logo"></form>

<script>
(function () {
  var $ = function (s) { return document.querySelector(s); };
  var vars = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900'];
  function warna() {
    var r = document.querySelector('input[name=warna]:checked'); if (!r) return;
    var p = JSON.parse(r.dataset.rgb), st = document.documentElement.style;
    vars.forEach(function (s, i) { st.setProperty('--b-' + s, p[i]); });
  }
  function struk() {
    var l = [$('#f-nama').value || 'Nama restoran', $('#f-alamat').value, $('#f-telepon').value ? 'Telp ' + $('#f-telepon').value : ''].filter(Boolean);
    $('#pv-struk').textContent = l.join('\n') + '\n--------------------------------\n1x Nasi Goreng        25.000\nTOTAL                 25.000';
  }
  function teks() {
    $('#pv-nama').textContent = $('#f-nama').value || 'Nama restoran';
    $('#pv-tagline').textContent = $('#f-tagline').value || 'Lapar? Pesan sekarang, kami antar.';
    $('#pv-alamat').textContent = $('#f-alamat').value || 'Alamat restoran';
    $('#pv-jam').textContent = $('#f-jam_buka').value || 'Jam buka';
    if (!$('#pv-mark img')) $('#pv-mark').textContent = ($('#f-nama').value || 'R').charAt(0).toUpperCase();
    struk();
  }
  document.querySelectorAll('input[name=warna]').forEach(function (r) { r.addEventListener('change', warna); });
  ['#f-nama', '#f-tagline', '#f-alamat', '#f-telepon', '#f-jam_buka'].forEach(function (s) { $(s).addEventListener('input', teks); });
  $('#logo').addEventListener('change', function () {
    var f = this.files[0]; if (!f) return;
    $('#logo-nama').textContent = f.name + ' akan diunggah saat disimpan';
    var u = URL.createObjectURL(f), img = '<img src="' + u + '" alt="" class="h-full w-full bg-white object-contain">';
    $('#logo-box').innerHTML = img; $('#pv-mark').innerHTML = img;
  });
  warna(); teks();
})();
</script>
<?php page_footer();
