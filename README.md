# Advanta Properties — Real Estate Website

A clean, premium property listing website built with **pure HTML, CSS & JavaScript** — no frameworks or build tools required.

## 📁 Folder Structure

```
advanta-properties/
├── index.html                  # Home page
├── pages/
│   ├── properties.html         # All listings with filters
│   ├── property-detail.html    # Single property view (uses ?id= URL param)
│   ├── about.html              # About us + team
│   └── contact.html            # Contact form + office info
├── src/
│   ├── css/
│   │   ├── main.css            # Design tokens, reset, layout, global styles
│   │   └── components.css      # Reusable component styles (cards, forms, etc.)
│   ├── js/
│   │   ├── main.js             # App logic (navbar, slider, listings, search)
│   │   └── utils.js            # Shared helper functions
│   └── data/
│       └── properties.js       # Mock property & agent data (replace with API later)
├── assets/
│   ├── images/                 # Large property & feature images
│   ├── logo/                   # Brand logos
│   ├── icons/                  # Social & UI icons
│   ├── why-choose-us/          # Icons for the investigation section
│   ├── video/                  # Background videos
│   └── fonts/                  # Self-hosted fonts (optional)
└── docs/                       # Project documentation
```

## 🚀 Getting Started

No build step needed. Open `index.html` directly in a browser, or use any static file server:

## 🎨 Design Tokens

All colors, spacing, typography and shadow values are in `src/css/main.css` as CSS custom properties under `:root`. Update them to match the Advanta brand.

## 📦 Adding Real Data

Replace `src/data/properties.js` with a `fetch()` call to your backend API. The `PROPERTIES`, `TESTIMONIALS` and `AGENTS` arrays are the only data sources.

## 🗺️ Pages

| Page | File | Description |
|------|------|-------------|
| Home | `index.html` | Hero, search bar, featured listings, testimonials |
| Properties | `pages/properties.html` | Full listings with filter/sort |
| Property Detail | `pages/property-detail.html` | Single listing + enquiry form |
| About | `pages/about.html` | Story, values, team |
| Contact | `pages/contact.html` | Contact form + office info |
