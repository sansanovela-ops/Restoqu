<?php
/**
 * API pesan antar (JSON).
 *  GET  ?op=rev                 nomor versi data (dipakai halaman untuk memuat ulang otomatis)
 *  GET  ?op=status&id=N         status ringkas sebuah pesanan (hanya pihak yang berhak)
 *  GET  ?op=lacak&id=N&setelah=K live tracking: titik GPS kurir baru, tujuan, restoran, jarak & perkiraan tiba
 *  GET  ?op=lacak_semua         semua pengantaran aktif (staf restoran)
 *  POST op=keranjang            {menu, delta}  ubah keranjang sesi (boleh tanpa login)
 *  POST op=lokasi               {id, lat, lng, akurasi}  kurir mengirim posisi GPS
 *  POST op=tersedia             {tersedia: 0|1}  kurir mengubah status siap menerima tugas
 * Semua POST wajib header X-CSRF-Token.
 */
require_once dirname(__DIR__) . '/includes/antar.php';
require_once dirname(__DIR__) . '/includes/dine_api.php';

$op = (string)($_GET['op'] ?? '');
$method = $_SERVER['REQUEST_METHOD'] ?? 'GET';
$aktor = antar_aktor_saat_ini();

if ($method === 'GET') {
    session_write_close();
    if ($op === 'rev') {
        if (!$aktor) {
            api_out(['ok' => false, 'error' => 'Perlu login.'], 401);
        }
        api_out(['ok' => true, 'rev' => antar_rev()]);
    }
    if ($op === 'status') {
        if (!$aktor) {
            api_out(['ok' => false, 'error' => 'Perlu login.'], 401);
        }
        $o = antar_get((int)($_GET['id'] ?? 0));
        if (!$o || !antar_boleh_lihat($o, $aktor)) {
            api_out(['ok' => false, 'error' => 'Pesanan tidak ditemukan.'], 404);
        }
        $loc = antar_lokasi_terakhir((int)$o['id']);
        api_out(['ok' => true, 'pesanan' => [
            'id' => (int)$o['id'], 'no' => $o['no'], 'status' => $o['status'], 'label' => ANTAR_STATUS[$o['status']] ?? $o['status'],
            'status_bayar' => $o['status_bayar'], 'total' => (int)$o['total'], 'kurir' => $o['nama_kurir'] ?: $o['user_kurir'],
            'lokasi_kurir' => $loc && in_array($o['status'], ['diambil', 'diantar'], true) ? ['lat' => (float)$loc['lat'], 'lng' => (float)$loc['lng'], 'waktu' => $loc['waktu']] : null,
        ]]);
    }
    if ($op === 'lacak') {
        if (!$aktor) {
            api_out(['ok' => false, 'error' => 'Perlu login.'], 401);
        }
        $o = antar_get((int)($_GET['id'] ?? 0));
        if (!$o || !antar_boleh_lihat($o, $aktor)) {
            api_out(['ok' => false, 'error' => 'Pesanan tidak ditemukan.'], 404);
        }
        api_out(antar_lacak($o, (int)($_GET['setelah'] ?? 0)));
    }
    if ($op === 'lacak_semua') {
        if (!$aktor || $aktor['tipe'] !== 'staf' || !in_array($aktor['role'], ANTAR_STAF_RESTO, true)) {
            api_out(['ok' => false, 'error' => 'Hanya untuk staf restoran.'], 403);
        }
        $set = antar_settings();
        $list = [];
        foreach (db_all("SELECT a.id, a.no, a.status, a.penerima, a.lat, a.lng, COALESCE(u.nama, u.username) kurir FROM antar_pesanan a
                          LEFT JOIN user u ON u.id_user = a.id_kurir WHERE a.status IN ('diambil','diantar') ORDER BY a.id") as $o) {
            $loc = antar_lokasi_terakhir((int)$o['id']);
            $list[] = ['id' => (int)$o['id'], 'no' => $o['no'], 'status' => $o['status'], 'label' => ANTAR_STATUS[$o['status']], 'penerima' => $o['penerima'], 'kurir' => (string)$o['kurir'],
                'tujuan' => $o['lat'] !== null ? ['lat' => (float)$o['lat'], 'lng' => (float)$o['lng']] : null,
                'lokasi' => $loc ? ['lat' => (float)$loc['lat'], 'lng' => (float)$loc['lng'], 'waktu' => $loc['waktu']] : null];
        }
        api_out(['ok' => true, 'pengantaran' => $list, 'resto' => $set['resto_lat'] !== null ? ['lat' => $set['resto_lat'], 'lng' => $set['resto_lng']] : null]);
    }
    api_out(['ok' => false, 'error' => 'Operasi tidak dikenal.'], 400);
}

if ($method !== 'POST') {
    api_out(['ok' => false, 'error' => 'Metode tidak diizinkan.'], 405);
}
if (!validate_csrf_token()) {
    unset($_SESSION['flash_message']);
    api_out(['ok' => false, 'error' => 'Sesi tidak valid. Muat ulang halaman.'], 419);
}
$body = api_json_body(8192);

if ($op === 'keranjang') {
    if (throttled('cart:' . client_ip(), 120, 60)) {
        api_out(['ok' => false, 'error' => 'Terlalu banyak permintaan.'], 429);
    }
    $menu = (string)($body['menu'] ?? '');
    $delta = (int)($body['delta'] ?? 0);
    $cart = is_array($_SESSION['keranjang'] ?? null) ? $_SESSION['keranjang'] : [];
    if ($menu !== '' && strlen($menu) <= 30 && $delta !== 0) {
        if ($delta > 0 && !db_val('SELECT COUNT(*) FROM dine_menu WHERE id = ? AND tersedia = 1', [$menu])) {
            api_out(['ok' => false, 'error' => 'Menu sedang habis.'], 409);
        }
        $q = max(0, min(50, (int)($cart[$menu] ?? 0) + $delta));
        if ($q === 0) {
            unset($cart[$menu]);
        } else {
            $cart[$menu] = $q;
        }
        if (count($cart) > 30) {
            api_out(['ok' => false, 'error' => 'Keranjang penuh.'], 409);
        }
    } elseif (!empty($body['kosongkan'])) {
        $cart = [];
    }
    $_SESSION['keranjang'] = $cart;
    $sum = ['qty' => array_sum($cart), 'subtotal' => 0];
    if ($cart) {
        $ph = implode(',', array_fill(0, count($cart), '?'));
        foreach (db_all("SELECT id, harga FROM dine_menu WHERE id IN ($ph)", array_keys($cart)) as $m) {
            $sum['subtotal'] += (int)$m['harga'] * $cart[$m['id']];
        }
    }
    api_out(['ok' => true, 'keranjang' => $cart] + $sum);
}

if (!$aktor || $aktor['tipe'] !== 'staf' || $aktor['role'] !== 'kurir') {
    api_out(['ok' => false, 'error' => 'Hanya untuk kurir.'], 403);
}
session_write_close();

if ($op === 'lokasi') {
    if (throttled('gps:' . $aktor['id'], 30, 60)) {
        api_out(['ok' => false, 'error' => 'Terlalu sering.'], 429);
    }
    $r = antar_simpan_lokasi((int)($body['id'] ?? 0), $aktor, $body['lat'] ?? null, $body['lng'] ?? null, $body['akurasi'] ?? null);
    api_out($r['ok'] ? ['ok' => true] : ['ok' => false, 'error' => $r['error']], $r['ok'] ? 200 : $r['code']);
}
if ($op === 'tersedia') {
    kurir_set_tersedia($aktor['id'], !empty($body['tersedia']));
    api_out(['ok' => true]);
}
api_out(['ok' => false, 'error' => 'Operasi tidak dikenal.'], 400);
