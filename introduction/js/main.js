
/* ========================================
   MAIN INTERACTIONS
======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // Mobile navigation
    const menuToggle = document.querySelector('#menu-toggle');
    const navLinks = document.querySelector('#nav-links');

    menuToggle?.addEventListener('click', () => {

        const isOpen = navLinks?.classList.toggle('open') ?? false;

        menuToggle.setAttribute('aria-expanded', isOpen);
    });

    // Close mobile navigation after clicking a link.
    navLinks?.querySelectorAll('a').forEach(link => {

        link.addEventListener('click', () => {

            navLinks.classList.remove('open');
            menuToggle?.setAttribute('aria-expanded', 'false');

        });

    });


    /* ========================================
       NAVIGATION INTERACTIONS
    ======================================== */

    const topnav = document.querySelector('.navbar');

    let lastScrollY = window.scrollY;
    const scrollThreshold = 5;

    window.addEventListener('scroll', () => {

        if (!topnav) return;

        const currentScrollY = window.scrollY;
        const difference = currentScrollY - lastScrollY;

        // Ignore small movements to prevent flickering.
        if (Math.abs(difference) < scrollThreshold) return;

        if (currentScrollY <= 10) {

            // Always show expanded navbar at the top.
            topnav.classList.remove('compressed');

        } else if (difference > 0) {

            // Scrolling down: compress.
            topnav.classList.add('compressed');

        } else {

            // Scrolling up: expand.
            topnav.classList.remove('compressed');

        }

        lastScrollY = currentScrollY;

    }, { passive: true });


    /* ========================================
       ACTIVE SECTION HIGHLIGHT
    ======================================== */

    const sections = document.querySelectorAll('main section[id]');
    const links = document.querySelectorAll('.nav-links a');

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (!entry.isIntersecting) return;

            links.forEach(link => {

                const isActive =
                    link.getAttribute('href') === `#${entry.target.id}`;

                link.classList.toggle('active', isActive);

            });

        });

    }, {
        // Detect sections passing through the middle of the screen.
        rootMargin: '-35% 0px -55% 0px'
    });

    sections.forEach(section => {
        sectionObserver.observe(section);
    });


    /* ========================================
       COPYRIGHT YEAR
    ======================================== */

    const year = document.querySelector('#year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    /* ========================================
       REVEAL ANIMATIONS
    ======================================== */

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add('visible');
                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.15
    });

    // Observe elements already present in the HTML.
    document.querySelectorAll('.reveal').forEach(element => {
        revealObserver.observe(element);
    });

});
