<?php
/** Akun pelanggan: profil, ganti password, dan daftar alamat. */
require_once dirname(__DIR__) . '/includes/ui_pelanggan.php';

$p = requirePelanggan();
$pid = (int)$p['id'];
$alamatErrors = [];
$formAlamat = [];
$pwErr = [];

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST' && validate_csrf_token()) {
    $op = (string)($_POST['op'] ?? '');
    if ($op === 'profil') {
        $nama = antar_bersih($_POST['nama'] ?? '', 80);
        if (mb_strlen($nama) < 2) {
            set_flash_message('error', 'Nama wajib diisi.');
        } else {
            db_exec('UPDATE pelanggan SET nama = ? WHERE id = ?', [$nama, $pid]);
            $_SESSION['pelanggan_nama'] = $nama;
            set_flash_message('success', 'Profil disimpan.');
        }
        redirect('pelanggan/akun.php');
    } elseif ($op === 'password') {
        $row = db_one('SELECT password FROM pelanggan WHERE id = ?', [$pid]);
        $baru = (string)($_POST['baru'] ?? '');
        if (!password_verify((string)($_POST['lama'] ?? ''), $row['password'])) {
            $pwErr['lama'] = 'Password lama salah.';
        } elseif (strlen($baru) < 8 || !preg_match('/[A-Za-z]/', $baru) || !preg_match('/[0-9]/', $baru)) {
            $pwErr['baru'] = 'Password minimal 8 karakter, kombinasi huruf dan angka.';
        } elseif ($baru !== (string)($_POST['baru2'] ?? '')) {
            $pwErr['baru2'] = 'Konfirmasi password tidak sama.';
        } else {
            db_exec('UPDATE pelanggan SET password = ? WHERE id = ?', [password_hash($baru, PASSWORD_DEFAULT), $pid]);
            session_regenerate_id(true);
            set_flash_message('success', 'Password diganti.');
            redirect('pelanggan/akun.php');
        }
    } elseif ($op === 'alamat') {
        $formAlamat = $_POST;
        $r = alamat_simpan($pid, $_POST);
        if ($r['ok']) {
            set_flash_message('success', 'Alamat disimpan.');
            redirect('pelanggan/akun.php');
        }
        $alamatErrors = $r['errors'];
    } elseif ($op === 'hapus_alamat' || $op === 'utama') {
        $ok = $op === 'utama' ? alamat_utama($pid, (int)($_POST['id'] ?? 0)) : alamat_hapus($pid, (int)($_POST['id'] ?? 0));
        set_flash_message($ok ? 'success' : 'error', $ok ? 'Alamat diperbarui.' : 'Alamat tidak ditemukan.');
        redirect('pelanggan/akun.php');
    }
}
$alamat = alamat_list($pid);
pelanggan_header('Akun', 'akun');
?>
<section class="mb-4 flex items-center gap-4 rounded-3xl bg-[#172554] p-5 text-white">
  <span class="flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-orange-500 text-2xl font-extrabold"><?= e(mb_strtoupper(mb_substr($p['nama'], 0, 1))) ?></span>
  <span class="min-w-0 flex-1"><h1 class="truncate text-xl font-extrabold"><?= e($p['nama']) ?></h1><span class="block truncate text-sm text-blue-200"><?= e($p['telepon']) ?><?= $p['email'] ? ' · ' . e($p['email']) : '' ?></span></span>
  <a href="<?= e(url('pelanggan/keluar.php')) ?>" class="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-white/10 hover:bg-white/20" aria-label="Keluar" title="Keluar"><?= ikon('keluar', 'h-5 w-5') ?></a>
</section>
<div class="mb-4 grid grid-cols-2 gap-3">
  <a href="<?= e(url('pelanggan/pesanan.php')) ?>" class="flex items-center gap-3 rounded-3xl bg-white p-4 font-extrabold shadow-sm"><span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-orange-700"><?= ikon('struk', 'h-5 w-5') ?></span>Pesanan saya</a>
  <a href="#alamat" class="flex items-center gap-3 rounded-3xl bg-white p-4 font-extrabold shadow-sm"><span class="flex h-10 w-10 items-center justify-center rounded-2xl bg-orange-100 text-orange-700"><?= ikon('pin', 'h-5 w-5') ?></span><?= count($alamat) ?> alamat</a>
</div>
<section class="mb-4 rounded-3xl bg-white p-5 shadow-sm">
  <h2 class="mb-2 font-extrabold text-[#172554]">Profil</h2>
  <form method="post" class="grid gap-3">
    <?php csrf_input(); ?><input type="hidden" name="op" value="profil">
    <label class="block"><span class="text-sm font-bold">Nama</span><input class="inp mt-1" name="nama" maxlength="80" value="<?= e($p['nama']) ?>"></label>
    <p class="text-xs text-gray-500">Nomor HP dan email dipakai untuk masuk dan tidak bisa diubah di sini. Hubungi restoran bila perlu menggantinya.</p>
    <div class="flex flex-wrap gap-2"><button class="btn btn-o">Simpan profil</button></div>
  </form>
</section>

<section id="alamat" class="mb-4 scroll-mt-24 rounded-3xl bg-white p-5 shadow-sm">
  <h2 class="mb-2 font-extrabold text-[#172554]">Alamat pengantaran</h2>
  <?php if (!$alamat): ?><p class="text-sm text-gray-600">Belum ada alamat.</p><?php endif; ?>
  <div class="space-y-2">
    <?php foreach ($alamat as $a): ?>
      <div class="rounded-2xl border-2 border-gray-100 p-3 text-sm">
        <b><?= e($a['label']) ?></b><?= (int)$a['utama'] ? ' <span class="rounded-full bg-orange-100 px-2 py-0.5 text-xs font-bold text-orange-800">Utama</span>' : '' ?><br>
        <?= e($a['penerima']) ?> (<?= e($a['telepon']) ?>)<br><?= e($a['alamat']) ?>
        <div class="mt-2 flex gap-2">
          <?php if (!(int)$a['utama']): ?><form method="post"><?php csrf_input(); ?><input type="hidden" name="op" value="utama"><input type="hidden" name="id" value="<?= (int)$a['id'] ?>"><button class="text-xs font-bold text-orange-700 underline">Jadikan utama</button></form><?php endif; ?>
          <form method="post" onsubmit="return confirm('Hapus alamat ini?')"><?php csrf_input(); ?><input type="hidden" name="op" value="hapus_alamat"><input type="hidden" name="id" value="<?= (int)$a['id'] ?>"><button class="text-xs font-bold text-red-700 underline">Hapus</button></form>
        </div>
      </div>
    <?php endforeach; ?>
  </div>
  <details class="mt-3" <?= $alamatErrors ? 'open' : '' ?>><summary class="cursor-pointer font-bold text-orange-700">+ Tambah alamat</summary><?php require __DIR__ . '/_form_alamat.php'; ?></details>
</section>

<section class="rounded-3xl bg-white p-5 shadow-sm">
  <h2 class="mb-2 font-extrabold text-[#172554]">Ganti password</h2>
  <form method="post" class="grid gap-3">
    <?php csrf_input(); ?><input type="hidden" name="op" value="password">
    <label class="block"><span class="text-sm font-bold">Password lama</span><input class="inp mt-1" type="password" name="lama" autocomplete="current-password"><?= field_err($pwErr, 'lama') ?></label>
    <label class="block"><span class="text-sm font-bold">Password baru</span><input class="inp mt-1" type="password" name="baru" autocomplete="new-password"><?= field_err($pwErr, 'baru') ?></label>
    <label class="block"><span class="text-sm font-bold">Ulangi password baru</span><input class="inp mt-1" type="password" name="baru2" autocomplete="new-password"><?= field_err($pwErr, 'baru2') ?></label>
    <button class="btn btn-g">Ganti password</button>
  </form>
</section>
<?php pelanggan_footer();
