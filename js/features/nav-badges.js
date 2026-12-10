/*
 * شارات الإشعارات بجانب عناصر القائمة الجانبية
 */
try {
  (function () {
    S.seen = S.seen || { tch: S.tch ? S.tch.length : 0 };
    var cnt = function (r) {
      var o = {};
      if (r === 'admin') {
        o.apr = (S.req || []).filter(function (x) {
          return x.st === 'p';
        }).length;
        o.stu = (S.stu || []).filter(function (x) {
          return x[2] === 'p';
        }).length;
        o.tch = Math.max(0, (S.tch || []).length - S.seen.tch);
        o.fbk = (S.fb || []).filter(function (f) {
          return f.st === 'n';
        }).length;
      } else if (r === 'teacher') {
        o.classes = S.pend || 0;
        o.fb = (S.fb || []).filter(function (f) {
          return f.by === 'معلم ١' && f.tn;
        }).length;
      }
      return o;
    };
    var LB = {
      apr: 'طلب شعب بانتظار القرار',
      stu: 'طالب بانتظار موافقة ولي الأمر',
      tch: 'معلم جديد منذ آخر زيارة',
      classes: 'طلب انضمام بانتظارك',
      fbk: 'ملاحظة جديدة من المعلمين',
      fb: 'رد جديد من الإدارة'
    };
    var badges = function () {
      var r = S.role;
      if (r === 'admin' && S.view === 'tch') S.seen.tch = (S.tch || []).length;
      var c = cnt(r),
        tot = 0;
      [].forEach.call(document.querySelectorAll('#nav button'), function (b) {
        var m = (b.getAttribute('onclick') || '').match(/go\('(\w+)'\)/),
          k = m && m[1],
          n = k && c[k];
        var old = b.querySelector('.nb');
        if (old) old.remove();
        var oo = b.querySelector('.sro');
        if (oo) oo.remove();
        if (n) {
          tot += k === S.view && k === 'tch' ? 0 : n;
          var i = document.createElement('i');
          i.className = 'nb';
          i.setAttribute('aria-hidden', 'true');
          i.textContent = n > 99 ? '99+' : n;
          b.appendChild(i);
          var t = document.createElement('span');
          t.className = 'sro';
          t.textContent = ' — ' + n + ' ' + LB[k];
          b.appendChild(t);
        }
      });
      var sb = document.getElementById('sbtog');
      if (sb) {
        var d = sb.querySelector('.nbd');
        if (d) d.remove();
        if (tot && document.querySelector('.app.sc')) {
          d = document.createElement('i');
          d.className = 'nbd';
          d.setAttribute('aria-hidden', 'true');
          d.textContent = tot > 99 ? '99+' : tot;
          sb.appendChild(d);
        }
      }
    };
    AFTER_RENDER.push(function () {
      try {
        badges();
      } catch (e) {}
    });
    try {
      var ap = document.querySelector('.app');
      if (ap)
        new MutationObserver(function () {
          try {
            badges();
          } catch (e) {}
        }).observe(ap, { attributes: true, attributeFilter: ['class'] });
    } catch (e) {}
    badges();
  })();
} catch (e) {
  console.warn('nav-badges', e);
}
