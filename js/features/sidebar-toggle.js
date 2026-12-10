/*
 * إخفاء القائمة الجانبية وإظهارها
 */
try {
  (function () {
    var app = document.querySelector('.app'),
      side = document.querySelector('.side');
    if (!app || !side) return;
    side.id = side.id || 'sidebar';
    var b = document.createElement('button');
    b.type = 'button';
    b.className = 'sbtog';
    b.id = 'sbtog';
    b.setAttribute('aria-controls', side.id);
    b.innerHTML =
      '<svg viewBox="0 0 256 256" fill="currentColor" aria-hidden="true"><path d="m181.66 133.66l-80 80a8 8 0 0 1-11.32-11.32L164.69 128L90.34 53.66a8 8 0 0 1 11.32-11.32l80 80a8 8 0 0 1 0 11.32"/></svg>';
    app.appendChild(b);
    var KEY = 'ana_sidebar',
      c = 0;
    try {
      c = localStorage.getItem(KEY) === '1' ? 1 : 0;
    } catch (e) {}
    var set = function (v, keep) {
      c = v;
      app.classList.toggle('sc', !!v);
      b.setAttribute('aria-expanded', v ? 'false' : 'true');
      var t = v ? 'إظهار القائمة الجانبية' : 'إخفاء القائمة الجانبية';
      b.setAttribute('aria-label', t);
      b.title = t;
      if (!keep) {
        try {
          localStorage.setItem(KEY, v ? '1' : '0');
        } catch (e) {}
      }
    };
    window.sbToggle = function () {
      set(c ? 0 : 1);
    };
    b.addEventListener('click', window.sbToggle);
    set(c, 1);
    /* عرض القائمة يتبع كلماتها: زر الإخفاء يُوضع عند حافتها الفعلية */
    var fit = function () {
      if (innerWidth <= 820 || app.classList.contains('sc')) return;
      var w = side.getBoundingClientRect().width;
      if (w > 0) app.style.setProperty('--sw', Math.round(w) + 'px');
    };
    if (typeof AFTER_RENDER !== 'undefined') AFTER_RENDER.push(fit);
    addEventListener('resize', fit);
    b.addEventListener('click', function () {
      setTimeout(fit, 300);
    });
    fit();
  })();
} catch (e) {}
