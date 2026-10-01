(function () {
  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)');

  // Smooth in-page anchors; keep focus and the URL hash in sync. Native jump under reduced motion.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]');
    if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
    var id = a.getAttribute('href').slice(1);
    var target = id ? document.getElementById(id) : document.body;
    if (!target) return;
    e.preventDefault();
    target.scrollIntoView({ behavior: reduce.matches ? 'auto' : 'smooth', block: 'start' });
    if (id) {
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
      target.focus({ preventScroll: true });
      history.pushState(null, '', '#' + id);
    }
  });

  // One-time reveal for work cards. Skipped entirely under reduced motion or without IntersectionObserver.
  var cards = document.querySelectorAll('[data-reveal]');
  if (!cards.length || reduce.matches || !('IntersectionObserver' in window)) return;
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (en) {
      if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); }
    });
  }, { rootMargin: '0px 0px -10% 0px', threshold: 0.05 });
  document.documentElement.classList.add('reveal-ready');
  cards.forEach(function (c) { io.observe(c); });
})();
