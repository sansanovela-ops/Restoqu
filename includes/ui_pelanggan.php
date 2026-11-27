<?php
/**
 * Kerangka halaman area pelanggan (pesan antar).
 * Ponsel: bar atas ringkas + navigasi bawah (Menu · Pesanan · Akun). Desktop: navigasi di header.
 * Komponen interaktif memakai Flowbite (assets/flowbite.min.js) di atas Tailwind.
 */
require_once __DIR__ . '/antar.php';

/** Ikon garis sederhana (24px, stroke). */
function ikon(string $nama, string $cls = 'h-6 w-6'): string
{
    $p = [
        'menu' => '<path d="M4 7h16M4 12h16M4 17h10"/>',
        'struk' => '<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
        'akun' => '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
        'masuk' => '<path d="M10 17l5-5-5-5"/><path d="M15 12H3"/><path d="M14 3h5a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-5"/>',
        'cari' => '<circle cx="11" cy="11" r="7"/><path d="M20 20l-3.5-3.5"/>',
        'keranjang' => '<path d="M3 4h2l2.4 11.2a2 2 0 0 0 2 1.6h7.7a2 2 0 0 0 2-1.5L21 8H6"/><circle cx="10" cy="20" r="1.4"/><circle cx="17" cy="20" r="1.4"/>',
        'motor' => '<circle cx="6" cy="17" r="3"/><circle cx="18" cy="17" r="3"/><path d="M9 17h6l3-7h-4M6 14l3-5h4"/>',
        'jam' => '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
        'pin' => '<path d="M12 21s-7-6.2-7-11a7 7 0 0 1 14 0c0 4.8-7 11-7 11z"/><circle cx="12" cy="10" r="2.5"/>',
        'tutup' => '<path d="M6 6l12 12M18 6L6 18"/>',
        'plus' => '<path d="M12 5v14M5 12h14"/>',
        'minus' => '<path d="M5 12h14"/>',
        'cek' => '<path d="M5 12l5 5L20 7"/>',
        'kanan' => '<path d="M9 6l6 6-6 6"/>',
        'kiri' => '<path d="M15 6l-6 6 6 6"/>',
        'telepon' => '<path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
        'dompet' => '<rect x="3" y="6" width="18" height="13" rx="2"/><path d="M3 10h18M16 15h2"/>',
        'catatan' => '<path d="M5 4h14v16H5z"/><path d="M9 8h6M9 12h6M9 16h3"/>',
        'kunci' => '<circle cx="8" cy="15" r="4"/><path d="M11 12l9-9M17 6l3 3"/>',
        'keluar' => '<path d="M14 17l5-5-5-5"/><path d="M19 12H8"/><path d="M10 3H5a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h5"/>',
    ][$nama] ?? '';
    return '<svg class="' . $cls . '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' . $p . '</svg>';
}

function pelanggan_header(string $title, string $aktif = ''): void
{
    $p = current_pelanggan();
    $set = antar_settings();
    $b = brand();
    $v = (int)@filemtime(dirname(__DIR__) . '/assets/php.css');
    $top = function (string $key, string $href, string $label) use ($aktif) {
        $on = $aktif === $key;
        return '<a href="' . e(url($href)) . '" class="rounded-full px-4 py-2 text-sm font-bold transition ' . ($on ? 'bg-orange-500 text-white' : 'text-gray-700 hover:bg-orange-50') . '"' . ($on ? ' aria-current="page"' : '') . '>' . e($label) . '</a>';
    };
    header('Cache-Control: no-store');
    ?>
<!DOCTYPE html>
<html lang="id">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1.0, viewport-fit=cover">
<meta name="theme-color" content="<?= e(brand_hex(500)) ?>">
<meta name="csrf-token" content="<?= e(csrf_token()) ?>">
<title><?= e($title) ?> - <?= e($b['nama']) ?></title>
<?= brand_favicon() ?>
<link href="https://fonts.googleapis.com/css2?family=Manrope:wght@400;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= e(url('assets/php.css')) ?>?v=<?= $v ?>">
<?= brand_css() ?>
<style>
body{font-family:'Manrope',system-ui,sans-serif;background:rgb(var(--b-50));color:#1F2937;-webkit-tap-highlight-color:transparent}
:focus-visible{outline:3px solid rgb(var(--b-600));outline-offset:2px}
.inp{width:100%;border:1px solid rgb(var(--b-200));border-radius:14px;padding:12px 14px;font-size:16px;background:#fff}
.inp:focus{border-color:rgb(var(--b-500));outline:none;box-shadow:0 0 0 3px rgb(var(--b-100))}
.btn{display:inline-flex;align-items:center;justify-content:center;gap:6px;border-radius:9999px;padding:12px 18px;font-weight:800;min-height:44px}
.btn-o{background:rgb(var(--b-500));color:#fff}.btn-o:hover{background:rgb(var(--b-600))}
.btn-g{background:#fff;color:#172554;border:1px solid #E5E7EB}.btn-g:hover{background:#F9FAFB}
.err{color:#B91C1C;font-size:14px;margin-top:4px}
.pb-safe{padding-bottom:max(10px,env(safe-area-inset-bottom))}
.no-scrollbar::-webkit-scrollbar{display:none}.no-scrollbar{scrollbar-width:none}
</style>
</head>
<body class="min-h-screen pb-36 md:pb-16">
<header id="rq-head" class="sticky top-0 z-30 bg-orange-50/90 px-3 pt-2 backdrop-blur md:pt-3">
  <div class="mx-auto flex max-w-5xl items-center gap-3 rounded-3xl bg-white px-3 py-2 shadow-[0_1px_0_rgb(var(--b-200))]">
    <a href="<?= e(url('pelanggan/index.php')) ?>" class="mr-auto flex items-center gap-2">
      <?= brand_mark('h-10 w-10 rounded-2xl text-lg') ?>
      <span class="min-w-0 leading-tight"><span class="block truncate font-extrabold text-[#172554]"><?= e($b['nama']) ?></span>
        <span class="flex items-center gap-1 text-xs font-bold <?= $set['aktif'] ? 'text-emerald-600' : 'text-gray-500' ?>"><span class="h-2 w-2 rounded-full <?= $set['aktif'] ? 'bg-emerald-500' : 'bg-gray-400' ?>"></span><?= $set['aktif'] ? 'Buka · pesan antar' : 'Tutup sementara' ?></span></span>
    </a>
    <nav class="hidden items-center gap-1 md:flex" aria-label="Navigasi pelanggan">
      <?= $top('menu', 'pelanggan/index.php', 'Menu') ?>
      <?php if ($p): ?><?= $top('pesanan', 'pelanggan/pesanan.php', 'Pesanan Saya') ?><?= $top('akun', 'pelanggan/akun.php', 'Akun') ?>
      <?php else: ?><?= $top('masuk', 'pelanggan/masuk.php', 'Masuk') ?><a href="<?= e(url('pelanggan/daftar.php')) ?>" class="rounded-full bg-[#172554] px-4 py-2 text-sm font-bold text-white">Daftar</a><?php endif; ?>
    </nav>
    <?php if ($p): ?><span class="hidden h-9 w-9 items-center justify-center rounded-full bg-orange-100 font-extrabold text-orange-700 sm:flex md:hidden" aria-hidden="true"><?= e(mb_strtoupper(mb_substr($p['nama'], 0, 1))) ?></span><?php endif; ?>
  </div>
</header>

<nav class="pb-safe fixed inset-x-0 bottom-0 z-40 border-t border-orange-100 bg-white/95 backdrop-blur md:hidden" aria-label="Navigasi bawah">
  <div class="mx-auto grid max-w-md grid-cols-3">
    <?php
    $items = [['menu', 'pelanggan/index.php', 'Menu', 'menu'], ['pesanan', 'pelanggan/pesanan.php', 'Pesanan', 'struk'],
        $p ? ['akun', 'pelanggan/akun.php', 'Akun', 'akun'] : ['masuk', 'pelanggan/masuk.php', 'Masuk', 'masuk']];
    foreach ($items as [$k, $href, $label, $ic]): $on = $aktif === $k || ($k === 'masuk' && $aktif === 'daftar'); ?>
      <a href="<?= e(url($href)) ?>" class="flex flex-col items-center gap-0.5 py-2 text-[11px] font-extrabold <?= $on ? 'text-orange-600' : 'text-gray-500' ?>"<?= $on ? ' aria-current="page"' : '' ?>>
        <span class="flex h-8 w-14 items-center justify-center rounded-full <?= $on ? 'bg-orange-100' : '' ?>"><?= ikon($ic) ?></span><?= e($label) ?></a>
    <?php endforeach; ?>
  </div>
</nav>

<main class="mx-auto max-w-5xl px-3 pt-3">
<?php display_flash_message();
}

function pelanggan_footer(string $extraJs = ''): void
{
    $b = brand();
    $wa = brand_wa_number($b['whatsapp']);
    $kontak = [];
    if ($wa) $kontak[] = ['https://wa.me/' . $wa, 'WhatsApp', 'bg-emerald-500 text-white'];
    if ($b['telepon']) $kontak[] = ['tel:' . preg_replace('/[^0-9+]/', '', $b['telepon']), 'Telepon', 'bg-white text-[#172554] ring-1 ring-gray-200'];
    if ($b['instagram']) $kontak[] = ['https://instagram.com/' . rawurlencode($b['instagram']), 'Instagram', 'bg-white text-[#172554] ring-1 ring-gray-200'];
    if ($b['website']) $kontak[] = [$b['website'], 'Situs web', 'bg-white text-[#172554] ring-1 ring-gray-200'];
    ?>
</main>
<footer class="mx-auto mt-10 max-w-5xl px-3">
  <?php if ($b['alamat'] || $b['jam_buka'] || $kontak): ?>
  <section class="rounded-3xl bg-white p-5 shadow-sm ring-1 ring-orange-50" aria-label="Tentang restoran">
    <div class="flex items-center gap-3"><?= brand_mark('h-12 w-12 rounded-2xl text-xl') ?>
      <div class="min-w-0"><p class="font-extrabold text-[#172554]"><?= e($b['nama']) ?></p><?php if ($b['tagline']): ?><p class="text-sm text-gray-500"><?= e($b['tagline']) ?></p><?php endif; ?></div></div>
    <div class="mt-4 grid gap-2 text-sm text-gray-700 sm:grid-cols-2">
      <?php if ($b['alamat']): ?><p class="flex gap-2"><?= ikon('pin', 'h-5 w-5 shrink-0 text-orange-500') ?><span><?= e($b['alamat']) ?></span></p><?php endif; ?>
      <?php if ($b['jam_buka']): ?><p class="flex gap-2"><?= ikon('jam', 'h-5 w-5 shrink-0 text-orange-500') ?><span><?= e($b['jam_buka']) ?></span></p><?php endif; ?>
    </div>
    <?php if ($kontak): ?><div class="mt-4 flex flex-wrap gap-2">
      <?php foreach ($kontak as [$href, $label, $cls]): ?><a href="<?= e($href) ?>" <?= str_starts_with($href, 'http') ? 'target="_blank" rel="noopener"' : '' ?> class="rounded-full px-4 py-2 text-sm font-bold <?= $cls ?>"><?= e($label) ?></a><?php endforeach; ?>
    </div><?php endif; ?>
  </section>
  <?php endif; ?>
  <p class="mt-4 text-center text-xs text-gray-500">© <?= date('Y') ?> <?= e($b['nama']) ?> · <a class="hover:underline" href="<?= e(url('auth/login.php')) ?>">Masuk staf</a></p>
</footer>
<script src="<?= e(url('assets/flowbite.min.js')) ?>?v=<?= (int)@filemtime(dirname(__DIR__) . '/assets/flowbite.min.js') ?>"></script>
<script>(function(){var h=document.getElementById('rq-head');function f(){document.documentElement.style.setProperty('--hh',h.offsetHeight+'px')}f();addEventListener('resize',f)})();</script>
<?= $extraJs ?>
</body></html>
<?php
}

/** Pesan error field di bawah input. */
function field_err(array $errors, string $k): string
{
    return isset($errors[$k]) ? '<p class="err" id="' . e($k) . '-err">' . e($errors[$k]) . '</p>' : '';
}

/** Badge status pesanan. */
function badge_status(string $st): string
{
    return '<span class="inline-block rounded-full px-2.5 py-1 text-xs font-extrabold ' . antar_warna($st) . '">' . e(ANTAR_STATUS[$st] ?? $st) . '</span>';
}
