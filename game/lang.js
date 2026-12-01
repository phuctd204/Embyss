/* Vietnamese and English for the whole page. The Vietnamese text is the markup; the English text sits in
   data-en (and data-en-aria for aria-label). The game reads the language through EmbyssLang.get(). */
(function () {
  'use strict';
  var KEY = 'embyss.lang';
  var lang = 'vi';
  try { var s = localStorage.getItem(KEY); if (s === 'en' || s === 'vi') lang = s; } catch (e) {}
  var listeners = [];

  function firstText(el) {
    for (var i = 0; i < el.childNodes.length; i++) {
      var n = el.childNodes[i];
      if (n.nodeType === 3 && n.nodeValue.trim()) return n;
    }
    return null;
  }

  function apply() {
    document.documentElement.lang = lang;
    document.querySelectorAll('[data-en]').forEach(function (el) {
      var node = firstText(el);
      if (el.dataset.vi === undefined) el.dataset.vi = node ? node.nodeValue : el.textContent;
      var v = lang === 'en' ? el.getAttribute('data-en') : el.dataset.vi;
      if (node) node.nodeValue = v; else if (!el.children.length) el.textContent = v;
    });
    document.querySelectorAll('[data-en-aria]').forEach(function (el) {
      if (el.dataset.viAria === undefined) el.dataset.viAria = el.getAttribute('aria-label') || '';
      el.setAttribute('aria-label', lang === 'en' ? el.getAttribute('data-en-aria') : el.dataset.viAria);
    });
    var btn = document.querySelector('[data-lang-toggle]');
    if (btn) {
      btn.textContent = lang === 'vi' ? 'EN' : 'VI';
      btn.setAttribute('aria-label', lang === 'vi' ? 'Switch to English' : 'Chuyển sang tiếng Việt');
    }
    var T = {
      vi: ['Embyss: trò chơi sinh tồn trên trình duyệt', 'Mỗi ván rút một hoàn cảnh ngẫu nhiên, bạn chia nguồn lực mỗi ngày và đối mặt sự kiện ngẫu nhiên cho đến khi được cứu hoặc gục ngã.'],
      en: ['Embyss: a survival game in your browser', 'Each run draws a random situation. You split supplies every day and face random events until you are rescued or fall.']
    }[lang];
    document.title = 'Embyss';   /* the tab always carries the name of the game */
    if (!document.body.classList.contains('app')) {
      var m = document.querySelector('meta[name="description"]'); if (m) m.setAttribute('content', T[1]);
    }
    listeners.forEach(function (f) { f(lang); });
  }

  window.EmbyssLang = {
    get: function () { return lang; },
    set: function (l) { lang = l === 'en' ? 'en' : 'vi'; try { localStorage.setItem(KEY, lang); } catch (e) {} apply(); },
    on: function (f) { listeners.push(f); }
  };

  document.addEventListener('DOMContentLoaded', function () {
    var btn = document.querySelector('[data-lang-toggle]');
    if (btn) btn.addEventListener('click', function () { window.EmbyssLang.set(lang === 'vi' ? 'en' : 'vi'); });
    apply();
  });
})();
