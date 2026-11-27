<?php
/**
 * Pengaturan printer struk. Pilihan koneksi & auto-cetak disimpan PER PERANGKAT (browser ini),
 * karena printer USB/Bluetooth menempel ke perangkat tertentu. Kop struk (alamat, telepon, catatan kaki) berlaku untuk semua.
 */
require_once dirname(__DIR__) . '/includes/ui.php';
requireRole(['admin', 'manajer', 'kasir', 'dapur', 'pelayan', 'host']);

$bolehKop = in_array(current_role(), ['admin', 'manajer'], true);
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/printer.php');
    if (!$bolehKop) {
        set_flash_message('error', 'Hanya admin/manajer yang dapat mengubah kop struk.');
    } else {
        $clean = fn($k, $max) => mb_substr(trim(preg_replace('/[\x00-\x1f\x7f]/u', ' ', (string)($_POST[$k] ?? ''))), 0, $max);
        setting_set('printer.alamat', $clean('alamat', 120), 'printer');
        setting_set('printer.telepon', $clean('telepon', 30), 'printer');
        setting_set('printer.footer', $clean('footer', 120), 'printer');
        audit_log('printer:kop', 'pengaturan', 'printer');
        set_flash_message('success', 'Kop struk disimpan.');
    }
    redirect('pages/printer.php');
}
$kop = printer_header();
page_header('Pengaturan Printer');
$inp = 'mt-1 w-full rounded-2xl border border-gray-200 px-3 py-2.5';
?>
<h1 class="mb-1 text-2xl font-extrabold text-[#172554]">🖨️ Pengaturan Printer</h1>
<p class="mb-4 text-sm text-gray-600">Atur di <b>setiap perangkat</b> yang tersambung ke printer (komputer kasir, tablet dapur, HP kasir). Pengaturan koneksi disimpan di browser perangkat ini.</p>

<div class="grid gap-5 lg:grid-cols-2">
<section class="rounded-3xl bg-white p-6">
  <h2 class="mb-3 text-lg font-extrabold">1. Jenis koneksi</h2>
  <div class="grid gap-2" id="modes">
    <?php foreach ([
        ['browser', '🖥️ Dialog cetak (USB/LAN dengan driver)', 'Printer yang sudah terpasang di Windows/Mac/Linux. Paling mudah dan paling kompatibel.'],
        ['usb', '🔌 USB langsung (ESC/POS)', 'Tanpa dialog. Chrome/Edge di komputer atau Android (kabel OTG).'],
        ['bluetooth', '📶 Bluetooth (BLE)', 'Printer thermal Bluetooth Low Energy. Chrome di Android/Windows/Mac/Linux.'],
        ['rawbt', '🤖 Bluetooth klasik via RawBT (Android)', 'Untuk printer Bluetooth murah yang tidak terdeteksi di mode BLE. Pasang aplikasi RawBT dari Play Store.'],
    ] as [$k, $l, $d]): ?>
      <label class="flex cursor-pointer gap-3 rounded-2xl border border-gray-200 p-3 has-[:checked]:border-green-500 has-[:checked]:bg-green-50">
        <input type="radio" name="mode" value="<?= $k ?>" class="mt-1"><span><b><?= e($l) ?></b><br><span class="text-xs text-gray-600"><?= e($d) ?></span></span>
      </label>
    <?php endforeach; ?>
  </div>

  <div class="mt-4 grid grid-cols-2 gap-3">
    <label class="text-sm font-bold">Lebar kertas
      <select id="paper" class="<?= $inp ?>"><option value="58">58 mm (32 karakter)</option><option value="80">80 mm (48 karakter)</option></select></label>
    <label class="text-sm font-bold">Jumlah salinan
      <select id="copies" class="<?= $inp ?>"><option>1</option><option>2</option><option>3</option></select></label>
    <label class="col-span-2 flex items-center gap-2 text-sm font-bold"><input type="checkbox" id="cut" class="h-5 w-5"> Potong kertas otomatis (printer berpisau)</label>
  </div>

  <div class="mt-4 flex flex-wrap gap-2">
    <button type="button" id="btn-usb" class="rounded-full bg-gray-900 px-4 py-2.5 text-sm font-bold text-white">🔌 Sambungkan USB</button>
    <button type="button" id="btn-bt" class="rounded-full bg-indigo-600 px-4 py-2.5 text-sm font-bold text-white">📶 Sambungkan Bluetooth</button>
    <button type="button" id="btn-off" class="rounded-full bg-gray-100 px-4 py-2.5 text-sm font-bold">Putuskan</button>
    <button type="button" id="btn-test" class="rounded-full bg-green-600 px-5 py-2.5 text-sm font-extrabold text-white">Tes cetak</button>
  </div>
  <p id="status" class="mt-3 rounded-2xl bg-gray-50 p-3 text-sm" role="status" aria-live="polite">Memuat…</p>
  <p id="support" class="mt-2 text-xs text-gray-500"></p>
</section>

<section class="rounded-3xl bg-white p-6">
  <h2 class="mb-3 text-lg font-extrabold">2. Cetak otomatis di perangkat ini</h2>
  <div class="grid gap-2 text-sm">
    <label class="flex items-start gap-3"><input type="checkbox" data-auto="struk" class="mt-0.5 h-5 w-5"><span><b>Struk pembayaran</b> setelah kasir menyimpan pembayaran dine-in</span></label>
    <label class="flex items-start gap-3"><input type="checkbox" data-auto="dapur" class="mt-0.5 h-5 w-5"><span><b>Tiket dapur</b> setiap pesanan dine-in baru masuk layar Dapur</span></label>
    <label class="flex items-start gap-3"><input type="checkbox" data-auto="antar" class="mt-0.5 h-5 w-5"><span><b>Pesanan antar</b> saat pesanan diterima restoran (tiket dapur + label alamat)</span></label>
    <label class="flex items-start gap-3"><input type="checkbox" data-auto="antrian" class="mt-0.5 h-5 w-5"><span><b>Tiket nomor antrian</b> saat tamu mengambil nomor di kios</span></label>
  </div>
  <p class="mt-3 rounded-2xl bg-amber-50 p-3 text-xs text-amber-900">Cetak otomatis paling nyaman dengan mode USB langsung / Bluetooth. Pada mode Dialog cetak, browser menampilkan dialog setiap kali, kecuali Chrome dijalankan dengan opsi <code>--kiosk-printing</code>.</p>

  <h2 class="mb-2 mt-6 text-lg font-extrabold">Pratinjau</h2>
  <pre id="preview" class="max-h-80 overflow-auto rounded-2xl bg-gray-900 p-3 text-xs leading-snug text-green-200"></pre>
</section>
</div>

<section class="mt-5 rounded-3xl bg-white p-6">
  <h2 class="mb-3 text-lg font-extrabold">3. Kop & catatan kaki struk <span class="text-sm font-semibold text-gray-500">(semua perangkat)</span></h2>
  <form method="post" class="grid gap-3 sm:grid-cols-3"><?php csrf_input(); ?>
    <label class="text-sm font-bold">Alamat<input name="alamat" maxlength="120" value="<?= e($kop['address']) ?>" class="<?= $inp ?>" <?= $bolehKop ? '' : 'disabled' ?>></label>
    <label class="text-sm font-bold">Telepon<input name="telepon" maxlength="30" value="<?= e($kop['phone']) ?>" class="<?= $inp ?>" <?= $bolehKop ? '' : 'disabled' ?>></label>
    <label class="text-sm font-bold">Catatan kaki<input name="footer" maxlength="120" value="<?= e($kop['footer']) ?>" class="<?= $inp ?>" <?= $bolehKop ? '' : 'disabled' ?>></label>
    <p class="text-xs text-gray-500 sm:col-span-3">Nama restoran mengikuti Admin dine-in → Pengaturan. Emoji tidak dicetak oleh printer thermal.</p>
    <?php if ($bolehKop): ?><button class="rounded-full bg-green-600 px-5 py-2.5 font-extrabold text-white sm:col-span-3 sm:justify-self-start">Simpan kop struk</button><?php endif; ?>
  </form>
</section>

<details class="mt-5 rounded-3xl bg-white p-6 text-sm">
  <summary class="cursor-pointer font-extrabold">Bantuan: printer tidak terdeteksi?</summary>
  <ul class="mt-3 list-disc space-y-1 pl-5 text-gray-700">
    <li>Situs harus dibuka lewat <b>HTTPS</b> (atau localhost) agar USB/Bluetooth bisa dipakai.</li>
    <li><b>Windows + USB langsung:</b> jika muncul pesan "dipakai driver sistem", pakai mode Dialog cetak, atau ganti driver printer ke WinUSB dengan aplikasi Zadig.</li>
    <li><b>Linux + USB langsung:</b> beri izin perangkat lewat aturan udev (lihat README), lalu cabut-pasang kabel.</li>
    <li><b>Bluetooth:</b> nyalakan printer, jangan dipasangkan ke aplikasi lain. Bila printer tidak muncul di daftar, kemungkinan Bluetooth klasik: pakai mode RawBT di Android.</li>
    <li><b>iPhone/iPad:</b> Safari belum mendukung USB/Bluetooth dari web. Pakai mode Dialog cetak dengan printer AirPrint, atau perangkat Android/komputer untuk printer thermal.</li>
  </ul>
</details>

<script src="<?= e(url('assets/printer.js')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/printer.js') ?>"></script>
<script>
(function () {
  var P = window.RQPrinter, kop = <?= json_encode($kop, JSON_HEX_TAG | JSON_HEX_AMP | JSON_HEX_APOS | JSON_HEX_QUOT) ?>;
  var $ = function (s) { return document.querySelector(s); };
  function render() {
    var c = P.getConfig(), sp = P.support();
    document.querySelectorAll('input[name=mode]').forEach(function (r) { r.checked = r.value === c.mode; });
    $('#paper').value = String(c.paper); $('#copies').value = String(c.copies); $('#cut').checked = !!c.cut;
    document.querySelectorAll('[data-auto]').forEach(function (x) { x.checked = !!c.auto[x.dataset.auto]; });
    $('#btn-usb').hidden = c.mode !== 'usb'; $('#btn-bt').hidden = c.mode !== 'bluetooth';
    $('#btn-off').hidden = !c.device;
    $('#status').textContent = 'Aktif: ' + P.statusText();
    $('#support').textContent = 'Perangkat ini: USB langsung ' + (sp.usb ? '✓' : '✗') + ' · Bluetooth ' + (sp.bluetooth ? '✓' : '✗') + ' · HTTPS ' + (sp.secure ? '✓' : '✗') + (sp.android ? ' · Android' : '');
    $('#preview').textContent = P.toText(P.testDoc(kop, c.paper), c.paper);
  }
  function err(e) { $('#status').textContent = '⚠️ ' + (e && e.message ? e.message : e); }
  document.querySelectorAll('input[name=mode]').forEach(function (r) { r.addEventListener('change', function () { P.saveConfig({ mode: r.value, device: null }); render(); }); });
  $('#paper').addEventListener('change', function () { P.saveConfig({ paper: Number(this.value) }); render(); });
  $('#copies').addEventListener('change', function () { P.saveConfig({ copies: Number(this.value) }); render(); });
  $('#cut').addEventListener('change', function () { P.saveConfig({ cut: this.checked }); });
  document.querySelectorAll('[data-auto]').forEach(function (x) { x.addEventListener('change', function () { var a = {}; a[x.dataset.auto] = x.checked; P.saveConfig({ auto: a }); }); });
  $('#btn-usb').addEventListener('click', function () { P.connectUsb().then(function (d) { render(); $('#status').textContent = '✓ Tersambung: ' + d.name; }, err); });
  $('#btn-bt').addEventListener('click', function () { P.connectBluetooth().then(function (d) { render(); $('#status').textContent = '✓ Tersambung: ' + d.name; }, err); });
  $('#btn-off').addEventListener('click', function () { P.disconnect().then(render); });
  $('#btn-test').addEventListener('click', function () { var c = P.getConfig(); P.printDoc(P.testDoc(kop, c.paper)).then(function (r) { $('#status').textContent = r.ok ? '✓ Perintah cetak terkirim (' + P.statusText() + ')' : '⚠️ ' + r.error; }); });
  render();
})();
</script>
<?php page_footer();
