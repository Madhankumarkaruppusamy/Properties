/**
 * Advanta Properties — Property Detail Page
 * Depends on: properties.js (data), utils.js, nav.js
 */
(function initPropertyDetail() {
    const rawId = new URLSearchParams(window.location.search).get('id');
    const id = parseInt(rawId, 10);
    const detailEl = document.getElementById('property-detail');
    const agentEl = document.getElementById('agent-panel');

    /* --- Validate URL param before doing anything --- */
    if (!rawId || isNaN(id) || id <= 0) {
        detailEl.innerHTML =
            '<p class="text-gray-500">Invalid property. <a href="properties.html" class="text-primary underline">Browse all listings</a>.</p>';
        return;
    }

    const prop = (typeof PROPERTIES !== 'undefined')
        ? PROPERTIES.find(p => p.id === id)
        : null;

    if (!prop) {
        detailEl.innerHTML =
            '<p class="text-gray-500">Property not found. <a href="properties.html" class="text-primary underline">Browse all listings</a>.</p>';
        return;
    }

    /* --- Update page metadata --- */
    const safeTitle = sanitize(prop.title);
    document.getElementById('bc-title').textContent = prop.title; // textContent is safe
    document.title = `${prop.title} | Advanta Properties`;

    /* --- Sanitize all data-sourced fields before DOM injection --- */
    const safeLocation = sanitize(prop.location);
    const safeDesc = sanitize(prop.description);
    const safeAgent = sanitize(prop.agent);
    const safePhone = sanitize(prop.agentPhone);
    const safeImg = sanitize(prop.image);

    /* --- Build HTML fragments --- */
    const { main, suffix } = formatPropertyPrice(prop.price, prop.type);
    const typeBadgeCls = prop.type === 'buy' ? 'bg-primary text-white' : 'bg-blue-600 text-white';
    const badgeText = prop.type === 'buy' ? 'For Sale' : 'For Rent';
    const badgeCls = 'inline-block px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase';

    const imgHTML = prop.image
        ? `<div class="w-full rounded-xl overflow-hidden mb-4" style="aspect-ratio:16/9">
               <img src="${safeImg}" alt="${safeTitle}" class="w-full h-full object-cover" />
           </div>`
        : `<div class="w-full rounded-xl bg-gradient-to-br from-primary-light to-[#c8e6d6] grid place-items-center text-8xl mb-4"
               style="aspect-ratio:16/9">🏠</div>`;

    const featuresHTML = prop.beds > 0
        ? `<span class="flex items-center gap-1 text-sm text-gray-500">🛏 ${sanitize(prop.beds)} Bedrooms</span>
           <span class="flex items-center gap-1 text-sm text-gray-500">🚿 ${sanitize(prop.baths)} Bathrooms</span>
           <span class="flex items-center gap-1 text-sm text-gray-500">📐 ${sanitize(prop.area)} m²</span>`
        : `<span class="flex items-center gap-1 text-sm text-gray-500">📐 ${sanitize(prop.area.toLocaleString())} m²</span>`;

    /* --- Render detail panel --- */
    detailEl.innerHTML = `
        ${imgHTML}
        <div class="flex gap-2 flex-wrap mb-3">
            <span class="${badgeCls} ${typeBadgeCls}">${badgeText}</span>
            ${prop.featured ? `<span class="${badgeCls} bg-accent text-dark">Featured</span>` : ''}
        </div>
        <h1 class="font-display text-2xl md:text-3xl font-bold text-dark mb-1">${safeTitle}</h1>
        <p class="text-sm text-gray-400 mb-3">📍 ${safeLocation}</p>
        <div class="font-display text-2xl font-bold text-primary mb-4">
            ${main}<span class="text-sm font-normal text-gray-400 font-sans ml-1">${suffix}</span>
        </div>
        <div class="flex flex-wrap gap-5 border-t border-b border-gray-100 py-4 mb-6">${featuresHTML}</div>
        <p class="text-gray-600 leading-relaxed">${safeDesc}</p>`;

    /* --- Render agent panel --- */
    agentEl.classList.remove('hidden');
    const agentInitials = sanitize(prop.agent.split(' ').map(w => w[0]).join(''));
    document.getElementById('agent-info').innerHTML = `
        <div class="flex items-center gap-3 bg-white rounded-xl p-3">
            <div class="w-11 h-11 rounded-full bg-primary text-white grid place-items-center font-bold text-sm flex-shrink-0">
                ${agentInitials}
            </div>
            <div>
                <p class="font-semibold text-dark text-sm">${safeAgent}</p>
                <p class="text-xs text-gray-400">${safePhone}</p>
            </div>
        </div>`;

    /* --- Enquiry form submit --- */
    document.getElementById('enquiry-form').addEventListener('submit', e => {
        e.preventDefault();
        if (e.target._honey.value) return; // honeypot check
        e.target.innerHTML =
            '<p class="text-center text-primary font-semibold py-6">✅ Enquiry sent! Our agent will contact you shortly.</p>';
    });
})();
