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

    const typeBadgeCls = prop.type === 'buy' ? 'bg-primary text-white' : 'bg-blue-600 text-white';
    const typeBadgeText = prop.type === 'buy' ? 'For Sale' : 'For Rent';
    const catBadgeCls = prop.category === 'land' ? 'bg-violet-600 text-white'
        : prop.category === 'commercial' ? 'bg-cyan-600 text-white' : '';
    const catText = sanitize(prop.category.charAt(0).toUpperCase() + prop.category.slice(1));
    const badgeCls = 'inline-block px-2.5 py-0.5 rounded-full text-[0.7rem] font-bold tracking-wider uppercase';
    const safeTitle = sanitize(prop.title);
    const safeLocation = sanitize(prop.location);
    const safeId = parseInt(prop.id, 10);
    const safeImg = sanitize(prop.image);

    const imgHTML = prop.image
        ? `<img src="${safeImg}" alt="${safeTitle}" class="w-full h-full object-cover" loading="lazy" />`
        : `<div class="w-full h-full bg-gradient-to-br from-primary-light to-[#c8e6d6] grid place-items-center text-5xl">🏠</div>`;

    const featuresHTML = prop.beds > 0
        ? `<span class="text-xs text-gray-400">🛏 ${sanitize(prop.beds)} Beds</span>
           <span class="text-xs text-gray-400">🚿 ${sanitize(prop.baths)} Baths</span>
           <span class="text-xs text-gray-400">📐 ${sanitize(prop.area)} m²</span>`
        : `<span class="text-xs text-gray-400">📐 ${sanitize(prop.area.toLocaleString())} m²</span>`;

    return `
    <article class="prop-card bg-white rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl shadow-card">
        <div class="prop-image-wrap relative overflow-hidden" style="aspect-ratio:4/3;background:#f9fafb">
            ${imgHTML}
            <div class="absolute top-3 left-3 flex gap-1.5 flex-wrap">
                <span class="${badgeCls} ${typeBadgeCls}">${typeBadgeText}</span>
                ${prop.featured ? `<span class="${badgeCls} bg-accent text-dark">Featured</span>` : ''}
                ${catBadgeCls ? `<span class="${badgeCls} ${catBadgeCls}">${catText}</span>` : ''}
            </div>
            <button class="prop-fav absolute top-3 right-3 w-9 h-9 bg-white/90 rounded-full grid place-items-center text-base cursor-pointer border-0 transition-all duration-200 hover:bg-red-50 hover:scale-110" aria-label="Save property">♡</button>
        </div>
        <div class="p-5 flex-1 flex flex-col gap-2">
            <div class="font-display text-xl font-bold text-primary">
                ${main}<span class="text-xs font-normal text-gray-400 font-sans ml-1">${suffix}</span>
            </div>
            <h3 class="text-sm font-semibold text-dark leading-snug">${safeTitle}</h3>
            <p class="text-xs text-gray-400">📍 ${safeLocation}</p>
            <div class="flex gap-4 mt-auto pt-3 border-t border-gray-100">${featuresHTML}</div>
        </div>
        <div class="px-5 py-3 border-t border-gray-100 flex gap-2">
            <a href="property-detail.html?id=${safeId}"
               class="flex-1 text-center py-2 text-xs font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-colors duration-200">
               View Details
            </a>
            <a href="contact.html"
               class="flex-1 text-center py-2 text-xs font-semibold border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-200">
               Enquire
            </a>
        </div>
    </article>`;
}

/* =============================================
   FILTER ENGINE
   ============================================= */
const grid = document.getElementById('all-listings-grid');
const countEl = document.getElementById('results-count');

function applyFilters() {
    const type = document.getElementById('filter-type').value;
    const category = document.getElementById('filter-category').value;
    const location = document.getElementById('filter-location').value;
    const sort = document.getElementById('filter-sort').value;

    let results = [...PROPERTIES];
    if (type) results = results.filter(p => p.type === type);
    if (category) results = results.filter(p => p.category === category);
    if (location) results = results.filter(p => p.location.toLowerCase().includes(location));
    if (sort === 'price-asc') results.sort((a, b) => a.price - b.price);
    if (sort === 'price-desc') results.sort((a, b) => b.price - a.price);

    // Limit rendered cards (future: add paginator when results.length > PAGE_SIZE)
    const visible = results.slice(0, PAGE_SIZE);
    countEl.textContent = `Showing ${results.length} propert${results.length !== 1 ? 'ies' : 'y'}`;

    if (!visible.length) {
        grid.innerHTML = `
            <div class="col-span-full text-center py-16">
                <div class="text-6xl mb-4">🏘️</div>
                <p class="text-lg font-semibold text-dark mb-1">No properties match your filters</p>
                <p class="text-sm text-gray-400">Try adjusting your search criteria.</p>
            </div>`;
        return;
    }

    grid.innerHTML = visible.map(buildCard).join('');

    // Attach fav toggle to freshly rendered cards
    grid.querySelectorAll('.prop-fav').forEach(btn =>
        btn.addEventListener('click', () => {
            btn.classList.toggle('active');
            btn.textContent = btn.classList.contains('active') ? '♥' : '♡';
        })
    );
}

/* =============================================
   INIT
   ============================================= */
document.getElementById('apply-filters').addEventListener('click', applyFilters);
document.getElementById('clear-filters').addEventListener('click', () => {
    ['filter-type', 'filter-category', 'filter-location', 'filter-sort']
        .forEach(id => { document.getElementById(id).value = ''; });
    applyFilters();
});

// Pre-fill filters from URL query params (coming from homepage search)
const params = new URLSearchParams(window.location.search);
if (params.get('type')) document.getElementById('filter-type').value = params.get('type');
if (params.get('category')) document.getElementById('filter-category').value = params.get('category');
if (params.get('location')) document.getElementById('filter-location').value = params.get('location');

applyFilters();
