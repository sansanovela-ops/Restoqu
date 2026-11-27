<?php
require_once dirname(__DIR__) . '/includes/ui.php';
requireRole(['admin']);

$per = 50;
$page = max(1, (int)($_GET['page'] ?? 1));
$q = trim((string)($_GET['q'] ?? ''));
$where = '';
$params = [];
if ($q !== '') {
    $where = 'WHERE aksi LIKE ? OR username LIKE ? OR ref LIKE ? OR detail LIKE ?';
    $like = '%' . addcslashes($q, '%_\\') . '%';
    $params = [$like, $like, $like, $like];
}
$total = (int)db_val("SELECT COUNT(*) FROM audit_log $where", $params);
$pages = max(1, (int)ceil($total / $per));
$page = min($page, $pages);
$rows = db_all("SELECT waktu, username, aksi, ref, detail, ip FROM audit_log $where ORDER BY id DESC LIMIT $per OFFSET " . (($page - 1) * $per), $params);
page_header('Audit Log');
?>
<div class="mb-4 flex flex-wrap items-end justify-between gap-3">
  <div><h1 class="text-2xl font-extrabold text-[#172554]">Audit Log</h1><p class="text-sm text-gray-500">Login, pembayaran, pembatalan, perubahan menu/meja/pengaturan, dan reset data.</p></div>
  <form class="flex gap-2"><input name="q" value="<?= e($q) ?>" placeholder="Cari…" class="rounded-full border border-gray-200 px-4 py-2 text-sm"><button class="rounded-full bg-green-600 px-4 py-2 text-sm font-bold text-white">Cari</button></form>
</div>
<div class="overflow-x-auto rounded-3xl bg-white p-2 shadow-sm">
  <table class="w-full text-sm">
    <thead><tr class="text-left text-xs uppercase text-gray-500"><th class="px-3 py-3">Waktu</th><th class="px-3">Pengguna</th><th class="px-3">Aksi</th><th class="px-3">Ref</th><th class="px-3">Detail</th><th class="px-3">IP</th></tr></thead>
    <tbody class="divide-y divide-gray-100">
    <?php foreach ($rows as $r): ?>
      <tr><td class="whitespace-nowrap px-3 py-2 text-xs"><?= e(date('d/m/Y H:i:s', strtotime($r['waktu']))) ?></td><td class="px-3"><?= e($r['username'] ?? '—') ?></td><td class="px-3 font-semibold"><?= e($r['aksi']) ?></td><td class="px-3"><?= e($r['ref']) ?></td><td class="max-w-xs truncate px-3 text-xs text-gray-500" title="<?= e($r['detail']) ?>"><?= e($r['detail']) ?></td><td class="px-3 text-xs"><?= e($r['ip']) ?></td></tr>
    <?php endforeach; ?>
    <?php if (!$rows): ?><tr><td colspan="6" class="px-3 py-8 text-center text-gray-500">Belum ada catatan.</td></tr><?php endif; ?>
    </tbody>
  </table>
</div>
<div class="mt-4 flex items-center justify-between text-sm text-gray-600">
  <span>Halaman <b><?= $page ?></b> dari <b><?= $pages ?></b> · <?= number_format($total, 0, ',', '.') ?> catatan</span>
  <span class="flex gap-2">
    <?php if ($page > 1): ?><a class="rounded-full bg-white px-4 py-2 font-bold shadow-sm" href="?page=<?= $page - 1 ?>&q=<?= urlencode($q) ?>">← Sebelumnya</a><?php endif; ?>
    <?php if ($page < $pages): ?><a class="rounded-full bg-white px-4 py-2 font-bold shadow-sm" href="?page=<?= $page + 1 ?>&q=<?= urlencode($q) ?>">Berikutnya →</a><?php endif; ?>
  </span>
</div>
<?php page_footer();
