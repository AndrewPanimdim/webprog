
/* ========================================
   PARALLAX ENGINE
======================================== */

document.addEventListener('DOMContentLoaded', () => {

    // Respect users who prefer reduced motion.
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        return;
    }

    let ticking = false;

    function updateParallax() {

        const viewportHeight = window.innerHeight;

        // CHANGE: Target the image, not the container.
        // Query again on every update so dynamically created
        // project images are included.
        const images = document.querySelectorAll('.parallax-image');

        images.forEach(image => {

            const container = image.parentElement;

            if (!container) return;

            // The container determines the image's scroll position.
            const rect = container.getBoundingClientRect();

            // Ignore containers outside the viewport.
            if (rect.bottom < 0 || rect.top > viewportHeight) return;

            // CHANGE: Speed is customized per image through --speed.
            const speed = parseFloat(
                getComputedStyle(image).getPropertyValue('--speed')
            ) || 0.99;

            // Distance between the container center and viewport center.
            const center = rect.top + rect.height / 2;
            const distance = viewportHeight / 2 - center;

            // CHANGE: Limit movement to 15% of the container height.
            // This prevents the image from revealing empty space.
            const maxOffset = container.clientHeight * 0.99;

            const offset = Math.max(
                -maxOffset,
                Math.min(maxOffset, distance * speed)
            );

            // Only the image moves. The container remains stationary.
            image.style.transform = `translate3d(0, ${offset}px, 0)`;

        });

        ticking = false;
    }


    // Schedule updates through requestAnimationFrame for smoother scrolling.
    function requestUpdate() {

        if (ticking) return;

        ticking = true;
        requestAnimationFrame(updateParallax);
    }


    // Update when the user scrolls or resizes the browser.
    window.addEventListener('scroll', requestUpdate, {
        passive: true
    });

    window.addEventListener('resize', requestUpdate);

    // Initial position.
    updateParallax();

});
