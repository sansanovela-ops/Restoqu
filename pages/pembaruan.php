<?php
/** Pembaruan skema database setelah mengunggah versi baru (khusus admin). Aman dijalankan berulang. */
require_once dirname(__DIR__) . '/includes/ui.php';
require_once dirname(__DIR__) . '/includes/migrator.php';
requireRole('admin');

$log = null;
if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/pembaruan.php');
    $log = migrate_run();
    audit_log('migrasi', 'schema_migrations', '', implode(' | ', $log));
}
$pending = migrate_pending();
page_header('Pembaruan Database');
?>
<div class="mx-auto max-w-xl rounded-3xl bg-white p-6">
  <h1 class="text-2xl font-extrabold text-[#172554]">Pembaruan Database</h1>
  <p class="mt-2 text-sm text-gray-600">Jalankan setelah Anda mengunggah versi aplikasi yang baru. Data yang ada tidak dihapus. <b>Cadangkan database terlebih dahulu</b> (aaPanel → Databases → Backup).</p>
  <p class="mt-4 text-lg font-bold"><?= $pending ? "Ada {$pending} langkah pembaruan menunggu." : '✅ Skema database sudah terbaru.' ?></p>
  <?php if ($log): ?><pre class="mt-3 max-h-60 overflow-auto rounded-2xl bg-gray-50 p-3 text-xs"><?= e(implode("\n", $log)) ?></pre><?php endif; ?>
  <?php if ($pending): ?>
    <form method="post" class="mt-4"><?php csrf_input(); ?><button class="rounded-full bg-green-600 px-5 py-3 font-extrabold text-white">Jalankan pembaruan sekarang</button></form>
  <?php endif; ?>
</div>
<?php page_footer();
