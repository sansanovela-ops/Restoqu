<?php
/**
 * POST api/webhook_payment.php — penerima notifikasi payment gateway (Midtrans/Xendit/dll.).
 * NONAKTIF kecuali PAYMENT_WEBHOOK_SECRET diisi di config/local.php.
 *
 * Header : X-Webhook-Secret: <rahasia>
 * Body   : {"orderIds": ["..."], "amount": 72800, "reference": "GW-123", "method": "qris"}
 *
 * CATATAN PRODUKSI: ini kerangka. Sebelum dipakai, ganti pengecekan rahasia dengan verifikasi tanda tangan resmi
 * gateway (mis. SHA512 signature_key Midtrans) dan pastikan jumlah dibayar dicocokkan dengan tagihan (sudah: expectedTotal).
 */
require_once dirname(__DIR__) . '/includes/dine_api.php';

session_write_close();
if (!defined('PAYMENT_WEBHOOK_SECRET') || PAYMENT_WEBHOOK_SECRET === '') {
    api_out(['ok' => false], 404);
}
if (($_SERVER['REQUEST_METHOD'] ?? '') !== 'POST') {
    api_out(['ok' => false], 405);
}
if (throttled('webhook:' . client_ip(), 120, 60)) {
    api_out(['ok' => false], 429);
}
$given = (string)($_SERVER['HTTP_X_WEBHOOK_SECRET'] ?? '');
if (!hash_equals((string)PAYMENT_WEBHOOK_SECRET, $given)) {
    api_out(['ok' => false], 401);
}
$b = api_json_body();
$ids = $b['orderIds'] ?? null;
if (!is_array($ids) || !$ids) {
    api_out(['ok' => false, 'error' => 'orderIds wajib'], 400);
}
$r = dn_dispatch([
    'type' => 'ORDER_PAY', 'ids' => array_map('strval', $ids), 'method' => (string)($b['method'] ?? 'qris'),
    'expectedTotal' => (int)($b['amount'] ?? -1), 'ref' => (string)($b['reference'] ?? ''), 'by' => 'webhook',
]);
audit_log('webhook_bayar', 'dine_bayar', (string)($b['reference'] ?? ''), $r['ok'] ? 'ok' : ($r['error'] ?? 'gagal'));
api_out(['ok' => $r['ok'], 'error' => $r['ok'] ? null : $r['error']], $r['ok'] ? 200 : ($r['code'] ?? 400));
