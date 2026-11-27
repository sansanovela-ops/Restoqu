<?php
require_once dirname(__DIR__) . '/includes/functions.php';

// Logout lewat POST+CSRF atau GET (link biasa di menu) — dampaknya hanya mengakhiri sesi sendiri.
if (isLoggedIn()) {
    audit_log('logout', 'user', (string)current_user_id());
}
logout();
