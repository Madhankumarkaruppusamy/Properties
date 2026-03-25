/**
 * Advanta Properties — Main JS
 * Handles navbar scroll, mobile menu, listings render, testimonials, stats counters.
 */

/* =============================================
   CONSTANTS
   ============================================= */
const SCROLL_THRESHOLD_PX = 40;
const COUNTER_DURATION_MS = 1800;
const HOMEPAGE_LISTING_LIMIT = 6;
const INTERSECTION_THRESHOLD = 0.5;
const SCROLL_DEBOUNCE_MS = 50;



/* =============================================
   NAVBAR — scroll + mobile toggle
   ============================================= */
const navbar = document.getElementById('navbar');
const hamburger = document.getElementById('hamburger');
const mobileNav = document.getElementById('mobile-nav');

window.addEventListener('scroll', debounce(() => {
  navbar.classList.toggle('scrolled', window.scrollY > SCROLL_THRESHOLD_PX);
}, SCROLL_DEBOUNCE_MS));

function openMobileNav() {
  mobileNav.classList.remove('hidden');
  mobileNav.classList.add('flex');
  hamburger.setAttribute('aria-expanded', 'true');
}

function closeMobileNav() {
  mobileNav.classList.add('hidden');
  mobileNav.classList.remove('flex');
  hamburger.setAttribute('aria-expanded', 'false');
}

if (hamburger && mobileNav) {
  hamburger.setAttribute('aria-expanded', 'false');
  hamburger.addEventListener('click', () => {
    const isOpen = !mobileNav.classList.contains('hidden');
    isOpen ? closeMobileNav() : openMobileNav();
  });
}

/* Close mobile nav when a link inside it is clicked */
document.querySelectorAll('#mobile-nav a').forEach(link => {
  link.addEventListener('click', closeMobileNav);
});

/* =============================================
   STATS — animated counters
   ============================================= */
const statNumbers = document.querySelectorAll('.stat-card__number');

if (statNumbers.length > 0) {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const el = entry.target;
        const target = parseInt(el.dataset.target, 10);
        animateCounter(el, target, COUNTER_DURATION_MS);
        observer.unobserve(el);
      }
    });
  }, { threshold: INTERSECTION_THRESHOLD });

  statNumbers.forEach(el => observer.observe(el));
}

/* =============================================
   PROPERTY CARD — Tailwind-class builder
   All user-supplied fields are passed through sanitize() to prevent XSS.
   ============================================= */
function buildPropertyCard(prop) {
  const { main, suffix } = formatPropertyPrice(prop.price, prop.type);

  const featuresHTML = prop.beds > 0
    ? `<span class="text-sm text-gray-500 font-medium flex items-center gap-1">🛏 ${sanitize(prop.beds)} Beds</span>
       <span class="text-sm text-gray-500 font-medium flex items-center gap-1">🚿 ${sanitize(prop.baths)} Baths</span>
       <span class="text-sm text-gray-500 font-medium flex items-center gap-1">📐 ${sanitize(prop.area)} m²</span>`
    : `<span class="text-sm text-gray-500 font-medium flex items-center gap-1">📐 ${sanitize(prop.area.toLocaleString())} m²</span>`;

  const safeImg = sanitize(prop.image);
  const safeTitle = sanitize(prop.title);
  const safeLocation = sanitize(prop.location);
  const safeId = parseInt(prop.id, 10);

  const imgHTML = prop.image
    ? `<img src="${safeImg}" alt="${safeTitle}" class="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-110" loading="lazy" />`
    : `<div class="w-full h-full bg-gray-200 grid place-items-center text-5xl">🏠</div>`;

  return `
  <article class="prop-card flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-50 shadow-premium transition-shadow duration-300 hover:shadow-xl group">
    <div class="prop-image-wrap relative overflow-hidden bg-gray-100 h-64 sm:h-72">
      ${imgHTML}
      <div class="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent pointer-events-none"></div>

      <div class="absolute bottom-5 left-6 z-20">
        <div class="font-display text-3xl font-bold text-[#C9A96A] drop-shadow-md">
          ${main}<span class="text-xl font-bold text-[#C9A96A] tracking-wide">${suffix}</span>
        </div>
      </div>
    </div>
    
    <div class="p-6 flex-1 flex flex-col gap-4 bg-white relative z-20">
      <h3 class="text-xl font-bold text-[#0F0F0F] leading-snug group-hover:text-accent transition-colors duration-300 line-clamp-1">${safeTitle}</h3>
      <p class="text-sm text-gray-500 font-medium tracking-wide flex items-center gap-1.5 -mt-2">
        <span class="text-[#E91E63] text-base leading-none">📍</span> ${safeLocation}
      </p>
      
      <hr class="border-gray-100 my-1 font-bold" />
      
      <div class="flex gap-4 mb-2">
        ${featuresHTML}
      </div>
      
      <div class="flex gap-3 mt-auto pt-2">
        <a href="pages/property-detail.html?id=${safeId}" class="group/btn btn-primary w-full justify-between py-3 text-[0.7rem] shadow-none !px-4">
          VIEW DETAILS
          <div class="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover/btn:scale-110">
            <img src="assets/icons/social-arrow-up-right.svg" alt="" class="w-3 h-3 rotate-0 group-hover/btn:rotate-45 transition-transform duration-500 transform" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNyAxN0wxNyA3TTExIDdIMTdWMTMiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+'">
          </div>
        </a>
        <a href="pages/contact.html" class="btn-secondary w-full text-center py-3 text-[0.7rem] !px-2">
          CONTACT AGENT
        </a>
      </div>
    </div>
  </article>`;
}

/* =============================================
   LISTINGS — render + tab filter
   ============================================= */
const listingsGrid = document.getElementById('listings-grid');
const tabBtns = document.querySelectorAll('.tab-btn');

function renderListings(filter = 'all') {
  if (!listingsGrid) return;
  const filtered = filter === 'all'
    ? PROPERTIES.slice(0, HOMEPAGE_LISTING_LIMIT)
    : PROPERTIES.filter(p => p.type === filter).slice(0, HOMEPAGE_LISTING_LIMIT);

  if (filtered.length === 0) {
    listingsGrid.innerHTML = `
      <div class="col-span-full text-center py-16">
        <div class="text-6xl mb-4">🏘️</div>
        <p class="text-lg font-semibold text-dark mb-1">No properties found</p>
        <p class="text-sm text-gray-400">Try a different filter.</p>
      </div>`;
    return;
  }

  listingsGrid.innerHTML = filtered.map(buildPropertyCard).join('');
  attachFavListeners();
}

tabBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    tabBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderListings(btn.dataset.filter);
  });
});

/* =============================================
   FAVOURITE TOGGLE
   ============================================= */
function attachFavListeners() {
  document.querySelectorAll('.prop-fav').forEach(btn => {
    btn.addEventListener('click', () => {
      const isActive = btn.classList.toggle('active');
      btn.textContent = isActive ? '♥' : '♡';
    });
  });
}

/* =============================================
   TESTIMONIALS — Tailwind template
   All fields sanitized before injection.
   ============================================= */
function renderTestimonials() {
  const grid = document.getElementById('testimonials-grid');
  if (!grid || typeof TESTIMONIALS === 'undefined') return;

  grid.innerHTML = TESTIMONIALS.map(t => `
    <div class="rounded-2xl p-8 flex flex-col gap-5 border border-white/5 bg-[#053736] backdrop-blur-sm shadow-premium transition-transform duration-300 hover:-translate-y-2 group">
      <div class="text-accent tracking-widest text-lg drop-shadow-[0_2px_4px_rgba(201,169,106,0.3)]">${'★'.repeat(Math.min(t.rating, 5))}</div>
      <p class="text-[0.95rem] leading-relaxed italic font-light text-gray-300">"${sanitize(t.text)}"</p>
      <div class="flex items-center gap-4 mt-auto pt-5 border-t border-white/5">
        <div class="w-12 h-12 rounded-full bg-accent/10 border border-accent text-accent grid place-items-center font-bold text-sm flex-shrink-0 group-hover:bg-accent group-hover:text-primary transition-colors duration-300 transform">${sanitize(t.initials)}</div>
        <div>
          <p class="font-bold text-white tracking-wide text-sm">${sanitize(t.name)}</p>
          <p class="text-xs text-accent mt-0.5 tracking-wider uppercase font-semibold">${sanitize(t.role)}</p>
        </div>
      </div>
    </div>
  `).join('');
}



/* =============================================
   SCROLLABLE STORY SECTION
   ============================================= */
function initStoryScroll() {
  const storySteps = document.querySelectorAll('.story-step');
  const storyBgs = document.querySelectorAll('.story-bg');
  if (storySteps.length === 0 || storyBgs.length === 0) return;

  const observerOptions = {
    root: null,
    rootMargin: '0px',
    threshold: 0.5 // Trigger when 50% of the step is visible
  };

  const storyObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const step = entry.target.getAttribute('data-step');

        // 1. Fade in the text block
        const content = entry.target.querySelector('.story-content');
        if (content) {
          content.classList.remove('opacity-0', 'translate-y-10');
          content.classList.add('opacity-100', 'translate-y-0');
        }

        // 2. Crossfade the backgrounds
        storyBgs.forEach((bg) => {
          if (bg.id === `story-img-${step}`) {
            bg.classList.remove('opacity-0');
            bg.classList.add('opacity-100');
          } else {
            bg.classList.remove('opacity-100');
            bg.classList.add('opacity-0');
          }
        });
      } else {
        // Optional: fade out text when leaving
        const content = entry.target.querySelector('.story-content');
        if (content) {
          content.classList.remove('opacity-100', 'translate-y-0');
          content.classList.add('opacity-0', 'translate-y-10');
        }
      }
    });
  }, observerOptions);

  storySteps.forEach(step => storyObserver.observe(step));
}

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderListings('all');
  renderTestimonials();
  initStoryScroll();
});
