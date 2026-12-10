/*
 * طلبات انضمام الطلبة إلى شعب المعلم (بيانات افتراضية).
 * يراجع المعلم كل طلب في نافذة تعرض بيانات الطالب من سجل المدرسة مقابل الشعبة
 * التي يدل عليها رمز الانضمام، ثم يقبل أو يرفض. S.pend يبقى عدد الطلبات المعلّقة
 * لأن الشارات وصفحة «الشعب» تقرآنه.
 */
try {
  (function () {
    S.jr = [
      { id: 1, n: 'طالب افتراضي ١٢', no: 'ST-5012', sch: 'مدرسة أ', reg: '5/1', code: 'AB7-K2', d: '9 ديسمبر', st: 'p' },
      { id: 2, n: 'طالبة افتراضية ٢٧', no: 'ST-6027', sch: 'مدرسة أ', reg: '6/3', code: 'QT4-M9', d: '9 ديسمبر', st: 'p' },
      { id: 3, n: 'طالب افتراضي ٣٤', no: 'ST-7034', sch: 'مدرسة أ', reg: '7/2', code: 'AB7-K2', d: '10 ديسمبر', st: 'p' }
    ];
    var sync = function () {
      S.pend = S.jr.filter(function (r) {
        return r.st === 'p';
      }).length;
    };
    sync();
    var clsOf = function (code) {
      return CLS.find(function (c) {
        return c[2] === code;
      });
    };
    var cmp = function (r) {
      var c = clsOf(r.code),
        want = c ? c[0] : '—';
      return { want: want, g: want.split('/')[0] === r.reg.split('/')[0], s: want === r.reg };
    };
    var ST = { p: ['بانتظار المراجعة', 'wn'], a: ['قُبل', 'ok'], r: ['رُفض', ''] };
    var opener = null;

    /* بطاقة الطلبات في الصفحة الرئيسية للمعلم */
    window.jrCard = function () {
      var rows = S.jr
        .map(function (r) {
          var k = cmp(r),
            flag = r.st === 'p' && !k.s ? ' <span class="b wn">يحتاج تحققًا</span>' : '';
          return (
            '<tr><td><b>' + esc(r.n) + '</b><div class="mu sm">طلب الانضمام إلى الشعبة ' + esc(k.want) + ' · ' + esc(r.d) + '</div></td>' +
            '<td><span class="b ' + ST[r.st][1] + '">' + ST[r.st][0] + '</span>' + flag + '</td>' +
            '<td>' + (r.st === 'p'
              ? '<button class="btn" data-jr="' + r.id + '" onclick="jrOpen(' + r.id + ')">مراجعة الطلب</button>'
              : '') + '</td></tr>'
          );
        })
        .join('');
      return (
        '<div class="card" style="margin-top:14px"><div class="row"><div><h3 id="jrh" tabindex="-1">طلبات انضمام بانتظار موافقتك</h3>' +
        '<span class="mu">لا تصبح العضوية فعّالة إلا بموافقتك. راجع بيانات الطالب قبل القبول.</span></div>' +
        (S.pend ? '<span class="b wn">' + S.pend + ' بانتظارك</span>' : '<span class="b ok">لا طلبات معلّقة</span>') +
        '</div><div class="sc"><table class="jrt">' + rows + '</table></div></div>'
      );
    };

    var row = function (l, v, mark) {
      return '<div class="jrr"><span class="mu">' + l + '</span><b>' + v + '</b>' + (mark || '') + '</div>';
    };
    var mk = function (ok) {
      return ok ? '<span class="b ok">مطابق ✓</span>' : '<span class="b wn">غير مطابق</span>';
    };
    var body = function (r) {
      var k = cmp(r),
        cf = !!S.jrOk,
        warn = !k.g
          ? 'الصف المسجّل للطالب (' + r.reg.split('/')[0] + ') يختلف عن صف الشعبة ' + k.want + '. تأكد من الرمز الذي استخدمه الطالب قبل القبول.'
          : !k.s
            ? 'الطالب مسجّل في الشعبة ' + r.reg + ' وطلب الانضمام إلى الشعبة ' + k.want + '. قد يكون استخدم رمز شعبة أخرى.'
            : '';
      if (S.jrNo)
        return (
          '<div class="stg jr" role="dialog" aria-modal="true" aria-labelledby="jrt"><h2 id="jrt">رفض طلب ' + esc(r.n) + '</h2>' +
          '<p>سيُبلَّغ الطالب أن طلبه لم يُقبل، ويمكنه أن يطلب الانضمام من جديد برمز الشعبة الصحيحة.</p>' +
          '<div class="jrb"><button class="btn" onclick="jrAct(' + r.id + ',\'r\')">تأكيد الرفض</button><button class="btn g" onclick="S.jrNo=0;jrDraw(' + r.id + ')">رجوع</button></div></div>'
        );
      return (
        '<div class="stg jr" role="dialog" aria-modal="true" aria-labelledby="jrt" aria-describedby="jrd"><div class="row"><h2 id="jrt">مراجعة طلب انضمام</h2>' +
        '<button class="btn g" onclick="jrClose()">إغلاق</button></div>' +
        '<p class="mu sm" id="jrd">بيانات افتراضية من سجل المدرسة للتجربة فقط.</p>' +
        '<h3 style="margin:10px 0 4px">بيانات الطالب</h3>' +
        row('الاسم', esc(r.n)) + row('رقم الطالب', '<span dir="ltr">' + esc(r.no) + '</span>') + row('المدرسة', esc(r.sch)) +
        row('الصف المسجّل', 'الصف ' + esc(r.reg.split('/')[0]), mk(k.g)) + row('الشعبة المسجّلة', esc(r.reg), mk(k.s)) +
        '<h3 style="margin:14px 0 4px">الطلب</h3>' +
        row('رمز الانضمام المستخدَم', '<span dir="ltr">' + esc(r.code) + '</span>') + row('الشعبة المطلوبة', esc(k.want)) + row('تاريخ الطلب', esc(r.d)) +
        (warn ? '<div class="note" role="note" style="margin-top:12px"><b>تحقق قبل القبول:</b> ' + warn + '</div>' : '<div class="note jrok" style="margin-top:12px">الصف والشعبة في سجل المدرسة يطابقان الشعبة المطلوبة.</div>') +
        '<label class="ck" style="margin-top:12px"><input type="checkbox" id="jrck" ' + (cf ? 'checked' : '') + ' onchange="S.jrOk=this.checked;jrDraw(' + r.id + ',\'jrck\')"><span>تأكدت أن الطالب في الصف والشعبة الصحيحين</span></label>' +
        '<div class="jrb"><button class="btn" ' + (cf ? '' : 'disabled aria-disabled="true"') + ' onclick="jrAct(' + r.id + ',\'a\')">' + ic('check') + ' قبول الطالب في الشعبة ' + esc(k.want) + '</button>' +
        '<button class="btn g" onclick="S.jrNo=1;jrDraw(' + r.id + ')">رفض الطلب</button></div>' +
        (cf ? '' : '<p class="mu sm" style="margin:6px 0 0">يتفعّل زر القبول بعد تأكيد التحقق.</p>') +
        '</div>'
      );
    };
    window.jrDraw = function (id, keep) {
      var o = document.getElementById('jrov'),
        r = S.jr.find(function (x) {
          return x.id === id;
        });
      if (!o || !r) return;
      o.innerHTML = body(r);
      var f = (keep && document.getElementById(keep)) || o.querySelector('h2');
      if (f === o.querySelector('h2')) f.setAttribute('tabindex', '-1');
      f.focus();
    };
    var foc = function (o) {
      return [].slice.call(o.querySelectorAll('button,input,[tabindex="-1"]')).filter(function (x) {
        return !x.disabled;
      });
    };
    var key = function (e) {
      var o = document.getElementById('jrov');
      if (!o) return;
      if (e.key === 'Escape') {
        e.preventDefault();
        jrClose();
      } else if (e.key === 'Tab') {
        var f = foc(o),
          i = f.indexOf(document.activeElement);
        if (e.shiftKey && i <= 0) {
          e.preventDefault();
          f[f.length - 1].focus();
        } else if (!e.shiftKey && (i === f.length - 1 || i < 0)) {
          e.preventDefault();
          f[0].focus();
        }
      }
    };
    window.jrOpen = function (id) {
      opener = id;
      S.jrOk = 0;
      S.jrNo = 0;
      jrClose(1);
      var o = document.createElement('div');
      o.id = 'jrov';
      o.className = 'stg-ov';
      o.addEventListener('click', function (e) {
        if (e.target === o) jrClose();
      });
      document.body.appendChild(o);
      document.addEventListener('keydown', key, true);
      jrDraw(id);
    };
    window.jrClose = function (quiet) {
      var o = document.getElementById('jrov');
      if (o) o.remove();
      document.removeEventListener('keydown', key, true);
      if (quiet === 1) return;
      var b = document.querySelector('[data-jr="' + opener + '"]') || document.querySelector('[data-jr]') || document.getElementById('jrh');
      b && b.focus();
    };
    window.jrAct = function (id, st) {
      var r = S.jr.find(function (x) {
        return x.id === id;
      });
      if (!r) return;
      r.st = st;
      var c = clsOf(r.code);
      if (st === 'a' && c) c[1]++;
      sync();
      jrClose(1);
      render(0);
      toast(st === 'a' ? 'قُبل ' + r.n + ' في الشعبة ' + (c ? c[0] : '') : 'رُفض طلب ' + r.n);
      var b = document.querySelector('[data-jr]') || document.getElementById('jrh');
      b && b.focus();
    };
  })();
} catch (e) {
  console.warn('join-requests', e);
}
