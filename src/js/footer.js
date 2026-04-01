/**
 * Advanta Properties — Shared Footer Component
 *
 * Injects the site-wide footer into <div id="footer-root" data-base="[prefix]">.
 * The data-base attribute resolves relative asset/link paths:
 *   - Root page (index.html)   → data-base=""
 *   - Subpages (pages/*.html)  → data-base="../"
 *
 * This script runs synchronously before main.js so that Lucide icons
 * are present in the DOM when main.js calls lucide.createIcons().
 */
(function () {
  const root = document.getElementById('footer-root');
  if (!root) return;

  // Base prefix — '' for root, '../' for all pages/ subpages
  const b = (root.dataset.base !== undefined) ? root.dataset.base : '';

  // Nav links differ by depth: subpages use filenames, root needs pages/ prefix
  const isRoot = b === '';
  const links = {
    home:     isRoot ? `${b}index.html`           : `${b}index.html`,
    props:    isRoot ? `${b}pages/properties.html` : `properties.html`,
    about:    isRoot ? `${b}pages/about.html`      : `about.html`,
    contact:  isRoot ? `${b}pages/contact.html`    : `contact.html`,
  };

  root.outerHTML = `
  <footer class="bg-primary pt-12 transition-colors duration-500 text-white">
    <div class="container-premium grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-16 pb-16">

      <!-- Brand -->
      <div>
        <a href="${links.home}" class="block mb-4">
          <img src="${b}assets/logo/advanta-logo.svg" alt="Advanta Properties" class="h-16 w-auto" loading="lazy" />
        </a>
        <p class="text-xs font-medium leading-loose text-white max-w-xs">Facilitating the acquisition of high-yield architectural landmarks with absolute discretion.</p>
      </div>

      <!-- QUICK LINKS -->
      <div>
        <h4 class="text-accent text-[0.6rem] font-black mb-6 uppercase tracking-[0.3em]">QUICK LINKS</h4>
        <div class="flex flex-col gap-4">
          <a href="${links.home}"    class="text-[0.65rem] font-bold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300">Home</a>
          <a href="${links.props}"   class="text-[0.65rem] font-bold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300">Properties</a>
          <a href="${links.about}"   class="text-[0.65rem] font-bold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300">About</a>
          <a href="${links.contact}" class="text-[0.65rem] font-bold uppercase tracking-widest text-white hover:text-accent transition-colors duration-300">Contact</a>
        </div>
      </div>

      <!-- CONTACT US -->
      <div>
        <h4 class="text-accent text-[0.6rem] font-black mb-6 uppercase tracking-[0.3em]">CONTACT US</h4>
        <div class="flex flex-col gap-4">
          <p class="text-[0.65rem] font-bold uppercase tracking-widest text-white flex items-center gap-2"><i data-lucide="mail" class="w-3.5 h-3.5 flex-shrink-0"></i> advisory@advantaproperties.in</p>
          <p class="text-[0.65rem] font-bold uppercase tracking-widest text-white flex items-center gap-2"><i data-lucide="map-pin" class="w-3.5 h-3.5 flex-shrink-0"></i> Coimbatore, India</p>
          <p class="text-[0.65rem] font-bold uppercase tracking-widest text-white flex items-center gap-2"><i data-lucide="phone" class="w-3.5 h-3.5 flex-shrink-0"></i> +91 9876543210</p>
        </div>
      </div>

      <!-- Social Media -->
      <div>
        <h4 class="text-accent text-[0.6rem] font-black mb-6 uppercase tracking-[0.3em]">Social Media</h4>
        <div class="flex gap-4 items-center">
          <a href="#" aria-label="Instagram" class="hover:opacity-80 hover:-translate-y-1 transition-all duration-300">
            <img src="${b}assets/icons/social-instagram.svg" alt="Instagram" class="w-10 h-10" loading="lazy" />
          </a>
          <a href="#" aria-label="Facebook" class="hover:opacity-80 hover:-translate-y-1 transition-all duration-300">
            <img src="${b}assets/icons/social-facebook.svg" alt="Facebook" class="w-10 h-10" loading="lazy" />
          </a>
          <a href="#" aria-label="LinkedIn" class="hover:opacity-80 hover:-translate-y-1 transition-all duration-300">
            <img src="${b}assets/icons/social-linkedin.svg" alt="LinkedIn" class="w-10 h-10" loading="lazy" />
          </a>
          <a href="#" aria-label="YouTube" class="hover:opacity-80 hover:-translate-y-1 transition-all duration-300">
            <img src="${b}assets/icons/social-youtube.svg" alt="YouTube" class="w-10 h-10" loading="lazy" />
          </a>
        </div>
      </div>

    </div>

    <!-- Watermark -->
    <div class="container-premium">
      <div class="mb-12">
        <svg id="advanta-watermark" class="w-full block cursor-default" viewBox="0 0 1000 230" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <!-- Gooey filter: blur + alpha threshold = liquid merge effect -->
            <!-- Filter region: generous so blob travels edge-to-edge -->
            <filter id="advanta-gooey" x="-5%" y="-30%" width="110%" height="160%">
              <feGaussianBlur in="SourceGraphic" stdDeviation="6" result="blur"/>
              <feColorMatrix in="blur" type="matrix"
                values="1 0 0 0 0
                        0 1 0 0 0
                        0 0 1 0 0
                        0 0 0 26 -11" result="goo"/>
            </filter>
            <!-- Text mask — letters act as the clipping window -->
            <mask id="advanta-text-mask">
              <text x="0" y="205"
                fill="white"
                font-size="227" font-weight="900"
                textLength="1000" lengthAdjust="spacingAndGlyphs"
                style="font-family: 'Melodrama', serif;">
                Advanta
              </text>
            </mask>
          </defs>

          <!-- Mercury blob: 9 circles in a bell-curve cluster, all track cursor X via JS -->
          <g mask="url(#advanta-text-mask)">
            <g filter="url(#advanta-gooey)">
              <!-- Uniform radii: reduced to 22 for a more compact, refined bead -->
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
              <circle class="a-drop" cx="500" cy="350" r="22" fill="#A5844D"/>
            </g>
          </g>

          <!-- Stroke outline always on top -->
          <text x="0" y="205"
            fill="none" stroke="#A5844D" stroke-width="1.2"
            font-size="227" font-weight="900"
            textLength="1000" lengthAdjust="spacingAndGlyphs"
            style="font-family: 'Melodrama', serif;">
            Advanta
          </text>
        </svg>
      </div>

      <!-- Copyright bar -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-8 py-6 border-t border-white">
        <p class="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white">© 2026 Advanta Properties. All rights reserved.</p>
        <div class="flex items-center gap-10">
          <a href="#" class="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white hover:text-accent transition-colors">Privacy Policy</a>
          <a href="#" class="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white hover:text-accent transition-colors">Terms of Service</a>
        </div>
      </div>
    </div>
  </footer>`;
})();


// ─── Mercury-blob Advanta watermark ──────────────────────────────────────────
// A tight cluster of 9 gooey circles forms one cohesive liquid blob.
// cx (horizontal) is driven by a native rAF spring loop for silky-smooth
// cursor tracking — no per-frame anime() calls, no jank.
// cy (vertical) is driven by anime.js only on enter/leave.
// ─────────────────────────────────────────────────────────────────────────────
(function () {
  function initWatermarkAnim() {
    var wm = document.getElementById('advanta-watermark');
    if (!wm || typeof anime === 'undefined') return;

    var drops = Array.from(wm.querySelectorAll('.a-drop'));

    // Compact horizontal offsets — concentrated for a shorter, viscous bead
    var offsets = [-32, -24, -16, -8, 0, 8, 16, 24, 32];

    // Spring state for 2D tracking (X and Y per drop)
    var curX   = drops.map(function () { return 500; });
    var tgtX   = drops.map(function () { return 500; });
    var velX   = drops.map(function () { return 0; });

    var curY   = drops.map(function () { return 350; });
    var tgtY   = drops.map(function () { return 350; });
    var velY   = drops.map(function () { return 0; });

    var active = false;
    var rafId  = null;
    var startTime = Date.now();

    // Base radii to oscillate from
    var baseR = drops.map(function (d) { return parseFloat(d.getAttribute('r')); });

    // Vertical positions
    var restCY = 350;   // hidden below viewBox
    var liveCY = 115;   // centre of letter cap-height region

    // Spring constants — slowed down for a more premium, viscous "heavy" honey feel
    var baseStiffness = 0.018; 
    var baseDamping   = 0.90;  
    
    // Per-drop lag factors: outer drops trail behind more
    var dropStiffness = [0.4, 0.6, 0.8, 0.95, 1.0, 0.95, 0.8, 0.6, 0.4];

    // ── SVG coordinate helper ────────────────────────────────────────────────
    function toSvgCoords(evt) {
      var pt   = wm.createSVGPoint();
      pt.x     = evt.clientX;
      pt.y     = evt.clientY;
      var loc  = pt.matrixTransform(wm.getScreenCTM().inverse());
      return { x: loc.x, y: loc.y };
    }

    // ── Native spring RAF loop (2D tracking) ──────────────────────────────────
    function springTick() {
      var settling = false;
      var elapsed  = (Date.now() - startTime) * 0.005;

      drops.forEach(function (drop, i) {
        var s = baseStiffness * dropStiffness[i]; 

        // Horizontal Spring
        var dx   = tgtX[i] - curX[i];
        velX[i]  = velX[i] * baseDamping + dx * s;
        curX[i] += velX[i];

        // Vertical Spring (follow cursor Y)
        var dy   = tgtY[i] - curY[i];
        velY[i]  = velY[i] * baseDamping + dy * s;
        curY[i] += velY[i];
        
        // Liquid surface tension
        var ripple1 = Math.sin(elapsed + i * 1.5) * 2.0;
        var ripple2 = Math.cos(elapsed * 0.7 + i) * 1.5;
        var swell   = (Math.abs(velX[i]) + Math.abs(velY[i])) * 0.15; 
        var finalR  = baseR[i] + ripple1 + ripple2 + swell;

        drop.setAttribute('cx', curX[i].toFixed(1));
        drop.setAttribute('cy', curY[i].toFixed(1));
        drop.setAttribute('r',  finalR.toFixed(1));

        if (Math.abs(velX[i]) > 0.05 || Math.abs(dx) > 0.05 || Math.abs(dy) > 0.05) settling = true;
      });
      // Keep looping while active OR while the blob is still settling
      if (active || settling) {
        rafId = requestAnimationFrame(springTick);
      } else {
        rafId = null;
      }
    }

    function ensureLoop() {
      if (!rafId) rafId = requestAnimationFrame(springTick);
    }

    function setTarget(svgX, svgY) {
      offsets.forEach(function (off, i) { 
        tgtX[i] = svgX + off; 
        tgtY[i] = svgY; // All follow the same mouse Y
      });
    }

    // ── Event handlers ───────────────────────────────────────────────────────
    wm.addEventListener('mouseenter', function (evt) {
      active = true;
      var coords = toSvgCoords(evt);

      // Snap cx/cy to cursor instantly on enter
      offsets.forEach(function (off, i) {
        curX[i] = coords.x + off;
        tgtX[i] = coords.x + off;
        velX[i] = 0;

        // curY stays at restCY (350), tgtY moves to cursor Y for the "rise"
        tgtY[i] = coords.y;
        velY[i] = 0;
        
        drops[i].setAttribute('cx', curX[i]);
      });

      ensureLoop();
    });

    wm.addEventListener('mousemove', function (evt) {
      if (!active) return;
      var coords = toSvgCoords(evt);
      setTarget(coords.x, coords.y);
      ensureLoop();
    });

    wm.addEventListener('mouseleave', function () {
      active = false;
      // When leaving, set all target Ys to return to resting position
      offsets.forEach(function (off, i) {
        tgtY[i] = restCY;
      });
      ensureLoop();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWatermarkAnim);
  } else {
    initWatermarkAnim();
  }
})();
