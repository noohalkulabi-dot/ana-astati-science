/*
 * أيقونة التطبيق وإعدادات المستخدم (حجم الخط، الحركة، المظهر، الصوت)
 */
try {
  (function () {
    P.gear =
      '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.65 1.65 0 00.33 1.82l.06.06a2 2 0 010 2.83 2 2 0 01-2.83 0l-.06-.06a1.65 1.65 0 00-1.82-.33 1.65 1.65 0 00-1 1.51V21a2 2 0 01-2 2 2 2 0 01-2-2v-.09A1.65 1.65 0 009 19.4a1.65 1.65 0 00-1.82.33l-.06.06a2 2 0 01-2.83 0 2 2 0 010-2.83l.06-.06a1.65 1.65 0 00.33-1.82 1.65 1.65 0 00-1.51-1H3a2 2 0 01-2-2 2 2 0 012-2h.09A1.65 1.65 0 004.6 9a1.65 1.65 0 00-.33-1.82l-.06-.06a2 2 0 010-2.83 2 2 0 012.83 0l.06.06a1.65 1.65 0 001.82.33H9a1.65 1.65 0 001-1.51V3a2 2 0 012-2 2 2 0 012 2v.09a1.65 1.65 0 001 1.51 1.65 1.65 0 001.82-.33l.06-.06a2 2 0 012.83 0 2 2 0 010 2.83l-.06.06a1.65 1.65 0 00-.33 1.82V9a1.65 1.65 0 001.51 1H21a2 2 0 012 2 2 2 0 01-2 2h-.09a1.65 1.65 0 00-1.51 1z"/>';
    var LOGO =
        'data:image/png;base64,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',
      FAV =
        'data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAADAAAAAwCAMAAABg3Am1AAAAwFBMVEUBAQHw4ODyoWEzNE6rnaTNsahUUGmnZFOkVjIpIi3soSOSMi1xamn+/PxWLyMdHTFrJxOxbhWgVh/pnBgHB2nKdkQyMkqmb2qvr68fHTBvZRi5tMLEvMXHdCnsnBvomRqyZCazm5lmRy+VcmmpkpD/eQC2hWj2p1fqyKcvMEhKPU+cgH54dITCq6o+QmRTMSClclb/AADCekv//wDy4uDBbTwiIogAAP9QNxh7Sxd/YF5TS1uKJgCDfYq/v3/DbT1XZAT3AAAAQHRSTlMB/Pv5+vT6+/n69/wNA/tZEgxXGQf5rRIDmQr9/e1aoZ2g+1ZqAvwD/Wz5Wv21/ZWYAbABrZsPAXJ2ZKgu/QRwWS+l4wAAA1hJREFUeNp9Vod24jAQXHXbuNKM6RAgCal3l+vt///qdiUbbEFukgfS887OFq0MwBUM3Vc2FqKC/6IoTst7tLYAiN+xnp5WWWNskZ0kfftPg9VqQP7EEe1CgmWMAfJrjAEMomgA0yFUYe284WSXYe33KzReRfCJdpUIO5zjN0h89+h9BasV7O12rB8ff2utHUVsg2vVWkbLwbLcQ5zEUrL5nM3mUj4SQ6QRJtLOfA+DJaawxGWCf5LJGjMmtVUIqVhtwgojGkABfdzlcoa28zkRiIKEqOrYY6ZLRPHKOV/nYCNisxlDY6QynX0PrnbuIyes4cFFpBDSJvKlH/X9VhS3Oec1YSMPdmUCczAKCUMiFF3Cbe2f87+QpkFquMGvwISpYRLWUQS+fd+Zj3gfwi06x+XBcJ6GoZawiDyJPLEBLUbB4nMO1VZpJCgZao4S6QsR1h3CLdgC9amo2IctS1PO72R4IEIYZutokbezLsAKWPPbwkY3qjPaBsjxy4lnwZANFHknfUIwGvEXiqZd1QQUo2cAH6zc5xaBpPLWbBEmcMMQSsopHeL9h8K0GdgYDwlsmIVqRi8/R5QGfc8/zlLs7NkmSSZxPJmUTVOoDQClJ/AHdjXh4awJN6MgwF68TC/HOYGnmvBjt9nF+e7BugwWVNlfNobOQGNhVJ1C86lwNH+6kJRLYDhs16hkHnCWNVMWdjPOoHWblacUGkihRYcsddZSKHFefAGBQ90hPwp936qq8gX0KSf9LCxVCD1uoorhRnkClDhTBqGPqXReuhqbtoBwAsbcIZTiyEM39h4/FaolggTrUxkcUASW6u5g6K4R51s8ptZuHEeLow1f9kyv1wsC/Ggk2lfyhOYUOQofaJuwQeOIQBRyEIr7zoU8sbv44egiYj00XFgGSjhp/9JPJqQjqEYMU0UCSeAZ7B3qco/h68W0lpWtkZ0FR1jYiKgXz8/XXl6ZTcGePEqa/gOlXEw6u3LBVrIWwHFOjUVdculd+XUTszOB886ZmVNh/ZBKd9jfI1zmMHGHXS6uEGTrcLRg55W6Fow8ghbjy7dv4uaVqpOmUnbt9bWcp06d2paq1rGXneN6FkjKt9oCX1eNvXp6HVfVffbOb5QE3t4ajlJPm91N5/E/+jw2kmRoweEAAAAASUVORK5CYII=';
    try {
      var lk = document.createElement('link');
      lk.rel = 'icon';
      lk.type = 'image/png';
      lk.href = FAV;
      document.head.appendChild(lk);
      var ak = document.createElement('link');
      ak.rel = 'apple-touch-icon';
      ak.href = LOGO;
      document.head.appendChild(ak);
    } catch (e) {}
    var lg = document.getElementById('lg');
    if (lg) lg.innerHTML = '<img src="' + LOGO + '" alt="" width="52" height="52">';
    var KEY = 'ana_pref',
      PR = { theme: 'auto', fs: 0, rm: 0, snd: 0 },
      root = document.documentElement;
    try {
      var sv = JSON.parse(localStorage.getItem(KEY) || 'null');
      if (sv && typeof sv === 'object') PR = Object.assign(PR, sv);
    } catch (e) {}
    var save = function () {
      try {
        localStorage.setItem(KEY, JSON.stringify(PR));
      } catch (e) {}
    };
    var apply = function () {
      if (PR.theme === 'auto') delete root.dataset.theme;
      else root.dataset.theme = PR.theme;
      if (PR.fs) root.dataset.fs = String(PR.fs);
      else delete root.dataset.fs;
      if (PR.rm) root.dataset.rm = '1';
      else delete root.dataset.rm;
    };
    apply();
    S.snd = PR.snd ? 1 : 0;
    window.theme = function () {
      var d =
        (root.dataset.theme || (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) ===
        'dark';
      PR.theme = d ? 'light' : 'dark';
      save();
      apply();
      render(0);
    };
    var opener = null;
    var panel = function () {
      var seg = function (k, items) {
        return (
          '<div class="seg2" role="group">' +
          items
            .map(function (x) {
              return (
                '<button class="' +
                (PR[k] === x[0] ? 'on' : '') +
                '" aria-pressed="' +
                (PR[k] === x[0]) +
                '" onclick="stgSet(\'' +
                k +
                "'," +
                (typeof x[0] === 'number' ? x[0] : "'" + x[0] + "'") +
                ')">' +
                x[1] +
                '</button>'
              );
            })
            .join('') +
          '</div>'
        );
      };
      var sw = function (k, v, lab) {
        return (
          '<button class="sw ' +
          (v ? 'on' : '') +
          '" role="switch" aria-checked="' +
          !!v +
          '" aria-label="' +
          lab +
          '" onclick="stgSet(\'' +
          k +
          "'," +
          (v ? 0 : 1) +
          ')"></button>'
        );
      };
      var stu =
        S.role === 'student'
          ? '<div class="sr"><b>الصف</b><div class="seg2" role="group">' +
            [
              [5, '56'],
              [6, '56'],
              [7, '78'],
              [8, '78']
            ]
              .map(function (g) {
                return (
                  '<button class="' +
                  (curGr() === g[0] ? 'on' : '') +
                  '" aria-pressed="' +
                  (curGr() === g[0]) +
                  '" onclick="S.gr=' +
                  g[0] +
                  ";S.g='" +
                  g[1] +
                  '\';render(0);stgDraw()">الصف ' +
                  g[0] +
                  '</button>'
                );
              })
              .join('') +
            '</div></div>' +
            '<div class="sr"><span><b>بيانات المحاولة</b><br><span class="mu sm">حفظ المحاولة: <b class="svx" role="status" aria-live="polite"></b><br>الحفظ على هذا الجهاز فقط، ويضيع إن مُسحت بيانات المتصفح.</span></span><button class="btn g" onclick="stgClear()">' +
            (Attempts.armed ? 'تأكيد: امسح المحاولة' : 'مسح المحاولة والبدء من جديد') +
            '</button></div>'
          : '';
      return (
        '<div class="stg" role="dialog" aria-modal="true" aria-labelledby="stgt"><div class="row"><h2 id="stgt">الإعدادات</h2><button class="btn g" onclick="stgClose()" aria-label="إغلاق الإعدادات">✕</button></div><p class="mu sm">تُحفظ هذه الاختيارات على هذا الجهاز فقط.</p>' +
        '<div class="sr"><b>المظهر</b>' +
        seg('theme', [
          ['auto', 'تلقائي'],
          ['light', 'فاتح'],
          ['dark', 'داكن']
        ]) +
        '</div>' +
        '<div class="sr"><b>حجم الخط</b>' +
        seg('fs', [
          [0, 'عادي'],
          [1, 'كبير'],
          [2, 'كبير جدًا']
        ]) +
        '</div>' +
        '<div class="sr"><b>الأصوات</b>' +
        sw('snd', PR.snd, 'تفعيل الأصوات') +
        '</div>' +
        '<div class="sr"><b>تقليل الحركة</b>' +
        sw('rm', PR.rm, 'تقليل الحركة') +
        '</div>' +
        stu +
        '<div class="sr"><span class="mu sm">إعادة كل الإعدادات إلى قيمها الأصلية</span><button class="btn g" onclick="stgReset()">إعادة الضبط</button></div>' +
        '<div class="sr"><span class="mu sm">معاينة دور آخر في هذا النموذج الأولي</span><button class="btn g" onclick="goLanding()">صفحة البداية</button></div></div>'
      );
    };
    window.stgClear = function () {
      Attempts.clickClear();
      stgDraw();
    };
    window.stgDraw = function () {
      var o = document.getElementById('stg');
      if (!o) return;
      var f =
        document.activeElement && o.contains(document.activeElement)
          ? document.activeElement.getAttribute('aria-label') || document.activeElement.innerText
          : null;
      o.innerHTML = panel();
      try {
        Attempts.paint();
      } catch (e) {}
      if (f) {
        var b = [].slice.call(o.querySelectorAll('button')).filter(function (x) {
          return (x.getAttribute('aria-label') || x.innerText) === f;
        })[0];
        if (b) b.focus();
      }
    };
    window.stgSet = function (k, v) {
      PR[k] = v;
      save();
      apply();
      if (k === 'snd') {
        S.snd = v ? 1 : 0;
        if (v) sfx('pick');
      }
      render(0);
      stgDraw();
    };
    window.stgReset = function () {
      PR = { theme: 'auto', fs: 0, rm: 0, snd: 0 };
      S.snd = 0;
      save();
      apply();
      render(0);
      stgDraw();
    };
    window.stgClose = function () {
      var o = document.getElementById('stg');
      if (o) o.remove();
      document.removeEventListener('keydown', key, true);
      if (opener && document.body.contains(opener)) opener.focus();
      else {
        var g = document.getElementById('gearbtn');
        g && g.focus();
      }
    };
    var key = function (e) {
      var o = document.getElementById('stg');
      if (!o) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        stgClose();
        return;
      }
      if (e.key === 'Tab') {
        var f = [].slice.call(o.querySelectorAll('button')).filter(function (x) {
          return !x.disabled;
        });
        if (!f.length) return;
        var i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    window.openSettings = function () {
      opener = document.activeElement;
      stgClose();
      var o = document.createElement('div');
      o.id = 'stg';
      o.className = 'stg-ov';
      o.innerHTML = panel();
      o.addEventListener('click', function (e) {
        if (e.target === o) stgClose();
      });
      document.body.appendChild(o);
      try {
        Attempts.paint();
      } catch (e) {}
      document.addEventListener('keydown', key, true);
      var b = o.querySelector('button');
      b && b.focus();
    };
    try {
      render(0);
    } catch (e) {}
  })();
} catch (e) {
  console.warn('settings', e);
}
