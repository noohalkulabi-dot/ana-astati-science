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
      '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M9 18l6-6-6-6"/></svg>';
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
  })();
} catch (e) {}
