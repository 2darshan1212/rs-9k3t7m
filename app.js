/* Royal Studio — preview build */
(function () {
  'use strict';

  var WA = '917848008898';

  /* ---------- gallery data ---------- */

  var SHOTS = [
    { src: 'images/hero-couple.webp',  cat: 'wedding',     size: 'wide', cap: 'Reception',      alt: 'Couple photographed at their reception under warm string lights' },
    { src: 'images/saree-portrait.webp', cat: 'wedding',   size: 'tall', cap: 'Bridal portrait', alt: 'Bride in a purple silk saree photographed at a doorway' },
    { src: 'images/birthday-green.webp', cat: 'celebration', size: '',   cap: 'Birthday décor', alt: 'Green and gold birthday décor with a family portrait setup' },
    { src: 'images/bride-portrait.webp', cat: 'wedding',   size: '',     cap: 'Bridal portrait', alt: 'Bride in green and gold with mehndi, seated at her wedding' },
    { src: 'images/venue.webp',          cat: 'wedding',   size: '',     cap: 'Wedding venue',   alt: 'Bride on the balcony of a white wedding venue' },
    { src: 'images/birthday-blue.webp',  cat: 'celebration', size: '',   cap: 'First birthday',  alt: 'Blue and white first birthday décor with a name board and cake table' },
    { src: 'images/studio-wall.webp',    cat: 'studio',    size: 'wide', cap: 'Inside the studio', alt: 'Framed prints, albums and certificates on display inside the studio' }
  ];

  var galleryEl = document.getElementById('gallery');
  var lb = document.getElementById('lb');
  var lbImg = document.getElementById('lb-img');
  var lbCap = document.getElementById('lb-cap');
  var visible = [];
  var index = 0;

  function buildGallery(filter) {
    galleryEl.innerHTML = '';
    visible = SHOTS.filter(function (s) {
      return filter === 'all' || s.cat === filter;
    });

    visible.forEach(function (shot, i) {
      var fig = document.createElement('figure');
      fig.className = 'shot ' + shot.size;
      fig.setAttribute('role', 'button');
      fig.setAttribute('tabindex', '0');
      fig.setAttribute('aria-label', 'Open photo: ' + shot.cap);

      var img = document.createElement('img');
      img.alt = shot.alt;
      img.decoding = 'async';
      img.addEventListener('load', function () { img.classList.add('is-loaded'); });
      img.addEventListener('error', function () { img.classList.add('is-loaded'); });
      img.src = shot.src;
      if (img.complete && img.naturalWidth) img.classList.add('is-loaded');

      var cap = document.createElement('span');
      cap.className = 'shot-cap';
      cap.textContent = shot.cap;

      fig.appendChild(img);
      fig.appendChild(cap);

      fig.addEventListener('click', function () { openLightbox(i); });
      fig.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); openLightbox(i); }
      });

      galleryEl.appendChild(fig);
    });
  }

  /* ---------- lightbox ---------- */

  function openLightbox(i) {
    index = i;
    paintLightbox();
    lb.hidden = false;
    document.body.style.overflow = 'hidden';
  }

  function paintLightbox() {
    var shot = visible[index];
    if (!shot) return;
    lbImg.src = shot.src;
    lbImg.alt = shot.alt;
    lbCap.textContent = shot.cap + '  ·  ' + (index + 1) + ' / ' + visible.length;
  }

  function step(delta) {
    index = (index + delta + visible.length) % visible.length;
    paintLightbox();
  }

  function closeLightbox() {
    lb.hidden = true;
    document.body.style.overflow = '';
  }

  document.getElementById('lb-close').addEventListener('click', closeLightbox);
  document.getElementById('lb-prev').addEventListener('click', function () { step(-1); });
  document.getElementById('lb-next').addEventListener('click', function () { step(1); });
  lb.addEventListener('click', function (e) {
    if (e.target === lb) closeLightbox();
  });
  document.addEventListener('keydown', function (e) {
    if (lb.hidden) return;
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') step(-1);
    if (e.key === 'ArrowRight') step(1);
  });

  var touchX = null;
  lb.addEventListener('touchstart', function (e) {
    touchX = e.changedTouches[0].clientX;
  }, { passive: true });
  lb.addEventListener('touchend', function (e) {
    if (touchX === null) return;
    var dx = e.changedTouches[0].clientX - touchX;
    if (Math.abs(dx) > 50) step(dx < 0 ? 1 : -1);
    touchX = null;
  }, { passive: true });

  /* ---------- filters ---------- */

  var chips = document.querySelectorAll('.chip');
  Array.prototype.forEach.call(chips, function (chip) {
    chip.addEventListener('click', function () {
      Array.prototype.forEach.call(chips, function (c) {
        c.classList.remove('is-on');
        c.setAttribute('aria-selected', 'false');
      });
      chip.classList.add('is-on');
      chip.setAttribute('aria-selected', 'true');
      buildGallery(chip.dataset.filter);
    });
  });

  buildGallery('all');

  /* ---------- dates ---------- */

  function todayISO() {
    var d = new Date();
    var m = String(d.getMonth() + 1).padStart(2, '0');
    var day = String(d.getDate()).padStart(2, '0');
    return d.getFullYear() + '-' + m + '-' + day;
  }

  function prettyDate(iso) {
    if (!iso) return '';
    var parts = iso.split('-');
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    return d.toLocaleDateString('en-IN', {
      weekday: 'short', day: 'numeric', month: 'short', year: 'numeric'
    });
  }

  ['d-date', 'b-date'].forEach(function (id) {
    var el = document.getElementById(id);
    if (el) el.min = todayISO();
  });

  /* ---------- WhatsApp ---------- */

  function openWhatsApp(message) {
    var url = 'https://wa.me/' + WA + '?text=' + encodeURIComponent(message);
    window.location.href = url;
  }

  document.getElementById('date-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var date = document.getElementById('d-date').value;
    var type = document.getElementById('d-type').value;
    if (!date) {
      document.getElementById('d-date').focus();
      return;
    }
    var msg = 'Hi Royal Studio, is ' + prettyDate(date) + ' free for a ' +
      type.toLowerCase() + '? Please let me know if the date is available.';
    openWhatsApp(msg);
  });

  document.getElementById('book-form').addEventListener('submit', function (e) {
    e.preventDefault();
    var name = document.getElementById('b-name').value.trim();
    var phone = document.getElementById('b-phone').value.trim();
    var date = document.getElementById('b-date').value;
    var type = document.getElementById('b-type').value;
    var venue = document.getElementById('b-venue').value.trim();
    var notes = document.getElementById('b-notes').value.trim();

    if (!name || !phone || !date || !venue) {
      var firstEmpty = ['b-name', 'b-phone', 'b-date', 'b-venue'].map(function (id) {
        return document.getElementById(id);
      }).filter(function (el) { return !el.value.trim(); })[0];
      if (firstEmpty) firstEmpty.focus();
      return;
    }

    var lines = [
      'Booking request for Royal Studio',
      '',
      'Name: ' + name,
      'Phone: ' + phone,
      'Date: ' + prettyDate(date),
      'Function: ' + type,
      'Venue: ' + venue
    ];
    if (notes) lines.push('Notes: ' + notes);
    lines.push('');
    lines.push('Could you share availability and a quote?');

    openWhatsApp(lines.join('\n'));
  });

  Array.prototype.forEach.call(document.querySelectorAll('[data-enquire]'), function (link) {
    link.addEventListener('click', function (e) {
      e.preventDefault();
      var pack = link.closest('.pack');
      var name = pack ? pack.dataset.package : 'packages';
      openWhatsApp('Hi Royal Studio, I would like to know more about the ' + name +
        ' package — what is included and what dates are open?');
    });
  });

  /* ---------- chrome ---------- */

  var bar = document.getElementById('bar');
  var fab = document.getElementById('fab');
  var hero = document.querySelector('.hero');

  function onScroll() {
    var y = window.scrollY || window.pageYOffset;
    bar.classList.toggle('is-stuck', y > 24);
    if (hero) fab.classList.toggle('is-in', y > hero.offsetHeight * 0.7);
  }

  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  // keep the floating button off the form buttons
  var forms = [document.getElementById('date'), document.getElementById('book')].filter(Boolean);
  if ('IntersectionObserver' in window && forms.length) {
    var formWatch = new IntersectionObserver(function (entries) {
      var covering = entries.some(function (e) { return e.isIntersecting; });
      fab.classList.toggle('is-hidden', covering);
    }, { rootMargin: '-30% 0px -10% 0px', threshold: 0 });
    forms.forEach(function (el) { formWatch.observe(el); });
  }

  /* ---------- reveal on scroll ---------- */

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-in');
          io.unobserve(entry.target);
        }
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });

    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
      io.observe(el);
    });
  } else {
    Array.prototype.forEach.call(document.querySelectorAll('.reveal'), function (el) {
      el.classList.add('is-in');
    });
  }
})();
