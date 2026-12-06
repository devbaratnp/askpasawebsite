/* AskPasa — shared site script.
   Renders the header and footer, the mobile menu, autocomplete, and exposes
   helpers (AP.search, AP.card, AP.row, AP.icon ...) that every page uses. */
(function () {
  var AP = (window.AP = window.AP || {});

  /* ---------- Utilities ---------- */
  AP.esc = function (s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  };
  AP.img = function (id, w, h) {
    return 'https://images.unsplash.com/' + id + '?auto=format&fit=crop&q=70&w=' + (w || 800) + (h ? '&h=' + h : '');
  };
  AP.param = function (name) { return new URLSearchParams(location.search).get(name) || ''; };
  AP.cat = function (slug) { return (AP.categories || []).filter(function (c) { return c.slug === slug; })[0]; };
  AP.city = function (slug) { return (AP.cities || []).filter(function (c) { return c.slug === slug; })[0]; };
  AP.biz = function (id) { return (AP.businesses || []).filter(function (b) { return b.id === id; })[0]; };
  AP.countBy = function (key, val) { return AP.businesses.filter(function (b) { return b[key] === val; }).length; };
  AP.fmtDate = function (iso) {
    var d = new Date(iso + 'T00:00:00');
    return d.toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' });
  };
  AP.searchUrl = function (o) {
    var p = new URLSearchParams();
    Object.keys(o || {}).forEach(function (k) { if (o[k]) p.set(k, o[k]); });
    var s = p.toString();
    return 'search.html' + (s ? '?' + s : '');
  };

  /* Nepal time, so "Open now" is right wherever the visitor is. */
  function nepalNow() {
    var parts = new Intl.DateTimeFormat('en-GB', { timeZone: 'Asia/Kathmandu', hour: '2-digit', minute: '2-digit', weekday: 'short', hour12: false }).formatToParts(new Date());
    var o = {}; parts.forEach(function (p) { o[p.type] = p.value; });
    return { mins: (+o.hour % 24) * 60 + (+o.minute), day: o.weekday };
  }
  function toMins(t) { var p = t.split(':'); return (+p[0]) * 60 + (+p[1]); }
  AP.isOpen = function (b) {
    if (b.opens === '00:00' && b.closes === '24:00') return true;
    var n = nepalNow().mins;
    return n >= toMins(b.opens) && n < toMins(b.closes);
  };
  AP.fmtTime = function (t) {
    if (t === '24:00') return 'midnight';
    var p = t.split(':'), h = +p[0], m = p[1];
    var ap = h >= 12 ? 'PM' : 'AM'; h = h % 12 || 12;
    return h + (m === '00' ? '' : ':' + m) + ' ' + ap;
  };
  AP.hoursText = function (b) {
    if (b.opens === '00:00' && b.closes === '24:00') return 'Open 24 hours';
    return AP.isOpen(b) ? 'Open · closes ' + AP.fmtTime(b.closes) : 'Closed · opens ' + AP.fmtTime(b.opens);
  };

  /* ---------- Icons (inline stroke SVG) ---------- */
  var P = {
    search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
    pin: '<path d="M12 21s-7-6.2-7-11.5A7 7 0 0 1 19 9.5C19 14.8 12 21 12 21z"/><circle cx="12" cy="9.5" r="2.5"/>',
    shield: '<path d="M12 3l8 3v6c0 4.5-3.4 8.2-8 9-4.6-.8-8-4.5-8-9V6z"/><path d="m8.5 12 2.5 2.5 4.5-5"/>',
    check: '<path d="m5 12 4.5 4.5L19 7"/>',
    phone: '<path d="M5 4h3l2 5-2.5 1.5a11 11 0 0 0 6 6L15 14l5 2v3a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2"/>',
    whatsapp: '<path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/><path d="M9.5 9.5c.3 1.8 2.2 3.8 4 4.2l1-1 1.8.8"/>',
    globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 3.5 3 14.5 0 18M12 3c-3 3.5-3 14.5 0 18"/>',
    clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
    arrow: '<path d="M5 12h14M13 6l6 6-6 6"/>',
    chevron: '<path d="m6 9 6 6 6-6"/>',
    menu: '<path d="M4 7h16M4 12h16M4 17h16"/>',
    close: '<path d="M6 6l12 12M18 6 6 18"/>',
    heart: '<path d="M12 20s-7-4.4-7-10a4 4 0 0 1 7-2.6A4 4 0 0 1 19 10c0 5.6-7 10-7 10z"/>',
    share: '<circle cx="18" cy="5" r="2.5"/><circle cx="6" cy="12" r="2.5"/><circle cx="18" cy="19" r="2.5"/><path d="m8.2 10.8 7.6-4.6M8.2 13.2l7.6 4.6"/>',
    flag: '<path d="M5 21V4h11l-1.5 4L16 12H5"/>',
    store: '<path d="M4 9l1.5-5h13L20 9"/><path d="M4 9a2.7 2.7 0 0 0 5.3 0 2.7 2.7 0 0 0 5.4 0 2.7 2.7 0 0 0 5.3 0"/><path d="M5 11v9h14v-9"/>',
    megaphone: '<path d="M3 10v4h4l7 4V6L7 10z"/><path d="M18 9a4 4 0 0 1 0 6"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    map: '<path d="M9 4 3 6v14l6-2 6 2 6-2V4l-6 2z"/><path d="M9 4v14M15 6v14"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21a8 8 0 0 1 16 0"/>',
    mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m3 7 9 6 9-6"/>',
    grid: '<rect x="4" y="4" width="7" height="7" rx="1.5"/><rect x="13" y="4" width="7" height="7" rx="1.5"/><rect x="4" y="13" width="7" height="7" rx="1.5"/><rect x="13" y="13" width="7" height="7" rx="1.5"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m13.5 6.5 4 4"/>',
    image: '<rect x="3" y="5" width="18" height="14" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-8 8"/>',
    plus: '<path d="M12 5v14M5 12h14"/>',
    utensils: '<path d="M7 3v8M4 3v5a3 3 0 0 0 6 0V3M7 11v10M17 3c-2 0-3 2-3 5v5h3v8"/>',
    bag: '<path d="M5 8h14l-1 13H6z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
    health: '<path d="M9 3h6v6h6v6h-6v6H9v-6H3V9h6z"/>',
    cap: '<path d="m2 9 10-5 10 5-10 5z"/><path d="M6 11v5c3 2.5 9 2.5 12 0v-5"/>',
    car: '<path d="M4 15l1.5-5A2 2 0 0 1 7.4 8.5h9.2a2 2 0 0 1 1.9 1.5L20 15v4H4z"/><circle cx="8" cy="15.5" r="1"/><circle cx="16" cy="15.5" r="1"/>',
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h14V10"/>',
    bed: '<path d="M3 18V7M3 13h18v5M21 18v-5a3 3 0 0 0-3-3h-7v3"/><circle cx="7" cy="10.5" r="1.5"/>',
    compass: '<circle cx="12" cy="12" r="9"/><path d="m15.5 8.5-2 5-5 2 2-5z"/>',
    wrench: '<path d="M15 4a5 5 0 0 0-4.6 6.9L4 17.3V20h2.7l6.4-6.4A5 5 0 0 0 20 9l-3 1-2-2 1-3z"/>',
    briefcase: '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5h6v2M3 12h18"/>',
    laptop: '<rect x="5" y="5" width="14" height="10" rx="1"/><path d="M3 19h18"/>',
    scissors: '<circle cx="6" cy="7" r="3"/><circle cx="6" cy="17" r="3"/><path d="M8.5 8.5 20 19M8.5 15.5 20 5"/>',
    bank: '<path d="M3 9 12 4l9 5M5 10v8M10 10v8M14 10v8M19 10v8M3 20h18"/>',
    sparkle: '<path d="M12 3v4M12 17v4M3 12h4M17 12h4M6 6l2.5 2.5M15.5 15.5 18 18M6 18l2.5-2.5M15.5 8.5 18 6"/>'
  };
  AP.icon = function (name, size, cls) {
    var s = size || 20;
    return '<svg class="icon ' + (cls || '') + '" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || '') + '</svg>';
  };

  /* ---------- Badges & cards ---------- */
  AP.trustBadge = function (b) {
    return b.verified
      ? '<span class="badge badge-verified">' + AP.icon('check', 13) + 'Verified</span>'
      : '<span class="badge badge-owner">Owner-submitted</span>';
  };
  AP.openBadge = function (b) {
    return '<span class="badge ' + (AP.isOpen(b) ? 'badge-open' : 'badge-closed') + '">' + AP.esc(AP.hoursText(b)) + '</span>';
  };
  AP.card = function (b, opts) {
    opts = opts || {};
    var c = AP.cat(b.category), city = AP.city(b.city);
    return '<a class="biz-card hover-lift" href="business.html?id=' + b.id + '">' +
      '<div class="media"><img loading="lazy" src="' + AP.img(b.img, 640, 400) + '" alt="">' +
      (opts.sponsored && b.sponsored ? '<span class="badge badge-sponsored">Sponsored</span>' : '') + '</div>' +
      '<div class="body"><div class="badges">' + AP.trustBadge(b) + '</div>' +
      '<div class="name">' + AP.esc(b.name) + '</div>' +
      '<div class="meta">' + AP.esc(c ? c.short : '') + ' · ' + AP.esc(b.tags[0]) + '</div>' +
      '<div class="loc">' + AP.icon('pin') + AP.esc(b.area + ', ' + (city ? city.name : '')) + '</div></div></a>';
  };
  AP.row = function (b, opts) {
    opts = opts || {};
    var c = AP.cat(b.category), city = AP.city(b.city), sp = opts.sponsored && b.sponsored;
    return '<article class="biz-row' + (sp ? ' is-sponsored' : '') + '">' +
      '<a class="media" href="business.html?id=' + b.id + '" tabindex="-1" aria-hidden="true"><img loading="lazy" src="' + AP.img(b.img, 480, 360) + '" alt=""></a>' +
      '<div class="body"><div class="badges">' + (sp ? '<span class="badge badge-sponsored">Sponsored</span>' : '') + AP.trustBadge(b) + AP.openBadge(b) + '</div>' +
      '<h2 class="name"><a href="business.html?id=' + b.id + '">' + AP.esc(b.name) + '</a></h2>' +
      '<div class="muted" style="font-size:14px">' + AP.esc(c ? c.name : '') + '</div>' +
      '<p class="desc">' + AP.esc(b.desc) + '</p>' +
      '<div class="facts"><span>' + AP.icon('pin') + AP.esc(b.area + ', ' + (city ? city.name : '')) + '</span></div>' +
      '<div class="tags">' + b.tags.slice(0, 4).map(function (t) { return '<a class="tag" href="' + AP.searchUrl({ q: t, city: b.city }) + '">' + AP.esc(t) + '</a>'; }).join('') + '</div></div>' +
      '<div class="actions"><a class="btn btn-primary btn-sm" href="tel:' + b.phone + '">' + AP.icon('phone', 16) + 'Call</a>' +
      '<a class="btn btn-outline btn-sm" href="business.html?id=' + b.id + '#location">' + AP.icon('pin', 16) + 'Directions</a></div></article>';
  };
  AP.miniRow = function (b) {
    var c = AP.cat(b.category), city = AP.city(b.city);
    return '<a class="mini-row" href="business.html?id=' + b.id + '"><span class="thumb"><img loading="lazy" src="' + AP.img(b.img, 120, 120) + '" alt=""></span>' +
      '<span class="t"><b>' + AP.esc(b.name) + '</b><small>' + AP.esc((c ? c.short : '') + ' · ' + b.area + ', ' + (city ? city.name : '')) + '</small></span>' + AP.trustBadge(b) + '</a>';
  };
  AP.photoTile = function (href, img, title, sub, count) {
    return '<a class="photo-tile hover-lift" href="' + href + '" style="background-image:url(\'' + AP.img(img, 720, 480) + '\')">' +
      (count != null ? '<span class="count">' + count + ' listing' + (count === 1 ? '' : 's') + '</span>' : '') +
      '<span class="cap"><b>' + AP.esc(title) + '</b><small>' + AP.esc(sub) + '</small></span></a>';
  };

  /* ---------- Search engine ---------- */
  function norm(s) { return String(s || '').toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9\s]/g, ' ').replace(/\s+/g, ' ').trim(); }
  AP.norm = norm;

  // Returns a relevance score; 0 means no match. Every word of the query must match somewhere.
  function score(b, words) {
    if (!words.length) return 1;
    var c = AP.cat(b.category) || {}, city = AP.city(b.city) || {};
    var fields = [
      [norm(b.name), 10], [norm(b.tags.join(' ')), 7], [norm(c.name + ' ' + c.short), 6],
      [norm(b.area), 4], [norm(city.name), 3], [norm(b.desc), 2]
    ];
    var total = 0;
    for (var i = 0; i < words.length; i++) {
      var w = words[i], best = 0;
      for (var j = 0; j < fields.length; j++) {
        var f = fields[j][0], weight = fields[j][1];
        if (!f) continue;
        if ((' ' + f + ' ').indexOf(' ' + w + ' ') > -1) best = Math.max(best, weight * 2);
        else if ((' ' + f).indexOf(' ' + w) > -1) best = Math.max(best, weight * 1.5);
        else if (w.length > 3 && f.indexOf(w) > -1) best = Math.max(best, weight);
        else if (w.length > 3 && w.slice(-1) === 's' && f.indexOf(w.slice(0, -1)) > -1) best = Math.max(best, weight);
      }
      if (!best) return 0;
      total += best;
    }
    return total;
  }

  /* opts: { q, category, city, areas[], letter, verified, open, sort: relevance|recent|az } */
  AP.search = function (opts) {
    opts = opts || {};
    var words = norm(opts.q).split(' ').filter(function (w) { return w && ['in', 'near', 'the', 'and', 'of', 'me'].indexOf(w) < 0; });
    var list = AP.businesses.map(function (b) { return { b: b, s: score(b, words) }; }).filter(function (x) {
      var b = x.b;
      if (!x.s) return false;
      if (opts.category && b.category !== opts.category) return false;
      if (opts.city && b.city !== opts.city) return false;
      if (opts.areas && opts.areas.length && opts.areas.indexOf(b.area) < 0) return false;
      if (opts.letter && b.name[0].toUpperCase() !== opts.letter.toUpperCase()) return false;
      if (opts.verified && !b.verified) return false;
      if (opts.open && !AP.isOpen(b)) return false;
      return true;
    });
    var sort = opts.sort || 'relevance';
    list.sort(function (a, z) {
      if (sort === 'recent') return z.b.added.localeCompare(a.b.added);
      if (sort === 'az') return a.b.name.localeCompare(z.b.name);
      return (z.s - a.s) || (z.b.verified - a.b.verified) || (a.b.order - z.b.order);
    });
    var organic = list.map(function (x) { return x.b; });
    // At most one sponsored placement, pinned on top and labelled. It must match the search itself.
    var sponsored = organic.filter(function (b) { return b.sponsored; })[0] || null;
    if (sponsored && sort === 'relevance') organic = organic.filter(function (b) { return b !== sponsored; });
    else sponsored = null;
    return { sponsored: sponsored, results: organic, total: organic.length + (sponsored ? 1 : 0) };
  };

  /* ---------- Autocomplete ---------- */
  function highlight(text, q) {
    var t = AP.esc(text); if (!q) return t;
    var i = text.toLowerCase().indexOf(q.toLowerCase());
    if (i < 0) return t;
    return AP.esc(text.slice(0, i)) + '<mark>' + AP.esc(text.slice(i, i + q.length)) + '</mark>' + AP.esc(text.slice(i + q.length));
  }
  function suggestions(q) {
    var nq = norm(q); if (!nq) return null;
    var cats = AP.categories.filter(function (c) { return norm(c.name).indexOf(nq) > -1; }).slice(0, 3);
    var tagSet = {};
    AP.businesses.forEach(function (b) { b.tags.forEach(function (t) { if (norm(t).indexOf(nq) === 0 || norm(t).indexOf(' ' + nq) > -1) tagSet[t] = (tagSet[t] || 0) + 1; }); });
    var tags = Object.keys(tagSet).sort(function (a, z) { return tagSet[z] - tagSet[a]; }).slice(0, 4);
    var biz = AP.businesses.filter(function (b) { return norm(b.name).indexOf(nq) > -1; }).slice(0, 4);
    var places = AP.cities.filter(function (c) { return norm(c.name).indexOf(nq) === 0; }).slice(0, 2);
    return { cats: cats, tags: tags, biz: biz, places: places };
  }
  function bindSuggest(input) {
    var box = document.createElement('div');
    box.className = 'suggest'; box.hidden = true; box.setAttribute('role', 'listbox');
    box.id = 'sg-' + Math.random().toString(36).slice(2, 8);
    input.setAttribute('aria-controls', box.id); input.setAttribute('aria-autocomplete', 'list'); input.setAttribute('autocomplete', 'off');
    var host = input.closest('[data-suggest-host]') || input.parentNode;
    host.appendChild(box);
    var form = input.form, citySel = form ? form.querySelector('[name=city]') : null, hl = -1;

    function render() {
      var q = input.value.trim(), s = suggestions(q), city = citySel ? citySel.value : '';
      if (!s || (!s.cats.length && !s.tags.length && !s.biz.length && !s.places.length)) { box.hidden = true; return; }
      var h = '';
      if (s.cats.length) h += '<div class="grp">Categories</div>' + s.cats.map(function (c) { return '<a href="' + AP.searchUrl({ category: c.slug, city: city }) + '"><span class="s-ic">' + AP.icon(c.icon) + '</span><span>' + highlight(c.name, q) + '</span></a>'; }).join('');
      if (s.tags.length) h += '<div class="grp">Services</div>' + s.tags.map(function (t) { return '<a href="' + AP.searchUrl({ q: t, city: city }) + '"><span class="s-ic">' + AP.icon('search') + '</span><span>' + highlight(t, q) + '</span></a>'; }).join('');
      if (s.places.length) h += '<div class="grp">Places</div>' + s.places.map(function (c) { return '<a href="city.html?slug=' + c.slug + '"><span class="s-ic">' + AP.icon('pin') + '</span><span>' + highlight(c.name, q) + '<small>' + AP.esc(c.province) + '</small></span></a>'; }).join('');
      if (s.biz.length) h += '<div class="grp">Businesses</div>' + s.biz.map(function (b) { var ci = AP.city(b.city); return '<a href="business.html?id=' + b.id + '"><span class="s-ic"><img src="' + AP.img(b.img, 80, 80) + '" alt=""></span><span>' + highlight(b.name, q) + '<small>' + AP.esc(b.area + ', ' + (ci ? ci.name : '')) + '</small></span></a>'; }).join('');
      box.innerHTML = h; box.hidden = false; hl = -1;
    }
    input.addEventListener('input', render);
    input.addEventListener('focus', function () { if (input.value.trim()) render(); });
    input.addEventListener('keydown', function (e) {
      var items = box.querySelectorAll('a'); if (box.hidden || !items.length) return;
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        hl = (hl + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach(function (a, i) { a.classList.toggle('is-hl', i === hl); });
      } else if (e.key === 'Enter' && hl > -1) { e.preventDefault(); location.href = items[hl].href; }
      else if (e.key === 'Escape') { box.hidden = true; }
    });
    document.addEventListener('click', function (e) { if (!host.contains(e.target)) box.hidden = true; });
  }

  /* Fill every select[data-cities] with the city list. */
  function fillCities() {
    document.querySelectorAll('select[data-cities]').forEach(function (sel) {
      var cur = sel.getAttribute('data-value') || AP.param('city');
      sel.innerHTML = '<option value="">' + (sel.getAttribute('data-cities') || 'All of Nepal') + '</option>' + AP.cities.map(function (c) {
        return '<option value="' + c.slug + '"' + (c.slug === cur ? ' selected' : '') + '>' + AP.esc(c.name) + '</option>';
      }).join('');
    });
    document.querySelectorAll('select[data-categories]').forEach(function (sel) {
      var cur = sel.getAttribute('data-value') || AP.param('category');
      sel.innerHTML = '<option value="">' + (sel.getAttribute('data-categories') || 'All categories') + '</option>' + AP.categories.map(function (c) {
        return '<option value="' + c.slug + '"' + (c.slug === cur ? ' selected' : '') + '>' + AP.esc(c.name) + '</option>';
      }).join('');
    });
  }

  /* ---------- Header & footer ---------- */
  var NAV = [['search', 'Explore', 'search.html'], ['categories', 'Categories', 'categories.html'], ['cities', 'Cities', 'cities.html'], ['guides', 'Guides', 'guides.html'], ['advertise', 'Advertise', 'advertise.html']];
  function header(active) {
    return '<div class="container bar">' +
      '<a class="logo" href="index.html" aria-label="AskPasa home"><img src="assets/logo.png" alt="AskPasa" width="160" height="34"></a>' +
      '<nav class="nav" aria-label="Primary">' + NAV.map(function (n) { return '<a href="' + n[2] + '"' + (n[0] === active ? ' class="is-active" aria-current="page"' : '') + '>' + n[1] + '</a>'; }).join('') + '</nav>' +
      '<div class="header-actions"><a class="btn btn-ghost hide-sm" href="login.html">Sign in</a>' +
      '<a class="btn btn-primary" href="add-business.html">' + AP.icon('store', 18) + '<span class="cta-long">Add Your Business</span><span class="cta-short">Add business</span></a>' +
      '<button class="btn btn-outline btn-square menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="drawer">' + AP.icon('menu', 22) + '</button></div></div>' +
      '<nav id="drawer" class="drawer" aria-label="Menu" hidden><div class="container" style="padding:0">' +
      NAV.map(function (n) { return '<a href="' + n[2] + '">' + n[1] + '</a>'; }).join('') +
      '<a href="login.html">Sign in</a><a href="dashboard.html">Business dashboard</a></div></nav>';
  }
  function footer() {
    var col = function (title, links) { return '<div><h4>' + title + '</h4><ul>' + links.map(function (l) { return '<li><a href="' + l[1] + '">' + l[0] + '</a></li>'; }).join('') + '</ul></div>'; };
    return '<div class="container"><div class="footer-top">' +
      '<div class="footer-brand"><img src="assets/logo-reversed.png" alt="AskPasa" width="170" height="36"><p>Discover What’s Around You. A business discovery platform for finding businesses and services across Nepal.</p></div>' +
      col('Discover', [['Search businesses', 'search.html'], ['All categories', 'categories.html'], ['Cities', 'cities.html'], ['Local guides', 'guides.html']]) +
      col('Top cities', AP.cities.slice(0, 5).map(function (c) { return [c.name, 'city.html?slug=' + c.slug]; })) +
      col('For businesses', [['Add your business', 'add-business.html'], ['Claim your business', 'claim.html'], ['Advertise', 'advertise.html'], ['Business dashboard', 'dashboard.html']]) +
      col('AskPasa', [['About', 'about.html'], ['How verification works', 'verification.html'], ['Report a listing', 'report.html'], ['Contact', 'contact.html']]) +
      '</div><div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' AskPasa · askpasa.com</span><nav><a href="privacy.html">Privacy</a><a href="terms.html">Terms</a><a href="terms.html#listing-policy">Listing policy</a></nav></div></div>';
  }

  var readyQueue = [];
  /* Page scripts call AP.ready(fn): it runs after the header, selects and autocomplete are set up. */
  AP.ready = function (fn) { if (AP._inited) fn(); else readyQueue.push(fn); };

  AP.init = function () {
    var active = document.body.getAttribute('data-page') || '';
    var h = document.getElementById('site-header'), f = document.getElementById('site-footer');
    if (h) { h.className = 'site-header'; h.innerHTML = header(active); }
    if (f) { f.className = 'site-footer'; f.innerHTML = footer(); }
    var btn = document.querySelector('.menu-btn'), drawer = document.getElementById('drawer');
    if (btn && drawer) btn.addEventListener('click', function () {
      var open = drawer.hidden; drawer.hidden = !open;
      btn.setAttribute('aria-expanded', String(open));
      btn.innerHTML = AP.icon(open ? 'close' : 'menu', 22);
    });
    fillCities();
    document.querySelectorAll('[data-suggest]').forEach(bindSuggest);
    document.querySelectorAll('[data-icon]').forEach(function (el) { el.innerHTML = AP.icon(el.getAttribute('data-icon'), +el.getAttribute('data-size') || 20) + el.innerHTML; });
    AP._inited = true;
    readyQueue.splice(0).forEach(function (fn) { fn(); });
  };

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', AP.init);
  else AP.init();
})();
