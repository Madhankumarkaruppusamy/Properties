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
    home: isRoot ? `${b}index.html` : `${b}index.html`,
    props: isRoot ? `${b}pages/properties.html` : `properties.html`,
    about: isRoot ? `${b}pages/about.html` : `about.html`,
    contact: isRoot ? `${b}pages/contact.html` : `contact.html`,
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
        <div class="flex gap-3 lg:gap-3">
          <a href="https://www.linkedin.com/company/110529373/admin/dashboard/" target="_blank" class="w-10 h-10 flex items-center justify-center lg:transition-transform lg:hover:-translate-y-1">
            <img src="${b}assets/icons/social-linkedin.svg" alt="LinkedIn" class="w-full h-full" loading="lazy" />
          </a>
          <a href="https://www.youtube.com/@AdvantaVentures" target="_blank" class="w-10 h-10 flex items-center justify-center lg:transition-transform lg:hover:-translate-y-1">
            <img src="${b}assets/icons/social-youtube.svg" alt="Youtube" class="w-full h-full" loading="lazy" />
          </a>
          <a href="https://www.instagram.com/advanta_properties/" target="_blank" class="w-10 h-10 flex items-center justify-center lg:transition-transform lg:hover:-translate-y-1">
            <img src="${b}assets/icons/social-instagram.svg" alt="Instagram" class="w-full h-full" loading="lazy" />
          </a>
          <a href="https://www.facebook.com/advantaproperty" target="_blank" class="w-10 h-10 flex items-center justify-center lg:transition-transform lg:hover:-translate-y-1">
            <img src="${b}assets/icons/social-facebook.svg" alt="Facebook" class="w-full h-full" loading="lazy" />
          </a>
        </div>
      </div>

    </div>

    <!-- Watermark -->
    <div class="container-premium">
      <div class="mb-12">
        <svg id="advanta-watermark" class="w-full block cursor-default" viewBox="0 0 1000 300" xmlns="http://www.w3.org/2000/svg" aria-hidden="true">
          <defs>
            <!-- Gooey filter: blur + alpha threshold = liquid merge effect -->
            <!-- Filter region: generous so blob travels edge-to-edge -->
            <filter id="advanta-gooey" x="-10%" y="-30%" width="120%" height="160%">
              <!-- Duten extreme surface tension config -->
              <feGaussianBlur in="SourceGraphic" stdDeviation="35" result="blur"/>
              <feColorMatrix in="blur" type="matrix"
                values="1 0 0 0 0
                        0 1 0 0 0
                        0 0 1 0 0
                        0 0 0 50 -15" result="goo"/>
            </filter>
            <!-- Text mask — letters act as the clipping window -->
            <mask id="advanta-text-mask">
              <text x="0" y="260"
                fill="white"
                font-size="285" font-weight="900"
                textLength="1000" lengthAdjust="spacingAndGlyphs"
                style="font-family: 'Melodrama', serif;">
                Advanta
              </text>
            </mask>
          </defs>

          <!-- Mercury blob container: heavily populated via JS -->
          <g mask="url(#advanta-text-mask)">
            <g filter="url(#advanta-gooey)" id="advanta-blob-group">
            </g>
          </g>

          <!-- Stroke outline always on top -->
          <text x="0" y="260"
            fill="none" stroke="#A5844D" stroke-width="1.2"
            font-size="285" font-weight="900"
            textLength="1000" lengthAdjust="spacingAndGlyphs"
            style="font-family: 'Melodrama', serif;">
            Advanta
          </text>
        </svg>
      </div>

      <!-- Copyright bar -->
      <div class="flex flex-col md:flex-row items-center justify-between gap-8 py-6 border-t border-white">
        <p class="text-[0.6rem] font-bold uppercase tracking-[0.2em] text-white">© 2026 Advanta Properties</p>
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

    // Duten physics emulation: Generate ~180 circles with randomized mass and radii
    var blobGroup = document.getElementById('advanta-blob-group');
    var circleCount = 180;
    var blobHtml = '';
    
    var curX = [], tgtX = [], velX = [];
    var curY = [], tgtY = [], velY = [];
    var baseR = [];
    var dropStiffness = [];
    
    for (var i = 0; i < circleCount; i++) {
        // Create a spectrum of masses. A few giant core pools, many medium drops, and lots of tiny trailers.
        var r;
        var stiffnessFactor;
        if (i < 10) {
            // Massive pools: track fast
            r = 50 + Math.random() * 25; // 50-75
            stiffnessFactor = 0.9 + Math.random() * 0.1; 
        } else if (i < 60) {
            // Medium body: medium tracking
            r = 15 + Math.random() * 25; // 15-40
            stiffnessFactor = 0.5 + Math.random() * 0.4;
        } else {
            // Tiny droplets: drag heavily to create the "snake" tail
            r = 2 + Math.random() * 10;  // 2-12
            stiffnessFactor = 0.2 + Math.random() * 0.3;
        }
        
        blobHtml += '<circle class="a-drop" cx="500" cy="450" r="' + r.toFixed(1) + '" fill="#A5844D"/>';
        
        curX.push(500); tgtX.push(500); velX.push(0);
        curY.push(450); tgtY.push(450); velY.push(0);
        baseR.push(r);
        dropStiffness.push(stiffnessFactor);
    }
    
    blobGroup.innerHTML = blobHtml;
    var drops = Array.from(wm.querySelectorAll('.a-drop'));

    var active = false;
    var rafId = null;
    var startTime = Date.now();

    // Apply baseline CSS transition to the blob group for fading
    blobGroup.style.transition = 'opacity 1s ease-in-out';
    blobGroup.style.opacity = '0'; // Start invisible

    // Base spring constants. Duten uses very snappy returns for pure water pooling.
    var baseStiffness = 0.05;
    var baseDamping = 0.65;

    // ── SVG coordinate helper ────────────────────────────────────────────────
    function toSvgCoords(evt) {
      var pt = wm.createSVGPoint();
      pt.x = evt.clientX;
      pt.y = evt.clientY;
      var loc = pt.matrixTransform(wm.getScreenCTM().inverse());
      return { x: loc.x, y: loc.y };
    }

    // ── Native spring RAF loop (2D tracking) ──────────────────────────────────
    function springTick() {
      var settling = false;
      var elapsed = (Date.now() - startTime) * 0.005;

      drops.forEach(function (drop, i) {
        var s = baseStiffness * dropStiffness[i];

        // Horizontal Spring
        var dx = tgtX[i] - curX[i];
        velX[i] = velX[i] * baseDamping + dx * s;
        curX[i] += velX[i];

        // Vertical Spring (follow cursor Y)
        var dy = tgtY[i] - curY[i];
        velY[i] = velY[i] * baseDamping + dy * s;
        curY[i] += velY[i];

        // Natural pulsing and organic volume shifts
        var ripple1 = Math.sin(elapsed + i * 0.5) * (baseR[i] * 0.05); // Wobble scales with size
        // Expand/pool slightly when moving fast to simulate splashing stretch
        var swell = Math.min((Math.abs(velX[i]) + Math.abs(velY[i])) * 0.2, 20); 
        var finalR = baseR[i] + ripple1 + swell;

        drop.setAttribute('cx', curX[i].toFixed(1));
        drop.setAttribute('cy', curY[i].toFixed(1));
        drop.setAttribute('r', finalR.toFixed(1));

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
      for (var i = 0; i < circleCount; i++) {
        // Spread them deterministically based on their array index to form an organic pool 
        // This stops them from stacking into a perfect sphere singularity when resting
        var spiralX = Math.cos(i) * (i % 30);
        var spiralY = Math.sin(i) * (i % 30);
        tgtX[i] = svgX + spiralX;
        tgtY[i] = svgY + spiralY; 
      }
    }

    var hideTimeout = null;

    function hideBlob() {
      active = false;
      blobGroup.style.opacity = '0'; // Immediately fade out softly without moving down
    }

    // ── Event handlers ───────────────────────────────────────────────────────
    wm.addEventListener('mouseenter', function (evt) {
      active = true;
      var coords = toSvgCoords(evt);
      blobGroup.style.opacity = '1';

      // Snap cx/cy to cursor instantly on enter so it appears right under the mouse
      for (var i = 0; i < circleCount; i++) {
        var spiralX = Math.cos(i) * (i % 30);
        var spiralY = Math.sin(i) * (i % 30);
        curX[i] = coords.x + spiralX;
        tgtX[i] = coords.x + spiralX;
        velX[i] = 0;

        curY[i] = coords.y + spiralY;
        tgtY[i] = coords.y + spiralY;
        velY[i] = 0;

        drops[i].setAttribute('cx', curX[i]);
        drops[i].setAttribute('cy', curY[i]);
      }

      ensureLoop();
    });

    wm.addEventListener('mousemove', function (evt) {
      if (!active) {
          active = true;
          blobGroup.style.opacity = '1';
          ensureLoop();
      }
      var coords = toSvgCoords(evt);
      setTarget(coords.x, coords.y);
      
      // Reset the idle hide timeout
      clearTimeout(hideTimeout);
      hideTimeout = setTimeout(hideBlob, 300); // 300ms idle fades it out

      ensureLoop();
    });

    wm.addEventListener('mouseleave', function () {
      clearTimeout(hideTimeout);
      hideBlob();
    });
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initWatermarkAnim);
  } else {
    initWatermarkAnim();
  }
})();
