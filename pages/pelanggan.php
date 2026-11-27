<?php
/** Data pelanggan pesan antar (admin & manajer): cari, nonaktifkan/aktifkan, atur ulang password. */
require_once dirname(__DIR__) . '/includes/ui.php';
require_once dirname(__DIR__) . '/includes/antar.php';
requireRole(['admin', 'manajer']);

$pwBaru = null;
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/pelanggan.php');
    $id = (int)($_POST['id'] ?? 0);
    $op = (string)($_POST['op'] ?? '');
    $p = db_one('SELECT id, nama, telepon, aktif FROM pelanggan WHERE id = ?', [$id]);
    if (!$p) {
        set_flash_message('error', 'Pelanggan tidak ditemukan.');
    } elseif ($op === 'aktif') {
        db_exec('UPDATE pelanggan SET aktif = 1 - aktif WHERE id = ?', [$id]);
        audit_log('pelanggan:' . ((int)$p['aktif'] ? 'nonaktif' : 'aktif'), 'pelanggan', $id);
        set_flash_message('success', 'Status akun ' . $p['nama'] . ' diubah.');
    } elseif ($op === 'reset') {
        $pwBaru = 'RQ' . random_int(100000, 999999) . substr(bin2hex(random_bytes(2)), 0, 3);
        db_exec('UPDATE pelanggan SET password = ? WHERE id = ?', [password_hash($pwBaru, PASSWORD_DEFAULT), $id]);
        audit_log('pelanggan:reset_password', 'pelanggan', $id);
        $_SESSION['pw_reset_info'] = ['nama' => $p['nama'], 'telepon' => $p['telepon'], 'pw' => $pwBaru];
    }
    redirect('pages/pelanggan.php?q=' . rawurlencode((string)($_POST['q'] ?? '')));
}
$info = $_SESSION['pw_reset_info'] ?? null;
unset($_SESSION['pw_reset_info']);
$q = mb_substr(trim((string)($_GET['q'] ?? '')), 0, 60);
$like = '%' . str_replace(['\\', '%', '_'], ['\\\\', '\\%', '\\_'], $q) . '%';
$rows = db_all('SELECT p.id, p.nama, p.telepon, p.email, p.aktif, p.created_at, p.last_login,
                       (SELECT COUNT(*) FROM antar_pesanan a WHERE a.id_pelanggan = p.id) AS n_pesanan
                  FROM pelanggan p WHERE (? = "" OR p.nama LIKE ? OR p.telepon LIKE ? OR p.email LIKE ?)
                 ORDER BY p.id DESC LIMIT 200', [$q, $like, $like, $like]);
page_header('Data Pelanggan');
?>
<h1 class="mb-4 text-2xl font-extrabold text-[#172554]">🧑‍🤝‍🧑 Data Pelanggan</h1>
<?php if ($info): ?>
  <div class="mb-4 rounded-2xl border-l-4 border-emerald-500 bg-emerald-50 p-4 text-sm">Password baru untuk <b><?= e($info['nama']) ?></b> (<?= e($info['telepon']) ?>): <code class="rounded bg-white px-2 py-1 text-base font-extrabold"><?= e($info['pw']) ?></code><br>Sampaikan langsung ke pelanggan (hanya tampil sekali) dan minta ia menggantinya di menu Akun.</div>
<?php endif; ?>
<form class="mb-4 flex gap-2"><input name="q" value="<?= e($q) ?>" placeholder="Cari nama / no. HP / email" class="w-full max-w-sm rounded-full border border-gray-200 px-4 py-2"><button class="rounded-full bg-green-600 px-4 py-2 font-bold text-white">Cari</button></form>
<div class="overflow-x-auto rounded-3xl bg-white">
<table class="w-full text-sm">
  <thead class="bg-orange-50 text-left"><tr><th class="p-3">Nama</th><th class="p-3">No. HP</th><th class="p-3">Pesanan</th><th class="p-3">Daftar</th><th class="p-3">Status</th><th class="p-3">Aksi</th></tr></thead>
  <tbody>
  <?php foreach ($rows as $r): ?>
    <tr class="border-t border-orange-50">
      <td class="p-3 font-bold"><?= e($r['nama']) ?><?= $r['email'] ? '<br><span class="font-normal text-gray-500">' . e($r['email']) . '</span>' : '' ?></td>
      <td class="p-3"><?= e($r['telepon']) ?></td>
      <td class="p-3"><?= (int)$r['n_pesanan'] ?></td>
      <td class="p-3"><?= e(date('d/m/Y', strtotime($r['created_at']))) ?></td>
      <td class="p-3"><?= (int)$r['aktif'] ? '<span class="text-emerald-700 font-bold">Aktif</span>' : '<span class="text-red-700 font-bold">Nonaktif</span>' ?></td>
      <td class="p-3"><div class="flex flex-wrap gap-1">
        <form method="post"><?php csrf_input(); ?><input type="hidden" name="q" value="<?= e($q) ?>"><input type="hidden" name="id" value="<?= (int)$r['id'] ?>"><input type="hidden" name="op" value="aktif"><button class="rounded-full bg-gray-100 px-3 py-1.5 text-xs font-bold"><?= (int)$r['aktif'] ? 'Nonaktifkan' : 'Aktifkan' ?></button></form>
        <form method="post" onsubmit="return confirm('Atur ulang password pelanggan ini?')"><?php csrf_input(); ?><input type="hidden" name="q" value="<?= e($q) ?>"><input type="hidden" name="id" value="<?= (int)$r['id'] ?>"><input type="hidden" name="op" value="reset"><button class="rounded-full bg-amber-100 px-3 py-1.5 text-xs font-bold text-amber-900">Reset password</button></form>
      </div></td>
    </tr>
  <?php endforeach; ?>
  <?php if (!$rows): ?><tr><td colspan="6" class="p-6 text-center text-gray-500">Belum ada pelanggan.</td></tr><?php endif; ?>
  </tbody>
</table></div>
<?php page_footer();
