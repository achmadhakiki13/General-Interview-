document.addEventListener('DOMContentLoaded', function () {
    // Ambil elemen-elemen yang diperlukan dari HTML
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');
    const closeMenuBtn = document.getElementById('close-menu-btn');
    const hamburgerIcon = hamburgerBtn.querySelector('.hamburger-icon');
    const mobileMenuLinks = mobileMenu.querySelectorAll('.mobile-menu-link');

    // Fungsi untuk membuka dan menutup menu
    const toggleMobileMenu = () => {
        const isActive = mobileMenu.classList.toggle('is-active');
        hamburgerIcon.classList.toggle('open', isActive);
        // Mencegah body di-scroll saat menu terbuka
        document.body.style.overflow = isActive ? 'hidden' : '';
    };

    // Tambahkan event listener ke tombol hamburger dan tombol close
    hamburgerBtn.addEventListener('click', toggleMobileMenu);
    closeMenuBtn.addEventListener('click', toggleMobileMenu);

    // Tambahkan event listener agar menu tertutup saat link di dalamnya diklik
    mobileMenuLinks.forEach(link => {
        link.addEventListener('click', () => {
            if (mobileMenu.classList.contains('is-active')) {
                toggleMobileMenu();
            }
        });
    });
});