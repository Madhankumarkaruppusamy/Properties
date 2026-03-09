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

// TODO: Replace with your actual Long-Lived Instagram Access Token from the Meta Developer Portal
const INSTAGRAM_ACCESS_TOKEN = "IGAAKF1zROLCdBZAFpjLW5uMXc3dm1nY21ZAazc0eV8yb1AzZAkhUXy1oUXBRMVUxVUxvZAFdfdGNQUUFuc1FRYnNuQjVfdTRYMlFEMEpFaC04d0N6UzI4NDVyQXZAINDJCOU5NaVJ4MUpITVNWWm5mS2NjRFl3WENBRzJQd3k2ckVZAcwZDZD";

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

  const typeBadgeCls = prop.type === 'buy' ? 'bg-primary text-white' : 'bg-blue-600 text-white';
  const typeBadgeText = prop.type === 'buy' ? 'For Sale' : 'For Rent';

  const catBadgeCls = prop.category === 'land' ? 'bg-violet-600 text-white'
    : prop.category === 'commercial' ? 'bg-cyan-600 text-white' : '';
  const catText = sanitize(prop.category.charAt(0).toUpperCase() + prop.category.slice(1));

  const badgeCls = 'inline-block px-2.5 py-0.5 rounded-full text-[0.7rem] font-bold tracking-wider uppercase';

  const featuresHTML = prop.beds > 0
    ? `<span class="text-xs text-gray-400">🛏 ${sanitize(prop.beds)} Beds</span>
           <span class="text-xs text-gray-400">🚿 ${sanitize(prop.baths)} Baths</span>
           <span class="text-xs text-gray-400">📐 ${sanitize(prop.area)} m²</span>`
    : `<span class="text-xs text-gray-400">📐 ${sanitize(prop.area.toLocaleString())} m²</span>`;

  const safeImg = sanitize(prop.image);
  const safeTitle = sanitize(prop.title);
  const safeLocation = sanitize(prop.location);
  const safeId = parseInt(prop.id, 10);

  const imgHTML = prop.image
    ? `<img src="${safeImg}" alt="${safeTitle}" class="w-full h-full object-cover" loading="lazy" />`
    : `<div class="w-full h-full bg-gradient-to-br from-primary-light to-[#c8e6d6] grid place-items-center text-5xl">🏠</div>`;

  return `
  <article class="prop-card bg-white rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-1.5 hover:shadow-xl shadow-card">
    <div class="prop-image-wrap relative overflow-hidden bg-gray-50" style="aspect-ratio:4/3">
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
      <a href="pages/property-detail.html?id=${safeId}"
        class="flex-1 text-center py-2 text-xs font-semibold bg-primary text-white rounded-full hover:bg-primary-dark transition-colors duration-200">
        View Details
      </a>
      <a href="pages/contact.html"
        class="flex-1 text-center py-2 text-xs font-semibold border-2 border-primary text-primary rounded-full hover:bg-primary hover:text-white transition-all duration-200">
        Enquire
      </a>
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
    <div class="rounded-xl p-6 flex flex-col gap-4 border transition-colors duration-200"
      style="background:rgba(255,255,255,0.07);border-color:rgba(255,255,255,0.12)">
      <div class="text-accent tracking-widest">${'★'.repeat(Math.min(t.rating, 5))}</div>
      <p class="text-sm leading-relaxed italic" style="color:rgba(255,255,255,0.82)">"${sanitize(t.text)}"</p>
      <div class="flex items-center gap-3 mt-auto">
        <div class="w-11 h-11 rounded-full bg-primary text-white grid place-items-center font-bold text-sm flex-shrink-0">${sanitize(t.initials)}</div>
        <div>
          <p class="font-semibold text-white text-sm">${sanitize(t.name)}</p>
          <p class="text-xs" style="color:rgba(255,255,255,0.5)">${sanitize(t.role)}</p>
        </div>
      </div>
    </div>
  `).join('');
}

/* =============================================
   HERO SEARCH
   ============================================= */
const searchBtn = document.getElementById('search-btn');
if (searchBtn) {
  searchBtn.addEventListener('click', () => {
    const type = document.getElementById('search-type').value;
    const category = document.getElementById('search-category').value;
    const location = document.getElementById('search-location').value;
    const price = document.getElementById('search-price').value;

    const params = new URLSearchParams();
    if (type) params.set('type', type);
    if (category) params.set('category', category);
    if (location) params.set('location', location);
    if (price) params.set('maxPrice', price);

    window.location.href = `pages/properties.html?${params.toString()}`;
  });
}

/* =============================================
   INSTAGRAM FEED — Meta Graph API
   ============================================= */
async function fetchInstagramPosts() {
  const container = document.getElementById('insta-feed-container');
  const template = document.getElementById('insta-card-template');

  if (!container || !template) return;

  try {
    const response = await fetch(`https://graph.instagram.com/me/media?fields=id,caption,media_url,permalink,media_type&access_token=${INSTAGRAM_ACCESS_TOKEN}`);
    if (!response.ok) {
      throw new Error(`Instagram API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    if (data && data.data) {
      renderInstagramPosts(data.data.slice(0, 6), container, template);
    }
  } catch (error) {
    console.error("Failed to fetch Instagram posts:", error);
    container.innerHTML = `<p class="text-sm text-gray-400 p-6 italic">Unable to load Instagram feed currently.</p>`;
  }
}

function renderInstagramPosts(posts, container, template) {
  container.innerHTML = ''; // clear existing/loading

  posts.forEach(post => {
    // Clone the template content
    const clone = template.content.cloneNode(true);

    // Get elements
    const linkEl = clone.querySelector('.insta-link');
    const imageEl = clone.querySelector('.insta-image');
    const captionEl = clone.querySelector('.insta-caption');
    const likesEl = clone.querySelector('.insta-likes');

    // Populate data
    linkEl.href = post.permalink || '#';

    // The requested URL doesn't return thumbnail_url or like_count, so we map directly to what is available
    imageEl.src = post.media_url || '';
    imageEl.alt = "Advanta Instagram Post";

    captionEl.textContent = post.caption ? post.caption : "Advanta Properties — Check out our latest post on Instagram!";
    likesEl.style.display = 'none'; // like_count isn't included in the requested payload

    container.appendChild(clone);
  });
}

/* =============================================
   INIT
   ============================================= */
document.addEventListener('DOMContentLoaded', () => {
  renderListings('all');
  renderTestimonials();
  fetchInstagramPosts();
});
