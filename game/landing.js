/* Home page: quick animated scroll to a section, and a back-to-top button. */
(function () {
  'use strict';
  var reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;
  var raf = null;
  function ease(x) { return x < 0.5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; }
  function scrollBy(getDelta, ms) {
    cancelAnimationFrame(raf);
    var start = window.pageYOffset, d0 = getDelta();
    if (reduce || Math.abs(d0) < 2) { window.scrollBy(0, d0); return; }
    var t0 = null;
    function step(ts) {
      if (t0 === null) t0 = ts;
      var p = Math.min(1, (ts - t0) / ms);
      window.scrollTo(0, start + d0 * ease(p));
      if (p < 1) raf = requestAnimationFrame(step);
      else { var rest = getDelta(); if (Math.abs(rest) > 1) window.scrollBy(0, rest); }
    }
    raf = requestAnimationFrame(step);
  }
  function go(target) {
    if (!target) return scrollBy(function () { return -window.pageYOffset; }, 550);
    scrollBy(function () { return target.getBoundingClientRect().top; }, 650);
  }
  window.EmbyssGo = go;
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href^="#"]'); if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
    var id = a.getAttribute('href').slice(1), target = id && id !== 'top' ? document.getElementById(id) : null;
    if (id && id !== 'top' && !target) return;
    e.preventDefault(); go(target);
    try { history.replaceState(null, '', id ? '#' + id : location.pathname + location.search); } catch (x) {}
  });
  /* back to top */
  var b = document.createElement('button'); b.type = 'button'; b.className = 'totop';
  b.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M12 19V5"/><path d="M5 12l7-7 7 7"/></svg>';
  document.body.appendChild(b);
  b.addEventListener('click', function () { go(null); });
  function vis() { b.classList.toggle('is-on', window.pageYOffset > 400); }
  window.addEventListener('scroll', vis, { passive: true }); vis();
  function lang() { b.setAttribute('aria-label', document.documentElement.lang === 'en' ? 'Back to top' : 'Lên đầu trang'); }
  new MutationObserver(lang).observe(document.documentElement, { attributes: true, attributeFilter: ['lang'] }); lang();
})();
