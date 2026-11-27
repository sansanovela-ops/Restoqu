<?php
require_once dirname(__DIR__) . '/includes/ui.php';
requireRole(['admin']);

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/users.php');
    $aksi = $_POST['aksi'] ?? '';
    $id = (string)($_POST['id'] ?? '');
    if ($aksi === 'tambah') {
        $username = strtolower(trim((string)($_POST['username'] ?? '')));
        $nama = mb_substr(trim((string)($_POST['nama'] ?? '')), 0, 80);
        $role = strtolower((string)($_POST['akses'] ?? ''));
        $pw = (string)($_POST['password'] ?? '');
        if (!preg_match('/^[a-z0-9._-]{3,30}$/', $username)) {
            set_flash_message('error', 'Username 3–30 karakter: huruf kecil, angka, titik, strip.');
        } elseif (!isset(ROLES[$role])) {
            set_flash_message('error', 'Peran tidak valid.');
        } elseif (strlen($pw) < 8) {
            set_flash_message('error', 'Password minimal 8 karakter.');
        } elseif (db_val('SELECT COUNT(*) FROM user WHERE username = ?', [$username])) {
            set_flash_message('error', 'Username sudah dipakai.');
        } else {
            db_exec('INSERT INTO user (id_user, username, nama, password, akses, must_change_password) VALUES (?,?,?,?,?,1)',
                [new_id('U', 2), $username, $nama ?: $username, password_hash($pw, PASSWORD_DEFAULT), $role]);
            audit_log('user_tambah', 'user', $username, $role);
            set_flash_message('success', "Akun $username dibuat. Pengguna wajib mengganti password saat login pertama.");
        }
    } elseif (in_array($aksi, ['aktif', 'nonaktif', 'reset', 'peran', 'hapus'], true)) {
        $u = db_one('SELECT id_user, username, akses FROM user WHERE id_user = ?', [$id]);
        if (!$u) {
            set_flash_message('error', 'Akun tidak ditemukan.');
        } elseif ($u['id_user'] === current_user_id() && $aksi !== 'reset') {
            set_flash_message('error', 'Anda tidak dapat mengubah/menonaktifkan akun yang sedang dipakai.');
        } else {
            $adminAktif = (int)db_val("SELECT COUNT(*) FROM user WHERE akses = 'admin' AND aktif = 1 AND id_user <> ?", [$id]);
            if (strtolower($u['akses']) === 'admin' && $adminAktif === 0 && $aksi !== 'reset') {
                set_flash_message('error', 'Harus tersisa minimal satu admin aktif.');
            } elseif ($aksi === 'aktif' || $aksi === 'nonaktif') {
                db_exec('UPDATE user SET aktif = ? WHERE id_user = ?', [$aksi === 'aktif' ? 1 : 0, $id]);
                audit_log('user_' . $aksi, 'user', $u['username']);
                set_flash_message('success', "Akun {$u['username']} " . ($aksi === 'aktif' ? 'diaktifkan.' : 'dinonaktifkan.'));
            } elseif ($aksi === 'reset') {
                $pw = substr(bin2hex(random_bytes(6)), 0, 10);
                db_exec('UPDATE user SET password = ?, must_change_password = 1 WHERE id_user = ?', [password_hash($pw, PASSWORD_DEFAULT), $id]);
                audit_log('user_reset', 'user', $u['username']);
                set_flash_message('success', "Password sementara untuk {$u['username']}: $pw (tampil sekali, wajib diganti saat login).");
            } elseif ($aksi === 'peran') {
                $role = strtolower((string)($_POST['akses'] ?? ''));
                if (!isset(ROLES[$role])) {
                    set_flash_message('error', 'Peran tidak valid.');
                } else {
                    db_exec('UPDATE user SET akses = ? WHERE id_user = ?', [$role, $id]);
                    audit_log('user_peran', 'user', $u['username'], $role);
                    set_flash_message('success', 'Peran diperbarui.');
                }
            } else {
                db_exec('DELETE FROM user WHERE id_user = ?', [$id]);
                audit_log('user_hapus', 'user', $u['username']);
                set_flash_message('success', 'Akun dihapus.');
            }
        }
    }
    redirect('pages/users.php');
}

$users = db_all('SELECT id_user, username, nama, akses, aktif, last_login FROM user ORDER BY akses, username');
page_header('Pengguna');
$inp = 'w-full rounded-2xl border border-gray-200 px-3 py-2.5 text-sm focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200';
?>
<h1 class="mb-1 text-2xl font-extrabold text-[#172554]">Pengguna & Peran</h1>
<p class="mb-5 text-sm text-gray-500">Admin dan Manajer: semua layar. Kasir: kasir. Dapur: layar dapur. Pelayan: antar & bersihkan meja. Host: antrian tamu.</p>
<div class="grid gap-5 lg:grid-cols-3">
  <div class="overflow-x-auto rounded-3xl bg-white p-2 shadow-sm lg:col-span-2">
    <table class="w-full text-sm">
      <thead><tr class="text-left text-xs uppercase text-gray-500"><th class="px-3 py-3">Pengguna</th><th class="px-3">Peran</th><th class="px-3">Login terakhir</th><th class="px-3 text-right">Aksi</th></tr></thead>
      <tbody class="divide-y divide-gray-100">
      <?php foreach ($users as $u): $self = $u['id_user'] === current_user_id(); ?>
        <tr class="<?= $u['aktif'] ? '' : 'opacity-50' ?>">
          <td class="px-3 py-3"><b><?= e($u['username']) ?></b><div class="text-xs text-gray-500"><?= e($u['nama']) ?><?= $u['aktif'] ? '' : ' · nonaktif' ?></div></td>
          <td class="px-3">
            <form method="post" class="flex items-center gap-1"><?php csrf_input(); ?><input type="hidden" name="aksi" value="peran"><input type="hidden" name="id" value="<?= e($u['id_user']) ?>">
              <select name="akses" class="rounded-xl border border-gray-200 px-2 py-1.5 text-xs" <?= $self ? 'disabled' : '' ?> onchange="this.form.submit()">
                <?php foreach (ROLES as $k => $l): ?><option value="<?= $k ?>" <?= strtolower($u['akses']) === $k ? 'selected' : '' ?>><?= e($l) ?></option><?php endforeach; ?>
              </select></form>
          </td>
          <td class="px-3 text-xs text-gray-500"><?= $u['last_login'] ? e(date('d/m/Y H:i', strtotime($u['last_login']))) : '—' ?></td>
          <td class="px-3 text-right">
            <form method="post" class="inline-flex flex-wrap justify-end gap-1" onsubmit="return confirm('Lanjutkan?')"><?php csrf_input(); ?><input type="hidden" name="id" value="<?= e($u['id_user']) ?>">
              <button name="aksi" value="reset" class="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-bold hover:bg-gray-200">Reset password</button>
              <?php if (!$self): ?>
                <button name="aksi" value="<?= $u['aktif'] ? 'nonaktif' : 'aktif' ?>" class="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-bold hover:bg-gray-200"><?= $u['aktif'] ? 'Nonaktifkan' : 'Aktifkan' ?></button>
                <button name="aksi" value="hapus" class="rounded-full bg-red-50 px-3 py-1.5 text-xs font-bold text-red-700 hover:bg-red-100">Hapus</button>
              <?php endif; ?>
            </form>
          </td>
        </tr>
      <?php endforeach; ?>
      </tbody>
    </table>
  </div>
  <form method="post" class="space-y-3 rounded-3xl bg-white p-5 shadow-sm">
    <h2 class="font-extrabold text-[#172554]">Tambah Akun</h2>
    <?php csrf_input(); ?><input type="hidden" name="aksi" value="tambah">
    <input name="username" required placeholder="username (mis. kasir1)" class="<?= $inp ?>" autocomplete="off">
    <input name="nama" placeholder="Nama lengkap" class="<?= $inp ?>" autocomplete="off">
    <select name="akses" class="<?= $inp ?>"><?php foreach (ROLES as $k => $l): ?><option value="<?= $k ?>" <?= $k === 'kasir' ? 'selected' : '' ?>><?= e($l) ?></option><?php endforeach; ?></select>
    <input type="password" name="password" required minlength="8" placeholder="Password sementara (min. 8)" class="<?= $inp ?>" autocomplete="new-password">
    <button class="w-full rounded-full bg-green-600 px-4 py-2.5 font-extrabold text-white hover:bg-green-700">Buat Akun</button>
    <p class="text-xs text-gray-500">Pengguna baru wajib mengganti password saat login pertama.</p>
  </form>
</div>
<?php page_footer();
