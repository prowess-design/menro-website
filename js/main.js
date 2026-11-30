/* MENRO Productions — shared header/footer, data-driven sections, interactions. */
(function () {
  var M = window.MENRO;
  var page = document.body.dataset.page || '';
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- Loading screen ----------
     The inline script in each page's <head> adds "is-intro" to <html> on the first page of a session
     (never under reduced motion). That class shows a black cover and locks scrolling straight away;
     here we put the video on top, and the rest of this file builds the site behind it. */
  (function () {
    var root = document.documentElement;
    if (!root.classList.contains('is-intro')) return;
    try { sessionStorage.setItem('menro-intro', '1'); } catch (e) {}

    /* Two versions: 9x16 when the screen is taller than wide, 16x9 otherwise.
       Chosen before the video element exists, so only that one file downloads. */
    var portrait = window.innerHeight > window.innerWidth;
    var src = 'assets/video/loading-screen-' + (portrait ? '9x16' : '16x9') + '.mp4';

    var intro = document.createElement('div');
    intro.className = 'intro-screen';
    intro.innerHTML =
      '<video muted autoplay playsinline preload="auto" aria-hidden="true">' +
        '<source src="' + src + '" type="video/mp4">' +
      '</video>' +
      '<button class="intro-skip" type="button">Skip</button>';
    document.body.append(intro);

    var video = intro.querySelector('video');
    video.muted = true; // iOS only autoplays muted + playsinline video
    var done = false, started = false;

    function finish() {
      if (done) return;
      done = true;
      root.classList.remove('is-intro');       // unlocks scrolling, removes the black cover
      intro.classList.add('is-leaving');       // 0.5s fade (styles.css)
      setTimeout(function () { intro.remove(); }, 600);
    }

    video.addEventListener('playing', function () { started = true; });
    video.addEventListener('ended', finish);
    video.addEventListener('error', finish);
    intro.querySelector('source').addEventListener('error', finish);   // file missing or unsupported
    intro.querySelector('.intro-skip').addEventListener('click', finish);
    setTimeout(function () { if (!started) finish(); }, 3000);          // never started: show the site
    setTimeout(finish, 8000);                                           // hard cap, whatever happens
    var playing = video.play();
    if (playing && playing.catch) playing.catch(finish);                // autoplay refused
  })();

  /* ---------- Page banner ----------
     Adds the photo (path from site-data.js, banners) behind the title in <section class="page-banner">.
     Runs first so the image starts loading straight away; it is above the fold, so it loads with high priority.
     width/height match the image, so it never shifts the layout (the banner's size comes from styles.css anyway). */
  (function () {
    var banner = document.querySelector('.page-banner');
    var img = banner && M.banners && M.banners[page];
    if (!img || !img.jpg) return;
    var pic = document.createElement('picture');
    pic.className = 'page-banner-img';
    pic.innerHTML =
      (img.webp ? '<source srcset="' + img.webp + '" type="image/webp">' : '') +
      '<img src="' + img.jpg + '" alt="" width="2400" height="1340" fetchpriority="high" decoding="async">';
    banner.prepend(pic);
  })();

  function esc(s) {
    return String(s).replace(/[&<>"']/g, function (c) {
      return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c];
    });
  }
  /* "Needs change" tag: shown wherever a value in site-data.js is still null (styled as .todo) */
  function todo(text) { return '<span class="todo">Needs change: ' + esc(text) + '</span>'; }
  function wa(message) {
    return 'https://wa.me/' + M.whatsapp.number + '?text=' + encodeURIComponent(message || M.whatsapp.message);
  }
  function each(sel, fn, root) { Array.prototype.forEach.call((root || document).querySelectorAll(sel), fn); }
  /* ---------- Pills: the one shared tag/chip style ----------
     Each pill gets its colour (--c) from the industries list. Pills with no industry stay white-outlined.
     Industry tags that are not clickable (thumbnails, lightbox) get pill--fill: shown filled in their colour. */
  function pillStyle(industry) {
    var c = M.industries && M.industries[industry];
    return c ? ' style="--c:' + c + '"' : '';
  }
  function pill(text, industry, extra) {
    return '<span class="pill' + (extra ? ' ' + extra : '') + '"' + pillStyle(industry) + '>' + esc(text) + '</span>';
  }
  function industryChip(name) { return name ? pill(name, name, 'pill--sm pill--fill') : ''; }

  var ICON_WA = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 2a10 10 0 0 0-8.6 15l-1.1 4 4.2-1.1A10 10 0 1 0 12 2zm0 2a8 8 0 1 1-4.3 14.8l-.3-.2-2.5.6.6-2.4-.2-.3A8 8 0 0 1 12 4zm4.4 10.1c-.2 0-1.3-.6-1.5-.7-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1-.7-.3-1.5-.8-2.1-1.5-.5-.6-1-1.3-1.1-1.5-.1-.2 0-.4.1-.5l.4-.5c.1-.2.1-.3 0-.5l-.7-1.6c-.2-.4-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.9 2.3 1 2.4c.1.2 1.7 2.7 4.2 3.7.6.2 1 .4 1.4.5.6.2 1.1.1 1.5.1.5-.1 1.3-.5 1.5-1 .2-.5.2-.9.1-1z"/></svg>';
  var ICON_PLAY = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M6 4l14 8-14 8z"/></svg>';

  /* ---------- Header, mobile menu, footer ---------- */
  var navLinks = M.nav.map(function (n) {
    var current = n.href.replace('.html', '') === page ? ' aria-current="page"' : '';
    return '<a href="' + n.href + '"' + current + '>' + esc(n.label) + '</a>';
  }).join('');

  var header = document.createElement('header');
  header.className = 'site-header';
  header.innerHTML =
    '<div class="wrap">' +
      '<a class="logo" href="index.html" aria-label="Menro Productions, home"><img src="assets/img/menro-logo.svg" alt="Menro Productions"></a>' +
      '<nav class="nav" aria-label="Main">' + navLinks + '</nav>' +
      '<div class="header-actions">' +
        '<a class="btn btn--ghost btn--small" data-wa>WhatsApp Menro</a>' +
        '<button class="menu-btn" aria-label="Menu" aria-expanded="false"><span></span><span></span></button>' +
      '</div>' +
    '</div>';
  document.body.prepend(header);

  var menu = document.createElement('div');
  menu.className = 'mobile-menu';
  menu.innerHTML =
    M.nav.map(function (n) { return '<a class="big" href="' + n.href + '">' + esc(n.label) + '</a>'; }).join('') +
    '<div class="btn-row"><a class="btn btn--red" data-wa>' + ICON_WA + 'WhatsApp Menro</a>' +
    '<a class="btn btn--ghost" href="contact.html#enquiry">Send an enquiry</a></div>';
  header.after(menu);

  var menuBtn = header.querySelector('.menu-btn');
  menuBtn.addEventListener('click', function () {
    var open = document.body.classList.toggle('menu-open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  var liveSocials = M.socials.filter(function (s) { return s.url; });
  var missingSocials = M.socials.filter(function (s) { return !s.url; }).map(function (s) { return s.name; });
  var footer = document.createElement('footer');
  footer.className = 'site-footer';
  footer.innerHTML =
    '<div class="wrap">' +
      '<div class="footer-top">' +
        '<div class="footer-brand"><img src="assets/img/menro-logo.svg" alt="Menro Productions"><p>' + esc(M.descriptor) + '</p></div>' +
        '<div class="footer-cols">' +
          '<div class="footer-col"><h2>Menu</h2><ul>' + M.nav.map(function (n) { return '<li><a href="' + n.href + '">' + esc(n.label) + '</a></li>'; }).join('') + '</ul></div>' +
          '<div class="footer-col"><h2>Contact</h2><ul>' +
            '<li>' + (M.email ? '<a href="mailto:' + esc(M.email) + '">' + esc(M.email) + '</a>' : todo('email address')) + '</li>' +
            '<li><a data-wa>WhatsApp ' + M.whatsapp.display + '</a></li>' +
            '<li><a href="contact.html#enquiry">Send an enquiry</a></li></ul></div>' +
          '<div class="footer-col"><h2>Follow</h2><ul>' +
            liveSocials.map(function (s) { return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.name) + '</a></li>'; }).join('') +
            (missingSocials.length ? '<li style="margin-top:10px">' + todo(missingSocials.join(', ') + ' links') + '</li>' : '') +
          '</ul></div>' +
        '</div>' +
      '</div>' +
      '<div class="footer-bottom"><span>&copy; 2026 Menro Productions</span>' +
        '<span class="footer-legal"><a href="terms.html">Terms and Conditions</a><a href="privacy.html">Privacy Policy</a></span></div>' +
    '</div>';
  document.body.append(footer);

  var float = document.createElement('a');
  float.className = 'wa-float';
  float.setAttribute('data-wa', '');
  float.setAttribute('aria-label', 'WhatsApp Menro');
  float.innerHTML = ICON_WA;
  document.body.append(float);

  /* Header is transparent over the Home showreel and the page banners, solid once the page scrolls */
  var overPhoto = page === 'index' || !!document.querySelector('.page-banner');
  function solid() { header.classList.toggle('is-solid', !overPhoto || window.scrollY > 40); }
  solid();
  window.addEventListener('scroll', solid, { passive: true });

  /* ---------- Data-driven sections ---------- */
  function reelCard(v) {
    var label = v.title ? esc(v.title) : esc(v.client) + ' ' + esc(v.tag).toLowerCase();
    return '<button class="reel reveal" data-video="' + v.id + '" data-industry="' + esc(v.industry || '') + '" aria-label="Play: ' + label + '">' +
      '<img src="https://i.ytimg.com/vi/' + v.id + '/oar2.jpg" alt="" loading="lazy">' +
      '<span class="reel-play">' + ICON_PLAY + '</span>' +
      '<span class="hover-ind">' + industryChip(v.industry) + '</span>' +
      (v.title ? '<span class="reel-title">' + esc(v.title) + '</span>' : '') +
      '<span class="reel-meta"><span class="reel-client">' + esc(v.client) + '</span>' + pill(v.tag, null, 'pill--sm') + '</span>' +
    '</button>';
  }
  function photoCard(p, i) {
    return '<button class="photo reveal" data-photo="' + i + '" data-industry="' + esc(p.industry || '') + '" aria-label="View photo: ' + esc(p.alt || p.client || 'Menro work') + '">' +
      '<img src="' + esc(p.src) + '" alt="' + esc(p.alt || '') + '" loading="lazy">' +
      '<span class="hover-ind">' + industryChip(p.industry) + '</span>' +
    '</button>';
  }
  var PH_PHOTO = '<div class="ph ph--4x5"><img src="assets/img/menro-icon.svg" alt=""></div>';
  function repeat(str, n) { return new Array(n + 1).join(str); }
  /* A price like 'LKR 30,000*': the trailing * becomes a small footnote mark */
  function priceHtml(price) {
    var star = /\*$/.test(price);
    return esc(price.replace(/\*$/, '')) + (star ? '<span class="fn-mark">*</span>' : '');
  }
  /* Label/value lines on a pricing card. "Not included" is shown greyed out. */
  function specList(rows, cls) {
    return '<dl class="' + cls + '">' + rows.map(function (r) {
      return '<div><dt>' + esc(r[0]) + '</dt><dd' + (/^not included$/i.test(r[1]) ? ' class="is-no"' : '') + '>' + esc(r[1]) + '</dd></div>';
    }).join('') + '</dl>';
  }

  function brandItem(b, hidden) {
    var inner = '<span class="brand-name"' + (b.logo ? ' hidden' : '') + '>' + esc(b.name) + '</span>' +
      (b.logo ? '<img src="' + encodeURI(b.logo) + '" alt="' + esc(b.name) + '" data-brand-logo>' : '');
    var attrs = hidden ? ' aria-hidden="true" tabindex="-1"' : '';
    return b.url
      ? '<li class="brand"><a href="' + esc(b.url) + '" target="_blank" rel="noopener"' + attrs + '>' + inner + '</a></li>'
      : '<li class="brand"' + (hidden ? ' aria-hidden="true"' : '') + '>' + inner + '</li>';
  }

  var render = {
    'reels-featured': function () { return M.videos.filter(function (v) { return v.featured; }).map(reelCard).join(''); },
    'reels-all': function () { return M.videos.map(reelCard).join(''); },
    'photos-all': function () {
      return M.photos.length ? M.photos.map(photoCard).join('') : repeat(PH_PHOTO, 6);
    },
    /* Work > All: videos and photos in one mixed grid, alternating where both exist */
    'work-all': function () {
      var out = [], v = M.videos, p = M.photos, n = Math.max(v.length, p.length);
      for (var i = 0; i < n; i++) {
        if (v[i]) out.push(reelCard(v[i]));
        if (p[i]) out.push(photoCard(p[i], i));
      }
      return out.join('');
    },
    'brands': function () {
      /* One set is repeated until it is wide enough to fill the screen, then the whole track
         is doubled so translating it by -50% loops without a seam. */
      var unique = M.brands.map(function (b) { return brandItem(b, false); }).join('');
      var times = Math.max(1, Math.ceil(12 / Math.max(1, M.brands.length)));
      var filler = M.brands.map(function (b) { return brandItem(b, true); }).join('');
      var set = unique + repeat(filler, times - 1);
      return '<ul class="marquee-track">' + set + repeat(filler, times) + '</ul>';
    },
    'tiles': function () {
      return M.services.map(function (s, i) {
        return '<a class="tile reveal" href="services.html#' + s.id + '"><span class="tile-no">0' + (i + 1) + '</span>' +
          '<div><h3>' + esc(s.name) + '</h3><p>' + esc(s.line) + '</p></div></a>';
      }).join('');
    },
    /* Services: the six categories as a numbered list (number, name, description, Enquire) */
    'services': function () {
      return M.services.map(function (s, i) {
        return '<article class="svc reveal" id="' + s.id + '">' +
          '<span class="svc-no">0' + (i + 1) + '</span>' +
          '<h2>' + esc(s.name) + '</h2><p>' + esc(s.text) + '</p>' +
          '<a class="text-link" href="contact.html#enquiry" data-enquire="' + esc(s.name) + '">Enquire</a></article>';
      }).join('');
    },
    'capabilities': function () {
      return M.capabilities.map(function (c, i) {
        return '<details class="acc">' +
          '<summary><span class="acc-no">0' + (i + 1) + '</span><span class="acc-title">' + esc(c.group) + '</span>' +
          '<span class="acc-count">' + c.items.length + '</span><span class="acc-icon" aria-hidden="true"></span></summary>' +
          '<ul class="acc-list">' + c.items.map(function (it) { return '<li>' + esc(it) + '</li>'; }).join('') + '</ul>' +
        '</details>';
      }).join('');
    },
    'process': function () { return M.process.map(function (p) { return '<li>' + esc(p) + '</li>'; }).join(''); },
    /* ---- Services > Fashion photography pricing ---- */
    /* Photography packages: name, price, key lines, "See full details" dropdown, Book now */
    'packages': function () {
      return M.packages.map(function (p) {
        return '<article class="pkg reveal' + (p.popular ? ' pkg--popular' : '') + '">' +
          '<div class="pkg-top"><h3>' + esc(p.name) + '</h3>' +
            (p.popular ? '<span class="pill pill--sm pill--badge">Most popular</span>' : '') + '</div>' +
          '<p class="pkg-price">' + priceHtml(p.price) + '</p>' +
          specList(p.key, 'pkg-key') +
          '<details class="pkg-more"><summary>See full details<span class="pkg-more-icon" aria-hidden="true"></span></summary>' +
            specList(p.details, 'pkg-key pkg-key--more') + '</details>' +
          '<a class="btn btn--red pkg-cta" data-wa="' + esc(p.message) + '">Book now</a>' +
        '</article>';
      }).join('');
    },
    /* Hourly studio sessions */
    'sessions': function () {
      return M.hourly.sessions.map(function (s) {
        return '<article class="pkg session reveal">' +
          '<div class="pkg-top"><h3>' + esc(s.name) + ' <span class="session-hours">(' + esc(s.hours) + ')</span></h3></div>' +
          '<p class="pkg-price">' + priceHtml(s.price) + '</p>' +
          '<p class="session-text">' + esc(s.text) + '</p>' +
          '<a class="btn btn--red pkg-cta" data-wa="' + esc(s.message) + '">Book now</a>' +
        '</article>';
      }).join('');
    },
    /* Add-ons: a plain list, name and description on the left, price on the right */
    'add-ons': function () {
      return M.addOns.map(function (a) {
        return '<li><div><p class="addon-name">' + esc(a.name) + '</p><p class="addon-text">' + esc(a.text) + '</p></div>' +
          '<p class="addon-price">' + esc(a.price) + '</p></li>';
      }).join('');
    },
    /* Monthly retainer: four big figures, two points, price, Book now */
    'retainer': function () {
      var r = M.retainer;
      return '<div class="retainer-head"><p class="eyebrow">Best value</p><h2>Monthly retainer</h2>' +
          '<p class="lede">' + esc(r.line) + '</p></div>' +
        '<dl class="retainer-figures">' + r.figures.map(function (f) {
          return '<div><dt>' + esc(f[0]) + '</dt><dd>' + esc(f[1]) + '</dd></div>';
        }).join('') + '</dl>' +
        '<div class="retainer-foot">' +
          '<ul class="retainer-points">' + r.points.map(function (pt) { return '<li>' + esc(pt) + '</li>'; }).join('') + '</ul>' +
          '<div class="retainer-buy">' +
            '<p class="retainer-price"><small>' + esc(r.priceLabel) + '</small>' + esc(r.price) + '</p>' +
            '<p class="retainer-saving">' + esc(r.saving) + '</p>' +
            '<a class="btn btn--red" data-wa="' + esc(r.message) + '">Book now</a>' +
            '<p class="price-note">' + esc(r.note) + '</p>' +
          '</div>' +
        '</div>';
    },
    /* About: team cards. Portrait on top (placeholder until photo is set), then name, then role */
    'team': function () {
      return M.team.map(function (t) {
        var portrait = t.photo
          ? '<img class="member-photo" src="' + esc(t.photo) + '" alt="' + esc(t.name) + ', ' + esc(t.role) + '" loading="lazy">'
          : '<div class="member-photo ph"><img src="assets/img/menro-icon.svg" alt="">' + todo('portrait') + '</div>';
        return '<div class="member reveal">' + portrait +
          '<p class="member-name">' + esc(t.name) + '</p>' +
          '<p class="member-role">' + esc(t.role) + '</p></div>';
      }).join('');
    },
    'channels': function () {
      return '<li><span>Email</span>' + (M.email ? '<a href="mailto:' + esc(M.email) + '">' + esc(M.email) + '</a>' : todo('email address')) + '</li>' +
        '<li><span>WhatsApp</span><a data-wa>' + M.whatsapp.display + '</a></li>' +
        M.socials.map(function (s) {
          return '<li><span>' + esc(s.name) + '</span>' + (s.url
            ? '<a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.url.replace(/^https?:\/\//, '')) + '</a>'
            : todo('link')) + '</li>';
        }).join('');
    },
    'project-types': function () {
      return '<option value="">Select one</option>' +
        M.services.map(function (s) { return '<option>' + esc(s.name) + '</option>'; }).join('') + '<option>Other</option>';
    }
  };
  each('[data-render]', function (el) {
    var fn = render[el.dataset.render];
    if (fn) el.innerHTML = fn();
  });
  each('[data-text]', function (el) {
    var value = el.dataset.text.split('.').reduce(function (o, k) { return o && o[k]; }, M);
    if (value) el.textContent = value;
  });
  /* Notes that only make sense while there are no photos yet (hidden once site-data.js has photos) */
  each('[data-if-no-photos]', function (el) { el.hidden = !!M.photos.length; });

  /* Brand logos: a missing file falls back to the brand name */
  each('[data-brand-logo]', function (img) {
    function fallback() { img.hidden = true; img.previousElementSibling.hidden = false; }
    if (img.complete && !img.naturalWidth) fallback(); else img.addEventListener('error', fallback);
  });

  /* Red MENRO glow behind each closing call to action (decorative; styled in styles.css) */
  each('.closing, .home-closing', function (s) {
    var glow = document.createElement('div');
    glow.className = 'cta-glow';
    glow.setAttribute('aria-hidden', 'true');
    glow.innerHTML = '<span></span>';
    s.prepend(glow);
  });

  /* WhatsApp links (after rendering, so injected ones are wired too) */
  each('[data-wa]', function (a) {
    a.href = wa(a.dataset.wa);
    a.target = '_blank';
    a.rel = 'noopener';
  });

  /* ---------- Industry filter chips (Work > Videography, Photography) ---------- */
  each('[data-filter-for]', function (bar) {
    var grid = document.getElementById(bar.dataset.filterFor);
    if (!grid) return;
    var items = grid.querySelectorAll('[data-industry]');
    var used = Object.keys(M.industries).filter(function (name) {
      return Array.prototype.some.call(items, function (it) { return it.dataset.industry === name; });
    });
    if (!used.length) { bar.hidden = true; return; }
    bar.innerHTML = '<button class="pill" aria-pressed="true" data-ind="">All industries</button>' +
      used.map(function (name) {
        return '<button class="pill" aria-pressed="false" data-ind="' + esc(name) + '"' + pillStyle(name) + '>' + esc(name) + '</button>';
      }).join('');
    bar.addEventListener('click', function (e) {
      var chip = e.target.closest('.pill');
      if (!chip) return;
      each('.pill', function (c) { c.setAttribute('aria-pressed', c === chip); }, bar);
      Array.prototype.forEach.call(items, function (it) {
        it.hidden = !!chip.dataset.ind && it.dataset.industry !== chip.dataset.ind;
        if (!it.hidden) it.classList.add('is-in');
      });
    });
  });

  /* ---------- Lightbox (videos and photos) ---------- */
  var box = document.createElement('div');
  box.className = 'lightbox';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'Media viewer');
  box.innerHTML = '<button class="lightbox-close" aria-label="Close">&times;</button>' +
    '<div class="lightbox-inner"><div class="lightbox-frame"></div><div class="lightbox-caption"></div></div>';
  document.body.append(box);
  var frame = box.querySelector('.lightbox-frame');
  var caption = box.querySelector('.lightbox-caption');
  var lastFocus = null;
  function openBox(html, cap, kind) {
    lastFocus = document.activeElement;
    frame.innerHTML = html;
    frame.className = 'lightbox-frame lightbox-frame--' + kind;
    caption.innerHTML = cap;
    box.classList.add('is-open');
    box.querySelector('.lightbox-close').focus();
  }
  function closeBox() {
    box.classList.remove('is-open');
    frame.innerHTML = '';
    if (lastFocus) lastFocus.focus();
  }
  function findVideo(id) { return M.videos.filter(function (v) { return v.id === id; })[0] || {}; }
  document.addEventListener('click', function (e) {
    var card = e.target.closest('[data-video]');
    if (card) {
      var v = findVideo(card.dataset.video);
      return openBox('<iframe src="https://www.youtube-nocookie.com/embed/' + card.dataset.video +
        '?autoplay=1&rel=0&playsinline=1" title="Menro Productions video" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>',
        (v.client ? '<span class="lightbox-client">' + esc(v.client) + '</span>' : '') + industryChip(v.industry), 'video');
    }
    var ph = e.target.closest('[data-photo]');
    if (ph) {
      var p = M.photos[+ph.dataset.photo] || {};
      return openBox('<img src="' + esc(p.src) + '" alt="' + esc(p.alt || '') + '">',
        (p.client ? '<span class="lightbox-client">' + esc(p.client) + '</span>' : '') + industryChip(p.industry), 'photo');
    }
    if (e.target === box || e.target.closest('.lightbox-close')) closeBox();
  });
  document.addEventListener('keydown', function (e) {
    if (e.key === 'Escape' && box.classList.contains('is-open')) closeBox();
  });

  /* ---------- Work switcher ---------- */
  var tabs = document.querySelectorAll('.switcher [role="tab"]');
  function show(id) {
    var found = false;
    Array.prototype.forEach.call(tabs, function (t) {
      var on = t.dataset.panel === id;
      if (on) found = true;
      t.setAttribute('aria-selected', on);
      document.getElementById(t.dataset.panel).hidden = !on;
    });
    return found;
  }
  if (tabs.length) {
    Array.prototype.forEach.call(tabs, function (t) {
      t.addEventListener('click', function () {
        show(t.dataset.panel);
        history.replaceState(null, '', '#' + t.dataset.panel);
      });
    });
    if (!show(location.hash.slice(1))) show(tabs[0].dataset.panel);
  }

  /* ---------- Enquiry form: no backend yet ---------- */
  /* "Enquire" links remember which service was clicked so the form can pre-select it */
  document.addEventListener('click', function (e) {
    var link = e.target.closest('[data-enquire]');
    if (link) { try { sessionStorage.setItem('menro-enquire', link.dataset.enquire); } catch (err) {} }
  });

  var form = document.querySelector('#enquiry-form');
  if (form) {
    try {
      var wanted = sessionStorage.getItem('menro-enquire');
      if (wanted) { form.elements.type.value = wanted; sessionStorage.removeItem('menro-enquire'); }
    } catch (err) {}
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var f = form.elements;
      var lines = [
        'Project enquiry',
        'Name: ' + f.name.value,
        'Company / brand: ' + f.company.value,
        'Email: ' + f.email.value,
        'Phone / WhatsApp: ' + f.phone.value,
        'Project type: ' + f.type.value,
        'Expected timeline: ' + (f.timeline.value || 'Not given'),
        'Budget range: ' + (f.budget.value || 'Not given'),
        '',
        f.brief.value
      ];
      var status = form.querySelector('.form-status');
      /* Until a business email is confirmed, the enquiry is handed to WhatsApp */
      if (M.email) {
        location.href = 'mailto:' + M.email + '?subject=' + encodeURIComponent('Project enquiry: ' + f.company.value) +
          '&body=' + encodeURIComponent(lines.slice(1).join('\n'));
        status.textContent = 'Your email app should open with the enquiry filled in. Press send there to finish.';
      } else {
        window.open(wa(lines.join('\n')), '_blank', 'noopener');
        status.textContent = 'WhatsApp should open with your enquiry filled in. Press send there to finish.';
      }
    });
  }

  /* ---------- Motion ---------- */
  var heroVideo = document.querySelector('.hero video');
  if (heroVideo && reduce) { heroVideo.removeAttribute('autoplay'); heroVideo.pause(); }

  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
      });
    }, { threshold: 0.12, rootMargin: '0px 0px -30px 0px' });
    each('.reveal', function (el) { io.observe(el); });
  } else {
    each('.reveal', function (el) { el.classList.add('is-in'); });
  }
})();
