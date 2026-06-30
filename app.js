(function () {
  'use strict';

  var nav = document.querySelector('.nav');
  if (nav) {
    var onScroll = function () { nav.classList.toggle('scrolled', window.scrollY > 8); };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
  }

  if (!document.documentElement.classList.contains('js-anim')) return;

  var els = Array.prototype.slice.call(
    document.querySelectorAll('.hero h1, .hero .lede, .featured, .case-card, .testimonial, .more > a')
  );

  els.forEach(function (el, i) { el.style.transitionDelay = (i * 60) + 'ms'; });

  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('revealed');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.1 });

  els.forEach(function (el) { io.observe(el); });
})();
