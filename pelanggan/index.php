<?php
/** Menu pesan antar. Bisa dilihat tanpa login; checkout butuh akun pelanggan. Keranjang disimpan di sesi. */
require_once dirname(__DIR__) . '/includes/ui_pelanggan.php';

$set = antar_settings();
$cats = json_decode((string)db_val("SELECT nilai FROM dine_meta WHERE kunci = 'cats'"), true) ?: [];
$menu = db_all('SELECT id, nama, kategori, harga, emoji, deskripsi, tersedia FROM dine_menu ORDER BY urut, nama');
$byCat = [];
foreach ($menu as $m) {
    $byCat[$m['kategori']][] = $m;
}
uksort($byCat, function ($a, $b) use ($cats) {
    $ia = array_search($a, $cats, true);
    $ib = array_search($b, $cats, true);
    return ($ia === false ? 999 : $ia) <=> ($ib === false ? 999 : $ib) ?: strcmp($a, $b);
});
$cart = is_array($_SESSION['keranjang'] ?? null) ? $_SESSION['keranjang'] : [];
$harga = array_column($menu, 'harga', 'id');
$subtotal = 0;
foreach ($cart as $id => $q) {
    $subtotal += (int)($harga[$id] ?? 0) * $q;
}

pelanggan_header('Menu', 'menu');
?>
<section class="mb-4 rounded-3xl bg-gradient-to-br from-[#172554] to-[#1e3a8a] p-5 text-white">
  <h1 class="text-2xl font-extrabold">Pesan antar dari <?= e($set['nama']) ?></h1>
  <p class="mt-1 text-sm text-blue-100">Ongkir <?= e(rupiah($set['ongkir'])) ?><?= $set['min_order'] ? ' · min. belanja ' . e(rupiah($set['min_order'])) : '' ?> · bayar tunai di tempat atau QRIS.</p>
  <?php if ($set['catatan_area'] !== ''): ?><p class="mt-2 text-sm text-blue-100">📍 <?= e($set['catatan_area']) ?></p><?php endif; ?>
</section>
<?php if (!$set['aktif']): ?>
  <div class="mb-4 rounded-2xl border-l-4 border-amber-400 bg-amber-50 p-4 text-sm font-semibold text-amber-900">Layanan pesan antar sedang tutup. Menu tetap bisa dilihat.</div>
<?php endif; ?>

<nav class="sticky top-[68px] z-20 -mx-3 mb-3 flex gap-2 overflow-x-auto bg-[#FFF7ED] px-3 py-2" aria-label="Kategori">
  <?php foreach (array_keys($byCat) as $i => $c): ?>
    <a href="#kat-<?= $i ?>" class="whitespace-nowrap rounded-full bg-white px-3 py-1.5 text-sm font-bold text-[#172554] shadow-sm"><?= e($c) ?></a>
  <?php endforeach; ?>
</nav>

<?php foreach (array_values($byCat) as $i => $items): ?>
  <h2 id="kat-<?= $i ?>" class="mb-2 mt-5 scroll-mt-32 text-lg font-extrabold text-[#172554]"><?= e($items[0]['kategori']) ?></h2>
  <div class="grid gap-3 sm:grid-cols-2">
    <?php foreach ($items as $m): $q = (int)($cart[$m['id']] ?? 0); $habis = !(int)$m['tersedia']; ?>
      <article class="flex gap-3 rounded-3xl bg-white p-4 shadow-sm <?= $habis ? 'opacity-60' : '' ?>">
        <div class="flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl bg-orange-50 text-3xl" aria-hidden="true"><?= e($m['emoji'] ?: '🍽️') ?></div>
        <div class="min-w-0 flex-1">
          <h3 class="font-extrabold"><?= e($m['nama']) ?></h3>
          <?php if ($m['deskripsi'] !== ''): ?><p class="text-xs text-gray-500"><?= e($m['deskripsi']) ?></p><?php endif; ?>
          <div class="mt-2 flex items-center justify-between gap-2">
            <b class="text-orange-700"><?= e(rupiah($m['harga'])) ?></b>
            <?php if ($habis): ?>
              <span class="rounded-full bg-gray-100 px-3 py-1 text-xs font-bold text-gray-600">Habis</span>
            <?php else: ?>
              <div class="flex items-center gap-1" data-menu="<?= e($m['id']) ?>">
                <button type="button" class="h-9 w-9 rounded-full border border-orange-200 text-lg font-extrabold text-orange-700 <?= $q ? '' : 'hidden' ?>" data-d="-1" aria-label="Kurangi <?= e($m['nama']) ?>">−</button>
                <span class="w-6 text-center font-extrabold <?= $q ? '' : 'hidden' ?>" data-q><?= $q ?></span>
                <button type="button" class="h-9 rounded-full bg-orange-500 px-3 text-sm font-extrabold text-white" data-d="1" aria-label="Tambah <?= e($m['nama']) ?>">+ Tambah</button>
              </div>
            <?php endif; ?>
          </div>
        </div>
      </article>
    <?php endforeach; ?>
  </div>
<?php endforeach; ?>

<div id="bar" class="fixed inset-x-0 bottom-0 z-30 px-3 pb-3 <?= $cart ? '' : 'hidden' ?>">
  <a href="<?= e(url('pelanggan/checkout.php')) ?>" class="mx-auto flex max-w-3xl items-center justify-between rounded-full bg-[#172554] px-5 py-4 font-extrabold text-white shadow-xl">
    <span>🛒 <span id="bar-qty"><?= array_sum($cart) ?></span> item · <span id="bar-sub"><?= e(rupiah($subtotal)) ?></span></span>
    <span>Lanjut pesan →</span>
  </a>
</div>
<?php
$api = e(url('api/antar.php?op=keranjang'));
pelanggan_footer(<<<JS
<script>
(function(){
  var csrf=document.querySelector('meta[name=csrf-token]').content;
  var rp=function(n){return 'Rp '+Number(n).toLocaleString('id-ID');};
  document.querySelectorAll('[data-menu]').forEach(function(box){
    box.addEventListener('click',function(ev){
      var b=ev.target.closest('button[data-d]'); if(!b) return;
      b.disabled=true;
      fetch('{$api}',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-Token':csrf},
        body:JSON.stringify({menu:box.dataset.menu,delta:Number(b.dataset.d)})})
      .then(function(r){return r.json();}).then(function(j){
        if(!j.ok){alert(j.error||'Gagal');return;}
        var q=j.keranjang[box.dataset.menu]||0;
        box.querySelector('[data-q]').textContent=q;
        box.querySelector('[data-q]').classList.toggle('hidden',!q);
        box.querySelector('[data-d="-1"]').classList.toggle('hidden',!q);
        document.getElementById('bar').classList.toggle('hidden',!j.qty);
        document.getElementById('bar-qty').textContent=j.qty;
        document.getElementById('bar-sub').textContent=rp(j.subtotal);
      }).catch(function(){alert('Koneksi terputus, coba lagi.');}).finally(function(){b.disabled=false;});
    });
  });
})();
</script>
JS);
