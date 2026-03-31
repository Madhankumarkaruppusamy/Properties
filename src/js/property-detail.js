/**
 * Advanta Properties — Property Detail Page (Premium Edition)
 * Orchestrates: Dynamic Asset Loading, Premium Details, and Advisor Inquiries.
 */
(function initPropertyDetail() {
    const rawId = new URLSearchParams(window.location.search).get('id');
    const id = parseInt(rawId, 10);
    const detailEl = document.getElementById('property-detail');
    const agentPanel = document.getElementById('agent-panel');

    if (!rawId || isNaN(id) || id <= 0) {
        detailEl.innerHTML = `
            <div class="text-center py-20">
                <i data-lucide="alert-circle" class="w-12 h-12 text-accent mx-auto mb-6"></i>
                <p class="text-primary/50 font-bold uppercase tracking-widest mb-8">Asset Not Found</p>
                <a href="properties.html" class="btn-primary">Return to Portfolio</a>
            </div>`;
        if (window.lucide) window.lucide.createIcons();
        return;
    }

    const prop = (typeof PROPERTIES !== 'undefined')
        ? PROPERTIES.find(p => p.id === id)
        : null;

    if (!prop) {
        detailEl.innerHTML = `
            <div class="text-center py-20">
                <i data-lucide="search-x" class="w-12 h-12 text-accent mx-auto mb-6"></i>
                <p class="text-primary/50 font-bold uppercase tracking-widest mb-8">Asset Portfolio Unavailable</p>
                <a href="properties.html" class="btn-primary">Return to Portfolio</a>
            </div>`;
        if (window.lucide) window.lucide.createIcons();
        return;
    }

    // Update Metadata
    // Update Dynamic Header Card
    const safeTitle = sanitize(prop.title);
    const safeLoc = sanitize(prop.location);
    
    // Inject into standardized Header elements
    const heroTitle = document.getElementById('hero-title');
    const heroSubtitle = document.getElementById('hero-subtitle');
    const bcMobile = document.getElementById('bc-title-mobile');
    const bcDesktop = document.getElementById('bc-title-desktop');

    if (heroTitle) heroTitle.innerHTML = `${safeTitle.split(' ').slice(0, -1).join(' ')} <span class="text-accent">${safeTitle.split(' ').pop()}</span>`;
    if (heroSubtitle) heroSubtitle.textContent = `Bespoke architectural excellence located in ${safeLoc}.`;
    if (bcMobile) bcMobile.textContent = prop.title;
    if (bcDesktop) bcDesktop.textContent = prop.title;

    document.title = `${prop.title} | Advanta Properties`;

    const { main, suffix } = formatPropertyPrice(prop.price, prop.type);
    const safeDesc = sanitize(prop.description);

    const featuresHTML = prop.beds > 0
        ? `<div class="flex flex-wrap items-center gap-10 py-8 border-y border-primary/5 mb-10">
             <div class="flex items-center gap-3">
                <i data-lucide="bed" class="w-5 h-5 text-accent"></i>
                <span class="text-[0.7rem] font-black tracking-[0.2em] uppercase text-primary">${prop.beds} Bedrooms</span>
             </div>
             <div class="flex items-center gap-3">
                <i data-lucide="bath" class="w-5 h-5 text-accent"></i>
                <span class="text-[0.7rem] font-black tracking-[0.2em] uppercase text-primary">${prop.baths} Bathrooms</span>
             </div>
             <div class="flex items-center gap-3">
                <i data-lucide="maximize" class="w-5 h-5 text-accent"></i>
                <span class="text-[0.7rem] font-black tracking-[0.2em] uppercase text-primary">${prop.area} m²</span>
             </div>
           </div>`
        : `<div class="flex items-center gap-3 py-8 border-y border-primary/5 mb-10">
             <i data-lucide="maximize" class="w-5 h-5 text-accent"></i>
             <span class="text-[0.7rem] font-black tracking-[0.2em] uppercase text-primary">${prop.area} m² Total Area</span>
           </div>`;

    detailEl.innerHTML = `
        <div class="relative overflow-hidden rounded-3xl mb-12 shadow-luxury group">
            <img src="${sanitize(prop.image)}" alt="${safeTitle}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
        </div>
        
        <div class="flex items-center gap-4 mb-6">
            <span class="px-4 py-1.5 bg-primary text-white text-[0.6rem] font-black uppercase tracking-[0.2em] rounded-full border border-white/10">
                ${prop.type === 'buy' ? 'Acquisition' : 'Lease'}
            </span>
            ${prop.featured ? '<span class="px-4 py-1.5 bg-accent text-primary text-[0.6rem] font-black uppercase tracking-[0.2em] rounded-full">Featured Estate</span>' : ''}
        </div>

        <h1 class="font-display text-4xl md:text-5xl font-bold text-primary mb-4 leading-tight">${safeTitle}</h1>
        <p class="flex items-center gap-2 text-primary/40 font-bold text-xs uppercase tracking-widest mb-8">
            <i data-lucide="map-pin" class="w-4 h-4 text-accent"></i> ${safeLoc}
        </p>

        <div class="mb-10">
            <p class="text-[0.6rem] font-black tracking-[0.3em] uppercase text-primary/30 mb-2">Portfolio Valuation</p>
            <p class="text-4xl font-display font-bold text-primary">${main}<span class="text-lg font-medium text-primary/40 ml-2">${suffix}</span></p>
        </div>

        ${featuresHTML}

        <div class="prose prose-primary max-w-none">
            <p class="text-primary/60 leading-[2] text-lg font-medium">${safeDesc}</p>
        </div>
    `;

    // Render Agent 
    if (agentPanel) {
        agentPanel.classList.remove('hidden');
        const agentInitials = sanitize(prop.agent.split(' ').map(w => w[0]).join(''));
        const infoEl = document.getElementById('agent-info');
        if (infoEl) {
            infoEl.innerHTML = `
                <div class="flex items-center gap-5">
                    <div class="w-14 h-14 rounded-full bg-primary text-white grid place-items-center font-black text-xs tracking-tighter flex-shrink-0 border-2 border-accent/20">
                        ${agentInitials}
                    </div>
                    <div>
                        <p class="text-[0.6rem] font-black tracking-[0.2em] uppercase text-accent mb-1">Portfolio Manager</p>
                        <p class="font-display font-bold text-primary text-lg">${sanitize(prop.agent)}</p>
                    </div>
                </div>`;
        }
    }

    if (window.lucide) window.lucide.createIcons();
    if (window.masterAnimator) window.masterAnimator.refreshObservers();

    // Enquiry submit logic
    const form = document.getElementById('enquiry-form');
    if (form) {
        form.addEventListener('submit', e => {
            e.preventDefault();
            if (e.target._honey && e.target._honey.value) return;
            
            const btn = e.target.querySelector('button');
            const originalHtml = btn.innerHTML;
            btn.innerHTML = 'Securing...';
            btn.disabled = true;

            setTimeout(() => {
                e.target.innerHTML = `
                <div class="text-center py-10 animate-fade-in">
                    <div class="w-16 h-16 bg-accent/20 rounded-full grid place-items-center mx-auto mb-6">
                         <i data-lucide="check" class="w-8 h-8 text-accent"></i>
                    </div>
                    <p class="font-display font-bold text-primary text-xl mb-2">Inquiry Secured</p>
                    <p class="text-primary/50 text-xs font-medium">An advisor will facilitate your request shortly.</p>
                </div>`;
                if (window.lucide) window.lucide.createIcons();
            }, 1000);
        });
    }
})();
