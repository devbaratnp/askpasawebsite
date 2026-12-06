# askpasawebsite

Static website for **AskPasa** (askpasa.com), a Nepal-focused business discovery platform. Tagline: *Discover What's Around You.*

## Pages

| File | Page |
|---|---|
| `index.html` | Homepage: search, categories, featured businesses, cities, guides |
| `search.html` | Search results with filters |
| `business.html` | Business profile (sample: Thamel Spice Kitchen) |
| `add-business.html` | Add Your Business form, step 1 of 5 |

Plain HTML and CSS with a small script for the mobile menu. No build step: open `index.html` in a browser, or serve the folder with any static host (GitHub Pages, Hostinger, Netlify).

## Docs

`docs/` holds the original brand and product package:

- `docs/brand-overview.md`: brand purpose, positioning, colours, type and logo rules
- `docs/prd.md`: product requirements for the website, mobile app and admin panel
- `docs/business-goals.md`: business model, goals, metrics and monetisation plan
- `docs/assets/`: logo artwork and concept boards

## Brand

- Colours: Deep Teal `#0F4C5C`, Lime `#84CC16`, Soft Green `#E6F7ED`, Light `#F8FAFC`, Slate `#647280`
- Font: Plus Jakarta Sans (Google Fonts)
- Logo files in `assets/` are cut from the concept artwork. Replace them with the final vector logo before launch.

## Before launch

- Business names, phone numbers, addresses and descriptions are sample or `[placeholder]` content.
- Grey photo boxes need real photos of businesses and places.
- Search, filters and forms are front-end only. They need a backend (listings, admin review, accounts).
