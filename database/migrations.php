<?php
/**
 * Daftar langkah migrasi (id => fungsi). Dijalankan berurutan oleh includes/migrator.php;
 * langkah yang sudah tercatat di schema_migrations dilewati. Jangan ubah langkah lama,
 * tambahkan langkah baru di bawah untuk perubahan skema berikutnya.
 */
return [
    '001_dasar' => function (array &$log) {
        mg_create('CREATE TABLE IF NOT EXISTS pengaturan (
            kunci VARCHAR(60) NOT NULL PRIMARY KEY,
            nilai TEXT NULL,
            kelompok VARCHAR(30) NOT NULL DEFAULT "umum"
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS user (
            id_user VARCHAR(30) NOT NULL PRIMARY KEY,
            username VARCHAR(50) NOT NULL UNIQUE,
            nama VARCHAR(80) NOT NULL DEFAULT "",
            password VARCHAR(255) NOT NULL,
            akses VARCHAR(20) NOT NULL DEFAULT "Kasir",
            aktif TINYINT(1) NOT NULL DEFAULT 1,
            must_change_password TINYINT(1) NOT NULL DEFAULT 0,
            last_login DATETIME NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS login_attempt (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            username VARCHAR(50) NOT NULL,
            ip VARCHAR(45) NOT NULL,
            sukses TINYINT(1) NOT NULL DEFAULT 0,
            waktu TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            KEY idx_user (username, waktu),
            KEY idx_ip (ip, waktu)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS audit_log (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            waktu TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            id_user VARCHAR(30) NULL,
            username VARCHAR(50) NULL,
            aksi VARCHAR(40) NOT NULL,
            tabel VARCHAR(40) NOT NULL DEFAULT "",
            ref VARCHAR(80) NOT NULL DEFAULT "",
            detail TEXT NULL,
            ip VARCHAR(45) NULL,
            KEY idx_waktu (waktu),
            KEY idx_aksi (aksi, waktu)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS dine_throttle (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            kunci VARCHAR(80) NOT NULL,
            waktu TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            KEY idx_kunci (kunci, waktu)
        ) {ENGINE}');
        $log[] = '  + tabel dasar (pengaturan, user, login_attempt, audit_log, dine_throttle)';
    },

    '002_dinein' => function (array &$log) {
        // Metadata: rev (nomor versi data, dipakai polling), counters (nomor antrian harian), cats (urutan kategori menu)
        mg_create('CREATE TABLE IF NOT EXISTS dine_meta (
            kunci VARCHAR(30) NOT NULL PRIMARY KEY,
            nilai MEDIUMTEXT NULL
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS dine_meja (
            id VARCHAR(30) NOT NULL PRIMARY KEY,
            no VARCHAR(6) NOT NULL,
            zona VARCHAR(20) NOT NULL DEFAULT "Indoor",
            kursi SMALLINT NOT NULL DEFAULT 2,
            bentuk VARCHAR(10) NOT NULL DEFAULT "square",
            pos_x DOUBLE NOT NULL DEFAULT 0,
            pos_z DOUBLE NOT NULL DEFAULT 0,
            rot DOUBLE NOT NULL DEFAULT 0,
            kotor TINYINT(1) NOT NULL DEFAULT 0,
            hold TEXT NULL,
            urut INT NOT NULL DEFAULT 0,
            UNIQUE KEY uq_no (no)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS dine_menu (
            id VARCHAR(30) NOT NULL PRIMARY KEY,
            nama VARCHAR(60) NOT NULL,
            kategori VARCHAR(30) NOT NULL DEFAULT "Lainnya",
            harga INT NOT NULL DEFAULT 0,
            emoji VARCHAR(16) NOT NULL DEFAULT "",
            deskripsi VARCHAR(120) NOT NULL DEFAULT "",
            prep SMALLINT NOT NULL DEFAULT 5,
            tersedia TINYINT(1) NOT NULL DEFAULT 1,
            urut INT NOT NULL DEFAULT 0,
            KEY idx_kat (kategori)
        ) {ENGINE}');
        // Pesanan: kolom bertipe untuk laporan SQL; kolom data (JSON) adalah salinan lengkap yang dipakai aplikasi.
        mg_create('CREATE TABLE IF NOT EXISTS dine_pesanan (
            id VARCHAR(40) NOT NULL PRIMARY KEY,
            no VARCHAR(12) NOT NULL,
            jenis VARCHAR(5) NOT NULL,
            id_meja VARCHAR(30) NULL,
            pelanggan VARCHAR(60) NOT NULL DEFAULT "",
            status VARCHAR(12) NOT NULL,
            lunas TINYINT(1) NOT NULL DEFAULT 0,
            id_bayar VARCHAR(40) NULL,
            subtotal INT NOT NULL DEFAULT 0,
            dibuat_ms BIGINT NOT NULL,
            dibuat_at DATETIME NOT NULL,
            data MEDIUMTEXT NOT NULL,
            KEY idx_status (status),
            KEY idx_dibuat (dibuat_ms),
            KEY idx_meja (id_meja)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS dine_pesanan_item (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_pesanan VARCHAR(40) NOT NULL,
            id_menu VARCHAR(30) NOT NULL,
            nama VARCHAR(60) NOT NULL,
            harga INT NOT NULL,
            qty SMALLINT NOT NULL,
            catatan VARCHAR(120) NOT NULL DEFAULT "",
            KEY idx_pesanan (id_pesanan),
            KEY idx_menu (id_menu)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS dine_bayar (
            id VARCHAR(40) NOT NULL PRIMARY KEY,
            ref VARCHAR(60) NOT NULL DEFAULT "",
            metode VARCHAR(10) NOT NULL,
            subtotal INT NOT NULL DEFAULT 0,
            diskon INT NOT NULL DEFAULT 0,
            service INT NOT NULL DEFAULT 0,
            pajak INT NOT NULL DEFAULT 0,
            pembulatan INT NOT NULL DEFAULT 0,
            total INT NOT NULL DEFAULT 0,
            oleh VARCHAR(30) NOT NULL DEFAULT "",
            waktu_ms BIGINT NOT NULL,
            waktu_at DATETIME NOT NULL,
            data MEDIUMTEXT NOT NULL,
            KEY idx_ref (ref),
            KEY idx_waktu (waktu_ms)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS dine_antrian (
            id VARCHAR(40) NOT NULL PRIMARY KEY,
            no VARCHAR(12) NOT NULL,
            nama VARCHAR(60) NOT NULL DEFAULT "",
            pax SMALLINT NOT NULL DEFAULT 1,
            status VARCHAR(12) NOT NULL,
            dibuat_ms BIGINT NOT NULL,
            data TEXT NOT NULL,
            KEY idx_status (status),
            KEY idx_dibuat (dibuat_ms)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS dine_panggilan (
            seq INT NOT NULL PRIMARY KEY,
            id VARCHAR(20) NOT NULL,
            data TEXT NOT NULL,
            waktu_ms BIGINT NOT NULL
        ) {ENGINE}');
        $log[] = '  + tabel dine-in (meja, menu, pesanan, item, bayar, antrian, panggilan)';
    },

    '003_pesan_antar' => function (array &$log) {
        // Akun pelanggan (terpisah dari akun staf di tabel user).
        mg_create('CREATE TABLE IF NOT EXISTS pelanggan (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            nama VARCHAR(80) NOT NULL,
            telepon VARCHAR(16) NOT NULL,
            email VARCHAR(120) NULL,
            password VARCHAR(255) NOT NULL,
            aktif TINYINT(1) NOT NULL DEFAULT 1,
            last_login DATETIME NULL,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            UNIQUE KEY uq_telepon (telepon),
            UNIQUE KEY uq_email (email)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS pelanggan_alamat (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_pelanggan BIGINT UNSIGNED NOT NULL,
            label VARCHAR(30) NOT NULL DEFAULT "Rumah",
            penerima VARCHAR(80) NOT NULL,
            telepon VARCHAR(16) NOT NULL,
            alamat VARCHAR(300) NOT NULL,
            patokan VARCHAR(150) NOT NULL DEFAULT "",
            lat DECIMAL(10,7) NULL,
            lng DECIMAL(10,7) NULL,
            utama TINYINT(1) NOT NULL DEFAULT 0,
            dihapus TINYINT(1) NOT NULL DEFAULT 0,
            created_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP,
            KEY idx_pelanggan (id_pelanggan),
            CONSTRAINT fk_alamat_pelanggan FOREIGN KEY (id_pelanggan) REFERENCES pelanggan(id)
        ) {ENGINE}');
        // Profil kurir: satu baris per akun staf berperan kurir.
        mg_create('CREATE TABLE IF NOT EXISTS kurir (
            id_user VARCHAR(30) NOT NULL PRIMARY KEY,
            kendaraan VARCHAR(30) NOT NULL DEFAULT "Motor",
            plat VARCHAR(15) NOT NULL DEFAULT "",
            telepon VARCHAR(16) NOT NULL DEFAULT "",
            tersedia TINYINT(1) NOT NULL DEFAULT 1,
            updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) {ENGINE}');
        // Pesanan antar. Alamat disalin (snapshot) agar riwayat tidak berubah bila alamat pelanggan diedit.
        mg_create('CREATE TABLE IF NOT EXISTS antar_pesanan (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            no VARCHAR(12) NOT NULL,
            tanggal DATE NOT NULL,
            id_pelanggan BIGINT UNSIGNED NOT NULL,
            id_alamat BIGINT UNSIGNED NULL,
            penerima VARCHAR(80) NOT NULL,
            telepon VARCHAR(16) NOT NULL,
            alamat VARCHAR(300) NOT NULL,
            patokan VARCHAR(150) NOT NULL DEFAULT "",
            lat DECIMAL(10,7) NULL,
            lng DECIMAL(10,7) NULL,
            catatan VARCHAR(300) NOT NULL DEFAULT "",
            status VARCHAR(12) NOT NULL,
            metode_bayar VARCHAR(10) NOT NULL,
            status_bayar VARCHAR(8) NOT NULL DEFAULT "belum",
            subtotal INT NOT NULL DEFAULT 0,
            pajak INT NOT NULL DEFAULT 0,
            ongkir INT NOT NULL DEFAULT 0,
            pembulatan INT NOT NULL DEFAULT 0,
            total INT NOT NULL DEFAULT 0,
            id_kurir VARCHAR(30) NULL,
            alasan VARCHAR(200) NOT NULL DEFAULT "",
            idem_key VARCHAR(64) NULL,
            dibuat_at DATETIME NOT NULL,
            diubah_at DATETIME NOT NULL,
            dibayar_at DATETIME NULL,
            selesai_at DATETIME NULL,
            UNIQUE KEY uq_no (tanggal, no),
            UNIQUE KEY uq_idem (id_pelanggan, idem_key),
            KEY idx_status (status),
            KEY idx_pelanggan (id_pelanggan, dibuat_at),
            KEY idx_kurir (id_kurir, status),
            KEY idx_dibuat (dibuat_at),
            CONSTRAINT fk_antar_pelanggan FOREIGN KEY (id_pelanggan) REFERENCES pelanggan(id)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS antar_item (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_pesanan BIGINT UNSIGNED NOT NULL,
            id_menu VARCHAR(30) NOT NULL,
            nama VARCHAR(60) NOT NULL,
            harga INT NOT NULL,
            qty SMALLINT NOT NULL,
            catatan VARCHAR(120) NOT NULL DEFAULT "",
            KEY idx_pesanan (id_pesanan),
            CONSTRAINT fk_item_antar FOREIGN KEY (id_pesanan) REFERENCES antar_pesanan(id) ON DELETE CASCADE
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS antar_log (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_pesanan BIGINT UNSIGNED NOT NULL,
            dari VARCHAR(12) NOT NULL DEFAULT "",
            ke VARCHAR(12) NOT NULL,
            oleh VARCHAR(60) NOT NULL DEFAULT "",
            catatan VARCHAR(200) NOT NULL DEFAULT "",
            waktu DATETIME NOT NULL,
            KEY idx_pesanan (id_pesanan, id)
        ) {ENGINE}');
        mg_create('CREATE TABLE IF NOT EXISTS kurir_lokasi (
            id BIGINT UNSIGNED NOT NULL AUTO_INCREMENT PRIMARY KEY,
            id_pesanan BIGINT UNSIGNED NOT NULL,
            id_kurir VARCHAR(30) NOT NULL,
            lat DECIMAL(10,7) NOT NULL,
            lng DECIMAL(10,7) NOT NULL,
            akurasi INT NULL,
            waktu DATETIME NOT NULL,
            KEY idx_pesanan (id_pesanan, id)
        ) {ENGINE}');
        $log[] = '  + tabel pesan antar (pelanggan, alamat, kurir, antar_pesanan, item, log, lokasi kurir)';
    },
    '004_foto_menu' => function (array &$log) {
        // Foto menu disimpan terpisah agar sinkronisasi menu dine-in (dine_menu) tidak menghapusnya.
        mg_create('CREATE TABLE IF NOT EXISTS menu_foto (
            id_menu VARCHAR(30) NOT NULL PRIMARY KEY,
            file VARCHAR(120) NOT NULL,
            updated_at TIMESTAMP NOT NULL DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
        ) {ENGINE}');
        $log[] = '  + tabel menu_foto';
    },
    '005_bukti_transfer' => function (array &$log) {
        mg_add_col('antar_pesanan', 'bukti_file', 'VARCHAR(80) NULL AFTER status_bayar', $log);
        mg_add_col('antar_pesanan', 'bukti_at', 'DATETIME NULL AFTER bukti_file', $log);
        mg_add_col('antar_pesanan', 'bukti_status', 'VARCHAR(10) NOT NULL DEFAULT "" AFTER bukti_at', $log);
        mg_add_col('antar_pesanan', 'bukti_catatan', 'VARCHAR(200) NOT NULL DEFAULT "" AFTER bukti_status', $log);
        // Pesan antar kini hanya tunai (COD) dan transfer rekening; pesanan QRIS lama diperlakukan sebagai transfer.
        mg_exec("UPDATE antar_pesanan SET metode_bayar = 'transfer' WHERE metode_bayar = 'qris'");
        $log[] = '  ~ metode qris lama -> transfer';
    },
];
