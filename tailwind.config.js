/** @type {import('tailwindcss').Config} */
module.exports = {
    content: [
        "./index.html",          // <--- Tambahkan ini karena file utama kamu di sini
        "./uji.html",            // Tambahkan juga jika kamu pakai file uji.html
        "./public/**/*.html",    // Mencakup public/page/campaign.html dsb.
        "./src/**/*.{js,ts,jsx,tsx,css}"
    ],
    theme: {
        extend: {
            colors: {
                'warm-orange': '#f58220',
                'optimistic-yellow': '#ffb81c',
                'charity-red': '#e31e24',
                'dark-charcoal': '#333333',
                'pure-white': '#ffffff',
            },
            borderRadius: {
                'global': '12px',
            }
        },
    },
    plugins: [],
}