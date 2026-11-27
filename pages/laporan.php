<?php
/** Laporan penjualan dari database (rentang tanggal bebas, termasuk data yang sudah tidak dikirim ke layar). */
require_once dirname(__DIR__) . '/includes/ui.php';
require_once dirname(__DIR__) . '/includes/dine_core.php';
require_once dirname(__DIR__) . '/includes/antar.php';
requireRole(['admin', 'manajer']);

$today = date('Y-m-d');
$dari = valid_date($_GET['dari'] ?? '') ? $_GET['dari'] : $today;
$sampai = valid_date($_GET['sampai'] ?? '') ? $_GET['sampai'] : $today;
if ($sampai < $dari) { [$dari, $sampai] = [$sampai, $dari]; }
if ((strtotime($sampai) - strtotime($dari)) > 366 * 86400) { $dari = date('Y-m-d', strtotime($sampai . ' -366 days')); }
$d1 = $dari . ' 00:00:00';
$d2 = $sampai . ' 23:59:59';

// Pembayaran dalam rentang; pembayaran yang seluruh pesanannya dibatalkan dianggap refund (tidak masuk penjualan).
$bayar = db_all('SELECT b.id, b.metode, b.subtotal, b.diskon, b.service, b.pajak, b.pembulatan, b.total, b.waktu_at,
                        (SELECT COUNT(*) FROM dine_pesanan p WHERE p.id_bayar = b.id) AS n_pesanan,
                        (SELECT COUNT(*) FROM dine_pesanan p WHERE p.id_bayar = b.id AND p.status = "cancelled") AS n_batal
                   FROM dine_bayar b WHERE b.waktu_at BETWEEN ? AND ? ORDER BY b.waktu_ms', [$d1, $d2]);
$sum = ['trx' => 0, 'subtotal' => 0, 'diskon' => 0, 'service' => 0, 'pajak' => 0, 'total' => 0, 'refund' => 0, 'refund_n' => 0];
$metode = [];
$harian = [];
$jam = array_fill(0, 24, 0);
foreach ($bayar as $b) {
    if ((int)$b['n_pesanan'] > 0 && (int)$b['n_pesanan'] === (int)$b['n_batal']) {
        $sum['refund'] += (int)$b['total'];
        $sum['refund_n']++;
        continue;
    }
    $sum['trx']++;
    foreach (['subtotal', 'diskon', 'service', 'pajak', 'total'] as $k) $sum[$k] += (int)$b[$k];
    $metode[$b['metode']] = ($metode[$b['metode']] ?? 0) + (int)$b['total'];
    $day = substr($b['waktu_at'], 0, 10);
    $harian[$day] = ($harian[$day] ?? ['trx' => 0, 'total' => 0]);
    $harian[$day]['trx']++;
    $harian[$day]['total'] += (int)$b['total'];
    $jam[(int)substr($b['waktu_at'], 11, 2)] += (int)$b['total'];
}
$jenis = db_all('SELECT jenis, COUNT(*) n FROM dine_pesanan WHERE dibuat_at BETWEEN ? AND ? AND status <> "cancelled" GROUP BY jenis', [$d1, $d2]);
$batal = (int)db_val('SELECT COUNT(*) FROM dine_pesanan WHERE dibuat_at BETWEEN ? AND ? AND status = "cancelled"', [$d1, $d2]);
$menu = db_all('SELECT i.nama, SUM(i.qty) qty, SUM(i.qty * i.harga) omzet
                  FROM dine_pesanan_item i JOIN dine_pesanan p ON p.id = i.id_pesanan
                 WHERE p.dibuat_at BETWEEN ? AND ? AND p.status <> "cancelled"
                 GROUP BY i.id_menu, i.nama ORDER BY qty DESC, omzet DESC LIMIT 15', [$d1, $d2]);

if (($_GET['export'] ?? '') === 'csv') {
    $safe = function ($v) { // cegah formula injection di Excel/Sheets
        $v = (string)$v;
        return ($v !== '' && strpbrk($v[0], "=+-@\t\r") !== false) ? "'" . $v : $v;
    };
    header('Content-Type: text/csv; charset=utf-8');
    header('Content-Disposition: attachment; filename="penjualan_' . $dari . '_' . $sampai . '.csv"');
    $out = fopen('php://output', 'w');
    fwrite($out, "\xEF\xBB\xBF");
    fputcsv($out, ['Waktu', 'Metode', 'Subtotal', 'Diskon', 'Service', 'Pajak', 'Pembulatan', 'Total', 'Status'], ';');
    foreach ($bayar as $b) {
        $refund = (int)$b['n_pesanan'] > 0 && (int)$b['n_pesanan'] === (int)$b['n_batal'];
        fputcsv($out, [$b['waktu_at'], $safe(DN_PAY_METHODS[$b['metode']] ?? $b['metode']), $b['subtotal'], $b['diskon'], $b['service'], $b['pajak'], $b['pembulatan'], $b['total'], $refund ? 'Refund' : 'Sah'], ';');
    }
    fputcsv($out, [], ';');
    fputcsv($out, ['Menu', 'Terjual', 'Omzet'], ';');
    foreach ($menu as $m) fputcsv($out, [$safe($m['nama']), $m['qty'], $m['omzet']], ';');
    fclose($out);
    audit_log('ekspor_laporan', 'dine_bayar', "$dari..$sampai");
    exit;
}

// Pesan antar: dihitung saat lunas (dibayar_at), kecuali pesanan batal/ditolak.
$antar = db_one("SELECT COUNT(*) n, COALESCE(SUM(subtotal),0) subtotal, COALESCE(SUM(pajak),0) pajak, COALESCE(SUM(ongkir),0) ongkir, COALESCE(SUM(total),0) total
                   FROM antar_pesanan WHERE status_bayar = 'lunas' AND status NOT IN ('batal','ditolak') AND dibayar_at BETWEEN ? AND ?", [$d1, $d2]);
$antarMetode = db_all("SELECT metode_bayar, COUNT(*) n, SUM(total) total FROM antar_pesanan
                        WHERE status_bayar = 'lunas' AND status NOT IN ('batal','ditolak') AND dibayar_at BETWEEN ? AND ? GROUP BY metode_bayar", [$d1, $d2]);
$antarStatus = db_all('SELECT status, COUNT(*) n FROM antar_pesanan WHERE dibuat_at BETWEEN ? AND ? GROUP BY status', [$d1, $d2]);
$antarKurir = db_all("SELECT COALESCE(u.nama, u.username, '-') kurir, COUNT(*) n, SUM(a.total) total FROM antar_pesanan a LEFT JOIN user u ON u.id_user = a.id_kurir
                       WHERE a.status IN ('terkirim','selesai') AND a.diubah_at BETWEEN ? AND ? GROUP BY a.id_kurir, u.nama, u.username ORDER BY n DESC", [$d1, $d2]);

page_header('Laporan Penjualan');
$avg = $sum['trx'] ? intdiv($sum['total'], $sum['trx']) : 0;
$maxJam = max($jam) ?: 1;
$card = fn($l, $v, $s = '') => '<div class="rounded-3xl bg-white p-5 shadow-sm"><div class="text-xs font-bold uppercase text-gray-500">' . e($l) . '</div><div class="mt-1 text-2xl font-extrabold text-[#172554]">' . e($v) . '</div><div class="text-xs text-gray-500">' . e($s) . '</div></div>';
?>
<div class="no-print mb-5 flex flex-wrap items-end justify-between gap-3">
  <div><h1 class="text-2xl font-extrabold text-[#172554]">Laporan Penjualan</h1><p class="text-xs text-gray-500">Ringkasan atas: dine-in & bawa pulang. Pesan antar di bagian bawah.</p><p class="text-sm text-gray-500"><?= e(date('d/m/Y', strtotime($dari))) ?> – <?= e(date('d/m/Y', strtotime($sampai))) ?></p></div>
  <form class="flex flex-wrap items-end gap-2">
    <label class="text-xs font-bold text-gray-500">Dari<input type="date" name="dari" value="<?= e($dari) ?>" class="mt-1 block rounded-2xl border border-gray-200 px-3 py-2 text-sm"></label>
    <label class="text-xs font-bold text-gray-500">Sampai<input type="date" name="sampai" value="<?= e($sampai) ?>" class="mt-1 block rounded-2xl border border-gray-200 px-3 py-2 text-sm"></label>
    <button class="rounded-full bg-green-600 px-5 py-2.5 text-sm font-bold text-white">Tampilkan</button>
    <a class="rounded-full bg-white px-5 py-2.5 text-sm font-bold shadow-sm" href="?dari=<?= e($dari) ?>&sampai=<?= e($sampai) ?>&export=csv">⬇ CSV</a>
    <button type="button" onclick="print()" class="rounded-full bg-white px-5 py-2.5 text-sm font-bold shadow-sm">🖨 Cetak</button>
  </form>
</div>
<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  <?= $card('Penjualan', rupiah($sum['total']), $sum['trx'] . ' transaksi') ?>
  <?= $card('Rata-rata / transaksi', rupiah($avg)) ?>
  <?= $card('Pajak + service', rupiah($sum['pajak'] + $sum['service']), 'PB1 ' . rupiah($sum['pajak']) . ' · service ' . rupiah($sum['service'])) ?>
  <?= $card('Diskon diberikan', rupiah($sum['diskon']), $batal . ' pesanan batal · refund ' . rupiah($sum['refund']) . ' (' . $sum['refund_n'] . ')') ?>
</div>
<div class="mt-5 grid gap-5 lg:grid-cols-3">
  <div class="rounded-3xl bg-white p-5 shadow-sm">
    <h2 class="mb-3 font-extrabold text-[#172554]">Metode pembayaran</h2>
    <?php foreach ($metode as $k => $v): $pct = $sum['total'] ? round($v * 100 / $sum['total']) : 0; ?>
      <div class="mb-3"><div class="flex justify-between text-sm"><span><?= e(DN_PAY_METHODS[$k] ?? $k) ?></span><b><?= e(rupiah($v)) ?></b></div><div class="mt-1 h-2 rounded-full bg-gray-100"><div class="h-2 rounded-full bg-green-500" style="width:<?= $pct ?>%"></div></div></div>
    <?php endforeach; if (!$metode): ?><p class="text-sm text-gray-500">Belum ada transaksi.</p><?php endif; ?>
    <h2 class="mb-2 mt-5 font-extrabold text-[#172554]">Jenis pesanan</h2>
    <?php foreach ($jenis as $j): ?><div class="flex justify-between text-sm"><span><?= $j['jenis'] === 'dine' ? 'Makan di tempat' : 'Bawa pulang' ?></span><b><?= (int)$j['n'] ?></b></div><?php endforeach; ?>
  </div>
  <div class="rounded-3xl bg-white p-5 shadow-sm">
    <h2 class="mb-3 font-extrabold text-[#172554]">Penjualan per jam</h2>
    <div class="flex h-40 items-end gap-1">
      <?php for ($h = 0; $h < 24; $h++): ?><div class="flex-1 rounded-t bg-green-400" title="<?= sprintf('%02d:00', $h) ?> — <?= e(rupiah($jam[$h])) ?>" style="height:<?= max(2, round($jam[$h] * 100 / $maxJam)) ?>%"></div><?php endfor; ?>
    </div>
    <div class="mt-1 flex justify-between text-[10px] text-gray-400"><span>00</span><span>06</span><span>12</span><span>18</span><span>23</span></div>
  </div>
  <div class="rounded-3xl bg-white p-5 shadow-sm">
    <h2 class="mb-3 font-extrabold text-[#172554]">Menu terlaris</h2>
    <ol class="space-y-1.5 text-sm">
      <?php foreach ($menu as $i => $m): ?><li class="flex justify-between gap-2"><span class="truncate"><?= $i + 1 ?>. <?= e($m['nama']) ?></span><b class="whitespace-nowrap"><?= (int)$m['qty'] ?>×</b></li><?php endforeach; ?>
      <?php if (!$menu): ?><li class="text-gray-500">Belum ada data.</li><?php endif; ?>
    </ol>
  </div>
</div>
<h2 class="mb-3 mt-8 text-xl font-extrabold text-[#172554]">🛵 Pesan Antar</h2>
<div class="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
  <?= $card('Penjualan antar (lunas)', rupiah($antar['total']), (int)$antar['n'] . ' pesanan') ?>
  <?= $card('Subtotal makanan', rupiah($antar['subtotal'])) ?>
  <?= $card('Pajak', rupiah($antar['pajak'])) ?>
  <?= $card('Ongkos kirim', rupiah($antar['ongkir'])) ?>
</div>
<div class="mt-5 grid gap-5 lg:grid-cols-3">
  <div class="rounded-3xl bg-white p-5 shadow-sm"><h3 class="mb-2 font-extrabold text-[#172554]">Metode bayar</h3>
    <?php foreach ($antarMetode as $m): ?><div class="flex justify-between text-sm"><span><?= e(ANTAR_METODE[$m['metode_bayar']] ?? $m['metode_bayar']) ?> (<?= (int)$m['n'] ?>)</span><b><?= e(rupiah($m['total'])) ?></b></div><?php endforeach; ?>
    <?php if (!$antarMetode): ?><p class="text-sm text-gray-500">Belum ada.</p><?php endif; ?></div>
  <div class="rounded-3xl bg-white p-5 shadow-sm"><h3 class="mb-2 font-extrabold text-[#172554]">Status pesanan (dibuat di rentang ini)</h3>
    <?php foreach ($antarStatus as $m): ?><div class="flex justify-between text-sm"><span><?= e(ANTAR_STATUS[$m['status']] ?? $m['status']) ?></span><b><?= (int)$m['n'] ?></b></div><?php endforeach; ?>
    <?php if (!$antarStatus): ?><p class="text-sm text-gray-500">Belum ada.</p><?php endif; ?></div>
  <div class="rounded-3xl bg-white p-5 shadow-sm"><h3 class="mb-2 font-extrabold text-[#172554]">Kinerja kurir</h3>
    <?php foreach ($antarKurir as $m): ?><div class="flex justify-between text-sm"><span><?= e($m['kurir']) ?></span><b><?= (int)$m['n'] ?> antar</b></div><?php endforeach; ?>
    <?php if (!$antarKurir): ?><p class="text-sm text-gray-500">Belum ada.</p><?php endif; ?></div>
</div>
<?php if (count($harian) > 1): ?>
<div class="mt-5 overflow-x-auto rounded-3xl bg-white p-2 shadow-sm">
  <table class="w-full text-sm"><thead><tr class="text-left text-xs uppercase text-gray-500"><th class="px-3 py-3">Tanggal</th><th class="px-3 text-right">Transaksi</th><th class="px-3 text-right">Penjualan</th></tr></thead><tbody class="divide-y divide-gray-100">
  <?php foreach ($harian as $d => $v): ?><tr><td class="px-3 py-2"><?= e(date('d/m/Y', strtotime($d))) ?></td><td class="px-3 text-right"><?= $v['trx'] ?></td><td class="px-3 text-right font-bold"><?= e(rupiah($v['total'])) ?></td></tr><?php endforeach; ?>
  </tbody></table>
</div>
<?php endif; ?>
<?php page_footer();
