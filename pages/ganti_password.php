<?php
require_once dirname(__DIR__) . '/includes/ui.php';
requireLogin();

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/ganti_password.php');
    $lama = (string)($_POST['lama'] ?? '');
    $baru = (string)($_POST['baru'] ?? '');
    $ulang = (string)($_POST['ulang'] ?? '');
    $u = db_one('SELECT password FROM user WHERE id_user = ?', [current_user_id()]);
    if (!$u || !password_verify($lama, $u['password'])) {
        set_flash_message('error', 'Password lama salah.');
    } elseif (strlen($baru) < 8) {
        set_flash_message('error', 'Password baru minimal 8 karakter.');
    } elseif ($baru !== $ulang) {
        set_flash_message('error', 'Konfirmasi password tidak sama.');
    } elseif ($baru === $lama) {
        set_flash_message('error', 'Password baru harus berbeda dari yang lama.');
    } else {
        db_exec('UPDATE user SET password = ?, must_change_password = 0 WHERE id_user = ?', [password_hash($baru, PASSWORD_DEFAULT), current_user_id()]);
        $_SESSION['must_change_password'] = 0;
        session_regenerate_id(true);
        audit_log('ganti_password', 'user', (string)current_user_id());
        set_flash_message('success', 'Password berhasil diganti.');
        redirect(role_home());
    }
    redirect('pages/ganti_password.php');
}
page_header('Ubah Password');
?>
<div class="mx-auto max-w-md rounded-3xl bg-white p-6 shadow-sm">
  <h1 class="mb-1 text-xl font-extrabold text-[#172554]">Ubah Password</h1>
  <p class="mb-5 text-sm text-gray-500">Gunakan minimal 8 karakter dan jangan dipakai di tempat lain.</p>
  <form method="post" class="space-y-4">
    <?php csrf_input(); ?>
    <?php foreach (['lama' => 'Password lama', 'baru' => 'Password baru', 'ulang' => 'Ulangi password baru'] as $k => $l): ?>
      <label class="block text-sm font-semibold text-gray-700"><?= $l ?>
        <input type="password" name="<?= $k ?>" required autocomplete="<?= $k === 'lama' ? 'current-password' : 'new-password' ?>" class="mt-1 w-full rounded-2xl border border-gray-200 px-4 py-3 focus:border-orange-500 focus:outline-none focus:ring-2 focus:ring-orange-200">
      </label>
    <?php endforeach; ?>
    <button class="w-full rounded-full bg-green-600 px-4 py-3 font-extrabold text-white hover:bg-green-700">Simpan</button>
  </form>
</div>
<?php page_footer();
