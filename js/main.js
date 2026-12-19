// Softvision – mobile menu + image carousels
(function () {
  var t = document.querySelector('.menu-toggle'), nav = document.querySelector('.main-nav');
  if (t && nav) {
    t.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      t.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }

  document.querySelectorAll('.sv-carousel').forEach(function (c) {
    var track = c.querySelector('.sv-track');
    if (!track) return;
    function step() {
      var s = track.querySelector('.sv-slide');
      return s ? s.getBoundingClientRect().width + parseFloat(getComputedStyle(track).columnGap || 0) : track.clientWidth;
    }
    function go(dir) {
      var end = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      if (dir > 0 && end) track.scrollTo({ left: 0 });
      else if (dir < 0 && track.scrollLeft <= 2) track.scrollTo({ left: track.scrollWidth });
      else track.scrollBy({ left: dir * step() });
    }
    var p = c.querySelector('.sv-prev'), n = c.querySelector('.sv-next');
    if (p) p.addEventListener('click', function () { go(-1); });
    if (n) n.addEventListener('click', function () { go(1); });
    if (c.dataset.autoplay === '1' && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
      var timer, speed = parseInt(c.dataset.speed, 10) || 5000;
      var start = function () { timer = setInterval(function () { go(1); }, speed); };
      c.addEventListener('mouseenter', function () { clearInterval(timer); });
      c.addEventListener('mouseleave', start);
      start();
    }
  });
})();
