<?php
/** Keluar dari akun pelanggan (hanya mengakhiri sesi pelanggan, tidak menyentuh sesi staf). */
require_once dirname(__DIR__) . '/includes/antar.php';
pelanggan_logout();
set_flash_message('info', 'Anda sudah keluar.');
redirect('pelanggan/masuk.php');
