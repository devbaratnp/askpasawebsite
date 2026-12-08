# AskPasa front-end: how pages are built

Plain HTML, one shared stylesheet and two shared scripts. No build step, no framework.

## Files

- `assets/css/site.css`: every style. Do not add `<style>` blocks to pages; use the classes below. Small one-off inline `style=""` for spacing is fine.
- `assets/js/data.js`: sample data on `window.AP`: `AP.categories` (each with `subs`: its sub-categories), `AP.cities`, `AP.businesses` (each with `category` and `sub`), `AP.guides`, `AP.emergency` (national helplines). A business with an emergency service has `emergency` set to what it offers, for example "Ambulance, 24 hours".
- `assets/js/app.js`: autocomplete, search engine and HTML helpers.
- `assets/js/components.js`: the shared `<ap-header>` and `<ap-footer>` components. Edit the nav and footer links at the top of this file; every page updates.

## Page template

Every page uses exactly this shell. Set `active` on `<ap-header>` to highlight a nav link: `home`, `search`, `categories`, `cities`, `guides`, `advertise`, `emergency`, or leave it out.

```html
<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page title | AskPasa</title>
<meta name="description" content="One sentence about this page.">
<meta name="theme-color" content="#0F4C5C">
<link rel="icon" type="image/png" href="assets/favicon.png">
<link rel="apple-touch-icon" href="assets/apple-touch-icon.png">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
<link rel="stylesheet" href="assets/css/site.css">
</head>
<body>
<ap-header active=""></ap-header>
<main>
  <!-- page content -->
</main>
<ap-footer></ap-footer>
<script src="assets/js/data.js"></script>
<script src="assets/js/app.js"></script>
<script src="assets/js/components.js"></script>
<script>
AP.ready(function () {
  // page logic: runs after header/footer, selects and autocomplete are ready
});
</script>
</body>
</html>
```

## Business portal

`dashboard.html` is an app-style portal with its own sidebar and top bar, so it does not use `<ap-header>` or `<ap-footer>`. Its styles are the `pt-` classes in the "Business portal" section of `site.css`. Sections switch by URL hash (`#overview`, `#listings`, `#enquiries`, `#analytics`, `#advertising`, `#billing`, `#saved`, `#settings`). All numbers, enquiries and campaigns are seeded sample data, labelled "Sample data" on the page, until the backend provides real ones.

## Shared components

- `<ap-header active="search">`: logo, sticky search bar (with autocomplete and city picker), Sign in, Add Your Business, the nav row, and the mobile menu.
- `<ap-footer>`: link columns, legal links and copyright.

Both are custom elements defined in `assets/js/components.js`. The header search fields have ids `hs-form`, `hs-q` and `hs-city`, so a page can read or drive them (search.html does).

## JavaScript helpers (from app.js)

| Helper | Returns |
|---|---|
| `AP.icon(name, size)` | inline SVG string. Names: search, pin, shield, check, phone, whatsapp, globe, clock, arrow, chevron, menu, close, heart, share, flag, store, megaphone, filter, map, user, mail, grid, chart, edit, image, plus, sparkle, and every category icon (utensils, bag, health, cap, car, home, bed, compass, wrench, briefcase, laptop, scissors, bank) |
| `AP.img(unsplashId, w, h)` | Unsplash URL for an id like `photo-1694923450868-b432a8ee52aa` |
| `AP.esc(text)` | HTML-escaped text. Always escape data you put into HTML |
| `AP.param(name)` | URL query parameter |
| `AP.cat(slug)`, `AP.city(slug)`, `AP.biz(id)` | lookup by slug/id |
| `AP.countBy('category' or 'city', slug)` | number of businesses |
| `AP.sub(catSlug, subSlug)`, `AP.countSub(catSlug, subSlug)` | sub-category `{ slug, name }`, and its number of businesses |
| `AP.catPath(b, short)` | "Healthcare › Dental" for a business |
| `AP.categoryUrl(catSlug, subSlug)` | link to category.html, with the sub-category if given |
| `AP.ad(slot, size)` | ad space HTML; size `leaderboard` or `rectangle`; slots are listed in `AP.adSlots` |
| `AP.emergencyBiz(citySlug)` | businesses with an emergency service (`b.emergency` says what), grouped by `AP.sosTypes` |
| `AP.sosStrip(citySlug)`, `AP.sosBizCard(b)`, `AP.sosBadge(b)` | red emergency-services strip, one service as a card with Call, and its badge |
| `AP.sosCard(e)` | one national helpline number (`AP.emergency`) as a card |
| `AP.search({ q, category, sub, city, areas, letter, verified, open, sort })` | `{ sponsored, results, total }` |
| `AP.card(b, {sponsored})` | business card HTML (for grids) |
| `AP.row(b, {sponsored})` | wide business row HTML (for result lists) |
| `AP.miniRow(b)` | compact row with thumbnail (for lists in cards) |
| `AP.photoTile(href, img, title, sub, count)` | photo tile with gradient caption (cities, categories) |
| `AP.trustBadge(b)`, `AP.openBadge(b)` | badge HTML |
| `AP.isOpen(b)`, `AP.hoursText(b)`, `AP.fmtDate(iso)` | hours and dates |
| `AP.searchUrl({q, city, category})` | link to search.html |

Static HTML can get an icon with `<span data-icon="shield" data-size="20"></span>` (only for markup present at page load). In markup you build in JS, call `AP.icon()`.

Any `<select data-cities="All of Nepal">` is filled with cities, any `<select data-categories="All categories">` with categories. Any `<input data-suggest>` inside a `<form>` gets autocomplete; put `data-suggest-host` on the form.

## CSS classes

- Layout: `container`, `container-sm` (narrow, for forms and articles), `section` (top spacing), `section-head` (h2 + p on the left, link on the right), `grid grid-2|grid-3|grid-4|grid-auto`, `layout` > `main` + `aside` (sidebar layout; add `aside-left` to put the aside on the left).
- Inner page hero: `<section class="page-hero">` with `breadcrumb`, `h1`, `p.lead`. Photo version: `class="page-hero has-img" style="background-image:url('...')"`.
- Surfaces: `card` (white, bordered), `card-soft` (soft green), `band` (dark teal call-to-action panel, use `eyebrow`, `h2`, `p` inside).
- Buttons: `btn` + `btn-primary` (teal) | `btn-accent` (lime) | `btn-outline` | `btn-ghost` | `btn-light` (on dark backgrounds); sizes `btn-sm`, `btn-block`.
- Badges: `badge` + `badge-verified` | `badge-owner` | `badge-sponsored` | `badge-open` | `badge-closed` | `badge-new`. Status pills: `status status-draft|pending|changes|approved|rejected`.
- Chips: `chips` wrapper, `chip`, `chip is-active`.
- Forms: `form` (column with gaps), `field` > `label` + `input.input` / `select.select` / `textarea.textarea` + `p.help`; `row-2` for two fields side by side; `radio-cards`; `check` (checkbox row); `form-actions`; `alert alert-ok|info|warn|bad`; `stepper` > `li.is-current|is-done` > `span.n`.
- Auth pages: `auth-wrap` > `auth-art` (photo side, with `.cap` > h2 + p) + `auth-form` > `.box`.
- Dashboards: `dash` > `nav.dash-nav` (links, `is-active`) + `div.dash-main`; `stats` > `stat` (b + span); `table-wrap` > `table.table`; `tabs`.
- Pricing: `plan`, `plan is-featured`, `price`.
- Text: `prose` for articles and legal pages; `eyebrow`; `muted`; `link-arrow`.
- Tiles: `cat-tile` (icon + name + count), `photo-tile` (via `AP.photoTile`), `az` (A–Z letters).
- Sub-categories: `cat-tree` > `cat-node` (category with its sub-category list); `sub-tiles` > `sub-tile` (`is-active`).
- Ads and emergency: `ad`, `ad-leaderboard`, `ad-rectangle` (from `AP.ad`); `sos-strip`, `sos-grid` > `sos-card`.
- Empty states: `empty` > h2 + p + `chips`.

## Rules

- Brand: Deep Teal `#0F4C5C`, Lime `#84CC16`, Plus Jakarta Sans. Never use lime for body text on white.
- Copy is plain, short and specific. No invented statistics, testimonials or prices. Missing facts are `[PLACEHOLDER]` in square brackets.
- Verified vs owner-submitted is always visible. Paid placements always say "Sponsored"; banner ads always say "Advertisement".
- Real elements: `<button>`, `<a href>`, `<label>` with every input. Icon-only buttons get `aria-label`.
- Pages must work at 390px wide: grids collapse via the CSS, nothing overflows sideways.
- Forms have no backend yet. On submit: `preventDefault()`, validate required fields (add `is-invalid` and an `error-text` under the field), then show a success `alert` and explain what happens next. Use `localStorage` (wrapped in try/catch) only for drafts and demo sign-in state.
