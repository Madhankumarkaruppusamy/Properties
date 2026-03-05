/**
 * Advanta Properties — Shared Tailwind CSS Configuration
 * Loaded after the Tailwind CDN on every page.
 * Single source of truth — edit brand colors/fonts here only.
 */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: { DEFAULT: '#1a6b4a', dark: '#134f37', light: '#e8f5ef' },
                accent: '#d4a843',
                dark: { DEFAULT: '#12192b', 2: '#1e2a3a' },
            },
            fontFamily: {
                sans: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
                display: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
            },
            boxShadow: {
                card: '0 2px 12px rgba(26,107,74,.08)',
            },
            borderRadius: {
                hero: '25px',
            },
        }
    }
};
