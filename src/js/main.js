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
    if (!window.anime) return;
    const type = element.dataset.animateScroll;

    if (type === 'fade-up') {
      anime({
        targets: element,
        opacity: [0, 1],
        translateY: [30, 0],
        duration: 1000,
        easing: 'easeOutQuart'
      });
    } else if (type === 'stagger-cards') {
      const cards = element.querySelectorAll('.prop-card, .stat-card, .value-card');
      anime({
        targets: cards,
        opacity: [0, 1],
        translateY: [50, 0],
        scale: [0.95, 1],
        delay: anime.stagger(100), // reduced stagger delay
        duration: 1200,
        easing: 'spring(1, 80, 10, 0)' // premium kinetic spring easing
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
  const { main, suffix } = formatPropertyPrice(prop.price, prop.type);
  const safeId = parseInt(prop.id, 10);
  const safeImg = sanitize(prop.image);
  const safeTitle = sanitize(prop.title);
  const safeLoc = sanitize(prop.location);

  // Pathing adjustment for inner pages vs home
  const isInnerPage = window.location.pathname.includes('/pages/');
  const detailPath = isInnerPage ? `property-detail.html?id=${safeId}` : `pages/property-detail.html?id=${safeId}`;
  const contactPath = isInnerPage ? `contact.html` : `pages/contact.html`;

  const features = prop.beds > 0 
    ? `<div class="flex items-center gap-4 text-[0.6rem] text-primary/60 font-medium tracking-widest uppercase">
         <span class="flex items-center gap-1.5"><i data-lucide="bed" class="w-3.5 h-3.5"></i> ${prop.beds}</span>
         <span class="flex items-center gap-1.5"><i data-lucide="bath" class="w-3.5 h-3.5"></i> ${prop.baths}</span>
         <span class="flex items-center gap-1.5"><i data-lucide="maximize" class="w-3.5 h-3.5"></i> ${prop.area}m²</span>
       </div>`
    : `<div class="flex items-center gap-1.5 text-[0.6rem] text-primary/60 font-medium tracking-widest uppercase">
         <i data-lucide="maximize" class="w-3.5 h-3.5"></i> ${prop.area}m²
       </div>`;

  return `
  <article class="prop-card flex flex-col bg-white rounded-2xl overflow-hidden border border-primary/5 shadow-premium transition-all duration-500 hover:shadow-luxury hover:-translate-y-2 group">
    <div class="relative overflow-hidden aspect-[4/3] bg-primary/5">
      <img src="${safeImg}" alt="${safeTitle}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110" loading="lazy" />
      <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
      <div class="absolute bottom-4 left-6 z-10 text-white">
        <p class="text-[0.6rem] font-bold tracking-[0.2em] uppercase opacity-70 mb-1">Price From</p>
        <p class="text-xl font-display font-bold text-accent">${main}<span class="text-sm font-medium text-white/80">${suffix}</span></p>
      </div>
      <div class="absolute top-4 right-4 bg-white/10 backdrop-blur-md rounded-full px-3 py-1 text-[0.5rem] font-black text-white uppercase tracking-widest border border-white/20">
        ${sanitize(prop.type)}
      </div>
    </div>
    
    <div class="p-8 flex flex-col gap-6 flex-1">
      <div class="flex flex-col gap-2">
        <h3 class="text-lg font-display font-bold text-primary group-hover:text-accent transition-colors duration-300 line-clamp-1">${safeTitle}</h3>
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
    <div class="stat-card bg-[#134E4A] p-10 rounded-2xl flex flex-col gap-6 border border-white/5 shadow-premium">
      <div class="flex gap-1 text-accent"><i data-lucide="star" class="w-4 h-4 fill-accent"></i><i data-lucide="star" class="w-4 h-4 fill-accent"></i><i data-lucide="star" class="w-4 h-4 fill-accent"></i><i data-lucide="star" class="w-4 h-4 fill-accent"></i><i data-lucide="star" class="w-4 h-4 fill-accent"></i></div>
      <p class="text-sm italic font-light text-white/80 leading-relaxed">"${sanitize(t.text)}"</p>
      <div class="flex items-center gap-4 mt-4">
        <div class="w-10 h-10 rounded-full bg-accent text-primary grid place-items-center font-bold text-xs">${sanitize(t.initials)}</div>
        <div class="text-left"><p class="font-bold text-white text-xs">${sanitize(t.name)}</p><p class="text-[0.6rem] text-accent font-medium tracking-widest uppercase">${sanitize(t.role)}</p></div>
      </div>
    </div>
  `).join('');
  
  if (window.lucide) window.lucide.createIcons();
}

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => UI.init());
