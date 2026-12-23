/* 雷小go · 作品速查本
   两件事：左侧目录跟随当前小节高亮；主题试看点色块换标题高亮 */
(function () {
  'use strict';

  /* ---------- 目录高亮 ---------- */

  var links = Array.prototype.slice.call(document.querySelectorAll('.side-nav a[data-for]'));
  var ids = links.map(function (a) { return a.getAttribute('data-for'); });
  var sections = ids.map(function (id) { return document.getElementById(id); });
  var ticking = false;

  function update() {
    ticking = false;
    var y = window.pageYOffset || document.documentElement.scrollTop || 0;
    var probe = y + window.innerHeight * 0.3;
    var cur = ids[0];
    for (var i = 0; i < sections.length; i++) {
      if (sections[i] && sections[i].offsetTop <= probe) cur = ids[i];
    }
    links.forEach(function (a) {
      a.classList.toggle('is-active', a.getAttribute('data-for') === cur);
    });
  }

  window.addEventListener('scroll', function () {
    if (!ticking) {
      ticking = true;
      window.requestAnimationFrame(update);
    }
  }, { passive: true });
  window.addEventListener('resize', update);
  update();

  /* ---------- 主题试看：点色块换标题高亮 ---------- */

  var box = document.getElementById('trialBox');
  var nameEl = document.getElementById('swName');
  var sws = Array.prototype.slice.call(document.querySelectorAll('.sw'));

  function mixWithWhite(hex, t) {
    var n = parseInt(hex.slice(1), 16);
    var r = (n >> 16) & 255, g = (n >> 8) & 255, b = n & 255;
    r = Math.round(r + (255 - r) * t);
    g = Math.round(g + (255 - g) * t);
    b = Math.round(b + (255 - b) * t);
    return 'rgb(' + r + ',' + g + ',' + b + ')';
  }

  sws.forEach(function (btn) {
    btn.addEventListener('click', function () {
      var c = btn.getAttribute('data-c');
      box.style.setProperty('--hl', c);
      box.style.setProperty('--hl-soft', mixWithWhite(c, 0.52));
      sws.forEach(function (b) { b.classList.toggle('is-on', b === btn); });
      if (nameEl) nameEl.textContent = btn.getAttribute('data-name');
    });
  });
})();
