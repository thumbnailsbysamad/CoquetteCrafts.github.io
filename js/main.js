document.addEventListener('DOMContentLoaded', () => {
    // --- Mobile Navigation Toggle ---
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle && navLinks) {
        menuToggle.addEventListener('click', () => {
            navLinks.classList.toggle('active');
            // Toggle icon from bars to times (X)
            const icon = menuToggle.querySelector('i');
            if (navLinks.classList.contains('active')) {
                icon.classList.remove('fa-bars');
                icon.classList.add('fa-times');
            } else {
                icon.classList.remove('fa-times');
                icon.classList.add('fa-bars');
            }
        });
    }

    // --- Search Overlay Toggle ---
    const searchToggle = document.querySelector('.search-toggle');
    const searchOverlay = document.querySelector('.search-overlay');
    const closeSearch = document.querySelector('.close-search');
    const searchInput = searchOverlay ? searchOverlay.querySelector('input') : null;

    if (searchToggle && searchOverlay && closeSearch) {
        searchToggle.addEventListener('click', () => {
            searchOverlay.classList.add('active');
            if (searchInput) {
                searchInput.focus(); // Focus on input when opened
            }
        });
        closeSearch.addEventListener('click', () => {
            searchOverlay.classList.remove('active');
            if (searchInput) {
                searchInput.value = ''; // Clear search input
            }
        });
        // Close search overlay when clicking outside the input area
        searchOverlay.addEventListener('click', (e) => {
            if (e.target === searchOverlay) {
                searchOverlay.classList.remove('active');
                if (searchInput) {
                    searchInput.value = '';
                }
            }
        });
        // Close with Escape key
        document.addEventListener('keydown', (e) => {
            if (e.key === 'Escape' && searchOverlay.classList.contains('active')) {
                searchOverlay.classList.remove('active');
                if (searchInput) {
                    searchInput.value = '';
                }
            }
        });
    }


    // --- Desktop Dropdown Menus (controlled purely by CSS hover, but JS fallback for accessibility) ---
    const dropdownParents = document.querySelectorAll('.has-dropdown');

    dropdownParents.forEach(parent => {
        const dropdownMenu = parent.querySelector('.dropdown-menu');
        if (!dropdownMenu) return;

        // For small screens, toggle dropdown on click
        parent.querySelector('a').addEventListener('click', (e) => {
            // Only if screen width is small (e.g., less than 768px)
            if (window.innerWidth < 768) {
                e.preventDefault(); // Prevent navigating immediately
                dropdownMenu.classList.toggle('active'); // Toggle 'active' class
            }
        });

        // Close dropdown if clicked outside on mobile (simplified)
        // This is a basic approach; for complex menus, consider full off-canvas solutions
        document.addEventListener('click', (e) => {
            if (window.innerWidth < 768 && !parent.contains(e.target)) {
                dropdownMenu.classList.remove('active');
            }
        });
    });

    // --- Simple Sticky Header (Optional) ---
    const header = document.querySelector('.main-header');
    if (header) {
        const headerHeight = header.offsetHeight;
        let lastScrollY = window.scrollY;

        window.addEventListener('scroll', () => {
            if (window.scrollY > headerHeight && window.scrollY < lastScrollY) {
                // Scrolling up and past header
                header.style.transform = 'translateY(0)'; // Show header
            } else if (window.scrollY > headerHeight && window.scrollY > lastScrollY) {
                // Scrolling down and past header
                header.style.transform = `translateY(-${headerHeight}px)`; // Hide header
            }
            lastScrollY = window.scrollY;
        });
    }

});