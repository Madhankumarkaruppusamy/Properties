/**
 * Advanta Properties — Shared Tailwind CSS Configuration
 * Loaded after the Tailwind CDN on every page.
 * Single source of truth — edit brand colors/fonts here only.
 */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: { DEFAULT: '#0F0F0F', dark: '#000000', light: '#1F1F1F' },
                accent: { DEFAULT: '#C9A96A', hover: '#E2C283' },
                dark: { DEFAULT: '#0F0F0F', 2: '#1A1A1A' },
                light: { DEFAULT: '#FFFFFF', grey: '#F5F5F5' },
                brand: { green: '#053736' }
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
            },
            boxShadow: {
                card: '0 10px 40px rgba(0, 0, 0, 0.08)',
                premium: '0 20px 40px rgba(0, 0, 0, 0.15)',
            },
            borderRadius: {
                hero: '0px', // More modern/luxury feel than rounded
                card: '12px'
            },
        }
    }
};
