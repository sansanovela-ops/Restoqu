<?php
/**
 * Foto menu: diunggah admin/manajer, diproses ulang dengan GD (dibuang metadata & isi berbahaya),
 * disimpan sebagai JPEG maks. 900 px di uploads/menu/. Dipakai halaman pelanggan & layar lain.
 */
require_once __DIR__ . '/functions.php';

const MENU_FOTO_DIR = __DIR__ . '/../uploads/menu';
const MENU_FOTO_MAX_BYTES = 4 * 1024 * 1024;

/** Peta id_menu => URL foto (hanya yang filenya ada). */
function menu_foto_map(): array
{
    static $map = null;
    if ($map !== null) return $map;
    $map = [];
    try {
        foreach (db_all('SELECT id_menu, file, UNIX_TIMESTAMP(updated_at) v FROM menu_foto') as $r) {
            if (is_file(MENU_FOTO_DIR . '/' . $r['file'])) {
                $map[$r['id_menu']] = url('uploads/menu/' . rawurlencode($r['file'])) . '?v=' . (int)$r['v'];
            }
        }
    } catch (Throwable $e) {
        // tabel belum ada (database belum diperbarui) → tanpa foto
    }
    return $map;
}

/** Simpan foto dari $_FILES[...]. Mengembalikan null bila sukses, atau pesan error. */
function menu_foto_simpan(string $idMenu, array $file): ?string
{
    if (!db_val('SELECT COUNT(*) FROM dine_menu WHERE id = ?', [$idMenu])) return 'Menu tidak ditemukan.';
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        return ($file['error'] ?? 0) === UPLOAD_ERR_INI_SIZE || ($file['error'] ?? 0) === UPLOAD_ERR_FORM_SIZE ? 'Ukuran foto terlalu besar (maks. 4 MB).' : 'Pilih file foto terlebih dahulu.';
    }
    if (($file['size'] ?? 0) > MENU_FOTO_MAX_BYTES) return 'Ukuran foto terlalu besar (maks. 4 MB).';
    if (!is_uploaded_file($file['tmp_name']) && PHP_SAPI !== 'cli') return 'Unggahan tidak valid.';
    $info = @getimagesize($file['tmp_name']);
    $types = [IMAGETYPE_JPEG => 'imagecreatefromjpeg', IMAGETYPE_PNG => 'imagecreatefrompng', IMAGETYPE_WEBP => 'imagecreatefromwebp'];
    if (!$info || !isset($types[$info[2]])) return 'Format harus JPG, PNG, atau WEBP.';
    if ($info[0] * $info[1] > 40_000_000) return 'Resolusi foto terlalu besar.';
    if (!function_exists('imagecreatetruecolor')) return 'Ekstensi PHP GD belum aktif di server.';
    $src = @$types[$info[2]]($file['tmp_name']);
    if (!$src) return 'Foto tidak bisa dibaca.';
    // Potong tengah ke rasio 4:3 lalu kecilkan maks. 900x675
    [$w, $h] = [$info[0], $info[1]];
    $ratio = 4 / 3;
    if ($w / $h > $ratio) { $cw = (int)round($h * $ratio); $ch = $h; $sx = (int)(($w - $cw) / 2); $sy = 0; }
    else { $cw = $w; $ch = (int)round($w / $ratio); $sx = 0; $sy = (int)(($h - $ch) / 2); }
    $tw = min(900, $cw); $th = (int)round($tw / $ratio);
    $dst = imagecreatetruecolor($tw, $th);
    imagefill($dst, 0, 0, imagecolorallocate($dst, 255, 255, 255));
    imagecopyresampled($dst, $src, 0, 0, $sx, $sy, $tw, $th, $cw, $ch);
    if (!is_dir(MENU_FOTO_DIR) && !@mkdir(MENU_FOTO_DIR, 0755, true)) return 'Folder uploads/menu tidak bisa dibuat. Periksa izin folder.';
    $name = preg_replace('/[^A-Za-z0-9_-]/', '', $idMenu) . '-' . bin2hex(random_bytes(4)) . '.jpg';
    $ok = imagejpeg($dst, MENU_FOTO_DIR . '/' . $name, 82);
    imagedestroy($src); imagedestroy($dst);
    if (!$ok) return 'Gagal menyimpan foto. Periksa izin folder uploads/menu.';
    $old = db_val('SELECT file FROM menu_foto WHERE id_menu = ?', [$idMenu]);
    db_exec('INSERT INTO menu_foto (id_menu, file) VALUES (?, ?) ON DUPLICATE KEY UPDATE file = VALUES(file), updated_at = NOW()', [$idMenu, $name]);
    if ($old && $old !== $name) @unlink(MENU_FOTO_DIR . '/' . basename($old));
    return null;
}

function menu_foto_hapus(string $idMenu): void
{
    $old = db_val('SELECT file FROM menu_foto WHERE id_menu = ?', [$idMenu]);
    db_exec('DELETE FROM menu_foto WHERE id_menu = ?', [$idMenu]);
    if ($old) @unlink(MENU_FOTO_DIR . '/' . basename($old));
}
