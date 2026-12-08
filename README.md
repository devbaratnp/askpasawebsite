# askpasawebsite

Static website for **AskPasa** (askpasa.com), a Nepal-focused business discovery platform. Tagline: *Discover What's Around You.*

Plain HTML, CSS and JavaScript. No build step: open `index.html` in a browser, or deploy the folder to any static host (Vercel, GitHub Pages, Hostinger).

## Pages

**Discover**
- `index.html`: homepage, search hero with autocomplete, categories, featured, cities, recent listings, A–Z, guides
- `search.html`: search with filters (category, area, verified, open now), sorting, paging and shareable URLs
- `business.html?id=…`: business profile with gallery, hours, map, verification details, similar places
- `categories.html`, `category.html?slug=…[&sub=…]`: all categories with their sub-categories, and one category or sub-category (two levels: Category › Sub-category)
- `cities.html`, `city.html?slug=…`: all cities and one city
- `guides.html`, `guide.html?slug=…`: local guides

- `emergency.html`: emergency services listed on AskPasa (hospitals, ambulances, 24-hour pharmacies, towing, emergency repairs) by city and type, plus national helplines

**For businesses**
- `add-business.html`: 5-step listing form with draft saving
- `claim.html?id=…`: claim an existing listing
- `dashboard.html`: business portal with its own sidebar: overview with stats and charts, listings, enquiries inbox, analytics, advertising, plan and billing, saved places, settings (sample data)
- `advertise.html`: listing plans, banner ad spaces and advertising enquiry
- `admin.html`: moderator review queue (prototype)

**Accounts and info**
- `login.html`, `register.html`
- `about.html`, `contact.html`, `verification.html`, `report.html`
- `privacy.html`, `terms.html` (drafts, need legal review), `404.html`

## How search works

All search runs in the browser (`AP.search` in `assets/js/app.js`). It matches every word of the query against business names, services, categories, areas, cities and descriptions, and ranks name matches highest. The query and filters live in the URL, so any search can be shared. At most one sponsored listing is shown, pinned on top and labelled "Sponsored", and only when it matches the search.

With a real backend, replace `assets/js/data.js` with an API call and move the search to the server (for example MySQL full-text search or Meilisearch).

## Ad spaces

Banner ad spaces (`AP.ad(slot, size)` in `app.js`) sit on the homepage, search results, category, city and business pages. The list of spaces is `AP.adSlots`. Until an ad is booked in `AP.ads` (`{ slot, img, href, alt }`), each space shows a placeholder that links to the advertise page. Every banner is labelled "Advertisement".

## Code layout

- `assets/css/site.css`: all styles
- `assets/js/data.js`: sample categories, cities, businesses and guides
- `assets/js/app.js`: autocomplete, search and HTML helpers
- `assets/js/components.js`: shared `<ap-header>` (with sticky search) and `<ap-footer>` components
- `DEVELOPMENT.md`: page template, helpers and CSS classes for adding pages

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

- Emergency services: confirm each listed service really runs 24 hours or offers emergency call-outs before showing it, and check the national helplines in `AP.emergency`.
- Every business in `data.js` is fictional sample content. Phone numbers, addresses, prices and contact details are `[placeholders]`.
- Photos are Unsplash stock images loaded from images.unsplash.com. Replace them with real photos of businesses and places.
- Forms, sign-in, the dashboard and the admin queue are front-end only. They need the backend (accounts, listings, review workflow).
- The privacy policy and terms are drafts and must be reviewed by a lawyer.
