/*
 * تعديل عبارات المناهج وإضافتها من الإدارة (محاكاة محلية؛ الأصل محفوظ)
 */
try {
  (function () {
    S.cx = {};
    S.ce = null;
    S.cadd = null;
    S.cdl = null;
    S.cl = [];
    var cn = 0;
    var FS =
      'style="width:100%;min-height:44px;padding:8px 12px;border:2px solid var(--bd);border-radius:10px;background:var(--sf);color:var(--ink);font:inherit"';
    var SRC = [
      ['t', 'ملاحظة من المعلمين'],
      ['a', 'قرار إدارة المنصة'],
      ['c', 'مراجعة المنهج']
    ];
    var SN = { t: 'ملاحظة من المعلمين', a: 'قرار إدارة المنصة', c: 'مراجعة المنهج' };
    var A = function (g, s, k, i) {
      return g + ',' + s + ",'" + k + "'," + i;
    };
    var L = function (g, s, k) {
      var r = lessonOf(g, s, k);
      return r && r.l;
    };
    var lg = function (m) {
      S.cl.unshift(m);
      S.cl = S.cl.slice(0, 10);
    };
    var form = function (g, s, k, i, v, r0, s0) {
      return (
        '<div class="note"><label class="f" for="cx_t">' +
        (i < 0 ? 'نص العبارة الجديدة' : 'نص العبارة') +
        '</label><textarea id="cx_t" rows="3" ' +
        FS +
        '>' +
        esc(v) +
        '</textarea><p class="mu sm">اكتب العبارة بصيغة المنهج: تبدأ بـ «أستطيع أن».</p><label class="f" for="cx_s">سبب التغيير</label><select id="cx_s" ' +
        FS +
        '>' +
        SRC.map(function (x) {
          return '<option value="' + x[0] + '"' + (s0 === x[0] ? ' selected' : '') + '>' + x[1] + '</option>';
        }).join('') +
        '</select><label class="f" for="cx_r">ملاحظة توضّح السبب</label><input id="cx_r" type="text" value="' +
        esc(r0) +
        '" ' +
        FS +
        '><div class="chips" style="margin-top:10px"><button class="on" onclick="cxSave(' +
        A(g, s, k, i) +
        ')">حفظ</button><button onclick="cxCancel()">إلغاء</button></div></div>'
      );
    };
    window.cxEdit = function (g, s, k, i) {
      S.ce = [g, s, k, i].join('|');
      S.cadd = null;
      S.cdl = null;
      render(0);
    };
    window.cxAdd = function (g, s, k) {
      S.cadd = [g, s, k].join('|');
      S.ce = null;
      S.cdl = null;
      render(0);
    };
    window.cxCancel = function () {
      S.ce = null;
      S.cadd = null;
      S.cdl = null;
      render(0);
    };
    window.cxSave = function (g, s, k, i) {
      var l = L(g, s, k);
      if (!l) return;
      var t = (document.getElementById('cx_t').value || '').replace(/\s+/g, ' ').trim(),
        src = document.getElementById('cx_s').value,
        r = (document.getElementById('cx_r').value || '').trim();
      if (t.indexOf('أستطيع أن') !== 0) return toast('تبدأ العبارة بـ «أستطيع أن»');
      if (t.length < 14 || t.length > 220) return toast('طول العبارة من 14 إلى 220 حرفًا');
      if (
        l.o.some(function (o, j) {
          return j !== i && o[1] === t;
        })
      )
        return toast('هذه العبارة موجودة في الدرس');
      if (r.length < 3) return toast('اكتب سببًا موجزًا للتغيير');
      if (i < 0) {
        cn++;
        l.o.push(['ADM-' + g + s + '-' + k + '-' + cn, t, '', 'admin', null, { s: src, r: r }]);
        lg('أُضيفت عبارة إلى الدرس ' + l.t + ': ' + t);
        toast('أُضيفت العبارة');
      } else {
        var o = l.o[i];
        if (o[1] === t && (o[5] && o[5].r) === r && (o[5] && o[5].s) === src) return toast('لا تغيير لحفظه');
        if (!o[4] && o[3] !== 'admin') o[4] = o[1];
        o[1] = t;
        o[5] = { s: src, r: r };
        lg('عُدّلت عبارة في الدرس ' + l.t + ': ' + t);
        toast('حُفظ التعديل');
      }
      S.ce = null;
      S.cadd = null;
      S.cx[g + '|' + s + '|' + k] = true;
      render(0);
    };
    window.cxRestore = function (g, s, k, i) {
      var l = L(g, s, k),
        o = l && l.o[i];
      if (!o || !o[4]) return;
      o[1] = o[4];
      o[4] = null;
      o[5] = null;
      lg('استُعيد النص الأصلي في الدرس ' + l.t);
      toast('استُعيد النص الأصلي');
      render(0);
    };
    window.cxDelAsk = function (g, s, k, i) {
      S.cdl = [g, s, k, i].join('|');
      S.ce = null;
      render(0);
    };
    window.cxDelGo = function (g, s, k, i) {
      var l = L(g, s, k),
        o = l && l.o[i];
      S.cdl = null;
      if (!o || o[3] !== 'admin') return;
      l.o.splice(i, 1);
      lg('حُذفت عبارة مضافة من الدرس ' + l.t);
      toast('حُذفت العبارة المضافة');
      render(0);
    };
    V.admin.cur = function () {
      var g = S.cg || 5,
        s = S.cs || 1,
        T = CRR.find(function (t) {
          return t.g === g && t.s === s;
        }),
        stc = { documented: 'ok', inquiry_linked: 'pr', pending_teacher_review: 'wn' };
      var lesson = function (u, l) {
        var key = g + '|' + s + '|' + l.k,
          pil = pilotOf(g, s, l.k),
          ed = l.o.filter(function (o) {
            return o[4];
          }).length,
          ad = l.o.filter(function (o) {
            return o[3] === 'admin';
          }).length;
        var items = l.o
          .map(function (o, i) {
            var k2 = key + '|' + i;
            if (S.ce === k2) return form(g, s, l.k, i, o[1], (o[5] && o[5].r) || '', (o[5] && o[5].s) || 't');
            return (
              '<div class="note"><div>' +
              esc(o[1]) +
              '</div>' +
              (o[4] ? '<p class="mu sm">النص الأصلي: ' + esc(o[4]) + '</p>' : '') +
              '<div style="margin-top:6px"><span class="b" dir="ltr">' +
              esc(o[0]) +
              '</span> ' +
              (o[2] ? '<span class="b">' + esc(o[2]) + '</span> ' : '') +
              '<span class="b ' +
              (o[3] === 'admin' ? 'pr' : '') +
              '">' +
              srcB(o) +
              '</span></div>' +
              (o[5] ? '<p class="mu sm">' + (SN[o[5].s] || '') + ': ' + esc(o[5].r) + '</p>' : '') +
              '<div class="chips" style="margin-top:8px"><button onclick="cxEdit(' +
              A(g, s, l.k, i) +
              ')">تعديل</button>' +
              (o[4] ? '<button onclick="cxRestore(' + A(g, s, l.k, i) + ')">استعادة الأصل</button>' : '') +
              (o[3] === 'admin'
                ? S.cdl === k2
                  ? '<button class="on" onclick="cxDelGo(' +
                    A(g, s, l.k, i) +
                    ')">تأكيد حذف العبارة المضافة</button><button onclick="cxCancel()">إلغاء</button>'
                  : '<button onclick="cxDelAsk(' + A(g, s, l.k, i) + ')">حذف</button>'
                : '') +
              '</div></div>'
            );
          })
          .join('');
        return (
          '<details style="margin-top:10px" ' +
          (S.cx[key] ? 'open' : '') +
          ' ontoggle="S.cx[\'' +
          key +
          '\']=this.open"><summary style="cursor:pointer;min-height:44px;display:flex;gap:8px;align-items:center;flex-wrap:wrap"><b>' +
          esc(l.t) +
          '</b><span class="b ' +
          (stc[l.s] || '') +
          '">' +
          (STAT[l.s] || l.s) +
          '</span>' +
          (pil ? '<span class="b pr">نشاط تجريبي</span>' : '') +
          '<span class="mu">' +
          l.o.length +
          ' عبارة' +
          (l.o.length ? '' : l.pr && l.pr.length ? ' · ' + l.pr.length + ' مقترحة' : '') +
          (ed ? ' · ' + ed + ' معدّلة' : '') +
          (ad ? ' · ' + ad + ' مضافة' : '') +
          '</span></summary>' +
          (items || '<p class="mu">لا عبارات مباشرة لهذا الدرس في المصادر.</p>') +
          (pil
            ? '<div class="note">لهذا الدرس نشاط تجريبي؛ تعديل نص عبارة لا يغيّر أسئلة النشاط، فيلزم أن يراجعه معلم المنهج.</div>'
            : '') +
          (S.cadd === key
            ? form(g, s, l.k, -1, 'أستطيع أن ', '', '')
            : '<p><button class="btn g" onclick="cxAdd(' +
              g +
              ',' +
              s +
              ",'" +
              l.k +
              '\')">' +
              ic('plus') +
              ' إضافة عبارة</button></p>') +
          '</details>'
        );
      };
      return (
        '<div class="card"><h2>المناهج والمخرجات</h2><p class="mu">تستطيع الإدارة تعديل نص العبارة أو إضافة عبارات جديدة متى رأت ذلك مناسبًا أو بناءً على ملاحظات المعلمين. يُحفظ النص الأصلي ويمكن استعادته، ويُسجَّل سبب كل تغيير.</p><label class="f">الصف</label><div class="chips">' +
        [5, 6, 7, 8]
          .map(function (x) {
            return (
              '<button class="' +
              (g === x ? 'on' : '') +
              '" onclick="S.cg=' +
              x +
              ';render(0)">الصف ' +
              x +
              '</button>'
            );
          })
          .join('') +
        '</div><label class="f">الفصل الدراسي</label><div class="chips">' +
        [1, 2]
          .map(function (x) {
            return (
              '<button class="' +
              (s === x ? 'on' : '') +
              '" onclick="S.cs=' +
              x +
              ';render(0)">' +
              (x === 1 ? 'الأول' : 'الثاني') +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        (T
          ? T.u
              .map(function (u) {
                return (
                  '<h3 style="margin-top:16px">الوحدة ' +
                  u.n +
                  ': ' +
                  esc(u.t) +
                  '</h3>' +
                  u.l
                    .map(function (l) {
                      return lesson(u, l);
                    })
                    .join('')
                );
              })
              .join('')
          : '<p class="mu">لا بيانات لهذا الفصل.</p>') +
        '<div class="note">التعديلات محلية لهذه الجلسة وتضيع عند إعادة تحميل الصفحة؛ حفظها الدائم وسجل التدقيق يلزمان النسخة الآمنة.</div></div>' +
        (S.cl.length
          ? '<div class="card" style="margin-top:14px"><h3>آخر تغييرات المناهج</h3><ul>' +
            S.cl
              .map(function (x) {
                return '<li>' + esc(x) + '</li>';
              })
              .join('') +
            '</ul></div>'
          : '')
      );
    };
  })();
} catch (e) {
  console.warn('curriculum-edit', e);
}
