/*
 * ملاحظات المعلمين للإدارة: المعلم يرسل، والإدارة تراجع وترد
 */
try {
  (function () {
    var E = function (x) {
      return typeof esc === 'function' ? esc(x) : String(x);
    };
    var TY = {
        lo: 'مخرج أو درس',
        act: 'نشاط تجريبي',
        tech: 'مشكلة تقنية',
        acc: 'حسابات وشعب',
        sug: 'اقتراح تطوير',
        oth: 'أخرى'
      },
      LK = { lo: 1, act: 1 },
      SN = { n: 'جديدة', r: 'قيد المراجعة', c: 'مغلقة' },
      SB = { n: 'wn', r: 'pr', c: 'ok' };
    var ME = 'معلم ١';
    S.fb = S.fb || [
      {
        id: 1,
        g: 6,
        s: 2,
        k: '5-5',
        oi: 0,
        t: 'lo',
        n: 'العبارة تحتاج توضيح: هل المقصود رسم الرمز من الذاكرة أم نقله من لوحة الرموز؟',
        by: 'معلم ٢',
        st: 'n',
        rs: '',
        tn: 0
      },
      {
        id: 2,
        g: 7,
        s: 2,
        k: '7-3',
        oi: -1,
        t: 'lo',
        n: 'أقترح عبارة عن أثر إدخال كائن غريب إلى الشبكة؛ يسأل عنها الطلبة كثيرًا.',
        by: 'معلم ٣',
        st: 'n',
        rs: '',
        tn: 0
      },
      {
        id: 3,
        g: 5,
        s: 2,
        k: '5-4',
        oi: 0,
        t: 'act',
        n: 'الصياغة مناسبة لكن الطلبة يحتاجون مثالًا ثانيًا قبل التقويم.',
        by: 'معلم ١',
        st: 'c',
        rs: 'شكرًا؛ أُضيف مثال ثانٍ في الدرس المقبل بعد مراجعة المنهج.',
        tn: 1
      }
    ];
    S.fbd = S.fbd || { g: 5, s: 1, k: '', oi: -1, t: 'lo', n: '', err: '' };
    S.fbf = S.fbf || 'all';
    S.fbr = S.fbr || {};
    var TT = function (g, s) {
      return CRR.find(function (t) {
        return t.g === g && t.s === s;
      });
    };
    var lessons = function (g, s) {
      var T = TT(g, s),
        a = [];
      if (T)
        T.u.forEach(function (u) {
          u.l.forEach(function (l) {
            a.push({ k: l.k, t: 'الوحدة ' + u.n + ': ' + l.t, l: l });
          });
        });
      return a;
    };
    var LL = function (g, s, k) {
      var a = lessons(g, s);
      for (var i = 0; i < a.length; i++) if (String(a[i].k) === String(k)) return a[i];
      return null;
    };
    var seld =
      'style="width:100%;min-height:44px;padding:8px 12px;border:2px solid var(--bd);border-radius:10px;background:var(--sf);color:var(--ink);font:inherit"';
    var oText = function (f) {
      var L = LL(f.g, f.s, f.k);
      if (!L || f.oi < 0) return 'الدرس عمومًا';
      var o = L.l.o && L.l.o[f.oi];
      return o ? o[1] : 'الدرس عمومًا';
    };
    window.fbSet = function (k, v) {
      var d = S.fbd;
      if (k === 'g' || k === 's' || k === 'oi') v = +v;
      d[k] = v;
      if (k === 'g' || k === 's') {
        d.k = '';
        d.oi = -1;
      }
      if (k === 'k') d.oi = -1;
      d.err = '';
      render(0);
    };
    window.fbSend = function () {
      var d = S.fbd,
        n = (d.n || '').replace(/\s+/g, ' ').trim(),
        e = '';
      if (n.length < 10) e = 'اكتب ملاحظتك (10 أحرف على الأقل).';
      else if (n.length > 500) e = 'الملاحظة طويلة؛ اختصرها إلى 500 حرف.';
      if (e) {
        d.err = e;
        render(0);
        return;
      }
      var lk = LK[d.t] && d.k;
      S.fb.unshift({
        id: Date.now() % 1e9,
        g: lk ? d.g : 0,
        s: lk ? d.s : 0,
        k: lk ? d.k : '',
        oi: lk ? d.oi : -1,
        t: d.t,
        n: n,
        by: ME,
        st: 'n',
        rs: '',
        tn: 0
      });
      S.fbd = { g: d.g, s: d.s, k: '', oi: -1, t: 'lo', n: '', err: '' };
      toast('أُرسلت ملاحظتك إلى إدارة المنصة');
      render(0);
    };
    window.fbSt = function (id, st) {
      var f = S.fb.find(function (x) {
        return x.id === id;
      });
      if (!f) return;
      f.st = st;
      render(0);
    };
    window.fbClose = function (id) {
      var f = S.fb.find(function (x) {
          return x.id === id;
        }),
        r = ((S.fbr[id] || '') + '').replace(/\s+/g, ' ').trim();
      if (!f) return;
      if (r.length < 3) {
        S.fbr['e' + id] = 1;
        render(0);
        return;
      }
      f.st = 'c';
      f.rs = r;
      f.tn = 1;
      delete S.fbr[id];
      delete S.fbr['e' + id];
      toast('أُغلقت الملاحظة وأُرسل الرد للمعلم');
      render(0);
    };
    window.fbOpenCur = function (id) {
      var f = S.fb.find(function (x) {
        return x.id === id;
      });
      if (!f || !f.k) return;
      if (f.st === 'n') f.st = 'r';
      S.cg = f.g;
      S.cs = f.s;
      S.cx = S.cx || {};
      S.cx[f.g + '|' + f.s + '|' + f.k] = true;
      go('cur');
    };
    var head = function (f) {
      var L = LL(f.g, f.s, f.k);
      return (
        '<div class="row"><b>' +
        (L ? 'الصف ' + f.g + ' · الفصل ' + (f.s === 1 ? 'الأول' : 'الثاني') + ' · ' + E(L.t) : TY[f.t]) +
        '</b><span><span class="b ' +
        SB[f.st] +
        '">' +
        SN[f.st] +
        '</span> <span class="b">' +
        TY[f.t] +
        '</span></span></div>' +
        (L ? '<div class="mu sm">' + E(oText(f)) + '</div>' : '') +
        '<p style="margin:8px 0">' +
        E(f.n) +
        '</p>'
      );
    };
    V.teacher.fb = function () {
      var d = S.fbd,
        ls = lessons(d.g, d.s),
        L = LL(d.g, d.s, d.k),
        mine = S.fb.filter(function (f) {
          return f.by === ME;
        });
      S.fb.forEach(function (f) {
        if (f.by === ME) f.tn = 0;
      });
      return (
        '<div class="card"><h2>ملاحظات للإدارة</h2><p class="mu">اكتب أي ملاحظة أو اقتراح أو مشكلة تواجهك، وتصل إلى إدارة المنصة وتردّ عليك هنا. لا تكتب أسماء طلبة أو بيانات شخصية.</p>' +
        '<form onsubmit="fbSend();return false"><label class="f">موضوع الملاحظة</label><div class="chips" role="group" aria-label="موضوع الملاحظة">' +
        Object.keys(TY)
          .map(function (k) {
            return (
              '<button type="button" class="' +
              (d.t === k ? 'on' : '') +
              '" aria-pressed="' +
              (d.t === k) +
              "\" onclick=\"fbSet('t','" +
              k +
              '\')">' +
              TY[k] +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        (LK[d.t]
          ? '<div class="two"><div><label class="f" for="fg">الصف</label><select id="fg" ' +
            seld +
            ' onchange="fbSet(\'g\',this.value)">' +
            [5, 6, 7, 8]
              .map(function (g) {
                return (
                  '<option value="' + g + '"' + (g === d.g ? ' selected' : '') + '>الصف ' + g + '</option>'
                );
              })
              .join('') +
            '</select></div><div><label class="f" for="fs">الفصل</label><select id="fs" ' +
            seld +
            ' onchange="fbSet(\'s\',this.value)">' +
            [1, 2]
              .map(function (x) {
                return (
                  '<option value="' +
                  x +
                  '"' +
                  (x === d.s ? ' selected' : '') +
                  '>' +
                  (x === 1 ? 'الأول' : 'الثاني') +
                  '</option>'
                );
              })
              .join('') +
            '</select></div></div>' +
            '<label class="f" for="fl">الدرس (اختياري)</label><select id="fl" ' +
            seld +
            ' onchange="fbSet(\'k\',this.value)"><option value="">— بدون تحديد درس —</option>' +
            ls
              .map(function (x) {
                return (
                  '<option value="' +
                  E(x.k) +
                  '"' +
                  (String(x.k) === String(d.k) ? ' selected' : '') +
                  '>' +
                  E(x.t) +
                  '</option>'
                );
              })
              .join('') +
            '</select>' +
            (L && L.l.o && L.l.o.length
              ? '<label class="f" for="fo">المخرج (اختياري)</label><select id="fo" ' +
                seld +
                ' onchange="fbSet(\'oi\',this.value)"><option value="-1"' +
                (d.oi < 0 ? ' selected' : '') +
                '>الدرس عمومًا</option>' +
                L.l.o
                  .map(function (o, i) {
                    return (
                      '<option value="' +
                      i +
                      '"' +
                      (d.oi === i ? ' selected' : '') +
                      '>' +
                      E(o[1].slice(0, 110)) +
                      '</option>'
                    );
                  })
                  .join('') +
                '</select>'
              : '')
          : '') +
        '<label class="f" for="fn">ملاحظتك</label><textarea id="fn" rows="4" maxlength="500" oninput="S.fbd.n=this.value" style="width:100%;box-sizing:border-box;padding:10px 12px;border:2px solid var(--bd);border-radius:10px;background:var(--sf);color:var(--ink);font:inherit" placeholder="اكتب ملاحظتك هنا…">' +
        E(d.n) +
        '</textarea>' +
        (d.err ? '<div class="fb wn" role="alert" style="margin-top:10px">' + E(d.err) + '</div>' : '') +
        '<p style="margin-bottom:0"><button class="btn" type="submit">إرسال إلى الإدارة</button></p></form></div>' +
        '<div class="card" style="margin-top:14px"><h2>ملاحظاتي (بيانات افتراضية)</h2>' +
        (mine.length
          ? mine
              .map(function (f) {
                return (
                  '<div class="note">' +
                  head(f) +
                  (f.rs
                    ? '<div class="note" style="margin:8px 0 0"><b>رد الإدارة:</b> ' + E(f.rs) + '</div>'
                    : '') +
                  '</div>'
                );
              })
              .join('')
          : '<p class="mu">لم ترسل ملاحظات بعد.</p>') +
        '</div>'
      );
    };
    V.admin.fbk = function () {
      var F = S.fbf,
        list = S.fb.filter(function (f) {
          return F === 'all' || f.st === F;
        }),
        cn = function (k) {
          return S.fb.filter(function (f) {
            return k === 'all' || f.st === k;
          }).length;
        };
      return (
        '<div class="card"><h2>ملاحظات المعلمين</h2><p class="mu">ملاحظات واقتراحات ومشكلات يرسلها المعلمون. للملاحظات المرتبطة بدرس يمكنك فتحه في «المناهج والمخرجات» لتعديل العبارة أو إضافة عبارة.</p><div class="chips" role="group" aria-label="تصفية">' +
        [
          ['all', 'الكل'],
          ['n', 'جديدة'],
          ['r', 'قيد المراجعة'],
          ['c', 'مغلقة']
        ]
          .map(function (x) {
            return (
              '<button class="' +
              (F === x[0] ? 'on' : '') +
              '" aria-pressed="' +
              (F === x[0]) +
              '" onclick="S.fbf=\'' +
              x[0] +
              '\';render(0)">' +
              x[1] +
              ' (' +
              cn(x[0]) +
              ')</button>'
            );
          })
          .join('') +
        '</div></div>' +
        (list.length
          ? list
              .map(function (f) {
                return (
                  '<div class="card" style="margin-top:14px">' +
                  head(f) +
                  '<div class="mu sm">من ' +
                  E(f.by) +
                  '</div>' +
                  (f.st === 'c'
                    ? '<div class="note"><b>الرد:</b> ' +
                      E(f.rs) +
                      '</div><p class="row" style="justify-content:flex-start;margin:8px 0 0"><button class="btn g" onclick="fbSt(' +
                      f.id +
                      ",'r')\">إعادة فتح</button></p>"
                    : '<label class="f" for="fr' +
                      f.id +
                      '">رد للمعلم عند الإغلاق</label><input id="fr' +
                      f.id +
                      '" ' +
                      seld +
                      ' maxlength="300" value="' +
                      E(S.fbr[f.id] || '') +
                      '" oninput="S.fbr[' +
                      f.id +
                      ']=this.value" placeholder="مثال: عُدّلت الصياغة في الإصدار القادم">' +
                      (S.fbr['e' + f.id]
                        ? '<div class="fb wn" role="alert" style="margin-top:8px">اكتب ردًا قصيرًا قبل الإغلاق.</div>'
                        : '') +
                      '<p class="row" style="justify-content:flex-start;margin:10px 0 0;flex-wrap:wrap">' +
                      (f.k
                        ? '<button class="btn" onclick="fbOpenCur(' +
                          f.id +
                          ')">فتح في المناهج والمخرجات</button>'
                        : '') +
                      (f.t === 'acc'
                        ? '<button class="btn g" onclick="fbSt(' +
                          f.id +
                          ",'r');go('apr')\">موافقات الشعب</button>"
                        : '') +
                      (f.st === 'n'
                        ? '<button class="btn g" onclick="fbSt(' + f.id + ",'r')\">قيد المراجعة</button>"
                        : '') +
                      '<button class="btn g" onclick="fbClose(' +
                      f.id +
                      ')">إغلاق مع رد</button></p>') +
                  '</div>'
                );
              })
              .join('')
          : '<div class="card" style="margin-top:14px"><p class="mu">لا ملاحظات في هذا التصنيف.</p></div>')
      );
    };
    var i = NAV.admin.findIndex(function (n) {
      return n[2] === 'cur';
    });
    NAV.admin.splice(i < 0 ? NAV.admin.length : i + 1, 0, ['bulb', 'ملاحظات المعلمين', 'fbk']);
    NAV.teacher.push(['bulb', 'ملاحظات للإدارة', 'fb']);
  })();
} catch (e) {
  console.warn('feedback-inbox', e);
}
