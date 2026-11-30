// Shared behaviour for CV and Contacts: header state, Barcelona clock, hover marker frames, reveal on scroll.
(function () {
  var top = document.getElementById('top');
  function onScroll() { top && top.classList.toggle('scrolled', window.scrollY > 30) }
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  // var clock = document.getElementById('clock');
  // function tick() { if (!clock) return; try { clock.textContent = 'BARCELONA ' + new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Madrid', hour: '2-digit', minute: '2-digit' }).format(new Date()) } catch (e) { clock.textContent = 'BARCELONA' } }
  // tick(); setInterval(tick, 15000);

  document.querySelectorAll('a[title="Coming soon"]').forEach(function (a) { a.addEventListener('click', function (e) { e.preventDefault() }) });

  var seed = 11;
  function wobble(s) {
    var r = function () { s = (s * 9301 + 49297) % 233280; return s / 233280 };
    var j = function (v, a) { return (v + (r() - .5) * a * 1.9).toFixed(1) };
    return 'M' + j(6, 6) + ' ' + j(4, 5) + ' C' + j(35, 8) + ' ' + j(1, 5) + ' ' + j(70, 8) + ' ' + j(6, 5) + ' ' + j(95, 4) + ' ' + j(3, 4) +
      ' C' + j(97, 4) + ' ' + j(35, 8) + ' ' + j(94, 5) + ' ' + j(70, 8) + ' ' + j(97, 4) + ' ' + j(96, 4) +
      ' C' + j(65, 8) + ' ' + j(99, 4) + ' ' + j(30, 8) + ' ' + j(94, 5) + ' ' + j(4, 4) + ' ' + j(97, 4) +
      ' C' + j(2, 4) + ' ' + j(65, 8) + ' ' + j(6, 5) + ' ' + j(30, 8) + ' ' + j(10, 6) + ' ' + j(-2, 4);
  }
  document.querySelectorAll('.shot').forEach(function (f) {
    seed += 17;
    f.insertAdjacentHTML('beforeend', '<svg class="mark" viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true"><path d="' + wobble(seed) + '"/><path d="' + wobble(seed + 5) + '"/></svg>');
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var items = document.querySelectorAll('.rv, .underline');
  if ('IntersectionObserver' in window && !reduce) {
    var vh = window.innerHeight;
    var io = new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.remove('pre'); e.target.classList.add('in'); io.unobserve(e.target) } }) }, { rootMargin: '0px 0px -8% 0px' });
    items.forEach(function (el) { if (el.getBoundingClientRect().top > vh * 0.92 && el.classList.contains('rv')) el.classList.add('pre'); io.observe(el) });
  } else items.forEach(function (el) { el.classList.add('in') });
})();
