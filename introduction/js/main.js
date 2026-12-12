
/* ========================================
   MAIN INTERACTIONS
======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // Mobile navigation
    const menuToggle = document.querySelector('#menu-toggle');
    const navLinks = document.querySelector('#nav-links');

    // CHANGE: Optional chaining prevents errors if an element is missing.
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


    // Automatically update copyright year.
    const year = document.querySelector('#year');

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // CHANGE: Reusable reveal observer.
    // Projects created later by projects.js can use their own observer.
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


    // Highlight the active navigation section.
    const sections = document.querySelectorAll('main section[id]');
    const links = document.querySelectorAll('.nav-links a');

    const sectionObserver = new IntersectionObserver((entries) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                links.forEach(link => {

                    link.classList.toggle(
                        'active',
                        link.getAttribute('href') === `#${entry.target.id}`
                    );

                });

            }

        });

    }, {
        rootMargin: '-35% 0px -55% 0px'
    });


    sections.forEach(section => {
        sectionObserver.observe(section);
    });

});
