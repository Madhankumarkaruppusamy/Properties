/**
 * Advanta Properties — Properties Listing Page
 * Orchestrates the premium property grid and search logic.
 */

const UI_PROPS = {
    init() {
        this.renderAll();
        // Recalculate icons after render
        if (window.lucide) window.lucide.createIcons();
        
        // Ensure the grid animation triggers after rendering
        if (window.masterAnimator) {
            // Wait for next frame to ensure DOM layout is stable
            requestAnimationFrame(() => {
                window.masterAnimator.refreshObservers();
            });
        }
    },

    buildCard(prop) {
        const safeSlug = sanitize(prop.slug || prop.id.toString());
        const safeImg = prop.image ? sanitize(prop.image) : "https://images.unsplash.com/photo-1624835824553-6258414afc2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80";
        const safeTitle = sanitize(prop.title);
        const safeLoc = sanitize(prop.location);

        return `
        <article class="prop-card opacity-0 flex flex-col bg-white rounded-2xl overflow-hidden border border-primary/5 shadow-premium transition-all duration-500 hover:shadow-luxury hover:-translate-y-2 group">
            <div class="relative overflow-hidden aspect-[4/3] bg-primary/5 rounded-t-2xl isolation-isolate">
                <img src="${safeImg}" alt="${safeTitle}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-110 will-change-transform" />
                <div class="absolute inset-0 bg-gradient-to-t from-primary/80 via-transparent to-transparent"></div>
            </div>
            
            <div class="p-8 flex flex-col gap-6 flex-1">
                <div class="flex flex-col gap-2">
                    <div class="flex justify-between items-start gap-4">
                        <h3 class="text-lg font-display font-bold text-primary hover:text-accent transition-colors duration-300 line-clamp-1 hover:line-clamp-none">${safeTitle}</h3>
                    </div>
                    <p class="flex items-center gap-1.5 text-[0.65rem] text-primary/50 font-medium tracking-wide">
                        <i data-lucide="map-pin" class="w-3 h-3 text-accent"></i> ${safeLoc}
                    </p>
                </div>
                
                <div class="flex items-center gap-1.5 text-[0.6rem] text-primary/60 font-medium tracking-widest uppercase">
                    <i data-lucide="maximize" class="w-3.5 h-3.5 text-accent"></i> ${prop.area}m² Total Area
                </div>
                
                <div class="flex gap-4 mt-auto">
                    <a href="property-detail.html?property=${safeSlug}" class="btn-primary w-full shadow-none !px-4 justify-center">
                        KNOW MORE
                    </a>
                    <a href="contact.html?property=${safeSlug}" class="btn-secondary w-full shadow-none !px-4 justify-center">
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
