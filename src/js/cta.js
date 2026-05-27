/**
 * Advanta Properties — Shared CTA Banner Component
 *
 * Injects the site-wide CTA banner into <div id="cta-root" data-base="[prefix]">.
 * The data-base attribute resolves relative asset/link paths:
 *   - Root page (index.html)   → data-base=""
 *   - Subpages (pages/*.html)  → data-base="../"
 */
(function () {
  const root = document.getElementById('cta-root');
  if (!root) return;

  // Base prefix — '' for root, '../' for all pages/ subpages
  const b = (root.dataset.base !== undefined) ? root.dataset.base : '';

  root.outerHTML = `
    <!-- ===== CTA BANNER ===== -->
    <section class="relative py-32 overflow-hidden group">
        <!-- Background Image -->
        <div class="absolute inset-0 z-0">
            <img src="${b}assets/images/family_looking_at_new_house.webp" alt="Luxury Plots" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105">
            <div class="absolute inset-0 bg-gradient-to-r from-black/40 via-black/40 to-black/20"></div>
        </div>

        <div class="max-w-7xl mx-auto px-6 lg:px-[80px] relative z-10">
            <div class="flex flex-col md:flex-row items-center justify-between gap-12">
                <div class="max-w-2xl text-left">
                    <h2 class="font-display text-4xl md:text-5xl font-bold text-white mb-6 leading-tight">
                        Ready to Secure Your Premium Plot?
                    </h2>
                    <p class="text-white text-lg md:text-xl font-light leading-relaxed mb-0">
                        Whether you are looking for secure land investment or the perfect plot to build your legacy, our expert advisors are here to guide you every step of the way.
                    </p>

                    <div class="flex-shrink-0 my-6">
                        <a href="${b}pages/contact.html" class="group/btn relative inline-flex items-center gap-6 bg-[#2d3a4a]/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 hover:bg-[#2d3a4a] transition-all duration-300">
                            <span class="text-white font-sans font-bold tracking-widest text-xs uppercase">Get Started Today</span>
                            <div class="w-10 h-10 bg-white rounded-full flex items-center justify-center transition-transform duration-300 group-hover/btn:scale-110">
                                <img src="${b}assets/icons/social-arrow-up-right.svg" alt="" class="w-4 h-4 rotate-0 group-hover/btn:rotate-45 transition-transform duration-500 transform" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNyAxN0wxNyA3TTExIDdIMTdWMTMiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+'">
                            </div>
                        </a>
                    </div>
                </div>
            </div>
                
                
            </div>
        </div>
    </section>`;
})();
