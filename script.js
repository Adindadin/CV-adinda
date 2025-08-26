// script.js untuk navigasi scroll-to-anchor

document.addEventListener('DOMContentLoaded', function () {
    const navLinks = document.querySelectorAll('.navbar-nav .nav-link');
    // const sections = document.querySelectorAll('header[id], section[id]'); // No longer needed

    // Fungsi showSection tidak lagi diperlukan
    // function showSection(targetId) {
    //     sections.forEach(section => {
    //         if (section.id === targetId) {
    //             section.classList.remove('hidden');
    //         } else {
    //             section.classList.add('hidden');
    //         }
    //     });
    // }

    // Sembunyikan semua section kecuali profil saat pertama kali load (tidak lagi diperlukan karena semua visible)
    // showSection('profil');

    navLinks.forEach(link => {
        link.addEventListener('click', function (event) {
            event.preventDefault(); // Mencegah default behavior link anchor
            
            const targetId = this.getAttribute('href').substring(1);
            const targetElement = document.getElementById(targetId);

            if (targetElement) {
                // Scroll smoothly to the target section
                window.scrollTo({
                    top: targetElement.offsetTop - document.querySelector('.navbar').offsetHeight, // Adjust for fixed navbar
                    behavior: 'smooth'
                });
            }

            // Update kelas 'active' pada navbar
            navLinks.forEach(nav => nav.classList.remove('active'));
            this.classList.add('active');
        });
    });

    // Set link 'Profil' sebagai active di awal
    document.querySelector('.nav-link[href="#profil"]').classList.add('active');
});