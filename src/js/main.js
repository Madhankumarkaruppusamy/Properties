/**
 * Advanta Properties — Main JS (Master Portfolio)
 * Orchestrates: Kinetic Bloom, Scroll Reveals, Dynamic Listings, and Premium Interactions.
 */

/* =============================================
   MASTER ANIMATOR CLASS
   ============================================= */
class MasterAnimator {
  constructor() {
    this.hasBloomRun = false;
    this.observerOptions = {
      root: null,
      threshold: 0.15,
      rootMargin: '0px 0px -50px 0px'
    };
    this.init();
  }

  init() {
    // Initial Bloom Sequence (on load)
    window.addEventListener('load', () => {
      setTimeout(() => this.bloom(), 300);
    });

    // Scroll Observer for sections and cards
    this.scrollObserver = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          this.reveal(entry.target);
          this.scrollObserver.unobserve(entry.target);
        }
      });
    }, this.observerOptions);

    this.refreshObservers();
  }

  refreshObservers() {
    document.querySelectorAll('[data-animate-scroll]').forEach(el => {
      // Don't observe stagger-grids that are currently empty (waiting for dynamic content)
      if (el.dataset.animateScroll === 'stagger-cards' && el.children.length === 0) return;
      
      this.scrollObserver.observe(el);
    });
  }

  bloom() {
    if (this.hasBloomRun || !window.anime) return;
    this.hasBloomRun = true;

    const timeline = anime.timeline({
      easing: 'easeOutQuart'
    });

    timeline
      .add({
        targets: '#main-nav [data-animate]',
        opacity: [0, 1],
        translateX: [-20, 0],
        translateY: [-10, 0],
        delay: anime.stagger(100),
        duration: 800
      })
      .add({
        targets: '#hero [data-animate="hero-title"]',
        opacity: [0, 1],
        translateY: [40, 0],
        duration: 1000
      }, '-=400')
      .add({
        targets: '#hero [data-animate="hero-subtitle"]',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800
      }, '-=700')
      .add({
        targets: '#hero [data-animate="hero-buttons"]',
        opacity: [0, 1],
        translateY: [20, 0],
        duration: 800
      }, '-=600');
  }

  reveal(element) {
    if (!window.anime || element.classList.contains('is-revealed')) return;
    const type = element.dataset.animateScroll;
    element.classList.add('is-revealed');

    if (type === 'fade-up') {
      anime({
        targets: element,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 1000,
        easing: 'easeOutQuart',
        begin: () => { element.style.willChange = 'opacity, transform'; },
        complete: () => { element.style.willChange = 'auto'; }
      });
    } else if (type === 'stagger-cards') {
      const cards = element.querySelectorAll('.prop-card, .stat-card, .value-card');
      // Immediate force-set to prevent any FOUC before animation starts
      anime.set(cards, { opacity: 0, translateY: 50, scale: 0.95 });
      
      anime({
        targets: cards,
        opacity: [0, 1],
        translateY: [50, 0],
        scale: [0.95, 1],
        delay: anime.stagger(80), // faster stagger for responsiveness
        duration: 800, // snappier duration
        easing: 'easeOutQuart',
        begin: () => {
          cards.forEach(c => {
            c.style.willChange = 'opacity, transform';
            c.style.backfaceVisibility = 'hidden';
            c.style.transformStyle = 'preserve-3d';
            c.classList.remove('opacity-0');
          });
        },
        complete: () => {
          cards.forEach(c => {
            c.style.willChange = 'auto';
          });
        }
      });
    }
  }
}

/* =============================================
   UI CONTROLLER
   ============================================= */
const UI = {
  SCROLL_THRESHOLD: 50,
  
  init() {
    this.initNavbar();
    this.initCounters();
    this.initMobileMenu();
    this.renderInitialContent();
    window.masterAnimator = new MasterAnimator();
    
    // Auto-init Lucide icons
    if (window.lucide) {
      window.lucide.createIcons();
    }
  },

  initNavbar() {
    const nav = document.getElementById('main-nav');
    if (!nav) return;

    window.addEventListener('scroll', debounce(() => {
      nav.classList.toggle('scrolled', window.scrollY > this.SCROLL_THRESHOLD);
    }, 20));
  },

  initMobileMenu() {
    const hamburger = document.getElementById('hamburger');
    const mobileNav = document.getElementById('mobile-nav');
    const closeBtn = document.getElementById('close-mobile-nav');

    const toggle = (open) => {
      if (open) {
        mobileNav.classList.remove('hidden');
        setTimeout(() => mobileNav.classList.replace('scale-y-0', 'scale-y-100'), 10);
      } else {
        mobileNav.classList.replace('scale-y-100', 'scale-y-0');
        setTimeout(() => mobileNav.classList.add('hidden'), 500);
      }
    };

    if (hamburger) hamburger.addEventListener('click', () => toggle(true));
    if (closeBtn) closeBtn.addEventListener('click', () => toggle(false));
    
    document.querySelectorAll('#mobile-nav a').forEach(link => {
      link.addEventListener('click', () => toggle(false));
    });
  },

  initCounters() {
    const stats = document.querySelectorAll('.stat-card__number');
    if (stats.length === 0) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          const target = parseInt(entry.target.dataset.target || 0);
          // Wait briefly for the fade-in before firing the counter
          setTimeout(() => animateCounter(entry.target, target, 2500), 300);
          observer.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -50px 0px', threshold: 0.15 });

    stats.forEach(s => observer.observe(s));
  },

  renderInitialContent() {
    const listingsGrid = document.getElementById('listings-grid');
    const testimonialsGrid = document.getElementById('testimonials-grid');
    
    if (listingsGrid) renderListings('all');
    if (testimonialsGrid) renderTestimonials();
  }
};

/* =============================================
   PROPERTY COMPONENTS (SHARED)
   ============================================= */
function buildPropertyCard(prop) {
  const safeId = parseInt(prop.id, 10);
  const safeSlug = sanitize(prop.slug || prop.id.toString());
  const safeImg = sanitize(prop.image);
  const safeTitle = sanitize(prop.title);
  const safeLoc = sanitize(prop.location);

  // Pathing adjustment for inner pages vs home
  const isInnerPage = window.location.pathname.includes('/pages/');
  const detailPath = isInnerPage ? `property-detail.html?property=${safeSlug}` : `pages/property-detail.html?property=${safeSlug}`;
  const contactPath = isInnerPage ? `contact.html?property=${safeSlug}` : `pages/contact.html?property=${safeSlug}`;

  const features = prop.beds > 0 
    ? `<div class="flex items-center gap-4 text-[0.6rem] text-primary/60 font-medium tracking-widest uppercase">
         <span class="flex items-center gap-1.5"><i data-lucide="bed" class="w-3.5 h-3.5 text-accent"></i> ${prop.beds}</span>
         <span class="flex items-center gap-1.5"><i data-lucide="bath" class="w-3.5 h-3.5 text-accent"></i> ${prop.baths}</span>
         <span class="flex items-center gap-1.5"><i data-lucide="maximize" class="w-3.5 h-3.5 text-accent"></i> ${prop.area}m²</span>
       </div>`
    : `<div class="flex items-center gap-1.5 text-[0.6rem] text-primary/60 font-medium tracking-widest uppercase">
         <i data-lucide="maximize" class="w-3.5 h-3.5 text-accent"></i> ${prop.area}m²
       </div>`;

  return `
  <article class="prop-card opacity-0 flex flex-col bg-white rounded-2xl overflow-hidden border border-primary/5 shadow-premium transition-all duration-500 hover:shadow-luxury hover:-translate-y-2 group">
    <div class="relative overflow-hidden aspect-[4/3] bg-primary/5 rounded-t-2xl isolation-isolate">
      <img src="${safeImg}" alt="${safeTitle}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 will-change-transform" />
      <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
    </div>
    
    <div class="p-8 flex flex-col gap-6 flex-1">
      <div class="flex flex-col gap-2">
        <h3 class="text-lg font-display font-bold text-primary hover:text-accent transition-colors duration-300 line-clamp-1 hover:line-clamp-none">${safeTitle}</h3>
        <p class="flex items-center gap-1.5 text-[0.65rem] text-primary/50 font-medium tracking-wide">
          <i data-lucide="map-pin" class="w-3 h-3 text-accent"></i> ${safeLoc}
        </p>
      </div>
      
      ${features}
      
      <div class="flex gap-4 mt-auto">
        <a href="${detailPath}" class="btn-primary w-full shadow-none !px-4 justify-center">
          VIEW DETAILS
        </a>
        <a href="${contactPath}" class="btn-secondary w-full shadow-none !px-4 justify-center">
          CONTACT
        </a>
      </div>
    </div>
  </article>`;
}

function renderListings(filter = 'all') {
  const grid = document.getElementById('listings-grid');
  if (!grid || typeof PROPERTIES === 'undefined') return;

  const filtered = filter === 'all'
    ? PROPERTIES.slice(0, 6)
    : PROPERTIES.filter(p => p.type === filter).slice(0, 6);

  grid.innerHTML = filtered.map(buildPropertyCard).join('');
  
  // Re-init lucide for new elements
  if (window.lucide) window.lucide.createIcons();
  
  // Re-run animator observers for new elements
  if (window.masterAnimator) window.masterAnimator.refreshObservers();
}

const tabBtns = document.querySelectorAll('.tab-btn');
tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active', 'bg-primary', 'text-white'));
    btn.classList.add('active', 'bg-primary', 'text-white');
    renderListings(btn.dataset.filter);
  });
});

function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  if (!grid || typeof TESTIMONIALS === 'undefined') return;

  grid.innerHTML = TESTIMONIALS.map(t => `
    <article class="bg-[#e6e8e8] p-10 rounded-[8px] relative overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-luxury group">
      <!-- Decorative Quote -->
      <div class="absolute -top-4 -left-2 text-[96px] font-display text-[#001610] opacity-5 pointer-events-none select-none">
        “
      </div>
      
      <p class="font-sans text-[16px] leading-[26px] text-[#001610] mb-8 relative z-10">
        "${sanitize(t.text)}"
      </p>
      
      <div class="flex items-center gap-4 relative z-10">
        <div class="w-10 h-10 rounded-[12px] flex items-center justify-center font-sans font-extrabold text-[#001610] text-[16px]" style="background-color: ${t.color}">
          ${sanitize(t.initials)}
        </div>
        <div class="flex flex-col">
          <h4 class="font-sans font-bold text-[16px] text-[#001610]">${sanitize(t.name)}</h4>
          <p class="font-sans text-[12px] text-[#4e6073] uppercase tracking-[1.2px]">${sanitize(t.role)}</p>
        </div>
      </div>
    </article>
  `).join('');
  
  if (window.lucide) window.lucide.createIcons();
}

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => UI.init());
