<?php
/**
 * Tampilkan foto bukti transfer pesanan antar.
 * Boleh dilihat: staf restoran (admin, manajer, kasir) dan pelanggan pemilik pesanan. Selain itu 404.
 */
require_once dirname(__DIR__) . '/includes/functions.php';
require_once dirname(__DIR__) . '/includes/antar.php';

$id = (int)($_GET['id'] ?? 0);
$o = $id ? antar_get($id) : null;
$boleh = false;
if ($o) {
    if (!empty($_SESSION['pelanggan_id'])) {
        $boleh = (int)$o['id_pelanggan'] === (int)$_SESSION['pelanggan_id'];
    }
    if (!$boleh && isLoggedIn()) {
        $boleh = in_array(current_role(), ['admin', 'manajer', 'kasir'], true);
    }
}
$file = $o && $o['bukti_file'] ? ANTAR_BUKTI_DIR . '/' . basename((string)$o['bukti_file']) : '';
if (!$boleh || $file === '' || !is_file($file)) {
    http_response_code(404);
    header('Content-Type: text/plain; charset=utf-8');
    exit('Tidak ditemukan.');
}
session_write_close();
header('Content-Type: image/jpeg');
header('Content-Length: ' . filesize($file));
header('Cache-Control: private, max-age=300');
header('X-Content-Type-Options: nosniff');
header('Content-Disposition: inline; filename="bukti-' . preg_replace('/[^A-Za-z0-9-]/', '', $o['no']) . '.jpg"');
readfile($file);
