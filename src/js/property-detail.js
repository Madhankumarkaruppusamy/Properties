/**
 * Advanta Properties — Property Detail Page (Premium Edition)
 * Orchestrates: Dynamic Asset Loading, Premium Details, and Advisor Inquiries.
 */
(function initPropertyDetail() {
    const rawSlug = new URLSearchParams(window.location.search).get('property');
    const slug = rawSlug ? rawSlug.trim() : null;
    const detailEl = document.getElementById('property-detail');
    const agentPanel = document.getElementById('agent-panel');

    if (!slug) {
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
        ? PROPERTIES.find(p => p.slug === slug || p.id.toString() === slug)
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

    const safeDesc = sanitize(prop.description || '').replace(/(DTCP|RERA)/g, '<strong class="font-bold text-primary">$1</strong>');

    const featuresHTML = `
        <div class="flex items-center gap-3 py-8 border-y border-primary/5 mb-10">
            <i data-lucide="maximize" class="w-5 h-5 text-accent"></i>
            <span class="text-[0.7rem] font-black tracking-[0.2em] uppercase text-primary">${prop.area} m² Total Plot Area</span>
        </div>`;

    let locationHTML = '';
    if (prop.locationAdvantage) {
        const { mapHub, hubLocation, primary, secondary } = prop.locationAdvantage;
        
        const primaryItems = (primary || []).map(item => `
            <div class="bg-light-premium p-6 rounded-xl border border-primary/5 flex items-center justify-between group transition-all duration-300 hover:shadow-soft">
                <div class="flex items-center gap-4">
                    <div class="w-12 h-12 rounded-xl bg-white shadow-soft flex items-center justify-center text-primary/40 group-hover:bg-accent group-hover:text-primary transition-colors">
                        <i data-lucide="${item.icon || 'map-pin'}" class="w-5 h-5"></i>
                    </div>
                    <div>
                        <h4 class="font-display font-bold text-primary text-base">${item.name}</h4>
                        <p class="text-[0.6rem] font-medium uppercase tracking-[0.15em] text-primary/40">${item.type}</p>
                    </div>
                </div>
                <div class="text-right">
                    <p class="font-display font-bold text-accent text-base">${item.dist}</p>
                    <p class="text-[0.6rem] font-medium uppercase tracking-[0.1em] text-primary/40">${item.time}</p>
                </div>
            </div>
        `).join('');

        const secondaryItems = (secondary || []).map(item => `
            <div class="pl-4 py-4 border-l-2 border-accent/20 flex flex-col justify-center">
                <p class="text-[0.6rem] font-medium uppercase tracking-[0.15em] text-primary/30 mb-1">${item.type}</p>
                <h4 class="font-display font-bold text-primary text-base mb-1">${item.name}</h4>
                <p class="text-[0.7rem] font-bold text-accent">${item.dist}${item.time ? ' • ' + item.time : ''}</p>
            </div>
        `).join('');

        locationHTML = `
            <div class="mt-24 border-t border-primary/5 pt-24 pb-12">
                <div class="max-w-2xl mx-auto text-center mb-16">
                    <h2 class="font-display text-4xl md:text-5xl font-bold text-primary mb-6 leading-tight">
                        Strategically Located for<br/>Everyday <span class="text-accent">Convenience.</span>
                    </h2>
                    <p class="text-primary/60 text-lg leading-relaxed">
                        ${prop.title} sits at the heart of ${prop.location}, connecting you to every essential destination in under 15 minutes.
                    </p>
                </div>

                <div class="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12 lg:items-stretch">
                    <!-- Map Card -->
                    <div class="lg:col-span-8 bg-primary/5 rounded-[30px] overflow-hidden relative min-h-[400px] lg:min-h-0 flex items-center justify-center group shadow-soft border border-primary/5">
                        ${prop.locationAdvantage.mapIframe ? `
                            <iframe 
                                src="${prop.locationAdvantage.mapIframe}" 
                                class="absolute inset-0 w-full h-full grayscale-[0.2] contrast-[1.1] opacity-90 transition-all duration-700 group-hover:grayscale-0 group-hover:opacity-100" 
                                style="border:0;" 
                                allowfullscreen="" 
                                loading="lazy" 
                                referrerpolicy="no-referrer-when-downgrade">
                            </iframe>
                            
                            <!-- Floating Label Overlay (Pointer-events-none) -->
                            <div class="absolute bottom-6 left-6 z-10 bg-white/90 backdrop-blur-md px-6 py-4 rounded-2xl shadow-luxury border border-white/20 pointer-events-none transition-transform duration-500 group-hover:translate-y-[-4px]">
                                <h3 class="font-display font-bold text-primary text-xl mb-0.5">${mapHub}</h3>
                            </div>
                        ` : `
                            <!-- Desaturated Map Placeholder Fallback -->
                            <div class="absolute inset-0 grayscale opacity-20 pointer-events-none bg-[url('https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80')] bg-cover bg-center"></div>
                            
                            <!-- Floating Hub Card -->
                            <div class="relative z-10 bg-white/90 backdrop-blur-md p-8 rounded-[20px] shadow-luxury border border-white/20 text-center max-w-[280px]">
                                <div class="w-12 h-12 bg-accent rounded-full flex items-center justify-center mx-auto mb-4 shadow-lg">
                                    <i data-lucide="navigation" class="w-6 h-6 text-primary"></i>
                                </div>
                                <h3 class="font-display font-bold text-primary text-2xl mb-1">${mapHub}</h3>
                                <p class="text-[0.7rem] font-black uppercase tracking-[0.2em] text-primary/40">${hubLocation}</p>
                            </div>
                        `}
                    </div>

                    <!-- Primary Advantages -->
                    <div class="lg:col-span-4 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-1 lg:grid-rows-4 gap-4">
                        ${primaryItems}
                    </div>
                </div>

                <!-- Secondary Advantages -->
                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
                    ${secondaryItems}
                </div>
            </div>
        `;
    }

    let videoHTML = '';
    if (prop.video) {
        videoHTML = `
            <div class="border-t border-primary/5 pt-16 pb-12 animate-fade-up">
                <div class="max-w-2xl mx-auto text-center mb-16">
                    <p class="text-[0.6rem] font-black tracking-[0.3em] uppercase text-primary/30 mb-4">Visual Immersion</p>
                    <h2 class="font-display text-[2.5rem] md:text-5xl font-bold text-primary mb-6 leading-tight">
                        Cinematic <span class="text-accent">Property Tour.</span>
                    </h2>
                </div>
                
                <div class="relative aspect-[18/9] rounded-[30px] md:rounded-[32px] overflow-hidden shadow-luxury border border-primary/5 bg-black group max-w-6xl mx-auto hover:border-accent/10 transition-colors duration-500">
                    <video 
                        class="w-full h-full object-cover opacity-90 group-hover:opacity-100 transition-opacity duration-700"
                        controls
                        playsinline
                        preload="metadata"
                        poster="${prop.image || 'https://images.unsplash.com/photo-1500382017468-9049fed747ef?q=80&w=1200&auto=format'}"
                    >
                        <source src="${prop.video}" type="video/mp4">
                        Your browser does not support the video tag.
                    </video>
                </div>
            </div>
        `;
    }

    detailEl.innerHTML = `
        <div class="relative overflow-hidden rounded-3xl mb-12 shadow-luxury group">
            <img src="${prop.image ? sanitize(prop.image) : 'https://images.unsplash.com/photo-1624835824553-6258414afc2f?ixlib=rb-4.0.3&auto=format&fit=crop&w=1000&q=80'}" alt="${safeTitle}" class="w-full h-full object-cover transition-transform duration-1000 group-hover:scale-105" />
            <div class="absolute inset-0 bg-gradient-to-t from-primary/60 via-transparent to-transparent"></div>
        </div>
        
        <div class="flex items-center gap-4 mb-6">
            <span class="px-4 py-1.5 bg-primary text-white text-[0.6rem] font-black uppercase tracking-[0.2em] rounded-full border border-white/10">
                ${sanitize(prop.category || 'Asset')}
            </span>
            ${prop.featured ? '<span class="px-4 py-1.5 bg-accent text-primary text-[0.6rem] font-black uppercase tracking-[0.2em] rounded-full">Featured Estate</span>' : ''}
        </div>

        <h1 class="font-display text-4xl md:text-6xl font-bold text-primary mb-4 leading-tight">${safeTitle}</h1>
        <p class="flex items-center gap-2 text-primary/60 font-medium mb-12">
            <i data-lucide="map-pin" class="w-4 h-4 text-accent"></i> ${safeLoc}
        </p>

        ${featuresHTML}

        <div class="prose prose-primary max-w-none text-lg text-primary/60 leading-relaxed mb-16">
            ${safeDesc}
        </div>

        ${locationHTML}
        ${videoHTML}

        <!-- Testimonials Section -->
        <div class="mt-24 border-t border-primary/5 pt-24 pb-12">
            <div class="flex flex-col md:flex-row justify-between items-start md:items-end gap-8 mb-16">
                <div class="max-w-2xl">
                    <h2 class="font-display text-4xl md:text-[36px] font-bold text-[#001610] mb-4">Voices of the Enclave</h2>
                    <p class="font-sans text-[16px] text-[#4e6073] leading-relaxed">
                        Hear from the families who have already secured their legacy with us.
                    </p>
                </div>
                <div class="flex gap-2">
                    <button class="w-[48px] h-[48px] rounded-[12px] border border-[rgba(113,121,117,0.2)] flex items-center justify-center hover:bg-white transition-all duration-300 group cursor-pointer" aria-label="Previous testimonial">
                        <i data-lucide="arrow-left" class="w-4 h-4 text-[#4e6073] group-hover:text-primary transition-colors"></i>
                    </button>
                    <button class="w-[48px] h-[48px] rounded-[12px] border border-[rgba(113,121,117,0.2)] flex items-center justify-center hover:bg-white transition-all duration-300 group cursor-pointer" aria-label="Next testimonial">
                        <i data-lucide="arrow-right" class="w-4 h-4 text-[#4e6073] group-hover:text-primary transition-colors"></i>
                    </button>
                </div>
            </div>
            <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
                ${(typeof TESTIMONIALS !== 'undefined') ? TESTIMONIALS.map(t => `
                    <article class="bg-[#e6e8e8] p-10 rounded-[8px] relative overflow-hidden flex flex-col justify-between transition-all duration-500 hover:shadow-luxury group">
                        <!-- Decorative Quote -->
                        <div class="absolute -top-4 -left-2 text-[96px] font-display text-[#001610] opacity-5 pointer-events-none select-none">
                            “
                        </div>
                        
                        <p class="font-sans text-[16px] leading-[26px] text-[#001610] mb-8 relative z-10">
                            "${t.text}"
                        </p>
                        
                        <div class="flex items-center gap-4 relative z-10">
                            <div class="w-10 h-10 rounded-[12px] flex items-center justify-center font-sans font-extrabold text-[#001610] text-[16px]" style="background-color: ${t.color}">
                                ${t.initials}
                            </div>
                            <div class="flex flex-col text-left">
                                <h4 class="font-sans font-bold text-[16px] text-[#001610]">${t.name}</h4>
                                <p class="font-sans text-[12px] text-[#4e6073] uppercase tracking-[1.2px]">${t.role}</p>
                            </div>
                        </div>
                    </article>
                `).join('') : ''}
            </div>
        </div>
    `;

    if (window.lucide) window.lucide.createIcons();
    if (window.masterAnimator) window.masterAnimator.refreshObservers();
})();
