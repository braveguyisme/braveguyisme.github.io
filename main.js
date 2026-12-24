/* 雷小go · 作品速查本
   两件事：左侧目录跟随当前小节高亮；主题试看点色块换标题高亮 */
(function () {
  'use strict';

  /* ---------- 访问统计（GoatCounter）
     在下面填上站点代码才生效；留空 = 不加载脚本、不发送任何数据 ---------- */

  var GC_SITE = '';   // 例：'leixiaogo'（对应 https://leixiaogo.goatcounter.com）

  function track(path, title) {
    if (!window.goatcounter || !window.goatcounter.count) return;
    window.goatcounter.count({ path: path, title: title || path, event: true });
  }

  if (GC_SITE && location.protocol !== 'file:') {
    var gcScript = document.createElement('script');
    gcScript.async = true;
    gcScript.src = 'https://gc.zgo.at/count.js';
    gcScript.setAttribute('data-goatcounter', 'https://' + GC_SITE + '.goatcounter.com/count');
    document.head.appendChild(gcScript);
  }

  /* ---------- 目录高亮 ---------- */

  var links = Array.prototype.slice.call(document.querySelectorAll('.side-nav a[data-for]'));
  var ids = links.map(function (a) { return a.getAttribute('data-for'); });
  var sections = ids.map(function (id) { return document.getElementById(id); });
  var ticking = false;

  links.forEach(function (a) {
    a.addEventListener('click', function () {
      track('nav/' + a.getAttribute('data-for'), '导航 ' + a.textContent.trim());
    });
  });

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
      track('swatch/' + btn.getAttribute('data-name'), '主题试看色块');
    });
  });

  /* ---------- 外部链接：打开 CV Me ---------- */

  Array.prototype.slice.call(document.querySelectorAll('a[href*="braveguyisme.github.io/CV-Me"]'))
    .forEach(function (a) {
      a.addEventListener('click', function () { track('click/cvme', '打开 CV Me'); });
    });
})();
