/**
 * Advanta Properties — Properties Listing Page
 * Depends on: properties.js (data), utils.js, nav.js
 */

/* =============================================
   CONSTANTS
   ============================================= */
const PAGE_SIZE = 50; // max cards to render at once (pagination future hook)

/* =============================================
   CARD BUILDER
   All user-sourced fields are passed through sanitize() before innerHTML injection.
   ============================================= */
function buildCard(prop) {
    const { main, suffix } = formatPropertyPrice(prop.price, prop.type);

    const featuresHTML = prop.beds > 0
        ? `<span class="text-xs text-gray-400 flex items-center gap-1">🛏 ${sanitize(prop.beds)} Beds</span>
       <span class="text-xs text-gray-400 flex items-center gap-1">🚿 ${sanitize(prop.baths)} Baths</span>
       <span class="text-xs text-gray-400 flex items-center gap-1">📐 ${sanitize(prop.area)} m²</span>`
        : `<span class="text-xs text-gray-400 flex items-center gap-1">📐 ${sanitize(prop.area.toLocaleString())} m²</span>`;

    const safeImg = sanitize(prop.image);
    const safeTitle = sanitize(prop.title);
    const safeLocation = sanitize(prop.location);
    const safeId = parseInt(prop.id, 10);

    const imgHTML = prop.image
        ? `<img src="${safeImg}" alt="${safeTitle}" class="w-full h-full object-cover transition-transform duration-700 ease-out hover:scale-110" loading="lazy" />`
        : `<div class="w-full h-full bg-gradient-to-br from-gray-900 to-black grid place-items-center text-5xl">🏠</div>`;

    return `
  <article class="prop-card flex flex-col bg-white rounded-2xl overflow-hidden border border-gray-50 shadow-premium transition-shadow duration-300 hover:shadow-xl group opacity-0">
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
        <a href="property-detail.html?id=${prop.id}" class="group/btn btn-primary w-full justify-between py-3 text-[0.7rem] shadow-none !px-4">
          VIEW DETAILS
          <div class="w-7 h-7 bg-white/20 rounded-full flex items-center justify-center transition-transform duration-300 group-hover/btn:scale-110">
            <img src="../assets/icons/social-arrow-up-right.svg" alt="" class="w-3 h-3 rotate-0 group-hover/btn:rotate-45 transition-transform duration-500 transform" onerror="this.src='data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48cGF0aCBkPSJNNyAxN0wxNyA3TTExIDdIMTdWMTMiIHN0cm9rZT0iYmxhY2siIHN0cm9rZS13aWR0aD0iMiIgc3Ryb2tlLWxpbmVjYXA9InJvdW5kIiBzdHJva2UtbGluZWpvaW49InJvdW5kIi8+PC9zdmc+'">
          </div>
        </a>
        <a href="contact.html?property=${prop.id}" class="btn-secondary w-full text-center py-3 text-[0.7rem] !px-2">
          CONTACT AGENT
        </a>
      </div>
    </div>
  </article>`;
}

/* =============================================
   FILTER ENGINE
   ============================================= */
const grid = document.getElementById('all-listings-grid');
const countEl = document.getElementById('results-count');

function renderAllProperties() {
    let results = [...PROPERTIES];

    // Limit rendered cards
    const visible = results.slice(0, PAGE_SIZE);
    
    if (!visible.length) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-16 w-full">
                <div class="text-6xl mb-4">🏘️</div>
                <p class="text-lg font-semibold text-dark mb-1">No properties available</p>
            </div>`;
        return;
    }

    grid.innerHTML = visible.map(buildCard).join('');

    // Carousel Navigation
    const prevBtn = document.getElementById('carousel-prev');
    const nextBtn = document.getElementById('carousel-next');

    if (prevBtn && nextBtn) {
        prevBtn.addEventListener('click', () => {
            const card = grid.querySelector('.prop-card');
            const scrollAmount = card ? card.offsetWidth + 16 : 350; // 16px is the 1rem gap
            grid.scrollBy({ left: -scrollAmount, behavior: 'smooth' });
        });
        nextBtn.addEventListener('click', () => {
            const card = grid.querySelector('.prop-card');
            const scrollAmount = card ? card.offsetWidth + 16 : 350;
            grid.scrollBy({ left: scrollAmount, behavior: 'smooth' });
        });
    }

    // Attach animation to freshly rendered cards
    const cards = grid.querySelectorAll('.prop-card');
    cards.forEach((card, idx) => {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    setTimeout(() => {
                        entry.target.classList.add('animate-fade-in-up');
                        entry.target.classList.remove('opacity-0');
                    }, (idx % 3) * 150);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.1, rootMargin: '50px' });

        observer.observe(card);
    });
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
        threshold: 0.5
    };

    const storyObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const step = entry.target.getAttribute('data-step');
                const content = entry.target.querySelector('.story-content');
                if (content) {
                    content.classList.remove('opacity-0', 'translate-y-10');
                    content.classList.add('opacity-100', 'translate-y-0');
                }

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
    renderAllProperties();
    initStoryScroll();
});
