/** Tailwind untuk halaman PHP (staf, kurir, pelanggan, installer). Dibangun ke assets/php.css oleh `npm run build`. */
const brand = () => Object.fromEntries([50, 100, 200, 300, 400, 500, 600, 700, 800, 900].map((n) => [n, `rgb(var(--b-${n}) / <alpha-value>)`]));

module.exports = {
  content: ['./pages/**/*.php', './pelanggan/**/*.php', './includes/**/*.php', './auth/**/*.php', './install/**/*.php', './node_modules/flowbite/**/*.js'],
  theme: {
    extend: {
      fontFamily: { sans: ['Manrope', 'system-ui', 'sans-serif'] },
      // Palet "green" & "orange" = warna tema dari halaman Branding (variabel CSS --b-50..--b-900, lihat includes/brand.php).
      colors: { green: brand(), orange: brand(), navy: '#172554' },
    },
  },
  plugins: [require('flowbite/plugin')],
};
