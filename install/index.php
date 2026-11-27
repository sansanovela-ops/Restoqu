<?php
/** Installer web. Hanya berfungsi selama belum ada akun admin; setelah selesai, HAPUS folder install/ dari server. */
require_once __DIR__ . '/install.php';

header('X-Robots-Tag: noindex');
$sudah = false;
try { install_ensure_database(); } catch (Throwable $e) { /* hak CREATE DATABASE tidak ada: pakai database yang sudah dibuat manual */ }
try {
    $sudah = db_ready() && db_table_exists('user') && (int)db_val("SELECT COUNT(*) FROM user WHERE akses = 'admin'") > 0;
} catch (Throwable $e) {
    $sudah = false;
}
$hasil = null;
$galat = null;
if (!$sudah && ($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    if (!validate_csrf_token()) {
        $galat = 'Sesi tidak valid, muat ulang halaman.';
    } else {
        $pw = (string)($_POST['password'] ?? '');
        if ($pw !== '' && strlen($pw) < 8) {
            $galat = 'Password admin minimal 8 karakter.';
        } else {
            try {
                $hasil = install_run(($_POST['data'] ?? '') === 'demo' ? 'demo' : 'kosong', $pw ?: null);
            } catch (Throwable $e) {
                $galat = 'Pemasangan gagal: ' . (APP_ENV === 'development' ? $e->getMessage() : 'periksa kredensial database di config/local.php dan log server.');
                error_log('[dinein] install: ' . $e->getMessage());
            }
        }
    }
}
csrf_token();
$dbOk = true;
try { mysqli_report(MYSQLI_REPORT_OFF); $t = @new mysqli(DB_HOST, DB_USER, DB_PASS, '', (int)DB_PORT, DB_SOCKET ?: null); $dbOk = !$t->connect_errno; } catch (Throwable $e) { $dbOk = false; }
?>
<!DOCTYPE html>
<html lang="id"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Pasang RESTOQU</title><link rel="stylesheet" href="<?= e(url('assets/php.css')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/php.css') ?>">
<style>body{font-family:system-ui,sans-serif;background:rgb(var(--b-50))}</style></head>
<body class="p-4"><div class="mx-auto mt-8 max-w-lg rounded-3xl bg-white p-7 shadow">
<h1 class="text-2xl font-extrabold text-[#172554]">Pasang RESTOQU</h1>
<?php if ($sudah): ?>
  <p class="mt-4 rounded-2xl bg-yellow-50 p-4 text-sm text-yellow-800">Aplikasi sudah terpasang (akun admin sudah ada). Demi keamanan <b>hapus folder <code>install/</code></b> dari server.</p>
  <a class="mt-4 inline-block rounded-full bg-orange-500 px-5 py-2.5 font-bold text-white" href="<?= e(url('auth/login.php')) ?>">Ke halaman login</a>
<?php elseif ($hasil): ?>
  <p class="mt-4 rounded-2xl bg-green-50 p-4 text-sm text-green-800">Pemasangan selesai.</p>
  <?php if ($hasil['admin']): ?>
    <div class="mt-3 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm">Akun admin — username <b><?= e($hasil['admin'][0]) ?></b>, password <b class="select-all font-mono"><?= e($hasil['admin'][1]) ?></b><br><span class="text-gray-600">Catat sekarang. Anda wajib menggantinya saat login pertama.</span></div>
  <?php endif; ?>
  <?php if (!empty($hasil['demo'])): ?>
    <div class="mt-3 rounded-2xl border border-orange-200 bg-orange-50 p-4 text-sm">Akun demo (password sama dengan admin): <b><?= e(implode(', ', $hasil['demo'])) ?></b>. Hapus akun demo sebelum dipakai untuk pelanggan sungguhan.</div>
  <?php endif; ?>
  <pre class="mt-3 max-h-48 overflow-auto rounded-2xl bg-gray-50 p-3 text-xs"><?= e(implode("\n", $hasil['log'])) ?></pre>
  <p class="mt-3 text-sm text-red-700"><b>Penting:</b> hapus folder <code>install/</code> dari server setelah ini.</p>
  <a class="mt-3 inline-block rounded-full bg-orange-500 px-5 py-2.5 font-bold text-white" href="<?= e(url('auth/login.php')) ?>">Ke halaman login</a>
<?php else: ?>
  <?php if (!$dbOk): ?><p class="mt-4 rounded-2xl bg-red-50 p-4 text-sm text-red-800">Tidak bisa terhubung ke MySQL. Salin <code>config/local.example.php</code> menjadi <code>config/local.php</code>, isi DB_HOST/DB_USER/DB_PASS/DB_NAME, lalu muat ulang halaman ini.</p><?php endif; ?>
  <?php if ($galat): ?><p class="mt-4 rounded-2xl bg-red-50 p-4 text-sm text-red-800"><?= e($galat) ?></p><?php endif; ?>
  <p class="mt-2 text-sm text-gray-600">Database: <b><?= e(DB_NAME) ?></b> @ <?= e(DB_HOST) ?>. Skema dibuat otomatis (database dibuat bila belum ada).</p>
  <form method="post" class="mt-5 space-y-4"><?php csrf_input(); ?>
    <label class="block text-sm font-semibold">Data awal
      <select name="data" class="mt-1 w-full rounded-2xl border px-3 py-2.5"><option value="kosong">Menu & denah meja contoh, tanpa pesanan (disarankan)</option><option value="demo">Demo lengkap (contoh pesanan, antrian, akun contoh semua peran)</option></select></label>
    <label class="block text-sm font-semibold">Password admin <span class="font-normal text-gray-500">(kosongkan untuk dibuatkan acak)</span>
      <input type="password" name="password" autocomplete="new-password" class="mt-1 w-full rounded-2xl border px-3 py-2.5"></label>
    <button class="w-full rounded-full bg-orange-500 px-5 py-3 font-extrabold text-white disabled:opacity-50" <?= $dbOk ? '' : 'disabled' ?>>Pasang sekarang</button>
  </form>
<?php endif; ?>
</div></body></html>
