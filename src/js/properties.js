/**
 * Advanta Properties — Properties Listing Page
 * Orchestrates the premium property grid and search logic.
 */

const UI_PROPS = {
    init() {
        this.renderAll();
        // Recalculate icons after render
        if (window.lucide) window.lucide.createIcons();
        if (window.masterAnimator) window.masterAnimator.refreshObservers();
    },

    buildCard(prop) {
        const { main, suffix } = formatPropertyPrice(prop.price, prop.type);
        const safeId = parseInt(prop.id, 10);
        const safeImg = sanitize(prop.image);
        const safeTitle = sanitize(prop.title);
        const safeLoc = sanitize(prop.location);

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
                    <p class="text-[0.6rem] font-bold tracking-[0.2em] uppercase opacity-70 mb-1">List Price</p>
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
                    <a href="property-detail.html?id=${safeId}" class="btn-primary w-full shadow-none !px-4 justify-center">
                        VIEW DETAILS
                    </a>
                    <a href="contact.html?property=${safeId}" class="btn-secondary w-full shadow-none !px-4 justify-center">
                        INQUIRE
                    </a>
                </div>
            </div>
        </article>`;
    },

    renderAll() {
        const grid = document.getElementById('all-listings-grid');
        if (!grid || typeof PROPERTIES === 'undefined') return;

        // Use ALL properties for this page
        grid.innerHTML = PROPERTIES.map(p => this.buildCard(p)).join('');
    }
};

document.addEventListener('DOMContentLoaded', () => UI_PROPS.init());
