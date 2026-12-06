/* AskPasa shared components: <ap-header> and <ap-footer>.

   Use them on any page:
     <ap-header active="search"></ap-header>   (active: home, search, categories, cities, guides, advertise)
     <ap-footer></ap-footer>
   and load this file after data.js and app.js.

   Edit the links in the lists below; every page updates. */
(function () {
  var AP = window.AP;

  /* ---------- Links ---------- */
  var NAV = [
    { key: 'search', label: 'Explore', href: 'search.html' },
    { key: 'categories', label: 'Categories', href: 'categories.html' },
    { key: 'cities', label: 'Cities', href: 'cities.html' },
    { key: 'guides', label: 'Guides', href: 'guides.html' },
    { key: 'advertise', label: 'Advertise', href: 'advertise.html' }
  ];
  var FOOTER_COLUMNS = [
    { title: 'Discover', links: [['Search businesses', 'search.html'], ['All categories', 'categories.html'], ['Cities', 'cities.html'], ['Local guides', 'guides.html']] },
    { title: 'Top cities', links: function () { return AP.cities.slice(0, 5).map(function (c) { return [c.name, 'city.html?slug=' + c.slug]; }); } },
    { title: 'For businesses', links: [['Add your business', 'add-business.html'], ['Claim your business', 'claim.html'], ['Advertise', 'advertise.html'], ['Business dashboard', 'dashboard.html']] },
    { title: 'AskPasa', links: [['About', 'about.html'], ['How verification works', 'verification.html'], ['Report a listing', 'report.html'], ['Contact', 'contact.html']] }
  ];
  var LEGAL = [['Privacy', 'privacy.html'], ['Terms', 'terms.html'], ['Listing policy', 'terms.html#listing-policy']];

  /* ---------- <ap-header> ---------- */
  class APHeader extends HTMLElement {
    connectedCallback() {
      if (this._rendered) return;
      this._rendered = true;
      var active = this.getAttribute('active') || document.body.getAttribute('data-page') || '';
      var navLinks = NAV.map(function (n) {
        return '<a href="' + n.href + '"' + (n.key === active ? ' class="is-active" aria-current="page"' : '') + '>' + n.label + '</a>';
      }).join('');

      this.innerHTML =
        '<header class="site-header">' +
          '<div class="container bar">' +
            '<a class="logo" href="index.html" aria-label="AskPasa home"><img src="assets/logo.png" alt="AskPasa" width="160" height="34"></a>' +
            '<form class="hsearch" id="hs-form" action="search.html" role="search" data-suggest-host>' +
              '<label class="hs-what">' + AP.icon('search', 18) + '<input type="search" name="q" id="hs-q" placeholder="Search businesses, services…" data-suggest aria-label="Search businesses or services"></label>' +
              '<label class="hs-where">' + AP.icon('pin', 16) + '<select name="city" id="hs-city" data-cities="All of Nepal" aria-label="Location"></select></label>' +
              '<button class="btn btn-accent hs-btn" type="submit" aria-label="Search">' + AP.icon('search', 18) + '<span class="hs-btn-text">Search</span></button>' +
            '</form>' +
            '<div class="header-actions">' +
              '<a class="btn btn-ghost hide-sm" href="login.html">Sign in</a>' +
              '<a class="btn btn-primary" href="add-business.html">' + AP.icon('store', 18) + '<span class="cta-long">Add Your Business</span><span class="cta-short">Add</span></a>' +
              '<button class="btn btn-outline btn-square menu-btn" type="button" aria-label="Menu" aria-expanded="false" aria-controls="drawer">' + AP.icon('menu', 22) + '</button>' +
            '</div>' +
          '</div>' +
          '<div class="subnav"><div class="container"><nav class="nav" aria-label="Primary">' + navLinks +
            '<a class="nav-right" href="dashboard.html">Business dashboard</a></nav></div></div>' +
          '<nav id="drawer" class="drawer" aria-label="Menu" hidden><div class="container" style="padding:0">' +
            NAV.map(function (n) { return '<a href="' + n.href + '">' + n.label + '</a>'; }).join('') +
            '<a href="login.html">Sign in</a><a href="dashboard.html">Business dashboard</a>' +
          '</div></nav>' +
        '</header>';

      var header = this.querySelector('.site-header');
      this.querySelector('#hs-q').value = AP.param('q');

      // Mobile menu
      var btn = this.querySelector('.menu-btn'), drawer = this.querySelector('#drawer');
      btn.addEventListener('click', function () {
        var open = drawer.hidden;
        drawer.hidden = !open;
        btn.setAttribute('aria-expanded', String(open));
        btn.innerHTML = AP.icon(open ? 'close' : 'menu', 22);
      });

      // Hide the header search while a big search box near the top of the page is on screen.
      var watch = function () {
        var big = Array.prototype.filter.call(document.querySelectorAll('main .hero-search, main .searchbar'), function (el) {
          return el.getBoundingClientRect().top + window.scrollY < 760;
        })[0];
        if (!big || !('IntersectionObserver' in window)) return;
        new IntersectionObserver(function (entries) {
          var visible = entries[0].isIntersecting;
          header.classList.toggle('hs-off', visible);
          if (visible) { var sg = header.querySelector('.suggest'); if (sg) sg.hidden = true; }
        }, { rootMargin: '-' + Math.round(header.offsetHeight) + 'px 0px 0px 0px' }).observe(big);
      };
      if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', watch); else watch();
    }
  }

  /* ---------- <ap-footer> ---------- */
  class APFooter extends HTMLElement {
    connectedCallback() {
      if (this._rendered) return;
      this._rendered = true;
      var cols = FOOTER_COLUMNS.map(function (col) {
        var links = typeof col.links === 'function' ? col.links() : col.links;
        return '<div><h4>' + col.title + '</h4><ul>' + links.map(function (l) { return '<li><a href="' + l[1] + '">' + AP.esc(l[0]) + '</a></li>'; }).join('') + '</ul></div>';
      }).join('');

      this.innerHTML =
        '<footer class="site-footer"><div class="container">' +
          '<div class="footer-top">' +
            '<div class="footer-brand"><img src="assets/logo-reversed.png" alt="AskPasa" width="170" height="36">' +
              '<p>Discover What’s Around You. A business discovery platform for finding businesses and services across Nepal.</p></div>' +
            cols +
          '</div>' +
          '<div class="footer-bottom"><span>© ' + new Date().getFullYear() + ' AskPasa · askpasa.com</span>' +
            '<nav aria-label="Legal">' + LEGAL.map(function (l) { return '<a href="' + l[1] + '">' + l[0] + '</a>'; }).join('') + '</nav></div>' +
        '</div></footer>';
    }
  }

  customElements.define('ap-header', APHeader);
  customElements.define('ap-footer', APFooter);
})();
