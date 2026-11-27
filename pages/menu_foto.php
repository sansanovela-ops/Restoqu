<?php
/** Foto menu (admin & manajer). Foto tampil di halaman pesan antar pelanggan. */
require_once dirname(__DIR__) . '/includes/ui.php';
require_once dirname(__DIR__) . '/includes/menu_foto.php';
requireRole(['admin', 'manajer']);

if (($_SERVER['REQUEST_METHOD'] ?? '') === 'POST') {
    require_post_csrf('pages/menu_foto.php');
    $id = (string)($_POST['id_menu'] ?? '');
    if (($_POST['op'] ?? '') === 'hapus') {
        menu_foto_hapus($id);
        audit_log('menu:foto_hapus', 'dine_menu', $id);
        set_flash_message('success', 'Foto dihapus.');
    } else {
        $err = menu_foto_simpan($id, $_FILES['foto'] ?? []);
        if ($err === null) audit_log('menu:foto', 'dine_menu', $id);
        set_flash_message($err === null ? 'success' : 'error', $err ?? 'Foto disimpan.');
    }
    redirect('pages/menu_foto.php#m-' . rawurlencode($id));
}
$foto = menu_foto_map();
$menu = db_all('SELECT id, nama, kategori, harga, emoji, tersedia FROM dine_menu ORDER BY urut, nama');
page_header('Foto Menu');
?>
<div class="mb-4 flex flex-wrap items-end gap-2">
  <div class="mr-auto"><h1 class="text-2xl font-extrabold text-[#172554]">📷 Foto Menu</h1>
    <p class="text-sm text-gray-600">Foto tampil di menu pesan antar. Disarankan foto mendatar (4:3), terang, makanan di tengah. Maks. 4 MB (JPG/PNG/WEBP); otomatis dipotong & dikecilkan.</p></div>
  <span class="rounded-full bg-white px-3 py-1.5 text-sm font-bold"><?= count($foto) ?>/<?= count($menu) ?> menu berfoto</span>
</div>
<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
<?php foreach ($menu as $m): $f = $foto[$m['id']] ?? null; ?>
  <article id="m-<?= e($m['id']) ?>" class="overflow-hidden rounded-3xl bg-white shadow-sm">
    <div class="relative aspect-[4/3] bg-gradient-to-br from-orange-100 to-amber-50">
      <?php if ($f): ?><img src="<?= e($f) ?>" alt="<?= e($m['nama']) ?>" class="h-full w-full object-cover" loading="lazy">
      <?php else: ?><div class="flex h-full items-center justify-center text-6xl" aria-hidden="true"><?= e($m['emoji'] ?: '🍽️') ?></div><?php endif; ?>
      <?php if (!(int)$m['tersedia']): ?><span class="absolute left-3 top-3 rounded-full bg-gray-900/80 px-2 py-1 text-xs font-bold text-white">Habis</span><?php endif; ?>
    </div>
    <div class="p-4">
      <h2 class="font-extrabold"><?= e($m['nama']) ?></h2>
      <p class="text-xs text-gray-500"><?= e($m['kategori']) ?> · <?= e(rupiah($m['harga'])) ?></p>
      <form method="post" enctype="multipart/form-data" class="mt-3 flex flex-wrap items-center gap-2"><?php csrf_input(); ?>
        <input type="hidden" name="id_menu" value="<?= e($m['id']) ?>">
        <label class="cursor-pointer rounded-full bg-green-600 px-4 py-2 text-sm font-bold text-white focus-within:ring-4 focus-within:ring-green-200"><?= $f ? 'Ganti foto' : 'Unggah foto' ?>
          <input type="file" name="foto" accept="image/jpeg,image/png,image/webp" class="sr-only" onchange="this.form.submit()"></label>
      </form>
      <?php if ($f): ?>
        <form method="post" class="mt-2" onsubmit="return confirm('Hapus foto <?= e($m['nama']) ?>?')"><?php csrf_input(); ?><input type="hidden" name="op" value="hapus"><input type="hidden" name="id_menu" value="<?= e($m['id']) ?>"><button class="text-xs font-bold text-red-700 underline">Hapus foto</button></form>
      <?php endif; ?>
    </div>
  </article>
<?php endforeach; ?>
</div>
<p class="mt-4 text-sm text-gray-600">Nama, harga, dan ketersediaan menu diatur di <a class="font-bold text-orange-700 underline" href="<?= e(url('index.php#/admin?tab=menu')) ?>">Admin → Menu</a>.</p>
<?php page_footer();
