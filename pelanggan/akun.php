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
<h1 class="mb-3 text-2xl font-extrabold text-[#172554]">Akun saya</h1>
<section class="mb-4 rounded-3xl bg-white p-5 shadow-sm">
  <form method="post" class="grid gap-3">
    <?php csrf_input(); ?><input type="hidden" name="op" value="profil">
    <label class="block"><span class="text-sm font-bold">Nama</span><input class="inp mt-1" name="nama" maxlength="80" value="<?= e($p['nama']) ?>"></label>
    <p class="text-sm text-gray-600">No. HP: <b><?= e($p['telepon']) ?></b><?= $p['email'] ? ' · Email: <b>' . e($p['email']) . '</b>' : '' ?></p>
    <div class="flex flex-wrap gap-2"><button class="btn btn-o">Simpan profil</button><a class="btn btn-g" href="<?= e(url('pelanggan/keluar.php')) ?>">Keluar</a></div>
  </form>
</section>

<section class="mb-4 rounded-3xl bg-white p-5 shadow-sm">
  <h2 class="mb-2 font-extrabold">Alamat</h2>
  <?php if (!$alamat): ?><p class="text-sm text-gray-600">Belum ada alamat.</p><?php endif; ?>
  <div class="space-y-2">
    <?php foreach ($alamat as $a): ?>
      <div class="rounded-2xl border border-orange-100 p-3 text-sm">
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
  <h2 class="mb-2 font-extrabold">Ganti password</h2>
  <form method="post" class="grid gap-3">
    <?php csrf_input(); ?><input type="hidden" name="op" value="password">
    <label class="block"><span class="text-sm font-bold">Password lama</span><input class="inp mt-1" type="password" name="lama" autocomplete="current-password"><?= field_err($pwErr, 'lama') ?></label>
    <label class="block"><span class="text-sm font-bold">Password baru</span><input class="inp mt-1" type="password" name="baru" autocomplete="new-password"><?= field_err($pwErr, 'baru') ?></label>
    <label class="block"><span class="text-sm font-bold">Ulangi password baru</span><input class="inp mt-1" type="password" name="baru2" autocomplete="new-password"><?= field_err($pwErr, 'baru2') ?></label>
    <button class="btn btn-g">Ganti password</button>
  </form>
</section>
<?php pelanggan_footer();
