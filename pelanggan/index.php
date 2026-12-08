<?php
/** Menu pesan antar. Bisa dilihat tanpa login; checkout butuh akun pelanggan. Keranjang disimpan di sesi. */
require_once dirname(__DIR__) . '/includes/ui_pelanggan.php';
require_once dirname(__DIR__) . '/includes/menu_foto.php';

$set = antar_settings();
$b = brand();
$cats = json_decode((string)db_val("SELECT nilai FROM dine_meta WHERE kunci = 'cats'"), true) ?: [];
$menu = db_all('SELECT id, nama, kategori, harga, emoji, deskripsi, tersedia, prep FROM dine_menu ORDER BY urut, nama');
$foto = menu_foto_map();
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
// Data ringkas untuk keranjang di sisi browser (tampilan saja; harga final tetap dihitung server saat checkout).
$menuJs = [];
foreach ($menu as $m) {
    $menuJs[$m['id']] = ['n' => $m['nama'], 'h' => (int)$m['harga'], 'e' => $m['emoji'] ?: '🍽️', 'f' => $foto[$m['id']] ?? null];
}
// Warna latar kartu tanpa foto, berbeda per kategori agar tetap menarik.
$tones = ['from-orange-200 to-amber-100', 'from-rose-200 to-orange-100', 'from-lime-200 to-emerald-100', 'from-sky-200 to-indigo-100', 'from-amber-200 to-yellow-100', 'from-fuchsia-200 to-pink-100'];

pelanggan_header('Menu', 'menu');
?>
<section class="relative mb-4 overflow-hidden rounded-[28px] bg-[#172554] p-5 text-white md:p-7">
  <div class="absolute -right-10 -top-12 h-44 w-44 rounded-full bg-orange-500/30 blur-2xl" aria-hidden="true"></div>
  <div class="absolute -bottom-16 right-24 h-40 w-40 rounded-full bg-amber-400/20 blur-2xl" aria-hidden="true"></div>
  <p class="relative text-sm font-bold text-orange-300">Pesan antar langsung dari <?= e($b['nama']) ?></p>
  <h1 class="relative mt-1 text-2xl font-extrabold leading-tight md:text-3xl"><?= $b['tagline'] !== '' ? e($b['tagline']) : 'Lapar? Kami antar ke rumahmu 🛵' ?></h1>
  <?php if ($b['jam_buka']): ?><p class="relative mt-1 flex items-center gap-1.5 text-sm text-blue-100"><?= ikon('jam', 'h-4 w-4') ?> <?= e($b['jam_buka']) ?></p><?php endif; ?>
  <div class="relative mt-4 flex flex-wrap gap-2 text-xs font-bold">
    <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><?= ikon('motor', 'h-4 w-4') ?> Ongkir <?= e(rupiah($set['ongkir'])) ?></span>
    <?php if ($set['min_order']): ?><span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><?= ikon('keranjang', 'h-4 w-4') ?> Min. <?= e(rupiah($set['min_order'])) ?></span><?php endif; ?>
    <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5"><?= ikon('pin', 'h-4 w-4') ?> Lacak kurir live</span>
    <span class="inline-flex items-center gap-1.5 rounded-full bg-white/10 px-3 py-1.5">💵 <?= isset(antar_metode_tersedia()['transfer']) ? 'Tunai · Transfer' : 'Bayar tunai' ?></span>
  </div>
  <?php if ($set['catatan_area'] !== ''): ?><p class="relative mt-3 text-sm text-blue-100"><?= e($set['catatan_area']) ?></p><?php endif; ?>
</section>

<?php if (!$set['aktif']): ?>
  <div class="mb-4 flex items-center gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-semibold text-amber-900" role="status"><?= ikon('jam', 'h-5 w-5 shrink-0') ?> Layanan pesan antar sedang tutup. Menu tetap bisa dilihat.</div>
<?php endif; ?>

<div class="sticky z-20 -mx-3 bg-orange-50/95 px-3 pb-2 pt-2 backdrop-blur" style="top:var(--hh,72px)">
  <label class="relative block">
    <span class="sr-only">Cari menu</span>
    <span class="pointer-events-none absolute inset-y-0 left-4 flex items-center text-gray-400"><?= ikon('cari', 'h-5 w-5') ?></span>
    <input id="cari" type="search" placeholder="Cari nasi goreng, es teh…" autocomplete="off" class="w-full rounded-full border-0 bg-white py-3 pl-12 pr-4 text-base shadow-sm ring-1 ring-orange-100 focus:ring-2 focus:ring-orange-400">
  </label>
  <nav class="no-scrollbar mt-2 flex gap-2 overflow-x-auto" aria-label="Kategori">
    <?php foreach (array_keys($byCat) as $i => $c): ?>
      <a href="#kat-<?= $i ?>" data-chip="<?= $i ?>" class="whitespace-nowrap rounded-full bg-white px-4 py-2 text-sm font-bold text-[#172554] shadow-sm ring-1 ring-orange-100 transition aria-[current=true]:bg-orange-500 aria-[current=true]:text-white aria-[current=true]:ring-orange-500"><?= e($c) ?></a>
    <?php endforeach; ?>
  </nav>
</div>

<p id="kosong" class="hidden py-10 text-center text-gray-500">Menu tidak ditemukan.</p>
<?php foreach (array_values($byCat) as $i => $items): $tone = $tones[$i % count($tones)]; ?>
  <section data-sec="<?= $i ?>" aria-labelledby="kat-<?= $i ?>">
    <h2 id="kat-<?= $i ?>" class="mb-3 mt-5 scroll-mt-44 text-lg font-extrabold text-[#172554]"><?= e($items[0]['kategori']) ?> <span class="text-sm font-bold text-gray-400"><?= count($items) ?></span></h2>
    <div class="grid grid-cols-2 gap-3 md:grid-cols-3 lg:grid-cols-4">
      <?php foreach ($items as $m): $q = (int)($cart[$m['id']] ?? 0); $habis = !(int)$m['tersedia']; $f = $foto[$m['id']] ?? null; ?>
        <article class="group flex flex-col overflow-hidden rounded-3xl bg-white shadow-sm ring-1 ring-orange-50 transition hover:shadow-md <?= $habis ? 'opacity-60' : '' ?>" data-item data-nama="<?= e(mb_strtolower($m['nama'] . ' ' . $m['deskripsi'])) ?>">
          <div class="relative aspect-[4/3] overflow-hidden bg-gradient-to-br <?= $tone ?>">
            <?php if ($f): ?><img src="<?= e($f) ?>" alt="<?= e($m['nama']) ?>" loading="lazy" class="h-full w-full object-cover transition duration-300 group-hover:scale-105">
            <?php else: ?><div class="flex h-full items-center justify-center text-5xl drop-shadow-sm md:text-6xl" aria-hidden="true"><?= e($m['emoji'] ?: '🍽️') ?></div><?php endif; ?>
            <?php if ($habis): ?><span class="absolute inset-0 flex items-center justify-center bg-white/50 text-sm font-extrabold text-gray-800">Habis</span>
            <?php elseif ((int)$m['prep'] > 0): ?><span class="absolute bottom-2 left-2 inline-flex items-center gap-1 rounded-full bg-white/90 px-2 py-0.5 text-[11px] font-bold text-gray-700"><?= ikon('jam', 'h-3.5 w-3.5') ?> ±<?= (int)$m['prep'] ?> mnt</span><?php endif; ?>
          </div>
          <div class="flex flex-1 flex-col p-3">
            <h3 class="font-extrabold leading-snug"><?= e($m['nama']) ?></h3>
            <?php if ($m['deskripsi'] !== ''): ?><p class="mt-0.5 line-clamp-2 text-xs text-gray-500"><?= e($m['deskripsi']) ?></p><?php endif; ?>
            <div class="mt-auto flex flex-wrap items-center justify-between gap-x-2 gap-y-1.5 pt-3">
              <b class="whitespace-nowrap text-sm text-orange-700 sm:text-base"><?= e(rupiah($m['harga'])) ?></b>
              <?php if (!$habis): ?>
                <div class="ml-auto flex items-center" data-menu="<?= e($m['id']) ?>" data-nama-menu="<?= e($m['nama']) ?>">
                  <button type="button" data-d="-1" class="<?= $q ? '' : 'hidden' ?> flex h-8 w-8 items-center justify-center rounded-full bg-orange-50 text-orange-700 ring-1 ring-orange-200" aria-label="Kurangi <?= e($m['nama']) ?>"><?= ikon('minus', 'h-4 w-4') ?></button>
                  <span data-q class="<?= $q ? '' : 'hidden' ?> w-6 text-center font-extrabold" aria-live="polite"><?= $q ?></span>
                  <button type="button" data-d="1" class="flex h-8 w-8 sm:h-9 sm:w-9 items-center justify-center rounded-full bg-orange-500 text-white shadow-md shadow-orange-200 hover:bg-orange-600" aria-label="Tambah <?= e($m['nama']) ?>"><?= ikon('plus', 'h-5 w-5') ?></button>
                </div>
              <?php endif; ?>
            </div>
          </div>
        </article>
      <?php endforeach; ?>
    </div>
  </section>
<?php endforeach; ?>

<!-- Bar keranjang mengambang (di atas navigasi bawah pada ponsel) -->
<div id="bar" class="fixed inset-x-0 bottom-[68px] z-30 px-3 md:bottom-4 <?= $cart ? '' : 'hidden' ?>">
  <button type="button" data-drawer-target="keranjang" data-drawer-show="keranjang" data-drawer-placement="bottom" aria-controls="keranjang"
    class="mx-auto flex w-full max-w-xl items-center justify-between rounded-full bg-[#172554] py-3 pl-3 pr-5 font-extrabold text-white shadow-xl shadow-blue-950/20">
    <span class="flex items-center gap-3"><span class="relative flex h-10 w-10 items-center justify-center rounded-full bg-orange-500"><?= ikon('keranjang', 'h-5 w-5') ?><span id="bar-qty" class="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-white px-1 text-[11px] text-[#172554]"><?= array_sum($cart) ?></span></span>
      <span class="text-left leading-tight"><span class="block text-xs font-bold text-blue-200">Lihat keranjang</span><span id="bar-sub"><?= e(rupiah($subtotal)) ?></span></span></span>
    <span>Lanjut →</span>
  </button>
</div>

<!-- Laci keranjang (Flowbite drawer, dari bawah) -->
<div id="keranjang" class="fixed bottom-0 left-0 right-0 z-50 w-full translate-y-full overflow-y-auto rounded-t-[28px] bg-white p-5 pb-8 transition-transform md:mx-auto md:max-w-xl" tabindex="-1" aria-labelledby="keranjang-judul">
  <div class="mx-auto mb-3 h-1.5 w-12 rounded-full bg-gray-200" aria-hidden="true"></div>
  <div class="mb-3 flex items-center justify-between">
    <h2 id="keranjang-judul" class="text-lg font-extrabold text-[#172554]">Keranjang</h2>
    <button type="button" data-drawer-hide="keranjang" aria-controls="keranjang" class="rounded-full p-2 text-gray-500 hover:bg-gray-100" aria-label="Tutup keranjang"><?= ikon('tutup', 'h-5 w-5') ?></button>
  </div>
  <ul id="isi" class="max-h-[45vh] divide-y divide-orange-50 overflow-y-auto"></ul>
  <div class="mt-4 rounded-2xl bg-orange-50 p-3 text-sm">
    <div class="flex justify-between font-extrabold"><span>Subtotal</span><span id="d-sub"><?= e(rupiah($subtotal)) ?></span></div>
    <p class="mt-1 text-xs text-gray-600">Ongkir <?= e(rupiah($set['ongkir'])) ?> dan pajak dihitung di halaman berikutnya.</p>
  </div>
  <a href="<?= e(url('pelanggan/checkout.php')) ?>" class="btn btn-o mt-4 w-full text-base">Lanjut ke checkout</a>
</div>

<div id="toast" class="pointer-events-none fixed left-1/2 top-20 z-[60] hidden -translate-x-1/2 rounded-full bg-gray-900 px-4 py-2 text-sm font-bold text-white shadow-lg" role="status" aria-live="polite"></div>
<?php
$api = e(url('api/antar.php?op=keranjang'));
$data = json_encode(['menu' => $menuJs, 'cart' => (object)$cart], JSON_UNESCAPED_UNICODE | JSON_HEX_TAG | JSON_HEX_AMP);
pelanggan_footer(<<<JS
<script>
(function(){
  var D={$data}, csrf=document.querySelector('meta[name=csrf-token]').content;
  var rp=function(n){return 'Rp '+Number(n).toLocaleString('id-ID');};
  var esc=function(s){return String(s).replace(/[&<>"']/g,function(c){return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c];});};
  var toastT; function toast(t){var el=document.getElementById('toast');el.textContent=t;el.classList.remove('hidden');clearTimeout(toastT);toastT=setTimeout(function(){el.classList.add('hidden');},1600);}
  function ubah(id,delta){
    return fetch('{$api}',{method:'POST',credentials:'same-origin',headers:{'Content-Type':'application/json','Accept':'application/json','X-CSRF-Token':csrf},body:JSON.stringify({menu:id,delta:delta})})
      .then(function(r){return r.json();}).then(function(j){ if(!j.ok){toast(j.error||'Gagal');return;} D.cart=j.keranjang; render(j); if(delta>0) toast('Ditambahkan ke keranjang'); })
      .catch(function(){toast('Koneksi terputus, coba lagi');});
  }
  function render(j){
    document.querySelectorAll('[data-menu]').forEach(function(box){
      var q=D.cart[box.dataset.menu]||0;
      box.querySelector('[data-q]').textContent=q;
      box.querySelector('[data-q]').classList.toggle('hidden',!q);
      box.querySelector('[data-d="-1"]').classList.toggle('hidden',!q);
    });
    var qty=0,sub=0,rows='';
    Object.keys(D.cart).forEach(function(id){var m=D.menu[id];if(!m)return;var q=D.cart[id];qty+=q;sub+=m.h*q;
      rows+='<li class="flex items-center gap-3 py-3">'+(m.f?'<img src="'+esc(m.f)+'" alt="" class="h-14 w-14 rounded-2xl object-cover">':'<span class="flex h-14 w-14 items-center justify-center rounded-2xl bg-orange-50 text-2xl">'+esc(m.e)+'</span>')
        +'<span class="min-w-0 flex-1"><b class="block truncate">'+esc(m.n)+'</b><span class="text-sm text-orange-700">'+rp(m.h*q)+'</span></span>'
        +'<span class="flex items-center" data-drawer-item="'+esc(id)+'"><button type="button" data-dd="-1" class="h-8 w-8 rounded-full bg-orange-50 font-extrabold text-orange-700 ring-1 ring-orange-200" aria-label="Kurangi '+esc(m.n)+'">−</button><span class="w-7 text-center font-extrabold">'+q+'</span><button type="button" data-dd="1" class="h-8 w-8 rounded-full bg-orange-500 font-extrabold text-white" aria-label="Tambah '+esc(m.n)+'">+</button></span></li>';});
    document.getElementById('isi').innerHTML=rows||'<li class="py-6 text-center text-gray-500">Keranjang kosong.</li>';
    document.getElementById('bar').classList.toggle('hidden',!qty);
    document.getElementById('bar-qty').textContent=qty;
    document.getElementById('bar-sub').textContent=rp(sub);
    document.getElementById('d-sub').textContent=rp(sub);
  }
  document.addEventListener('click',function(ev){
    var b=ev.target.closest('[data-menu] button[data-d]'); if(b){b.disabled=true;ubah(b.closest('[data-menu]').dataset.menu,Number(b.dataset.d)).finally(function(){b.disabled=false;});return;}
    var c=ev.target.closest('[data-drawer-item] button[data-dd]'); if(c){c.disabled=true;ubah(c.closest('[data-drawer-item]').dataset.drawerItem,Number(c.dataset.dd)).finally(function(){c.disabled=false;});}
  });
  // Pencarian menu
  var cari=document.getElementById('cari');
  cari.addEventListener('input',function(){var t=cari.value.trim().toLowerCase(),ada=0;
    document.querySelectorAll('[data-sec]').forEach(function(sec){var n=0;sec.querySelectorAll('[data-item]').forEach(function(it){var ok=!t||it.dataset.nama.indexOf(t)>=0;it.classList.toggle('hidden',!ok);if(ok)n++;});sec.classList.toggle('hidden',!n);ada+=n;});
    document.getElementById('kosong').classList.toggle('hidden',!!ada);});
  // Sorot kategori yang sedang terlihat
  if('IntersectionObserver' in window){var io=new IntersectionObserver(function(es){es.forEach(function(e){if(e.isIntersecting){document.querySelectorAll('[data-chip]').forEach(function(c){c.setAttribute('aria-current',c.dataset.chip===e.target.dataset.sec?'true':'false');});var a=document.querySelector('[data-chip="'+e.target.dataset.sec+'"]');if(a){var nav=a.parentNode;nav.scrollTo({left:a.offsetLeft-nav.clientWidth/2+a.clientWidth/2,behavior:'smooth'});}}});},{rootMargin:'-45% 0px -50% 0px'});
    document.querySelectorAll('[data-sec]').forEach(function(s){io.observe(s);});}
  render();
})();
</script>
JS);
