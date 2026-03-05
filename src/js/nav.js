/**
 * Advanta Properties — Inner-page Navigation Helper
 * Handles mobile hamburger toggle for all pages/*.html files.
 * Load after utils.js, before any page-specific JS.
 */
(function initNav() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    if (!hamburger || !mobileNav) return;

    function openNav() {
        mobileNav.classList.remove('hidden');
        mobileNav.classList.add('flex');
        hamburger.setAttribute('aria-expanded', 'true');
    }

    function closeNav() {
        mobileNav.classList.add('hidden');
        mobileNav.classList.remove('flex');
        hamburger.setAttribute('aria-expanded', 'false');
    }

    hamburger.addEventListener('click', () =>
        mobileNav.classList.contains('hidden') ? openNav() : closeNav()
    );

    // Close when any mobile-nav link is clicked
    mobileNav.querySelectorAll('a').forEach(a =>
        a.addEventListener('click', closeNav)
    );
})();
