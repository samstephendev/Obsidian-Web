/* ============================================================
   OBSIDIAN WEB — script.js
   Nav state, mobile menu, smooth scroll, reveal, card glow
   ============================================================ */

(function () {
  'use strict';

  document.documentElement.classList.add('js');

  var header    = document.querySelector('.site-header');
  var navToggle = document.getElementById('navToggle');
  var navLinks  = document.getElementById('navLinks');
  var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ── 1. Header scroll state ────────────────────────────── */
  function onScroll() { header.classList.toggle('scrolled', window.scrollY > 20); }
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ── 2. Mobile menu ────────────────────────────────────── */
  if (navToggle && navLinks) {
    var setMenu = function (open) {
      navLinks.classList.toggle('open', open);
      navToggle.setAttribute('aria-expanded', String(open));
      navToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
      document.body.style.overflow = open ? 'hidden' : '';
    };
    navToggle.addEventListener('click', function () { setMenu(!navLinks.classList.contains('open')); });
    navLinks.querySelectorAll('a').forEach(function (a) { a.addEventListener('click', function () { setMenu(false); }); });
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && navLinks.classList.contains('open')) { setMenu(false); navToggle.focus(); }
    });
    var desktopMq = window.matchMedia('(min-width: 769px)');
    var onDesktop = function (e) { if (e.matches) setMenu(false); };
    if (desktopMq.addEventListener) desktopMq.addEventListener('change', onDesktop);
    else if (desktopMq.addListener) desktopMq.addListener(onDesktop);
  }

  /* ── 3. Smooth scroll with header offset ───────────────── */
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      var id = anchor.getAttribute('href');
      if (!id || id === '#') return;
      var target = document.querySelector(id);
      if (!target) return;
      e.preventDefault();
      var top = id === '#top' ? 0 : target.getBoundingClientRect().top + window.scrollY - (header ? header.offsetHeight : 0);
      window.scrollTo({ top: top, behavior: reduceMotion ? 'auto' : 'smooth' });
      if (history.pushState) history.pushState(null, '', id);
    });
  });

  /* ── 4. Scroll reveal ──────────────────────────────────── */
  var revealEls = [];
  document.querySelectorAll('.section-header, .why-intro, .cta-panel').forEach(function (el) {
    el.classList.add('reveal'); revealEls.push(el);
  });
  document.querySelectorAll('.services-grid, .process, .pricing-grid, .why-grid, .work-grid').forEach(function (el) {
    el.classList.add('reveal-stagger'); revealEls.push(el);
  });

  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) { entry.target.classList.add('visible'); io.unobserve(entry.target); }
      });
    }, { threshold: 0.1, rootMargin: '0px 0px -40px 0px' });
    revealEls.forEach(function (el) { io.observe(el); });
  } else {
    revealEls.forEach(function (el) { el.classList.add('visible'); });
  }

  /* ── 5. Active nav link ────────────────────────────────── */
  var navAnchors = document.querySelectorAll('.nav-links a[href^="#"]:not(.nav-cta)');
  if ('IntersectionObserver' in window && navAnchors.length) {
    var navIo = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        var id = '#' + entry.target.id;
        navAnchors.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    document.querySelectorAll('main section[id]').forEach(function (s) { navIo.observe(s); });
  }

  /* ── 6. Cursor-follow glow on cards (pointer devices) ──── */
  if (window.matchMedia('(hover: hover)').matches && !reduceMotion) {
    document.querySelectorAll('.card, .pricing-card, .work-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }
})();
