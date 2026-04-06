/**
 * Advanta Properties — Utility Functions
 */

/**
 * Sanitize a string for safe HTML injection — prevents XSS.
 * Use this on ANY external / user-supplied data before setting innerHTML.
 * @param {*} val
 * @returns {string} HTML-entity-escaped string
 */
function sanitize(val) {
    const d = document.createElement('div');
    d.textContent = String(val ?? '');
    return d.innerHTML;
}

/**
 * Format a number as Indian Rupees
 * @param {number} amount
 * @returns {string}
 */
function formatPrice(amount) {
    if (amount >= 1_000_0000) {
        return `₹${(amount / 10_000_000).toFixed(2)} Cr`;
    }
    if (amount >= 100_000) {
        return `₹${(amount / 100_000).toFixed(2)} L`;
    }
    return `₹${amount.toLocaleString('en-IN')}`;
}

/**
 * Format price with rent suffix
 * @param {number} amount
 * @param {string} type - 'buy' | 'rent'
 * @returns {{main: string, suffix: string}}
 */
function formatPropertyPrice(amount, type) {
    return {
        main: formatPrice(amount),
        suffix: type === 'rent' ? '/mo' : ''
    };
}

/**
 * Animated counter from 0 to target
 * @param {HTMLElement} el
 * @param {number} target
 * @param {number} duration ms
 */
function animateCounter(el, target, duration = 2000) {
    if (!window.anime) {
        el.textContent = target;
        return;
    }
    
    // Use Anime.js for premium smooth interpolation
    anime({
        targets: el,
        innerHTML: [0, target],
        round: 1, // precise integer increments
        easing: 'easeOutExpo',
        duration: duration
    });
}

/**
 * Debounce a function
 * @param {Function} fn
 * @param {number} delay
 */
function debounce(fn, delay = 300) {
    let timer;
    return (...args) => {
        clearTimeout(timer);
        timer = setTimeout(() => fn(...args), delay);
    };
}

/**
 * Get URL query param
 * @param {string} key
 */
function getParam(key) {
    return new URLSearchParams(window.location.search).get(key) || '';
}

/**
 * Truncate string
 * @param {string} str
 * @param {number} maxLen
 */
function truncate(str, maxLen = 80) {
    return str.length > maxLen ? str.slice(0, maxLen).trimEnd() + '…' : str;
}
