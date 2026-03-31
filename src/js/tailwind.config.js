/**
 * Advanta Properties — Shared Tailwind CSS Configuration
 * Loaded after the Tailwind CDN on every page.
 * Single source of truth — edit brand colors/fonts here only.
 */
tailwind.config = {
    theme: {
        extend: {
            colors: {
                primary: { DEFAULT: '#134E4A', dark: '#053736', light: '#1E6D68' },
                secondary: { DEFAULT: '#14B8A6' },
                accent: { DEFAULT: '#C9A96A', hover: '#E2C283' },
                dark: { DEFAULT: '#0F0F0F', premium: '#0A0A0A' },
                light: { DEFAULT: '#FFFFFF', premium: '#FAFAFA' },
            },
            fontFamily: {
                sans: ['Inter', 'sans-serif'],
                display: ['"Helvetica Neue"', 'Helvetica', 'Arial', 'sans-serif'],
            },
            boxShadow: {
                premium: '0 20px 40px rgba(0, 0, 0, 0.08)',
                luxury: '0 30px 60px rgba(19, 78, 74, 0.12)',
                soft: '0 10px 30px rgba(0, 0, 0, 0.04)',
            },
            borderRadius: {
                hero: '0px',
                card: '16px',
                pill: '9999px'
            },
            container: {
                center: true,
                padding: {
                    DEFAULT: '1.5rem',
                    lg: '3rem',
                    xl: '5rem',
                },
            },
        }
    }
};
