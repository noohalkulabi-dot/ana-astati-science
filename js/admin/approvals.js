/*
 * موافقات الشعب وتفعيل حسابات الطلبة (محاكاة محلية)
 */
try {
  (function () {
    S.req = [{ id: 1, t: 'add', c: '7/4', by: 'معلم ١', st: 'p' }];
    S.stu = [
      ['طالب ١', '5/1', 'm', 1, 'ر-101'],
      ['طالب ٢', '5/1', 'm', 1, 'ر-102'],
      ['طالب ٣', '5/1', 'p', 0, ''],
      ['طالب ٤', '6/2', 'm', 1, 'ر-118'],
      ['طالب ٥', '6/2', 'w', 0, 'ر-119'],
      ['طالب ٦', '7/3', 'p', 0, ''],
      ['طالب ٧', '8/1', 'm', 0, 'ر-130']
    ];
    S.log = [];
    S.dc = null;
    S.sfl = '';
    var rid = 1,
      ltr = 130,
      cn = 0;
    var INP =
      'style="min-height:44px;padding:8px 12px;border:2px solid var(--bd);border-radius:10px;background:var(--sf);color:var(--ink);font:inherit"';
    var CONS = { m: ['ok', 'موافقة مستلمة'], p: ['wn', 'بانتظار الموافقة'], w: ['', 'موافقة مسحوبة'] };
    var RQ = { p: ['wn', 'بانتظار الإدارة'], ok: ['ok', 'تمت الموافقة'], no: ['', 'مرفوض'] };
    var log = function (m) {
      S.log.unshift(m);
      S.log = S.log.slice(0, 8);
    };
    window.rqAdd = function () {
      var g = document.getElementById('nc_g').value,
        n = parseInt(document.getElementById('nc_n').value, 10);
      if (!(n >= 1 && n <= 20)) return toast('اكتب رقم شعبة من 1 إلى 20');
      var c = g + '/' + n;
      if (
        CLS.some(function (x) {
          return x[0] === c;
        }) ||
        S.req.some(function (r) {
          return r.c === c && r.st === 'p';
        })
      )
        return toast('الشعبة ' + c + ' موجودة أو لها طلب قائم');
      S.req.unshift({ id: ++rid, t: 'add', c: c, by: 'معلم ١', st: 'p' });
      toast('أُرسل طلب إضافة الشعبة ' + c + ' للإدارة');
      render(0);
    };
    window.rqDelAsk = function (c) {
      S.dc = c;
      render(0);
    };
    window.rqDelNo = function () {
      S.dc = null;
      render(0);
    };
    window.rqDelGo = function () {
      var c = S.dc;
      S.dc = null;
      if (
        c &&
        !S.req.some(function (r) {
          return r.c === c && r.t === 'del' && r.st === 'p';
        })
      )
        S.req.unshift({ id: ++rid, t: 'del', c: c, by: 'معلم ١', st: 'p' });
      toast('أُرسل طلب حذف الشعبة ' + c + '؛ تبقى قائمة حتى موافقة الإدارة');
      render(0);
    };
    window.rqDec = function (id, ok) {
      var r = S.req.find(function (x) {
        return x.id === id;
      });
      if (!r || r.st !== 'p') return;
      r.st = ok ? 'ok' : 'no';
      if (ok && r.t === 'add') {
        cn++;
        CLS.push([r.c, 0, 'N' + cn + 'Q-' + (r.c.replace('/', '') + 'X').slice(0, 2)]);
      }
      if (ok && r.t === 'del') {
        var i = CLS.findIndex(function (x) {
          return x[0] === r.c;
        });
        if (i >= 0) CLS.splice(i, 1);
        S.stu.forEach(function (s) {
          if (s[1] === r.c) s[1] = '—';
        });
        if (S.sf) S.sf.c = null;
      }
      log(
        (ok ? 'وافقت الإدارة على ' : 'رفضت الإدارة ') + (r.t === 'add' ? 'إضافة' : 'حذف') + ' الشعبة ' + r.c
      );
      toast(ok ? 'تمت الموافقة' : 'رُفض الطلب');
      render(0);
    };
    window.stuCons = function (i, v) {
      var s = S.stu[i];
      s[2] = v;
      if (v === 'm') {
        if (!s[4]) {
          ltr++;
          s[4] = 'ر-' + ltr;
        }
      } else if (s[3]) {
        s[3] = 0;
        toast('أُلغي تفعيل ' + s[0] + ' لأن الموافقة ليست قائمة');
      }
      log('موافقة ولي الأمر لـ' + s[0] + ': ' + CONS[v][1]);
      render(0);
    };
    window.stuTog = function (i) {
      var s = S.stu[i];
      if (!s[3] && s[2] !== 'm') return toast('لا يُفعَّل الحساب قبل استلام موافقة ولي الأمر');
      s[3] ^= 1;
      log((s[3] ? 'فُعِّل' : 'أُلغي تفعيل') + ' حساب ' + s[0]);
      render(0);
    };
    window.stuFlt = function (c) {
      S.sfl = c;
      render(0);
    };
    var bd = function (m, k) {
      return '<span class="b ' + m[k][0] + '">' + m[k][1] + '</span>';
    };
    var lg = function () {
      return S.log.length
        ? '<div class="card" style="margin-top:14px"><h3>آخر إجراءات الإدارة</h3><ul>' +
            S.log
              .map(function (x) {
                return '<li>' + esc(x) + '</li>';
              })
              .join('') +
            '</ul><p class="mu">سجل محلي لهذه الجلسة فقط؛ السجل الدائم يلزم في النسخة الآمنة.</p></div>'
        : '';
    };
    V.admin.apr = function () {
      var p = S.req.filter(function (r) {
          return r.st === 'p';
        }),
        h = S.req.filter(function (r) {
          return r.st !== 'p';
        });
      var row = function (r) {
        return (
          '<tr><td><b>' +
          (r.t === 'add' ? 'إضافة' : 'حذف') +
          ' الشعبة ' +
          esc(r.c) +
          '</b><div class="mu">طلب ' +
          esc(r.by) +
          (r.t === 'del'
            ? ' · ' +
              S.stu.filter(function (s) {
                return s[1] === r.c;
              }).length +
              ' طلبة مسجّلون'
            : '') +
          '</div></td>' +
          (r.st === 'p'
            ? '<td><div class="chips"><button onclick="rqDec(' +
              r.id +
              ',1)">موافقة</button><button onclick="rqDec(' +
              r.id +
              ',0)">رفض</button></div></td>'
            : '<td>' + bd(RQ, r.st) + '</td>') +
          '</tr>'
        );
      };
      return (
        '<div class="card"><h2>طلبات الشعب</h2><p class="mu">لا تُضاف شعبة ولا تُحذف إلا بموافقة الإدارة.</p>' +
        (p.length
          ? '<div style="overflow-x:auto"><table>' + p.map(row).join('') + '</table></div>'
          : '<span class="b ok">لا طلبات معلّقة</span>') +
        '</div>' +
        (h.length
          ? '<div class="card" style="margin-top:14px"><h3>الطلبات المنتهية</h3><table>' +
            h.map(row).join('') +
            '</table></div>'
          : '') +
        lg()
      );
    };
    V.admin.stu = function () {
      var cl = [''].concat(
          CLS.map(function (c) {
            return c[0];
          })
        ),
        L = S.stu
          .map(function (s, i) {
            return [s, i];
          })
          .filter(function (x) {
            return !S.sfl || x[0][1] === S.sfl;
          }),
        on = S.stu.filter(function (s) {
          return s[3];
        }).length;
      return (
        '<div class="card"><div class="row"><h2>حسابات الطلبة</h2><span class="b pr">' +
        on +
        ' فعّال من ' +
        S.stu.length +
        '</span></div><p class="mu">لا يُفعَّل حساب طالب إلا بعد استلام موافقة ولي أمره المكتوبة، وسحب الموافقة يُلغي التفعيل فورًا. أسماء الطلبة والأرقام هنا تجريبية.</p><div class="chips">' +
        cl
          .map(function (c) {
            return (
              '<button class="' +
              (S.sfl === c ? 'on' : '') +
              '" onclick="stuFlt(\'' +
              c +
              '\')">' +
              (c ? 'الشعبة ' + c : 'الكل') +
              '</button>'
            );
          })
          .join('') +
        '</div><div style="overflow-x:auto"><table>' +
        L.map(function (x) {
          var s = x[0],
            i = x[1];
          return (
            '<tr><td><b>' +
            esc(s[0]) +
            '</b><div class="mu">الشعبة ' +
            esc(s[1]) +
            (s[4] ? ' · رسالة ' + esc(s[4]) : '') +
            '</div></td><td><select aria-label="موافقة ولي أمر ' +
            esc(s[0]) +
            '" onchange="stuCons(' +
            i +
            ',this.value)" ' +
            INP +
            '>' +
            ['m', 'p', 'w']
              .map(function (k) {
                return (
                  '<option value="' +
                  k +
                  '"' +
                  (s[2] === k ? ' selected' : '') +
                  '>' +
                  CONS[k][1] +
                  '</option>'
                );
              })
              .join('') +
            '</select></td><td>' +
            (s[3] ? '<span class="b ok">مفعّل</span>' : '<span class="b">غير مفعّل</span>') +
            '</td><td><button class="sw ' +
            (s[3] ? 'on' : '') +
            '" role="switch" aria-checked="' +
            !!s[3] +
            '" aria-label="تفعيل ' +
            esc(s[0]) +
            '" onclick="stuTog(' +
            i +
            ')"></button></td></tr>'
          );
        }).join('') +
        '</table></div><div class="note">طالب ١ هو حساب معاينة «الطالب»: ألغِ تفعيله ثم بدّل الدور إلى الطالب لترى الأثر.</div></div>' +
        lg()
      );
    };
    V.teacher.classes = function () {
      var pa = S.req.filter(function (r) {
        return r.st === 'p';
      });
      return (
        '<div class="row" style="margin-bottom:14px"><div><h2 style="margin:0">الشعب</h2><span class="mu">بيانات افتراضية فقط</span></div><button class="btn" onclick="go(\'design\')">' +
        ic('plus') +
        ' إنشاء نشاط</button></div>' +
        '<div class="card" style="margin-bottom:14px"><h3>طلب إضافة شعبة</h3><div class="row" style="justify-content:flex-start;gap:8px;flex-wrap:wrap"><label for="nc_g" class="mu">الصف</label><select id="nc_g" ' +
        INP.replace('style="', 'style="width:auto;') +
        '>' +
        [5, 6, 7, 8]
          .map(function (g) {
            return '<option>' + g + '</option>';
          })
          .join('') +
        '</select><label for="nc_n" class="mu">رقم الشعبة</label><input id="nc_n" type="number" min="1" max="20" inputmode="numeric" ' +
        INP.replace('style="', 'style="width:90px;') +
        '><button class="btn" onclick="rqAdd()">' +
        ic('plus') +
        ' إرسال الطلب</button></div><p class="mu">تُضاف الشعبة بعد موافقة إدارة المنصة.</p></div>' +
        '<div class="grid">' +
        CLS.map(function (c) {
          var d = pa.some(function (r) {
            return r.c === c[0] && r.t === 'del';
          });
          return (
            '<div class="card"><div class="row"><h3>الشعبة ' +
            esc(c[0]) +
            '</h3><span class="b pr">' +
            c[1] +
            ' طالبًا</span></div><p class="mu">رمز الانضمام: <b dir="ltr">' +
            esc(c[2]) +
            '</b></p><div class="chips"><button onclick="go(\'res\')">النتائج</button><button onclick="go(\'live\')">نشاط صفي</button></div>' +
            (d
              ? '<p><span class="b wn">طلب الحذف بانتظار الإدارة</span></p>'
              : S.dc === c[0]
                ? '<div class="note">سيُرسل طلب حذف الشعبة ' +
                  esc(c[0]) +
                  ' إلى الإدارة، وتبقى قائمة حتى موافقتها.<div class="chips"><button onclick="rqDelGo()">تأكيد إرسال الطلب</button><button onclick="rqDelNo()">إلغاء</button></div></div>'
                : '<p><button class="btn g" onclick="rqDelAsk(\'' +
                  esc(c[0]) +
                  '\')">طلب حذف الشعبة</button></p>') +
            '</div>'
          );
        }).join('') +
        '</div>' +
        (S.req.length
          ? '<div class="card" style="margin-top:14px"><h3>طلباتي</h3><table>' +
            S.req
              .map(function (r) {
                return (
                  '<tr><td>' +
                  (r.t === 'add' ? 'إضافة' : 'حذف') +
                  ' الشعبة ' +
                  esc(r.c) +
                  '</td><td>' +
                  bd(RQ, r.st) +
                  '</td></tr>'
                );
              })
              .join('') +
            '</table></div>'
          : '') +
        '<div class="note">لا تصبح عضوية الطالب فعّالة إلا بموافقتك. طلبات بانتظارك: <b>' +
        S.pend +
        '</b>.</div>'
      );
    };
    /* بطاقات الموافقات في الصفحة الرئيسية للإدارة */
    window.apprHome = function () {
      var n = S.req.filter(function (r) {
          return r.st === 'p';
        }).length,
        u = S.stu.filter(function (s) {
          return s[2] === 'm' && !s[3];
        }).length;
      return (
        '<div class="grid" style="margin-top:16px"><div class="card"><div class="mu">طلبات شعب معلّقة</div><h1 style="margin:0">' +
        n +
        '</h1><button class="btn g" onclick="go(\'apr\')">فتح الطلبات</button></div><div class="card"><div class="mu">موافقات مستلمة بلا تفعيل</div><h1 style="margin:0">' +
        u +
        '</h1><button class="btn g" onclick="go(\'stu\')">حسابات الطلبة</button></div></div>'
      );
    };
    NAV.admin.splice(2, 0, ['plus', 'موافقات الشعب', 'apr'], ['users', 'حسابات الطلبة', 'stu']);
    window.gateV = function (r) {
      if (r === 'student' && S.stu[0] && !S.stu[0][3])
        return '<div class="card" style="text-align:center;padding:36px"><h2>حسابك غير مفعّل حاليًا</h2><p>يُفعَّل حساب الطالب بعد استلام موافقة ولي الأمر. تواصل مع معلمك.</p><p class="mu">تفعيل الحساب وإلغاؤه من صلاحيات إدارة المنصة.</p></div>';
      return null;
    };
  })();
} catch (e) {
  console.warn('approvals', e);
}
