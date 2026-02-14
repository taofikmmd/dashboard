async function showPage(pageName) {
    const placeholder = document.getElementById('content-placeholder');
    const filePath = `../public/page/${pageName}.html`;

    try {
        const response = await fetch(filePath);

        if (!response.ok) {
            throw new Error(`File tidak ditemukan di: ${filePath}`);
        }

        const html = await response.text();
        placeholder.innerHTML = html;
        const allMenus = document.querySelectorAll('.sidebar-link');

        allMenus.forEach(menu => {
            menu.classList.remove(
                'bg-charity-red',
                'text-white',
                'rounded-r-full',
                'opacity-70'
            );

            menu.classList.add('text-dark-charcoal');
            menu.style.backgroundColor = 'rgba(255, 255, 255, 0.5)'; // Background putih dengan opacity 50%
            menu.style.opacity = '1'; // Pastikan opacity elemen 100%
        });

        const activeMenu = document.getElementById('menu-' + pageName);

        if (activeMenu) {
            activeMenu.classList.remove('opacity-70');
            activeMenu.classList.add(
                'text-white',
                'rounded-r-full'
            );

            // Gunakan warna red dengan opacity
            activeMenu.style.backgroundColor = 'rgba(220, 38, 38, 0.7)'; // Red dengan opacity 70%
            activeMenu.style.opacity = '1'; // Font tetap 100%
        }



    } catch (err) {
        console.error(err);
        placeholder.innerHTML = `
            <div class="p-10 text-center">
                <h1 class="text-red-500 font-bold">Gagal memuat halaman</h1>
                <p class="text-gray-500">${err.message}</p>
            </div>`;
    }
}

window.onload = () => showPage('dashboard');

// kode untuk membuka modal campaign (*masih salah)
const dialog = document.getElementById("dialog");
const btn = document.getElementById("btnModal");

btn.addEventListener("click", () => {
    dialog.showModal();
});