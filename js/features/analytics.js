/*
 * تحليلات التعلم للمعلم والإدارة (بيانات افتراضية مولّدة)
 */
(function () {
  var ACT = { 5: 'shad', 6: 'circ', 7: 'web', 8: 'atom' },
    ST = ['متقن', 'قيد التقدم', 'يحتاج دعمًا', 'أدلة غير كافية'],
    SC = ['var(--ok)', 'var(--pri)', 'var(--warn)', 'var(--ln)'];
  var MIS = {
    circ: [
      'خلط رمز الخلية برمز البطارية أو رمز المصباح',
      'رسم رمز المكوّن بطرفين أو بترتيب خلايا غير صحيح',
      'توقع أن إضافة خلية لا تغيّر سطوع المصباح'
    ],
    shad: ['الاعتقاد أن الظل يكبر كلما ابتعد الجسم عن مصدر الضوء', 'وصف القياسات دون ربطها بنمط واضح'],
    web: [
      'رسم السهم من المستهلِك إلى المنتِج (عكس اتجاه انتقال الطاقة)',
      'توقع أثر واحد فقط وإهمال الأثر المركّب في الشبكة',
      'اعتبار السلسلة الغذائية والشبكة الغذائية الشيء نفسه',
      'تصنيف مفترس على أنه منتِج أو العكس'
    ],
    atom: ['الاعتقاد أن كتلة المواد تنقص عند الاحتراق لأن شيئًا «يختفي»']
  };
  var rng = function (str) {
    var h = 2166136261;
    for (var i = 0; i < str.length; i++) {
      h ^= str.charCodeAt(i);
      h = Math.imul(h, 16777619);
    }
    return function () {
      h += 0x6d2b79f5;
      var t = Math.imul(h ^ (h >>> 15), 1 | h);
      t ^= t + Math.imul(t ^ (t >>> 7), 61 | t);
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
  };
  var pc = function (a, b) {
    return b ? Math.round((a / b) * 100) : 0;
  };
  var E = function (x) {
    return typeof esc === 'function' ? esc(x) : String(x);
  };
  function gen(ci) {
    var c = CLS[ci],
      n = c[1],
      g = +c[0].split('/')[0],
      id = ACT[g],
      L = LES[id],
      r = rng('cls' + c[0] + id),
      done = Math.round(n * (0.78 + r() * 0.15)),
      base = [0.64, 0.5, 0.57, 0.7],
      oc = L.oc.map(function (t, k) {
        var bm = Math.min(0.9, Math.max(0.25, base[k % 4] + (r() - 0.5) * 0.14)),
          m = Math.round(done * bm),
          p = Math.round((done - m) * (0.5 + r() * 0.15)),
          sp = done - m - p;
        return { t: t, v: [m, p, sp, n - done], bm: bm };
      });
    var fin =
        oc.reduce(function (a, o) {
          return a + o.v[0] / done;
        }, 0) / oc.length,
      dx = 0.28 + r() * 0.14,
      lr = 0.52 + r() * 0.14;
    var hs = [0.46, 0.32, 0.22],
      ha = [0.84, 0.67, 0.49].map(function (v) {
        return Math.min(0.95, v + (r() - 0.5) * 0.08);
      });
    var sup = [],
      enr = [];
    for (var i = 1; i <= n; i++) {
      var u = r();
      if (u < 0.14) sup.push(i);
      else if (u > 0.86) enr.push(i);
    }
    return {
      c: c,
      g: g,
      id: id,
      L: L,
      n: n,
      done: done,
      oc: oc,
      fin: fin,
      dx: dx,
      lr: lr,
      hs: hs,
      ha: ha,
      time: Math.round((9 + r() * 4) * 10) / 10,
      hint: Math.round((0.8 + r() * 0.9) * 10) / 10,
      retry: Math.round((0.12 + r() * 0.18) * 100),
      sup: sup,
      enr: enr
    };
  }
  var stack = function (v, n, lab) {
    return (
      '<div class="bar" role="img" aria-label="' +
      E(
        lab +
          ': ' +
          ST.map(function (x, i) {
            return x + ' ' + v[i];
          }).join('، ')
      ) +
      '">' +
      v
        .map(function (x, i) {
          return '<i style="width:' + (x / n) * 100 + '%;background:' + SC[i] + '"></i>';
        })
        .join('') +
      '</div><div class="mu sm" style="margin-top:4px">' +
      ST.map(function (x, i) {
        return x + ' <b>' + v[i] + '</b> (' + pc(v[i], n) + '%)';
      }).join(' · ') +
      '</div>'
    );
  };
  var rate = function (lab, v, col) {
    return (
      '<div style="margin:10px 0"><div class="row" style="margin-bottom:4px"><span>' +
      lab +
      '</span><b>' +
      Math.round(v * 100) +
      '%</b></div><div class="bar" role="img" aria-label="' +
      E(lab) +
      ' ' +
      Math.round(v * 100) +
      '%"><i style="width:' +
      Math.round(v * 100) +
      '%;background:' +
      (col || 'var(--pri)') +
      '"></i></div></div>'
    );
  };
  var kpi = function (l, v, sub) {
    return (
      '<div class="card"><div class="mu">' +
      l +
      '</div><h1 style="margin:2px 0">' +
      v +
      '</h1>' +
      (sub ? '<div class="mu sm">' + sub + '</div>' : '') +
      '</div>'
    );
  };
  var demo =
    '<div class="note" role="note"><b>بيانات افتراضية مولّدة لمعاينة التصميم</b>، وليست نتائج طلبة حقيقيين. التحليلات الفعلية تحتاج حفظ المحاولات في قاعدة بيانات بعد موافقة الجهة المختصة. الأرقام وصفية لدعم القرار التربوي وليست درجات.</div>';
  S.an = S.an || { c: 0 };
  V.teacher.ana = function () {
    var ci = Math.min(S.an.c, CLS.length - 1),
      d = gen(ci);
    var chips =
      '<div class="chips" role="group" aria-label="اختر الشعبة">' +
      CLS.map(function (c, i) {
        return (
          '<button class="' +
          (i === ci ? 'on' : '') +
          '" aria-pressed="' +
          (i === ci) +
          '" onclick="S.an.c=' +
          i +
          ';render(0)">الشعبة ' +
          c[0] +
          '</button>'
        );
      }).join('') +
      '</div>';
    var gain = Math.round((d.fin - d.dx) * 100);
    return (
      demo +
      '<div class="card" style="margin-top:14px"><div class="row"><div><h2 style="margin:0">تحليلات التعلم — الشعبة ' +
      d.c[0] +
      '</h2><span class="mu">' +
      E(d.L.n) +
      ' · الصف ' +
      d.g +
      '</span></div></div>' +
      chips +
      '</div>' +
      '<div class="grid" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' +
      kpi('أنهوا النشاط', pc(d.done, d.n) + '%', d.done + ' من ' + d.n + ' طالبًا') +
      kpi('متوسط الإتقان في المخرجات', Math.round(d.fin * 100) + '%', 'بين من أنهوا النشاط') +
      kpi('الزمن المتوسط', d.time + ' د', 'من 15 دقيقة') +
      kpi('التلميحات لكل طالب', d.hint, 'متوسط') +
      '</div>' +
      '<div class="card" style="margin-top:14px"><h2>حالة الإتقان لكل مخرج</h2>' +
      d.oc
        .map(function (o) {
          return '<p style="margin:14px 0 6px"><b>' + E(o.t) + '</b></p>' + stack(o.v, d.n, o.t);
        })
        .join('') +
      '</div>' +
      '<div class="two" style="margin-top:14px"><div class="card"><h2>الدقة عبر مراحل الرحلة</h2><p class="mu sm">نسبة الإجابات الصحيحة في كل مرحلة.</p>' +
      rate('تشخيص', d.dx, 'var(--warn)') +
      rate('تعلّم', d.lr) +
      rate('تحقق نهائي', d.fin, 'var(--ok)') +
      '<div class="note">الفرق بين التشخيص والتحقق النهائي: <b>' +
      (gain >= 0 ? '+' : '') +
      gain +
      '</b> نقطة مئوية. تقدير وصفي للنمو، وليس درجة.</div></div>' +
      '<div class="card"><h2>التلميحات والإتقان</h2><p class="mu sm">دقة الطلبة حسب عدد التلميحات التي طلبوها.</p>' +
      [0, 1, 2]
        .map(function (i) {
          return rate(
            (i === 0 ? 'بلا تلميح' : i === 1 ? 'تلميح واحد' : 'تلميحان') +
              ' (' +
              Math.round(d.hs[i] * 100) +
              '% من الطلبة)',
            d.ha[i],
            i === 2 ? 'var(--warn)' : 'var(--ok)'
          );
        })
        .join('') +
      '<div class="note">من طلبوا التلميحين يحتاجون عادةً إلى شرح قصير قبل النشاط التالي.</div></div></div>' +
      '<div class="card" style="margin-top:14px"><h2>أخطاء شائعة تستحق المناقشة</h2><p class="mu sm">أمثلة تجريبية للفكرة البديلة الأشيع في كل مخرج.</p><ul>' +
      (MIS[d.id] || [])
        .slice(0, d.oc.length)
        .map(function (m, i) {
          return (
            '<li><b>' +
            E(m) +
            '</b><div class="mu sm">' +
            E(d.oc[Math.min(i, d.oc.length - 1)].t) +
            '</div></li>'
          );
        })
        .join('') +
      '</ul></div>' +
      '<div class="card" style="margin-top:14px"><h2>مجموعات مقترحة</h2><div class="grid"><div class="note"><b>دعم إضافي</b> <span class="b wn">' +
      d.sup.length +
      ' طلاب</span><div class="mu sm">طالب ' +
      d.sup.join('، ') +
      '</div></div><div class="note"><b>إثراء</b> <span class="b ok">' +
      d.enr.length +
      ' طلاب</span><div class="mu sm">طالب ' +
      d.enr.join('، ') +
      '</div></div></div><div class="mu sm">اقتراح فقط؛ لا يُسند شيء للطلبة إلا بعد اعتمادك.</div></div>'
    );
  };
  V.admin.ana = function () {
    var all = CLS.map(function (c, i) {
        return gen(i);
      }),
      tot = all.reduce(function (a, d) {
        return a + d.n;
      }, 0),
      dn = all.reduce(function (a, d) {
        return a + d.done;
      }, 0),
      mast =
        all.reduce(function (a, d) {
          return a + d.fin * d.done;
        }, 0) / dn,
      act = S.tch.filter(function (x) {
        return x[2];
      }),
      big = function (n) {
        return n < 5 ? 'أقل من 5' : n;
      };
    var low = [];
    all.forEach(function (d) {
      d.oc.forEach(function (o, k) {
        low.push({ g: d.g, id: d.id, t: o.t, r: o.v[0] / d.done });
      });
    });
    low.sort(function (a, b) {
      return a.r - b.r;
    });
    var r2 = rng('adm');
    return (
      demo +
      '<div class="grid" style="margin-top:14px;grid-template-columns:repeat(auto-fit,minmax(150px,1fr))">' +
      kpi('معلمون فعّالون', act.length, 'من ' + S.tch.length + ' حسابًا') +
      kpi('الشعب', CLS.length, tot + ' طالبًا') +
      kpi('أنهوا الأنشطة', pc(dn, tot) + '%') +
      kpi('متوسط الإتقان', Math.round(mast * 100) + '%', 'بين من أنهوا') +
      '</div>' +
      '<div class="card" style="margin-top:14px"><h2>أداء الأنشطة التجريبية</h2><div style="overflow-x:auto" tabindex="0" role="region" aria-label="جدول أداء الأنشطة التجريبية"><table><tr><th>النشاط</th><th>الصف</th><th>أنهوا</th><th>الإتقان</th><th>الزمن</th><th>إعادة المحاولة</th></tr>' +
      all
        .map(function (d) {
          return (
            '<tr><td>' +
            E(d.L.n) +
            '</td><td>' +
            d.g +
            '</td><td>' +
            pc(d.done, d.n) +
            '%</td><td>' +
            Math.round(d.fin * 100) +
            '%</td><td>' +
            d.time +
            ' د</td><td>' +
            d.retry +
            '%</td></tr>'
          );
        })
        .join('') +
      '</table></div></div>' +
      '<div class="card" style="margin-top:14px"><h2>المخرجات الأقل إتقانًا</h2><p class="mu sm">مرشّحة للمراجعة في «المناهج والمخرجات» أو لتغذية راجعة من المعلمين.</p>' +
      low
        .slice(0, 5)
        .map(function (x) {
          return (
            '<div class="note"><div class="row"><span>' +
            E(x.t) +
            '<div class="mu sm">الصف ' +
            x.g +
            ' · ' +
            E(LES[x.id].n) +
            '</div></span><span class="b wn">' +
            Math.round(x.r * 100) +
            '%</span></div><button class="btn g" style="margin-top:8px" onclick="S.cg=' +
            x.g +
            ";S.cs=1;go('cur')\">فتح في المناهج والمخرجات</button></div>"
          );
        })
        .join('') +
      '</div>' +
      '<div class="card" style="margin-top:14px"><h2>استخدام المنصة لدى المعلمين</h2><p class="mu sm">مؤشرات استخدام فقط؛ لا تُعرض نتائج الطلبة لكل معلم.</p><div style="overflow-x:auto" tabindex="0" role="region" aria-label="جدول استخدام المنصة لدى المعلمين"><table><tr><th>المعلم</th><th>المدرسة</th><th>أنشطة صممها</th><th>جلسات صفية</th></tr>' +
      S.tch
        .map(function (x) {
          var a = 1 + Math.floor(r2() * 6),
            b = Math.floor(r2() * 5);
          return (
            '<tr><td>' +
            E(x[0]) +
            '</td><td>' +
            E(x[1]) +
            '</td>' +
            (x[2]
              ? '<td>' + big(a) + '</td><td>' + big(b) + '</td>'
              : '<td colspan="2"><span class="b">معطّل</span></td>') +
            '</tr>'
          );
        })
        .join('') +
      '</table></div></div>' +
      '<div class="note" role="note"><b>الخصوصية:</b> تعرض الإدارة أرقامًا مجمّعة بلا أسماء طلبة، ولا تُعرض مجموعة أقل من 5.</div>'
    );
  };
  window.anaGen = gen;
  NAV.teacher.push(['chart', 'تحليلات التعلم', 'ana']);
  NAV.admin.push(['chart', 'تحليلات التعلم', 'ana']);
})();
