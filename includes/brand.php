<?php
/**
 * Branding restoran: nama, slogan, logo, alamat, kontak, jam buka, warna tema.
 * Satu sumber untuk semua tampilan (pelanggan, staf, kurir, login, layar dine-in, struk).
 * Nama restoran disimpan di "dine.name" (sama dengan pengaturan layar dine-in) agar tidak dobel.
 */
require_once __DIR__ . '/db.php';

const BRAND_LOGO_DIR = __DIR__ . '/../uploads/brand';
const BRAND_LOGO_MAX_BYTES = 2 * 1024 * 1024;

/** Palet warna tema (RGB, shade 50..900). Kunci = nilai yang disimpan di brand.warna. */
const BRAND_PALET = [
    'oranye' => ['255 247 237', '255 237 213', '254 215 170', '253 186 116', '251 146 60', '249 115 22', '234 88 12', '194 65 12', '154 52 18', '124 45 18'],
    'merah' => ['254 242 242', '254 226 226', '254 202 202', '252 165 165', '248 113 113', '239 68 68', '220 38 38', '185 28 28', '153 27 27', '127 29 29'],
    'rose' => ['255 241 242', '255 228 230', '254 205 211', '253 164 175', '251 113 133', '244 63 94', '225 29 72', '190 18 60', '159 18 57', '136 19 55'],
    'hijau' => ['236 253 245', '209 250 229', '167 243 208', '110 231 183', '52 211 153', '16 185 129', '5 150 105', '4 120 87', '6 95 70', '6 78 59'],
    'teal' => ['240 253 250', '204 251 241', '153 246 228', '94 234 212', '45 212 191', '20 184 166', '13 148 136', '15 118 110', '17 94 89', '19 78 74'],
    'biru' => ['239 246 255', '219 234 254', '191 219 254', '147 197 253', '96 165 250', '59 130 246', '37 99 235', '29 78 216', '30 64 175', '30 58 138'],
    'ungu' => ['245 243 255', '237 233 254', '221 214 254', '196 181 253', '167 139 250', '139 92 246', '124 58 237', '109 40 217', '91 33 182', '76 29 149'],
    'cokelat' => ['255 251 235', '254 243 199', '253 230 138', '252 211 77', '251 191 36', '245 158 11', '217 119 6', '180 83 9', '146 64 14', '120 53 15'],
];
const BRAND_PALET_LABEL = ['oranye' => 'Oranye', 'merah' => 'Merah', 'rose' => 'Merah muda', 'hijau' => 'Hijau', 'teal' => 'Toska', 'biru' => 'Biru', 'ungu' => 'Ungu', 'cokelat' => 'Kuning kecokelatan'];

/** Kolom teks branding: kunci => [label, panjang maks, contoh]. */
const BRAND_FIELDS = [
    'tagline' => ['Slogan singkat', 80, 'Masakan rumahan, diantar hangat'],
    'alamat' => ['Alamat lengkap', 200, 'Jl. Malioboro No. 10, Yogyakarta'],
    'telepon' => ['Telepon', 30, '0274 123456'],
    'whatsapp' => ['WhatsApp', 20, '081234567890'],
    'email' => ['Email', 100, 'halo@restoran.id'],
    'instagram' => ['Instagram', 40, 'restoqu.id'],
    'website' => ['Situs web', 120, 'https://restoran.id'],
    'jam_buka' => ['Jam buka', 80, 'Setiap hari 10.00 – 22.00'],
];

function brand(): array
{
    $nama = json_decode((string)setting('dine.name', '"RESTOQU"'), true);
    $b = ['nama' => is_string($nama) && trim($nama) !== '' ? $nama : 'RESTOQU'];
    foreach (BRAND_FIELDS as $k => $_) {
        $b[$k] = (string)setting('brand.' . $k, '');
    }
    // Kompatibel dengan versi lama: alamat/telepon dulu diisi di halaman printer.
    $b['alamat'] = $b['alamat'] ?: (string)setting('printer.alamat', '');
    $b['telepon'] = $b['telepon'] ?: (string)setting('printer.telepon', '');
    $w = (string)setting('brand.warna', 'oranye');
    $b['warna'] = isset(BRAND_PALET[$w]) ? $w : 'oranye';
    $logo = (string)setting('brand.logo', '');
    $b['logo'] = $logo !== '' && is_file(BRAND_LOGO_DIR . '/' . basename($logo)) ? url('uploads/brand/' . rawurlencode(basename($logo))) : '';
    $b['inisial'] = mb_strtoupper(mb_substr($b['nama'], 0, 1)) ?: 'R';
    return $b;
}

/** Nomor WhatsApp dalam format internasional (62...) atau ''. */
function brand_wa_number(string $nomor): string
{
    $d = preg_replace('/\D/', '', $nomor);
    if ($d === '') return '';
    if (str_starts_with($d, '0')) $d = '62' . substr($d, 1);
    return preg_match('/^[1-9][0-9]{7,14}$/', $d) ? $d : '';
}

/** Warna hex shade tertentu dari tema aktif (untuk meta theme-color, favicon). */
function brand_hex(int $shade = 500): string
{
    $idx = [50 => 0, 100 => 1, 200 => 2, 300 => 3, 400 => 4, 500 => 5, 600 => 6, 700 => 7, 800 => 8, 900 => 9][$shade] ?? 5;
    $rgb = array_map('intval', explode(' ', BRAND_PALET[brand()['warna']][$idx]));
    return sprintf('#%02X%02X%02X', ...$rgb);
}

/**
 * <style> variabel CSS tema. Tailwind memetakan palet orange/green ke --b-50..--b-900,
 * layar dine-in (SPA) memakai --orange/--orange-d/--cream.
 */
function brand_css(): string
{
    $p = BRAND_PALET[brand()['warna']];
    $css = ':root{';
    foreach ([50, 100, 200, 300, 400, 500, 600, 700, 800, 900] as $i => $s) {
        $css .= '--b-' . $s . ':' . $p[$i] . ';';
    }
    $css .= '--orange:' . brand_hex(500) . ';--orange-d:' . brand_hex(600) . ';--cream:' . brand_hex(50) . ';}';
    return '<style id="rq-brand">' . $css . '</style>';
}

/** <link rel=icon>: logo bila ada, selain itu kotak warna tema dengan inisial. */
function brand_favicon(): string
{
    $b = brand();
    if ($b['logo']) {
        return '<link rel="icon" href="' . e($b['logo']) . '"><link rel="apple-touch-icon" href="' . e($b['logo']) . '">';
    }
    $svg = '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="16" fill="' . brand_hex(500) . '"/><text x="32" y="46" font-size="40" font-weight="900" text-anchor="middle" fill="white" font-family="sans-serif">' . htmlspecialchars($b['inisial'], ENT_XML1) . '</text></svg>';
    return '<link rel="icon" href="data:image/svg+xml,' . rawurlencode($svg) . '">';
}

/** Tanda logo: gambar logo atau kotak inisial. $cls = ukuran & sudut. */
function brand_mark(string $cls = 'h-10 w-10 rounded-2xl text-lg'): string
{
    $b = brand();
    if ($b['logo']) {
        return '<img src="' . e($b['logo']) . '" alt="Logo ' . e($b['nama']) . '" class="' . e($cls) . ' shrink-0 bg-white object-contain">';
    }
    return '<span class="' . e($cls) . ' flex shrink-0 items-center justify-center bg-orange-500 font-extrabold text-white shadow-md shadow-orange-200" aria-hidden="true">' . e($b['inisial']) . '</span>';
}

/** Simpan logo dari $_FILES. Diproses ulang dengan GD menjadi PNG persegi maks. 512 px (transparansi dipertahankan). */
function brand_logo_simpan(array $file): ?string
{
    if (($file['error'] ?? UPLOAD_ERR_NO_FILE) !== UPLOAD_ERR_OK) {
        return in_array($file['error'] ?? 0, [UPLOAD_ERR_INI_SIZE, UPLOAD_ERR_FORM_SIZE], true) ? 'Ukuran logo terlalu besar (maks. 2 MB).' : 'Pilih file logo terlebih dahulu.';
    }
    if (($file['size'] ?? 0) > BRAND_LOGO_MAX_BYTES) return 'Ukuran logo terlalu besar (maks. 2 MB).';
    if (!is_uploaded_file($file['tmp_name']) && PHP_SAPI !== 'cli') return 'Unggahan tidak valid.';
    $info = @getimagesize($file['tmp_name']);
    $types = [IMAGETYPE_JPEG => 'imagecreatefromjpeg', IMAGETYPE_PNG => 'imagecreatefrompng', IMAGETYPE_WEBP => 'imagecreatefromwebp'];
    if (!$info || !isset($types[$info[2]])) return 'Format logo harus PNG, JPG, atau WEBP.';
    if ($info[0] * $info[1] > 25_000_000) return 'Resolusi logo terlalu besar.';
    if (!function_exists('imagecreatetruecolor')) return 'Ekstensi PHP GD belum aktif di server.';
    $src = @$types[$info[2]]($file['tmp_name']);
    if (!$src) return 'Logo tidak bisa dibaca.';
    [$w, $h] = [$info[0], $info[1]];
    // Letakkan di tengah kanvas persegi transparan (tidak dipotong, supaya teks logo utuh).
    $side = min(512, max($w, $h));
    $scale = $side / max($w, $h);
    $tw = max(1, (int)round($w * $scale)); $th = max(1, (int)round($h * $scale));
    $dst = imagecreatetruecolor($side, $side);
    imagealphablending($dst, false);
    imagesavealpha($dst, true);
    imagefill($dst, 0, 0, imagecolorallocatealpha($dst, 0, 0, 0, 127));
    imagealphablending($dst, true);
    imagecopyresampled($dst, $src, (int)(($side - $tw) / 2), (int)(($side - $th) / 2), 0, 0, $tw, $th, $w, $h);
    if (!is_dir(BRAND_LOGO_DIR) && !@mkdir(BRAND_LOGO_DIR, 0755, true)) return 'Folder uploads/brand tidak bisa dibuat. Periksa izin folder.';
    $name = 'logo-' . bin2hex(random_bytes(4)) . '.png';
    $ok = imagepng($dst, BRAND_LOGO_DIR . '/' . $name, 7);
    imagedestroy($src); imagedestroy($dst);
    if (!$ok) return 'Gagal menyimpan logo. Periksa izin folder uploads/brand.';
    brand_logo_hapus();
    setting_set('brand.logo', $name, 'brand');
    return null;
}

function brand_logo_hapus(): void
{
    $old = (string)setting('brand.logo', '');
    if ($old !== '') @unlink(BRAND_LOGO_DIR . '/' . basename($old));
    setting_set('brand.logo', '', 'brand');
}
