// Search in the bar at the bottom of the page (snippets/mobile-nav.liquid) opens and closes the header search.
// It opens with the header's toggle (assets/all.js), which is hidden below 1024px, so this also closes it.
// It's closed here, as all.js marks search as closed on any click outside it without closing it, so its
// toggle would open it again. The link goes to the search page if the toggle isn't there
document.addEventListener('click', event => {
    if (!event.target.closest('.mobile-nav__link--search')) return;

    const searchToggle = document.getElementById('searchToggle');
    if (!searchToggle) return;

    event.preventDefault();

    const root = document.documentElement;

    if (root.classList.contains('offCanvasSearch')) {
        root.classList.remove('offCanvasSearch');
        if (window.juno) window.juno.searchIsRevealed = false;
        return;
    }

    searchToggle.click();
});

// The bar slides out of view at the bottom when scrolling down, once past the first 50px of the page,
// and slides back in when scrolling up. It also comes back when a link in it gets keyboard focus
const mobileNav = document.querySelector('.mobile-nav');

if (mobileNav) {
    const hideAfter = 50;
    // Ignores small scroll movements, so it doesn't flicker
    const tolerance = 5;
    let lastScrollY = window.scrollY;
    let ticking = false;

    const update = () => {
        ticking = false;
        const scrollY = window.scrollY;
        const delta = scrollY - lastScrollY;

        if (scrollY <= hideAfter) {
            mobileNav.classList.remove('mobile-nav--hidden');
        } else if (Math.abs(delta) < tolerance) {
            return;
        } else {
            mobileNav.classList.toggle('mobile-nav--hidden', delta > 0);
        }

        lastScrollY = scrollY;
    };

    window.addEventListener('scroll', () => {
        if (ticking) return;
        ticking = true;
        window.requestAnimationFrame(update);
    }, { passive: true });

    mobileNav.addEventListener('focusin', () => mobileNav.classList.remove('mobile-nav--hidden'));
}
