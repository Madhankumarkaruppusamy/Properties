/**
 * Advanta Properties — Shared Footer Component
 *
 * Injects the site-wide footer into <div id="footer-root" data-base="[prefix]">.
 * The data-base attribute resolves relative asset/link paths:
 *   - Root page (index.html)   → data-base=""
 *   - Subpages (pages/*.html)  → data-base="../"
 *
 * This script runs synchronously before main.js so that Lucide icons
 * are present in the DOM when main.js calls lucide.createIcons().
 */
(function () {
  const root = document.getElementById('footer-root');
  if (!root) return;

  // Base prefix — '' for root, '../' for all pages/ subpages
  const b = (root.dataset.base !== undefined) ? root.dataset.base : '';

  // Nav links differ by depth: subpages use filenames, root needs pages/ prefix
  const isRoot = b === '';
  const links = {
    home:     isRoot ? `${b}index.html`           : `${b}index.html`,
    props:    isRoot ? `${b}pages/properties.html` : `properties.html`,
    about:    isRoot ? `${b}pages/about.html`      : `about.html`,
    contact:  isRoot ? `${b}pages/contact.html`    : `contact.html`,
  };

  root.outerHTML = `
  <footer class="bg-primary pt-12 transition-colors duration-500 text-white">
    <div class="container-premium grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 pb-16">

      <!-- Brand -->
      <div>
        <a href="${links.home}" class="block mb-4">
          <img src="${b}assets/logo/advanta-logo.svg" alt="Advanta Properties" class="h-16 w-auto" loading="lazy" />
        </a>
        <p class="text-xs font-medium leading-loose text-white max-w-xs">Facilitating the acquisition of high-yield architectural landmarks with absolute discretion.</p>
      </div>

      <!-- QUICK LINKS -->
      <div>
        <h4 class="text-accent text-[0.6rem] font-black mb-6 uppercase tracking-[0.3em]">QUICK LINKS</h4>
        <div class="flex flex-col gap-4">
          <a href="${links.home}"    class="text-[0.65rem] font-bold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300">Home</a>
          <a href="${links.props}"   class="text-[0.65rem] font-bold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300">Properties</a>
          <a href="${links.about}"   class="text-[0.65rem] font-bold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300">About</a>
          <a href="${links.contact}" class="text-[0.65rem] font-bold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300">Contact</a>
        </div>
      </div>

      <!-- CONTACT US -->
      <div>
        <h4 class="text-accent text-[0.6rem] font-black mb-6 uppercase tracking-[0.3em]">CONTACT US</h4>
        <div class="flex flex-col gap-4">
          <p class="text-[0.65rem] font-bold uppercase tracking-widest text-white flex items-center gap-2"><i data-lucide="mail" class="w-3.5 h-3.5 flex-shrink-0"></i> advisory@advantaproperties.in</p>
          <p class="text-[0.65rem] font-bold uppercase tracking-widest text-white flex items-center gap-2"><i data-lucide="map-pin" class="w-3.5 h-3.5 flex-shrink-0"></i> Coimbatore, India</p>
          <p class="text-[0.65rem] font-bold uppercase tracking-widest text-white flex items-center gap-2"><i data-lucide="phone" class="w-3.5 h-3.5 flex-shrink-0"></i> +91 9876543210</p>
        </div>
      </div>

      <!-- Social Media -->
      <div>
        <h4 class="text-accent text-[0.6rem] font-black mb-6 uppercase tracking-[0.3em]">Social Media</h4>
        <div class="flex gap-4 items-center">
          <a href="#" aria-label="Instagram" class="hover:opacity-80 hover:-translate-y-1 transition-all duration-300">
            <img src="${b}assets/icons/social-instagram.svg" alt="Instagram" class="w-10 h-10" loading="lazy" />
          </a>
          <a href="#" aria-label="Facebook" class="hover:opacity-80 hover:-translate-y-1 transition-all duration-300">
            <img src="${b}assets/icons/social-facebook.svg" alt="Facebook" class="w-10 h-10" loading="lazy" />
          </a>
          <a href="#" aria-label="LinkedIn" class="hover:opacity-80 hover:-translate-y-1 transition-all duration-300">
            <img src="${b}assets/icons/social-linkedin.svg" alt="LinkedIn" class="w-10 h-10" loading="lazy" />
          </a>
          <a href="#" aria-label="YouTube" class="hover:opacity-80 hover:-translate-y-1 transition-all duration-300">
            <img src="${b}assets/icons/social-youtube.svg" alt="YouTube" class="w-10 h-10" loading="lazy" />
          </a>
        </div>
      </div>

    </div>

    <!-- Watermark -->
    <div class="container-premium">
      <div class="mb-12">
        <img src="${b}assets/logo/advanta-name-footer.svg" alt="Advanta Properties" class="w-full" loading="lazy" />
      </div>

      <!-- Copyright bar -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-8 py-6 border-t border-white">
        <p class="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white">© 2026 Advanta Properties. All rights reserved.</p>
        <div class="flex items-center gap-10">
          <a href="#" class="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white hover:text-accent transition-colors">Privacy Policy</a>
          <a href="#" class="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white hover:text-accent transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>`;
})();
