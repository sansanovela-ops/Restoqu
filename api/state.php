<?php
/**
 * GET api/state.php[?rev=N][&mine=id1,id2]
 * Dipakai layar (polling). Bila rev sama dengan versi server, balasan sangat kecil {changed:false}.
 * Staf login mendapat seluruh data; pengunjung hanya data publik tanpa informasi pribadi.
 */
require_once dirname(__DIR__) . '/includes/dine_api.php';

$staff = isLoggedIn() && empty($_SESSION['must_change_password']) && !empty(ROLE_ROUTES[current_role()]);
session_write_close(); // jangan menahan sesi selama query

if (!dn_is_seeded()) {
    api_out(['ok' => false, 'error' => 'Database belum dipasang. Jalankan install/install.php.'], 503);
}
$rev = dn_rev();
if (isset($_GET['rev']) && ctype_digit((string)$_GET['rev']) && (int)$_GET['rev'] === $rev) {
    api_out(['ok' => true, 'changed' => false, 'rev' => $rev, 'now' => dn_now_ms()]);
}
[$state] = dn_load_state();
if (!$staff) {
    $state = dn_public_state($state, api_mine_ids($_GET['mine'] ?? ''));
}
api_out(['ok' => true, 'changed' => true, 'rev' => $state['rev'], 'now' => dn_now_ms(), 'staff' => $staff, 'state' => $state]);
