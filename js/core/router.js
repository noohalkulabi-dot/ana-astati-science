/*
 * التنقّل والرسم: go وsetRole، الواجهات الأساسية V لكل دور، ورسم الصفحة render
 */
function go(v) {
  if (!v) return toast('هذه الشاشة ليست ضمن النسخة الأولى');
  if (v === 'res' && S.role === 'student' && !S.done) return toast('أكمل النشاط أولًا لترى تقدّمك');
  clearInterval(T);
  if (v === 'act' && S.role === 'student') {
    S.view = 'home';
    if (S.A && S.A.ph !== 'done') tick();
    return render();
  }
  S.view = v;
  render();
}
function setRole(r) {
  clearInterval(T);
  S.role = r;
  S.view = 'home';
  /* عند العودة إلى الطالب أثناء محاولة جارية يستأنف العدّاد (المهلة محسوبة من الموعد النهائي) */
  if (r === 'student' && S.A && S.A.ph !== 'done') tick();
  render();
  if (r) setTimeout(() => {
    const h = document.querySelector('#main h1');
    if (h) {
      h.tabIndex = -1;
      h.focus({ preventScroll: true });
    }
  }, 0);
}
/* صفحة البداية لاختيار الدور (نموذج أولي: بلا تسجيل دخول) */
function goLanding() {
  if (typeof stgClose === 'function') stgClose();
  clearInterval(T);
  S.role = null;
  render();
}
/* الصف الحالي: المختار، أو صف النشاط المفتوح (رابط أو استئناف أو معاينة المعلم) */
const curGr = () => S.gr || (S.act && LES[S.act.lid] && LES[S.act.lid].g) || null;
function pickGr(n) {
  S.gr = n;
  S.g = n < 7 ? '56' : '78';
  render();
}
const GRP = [
  [5, 'الضوء والظل', 'كيف يتغيّر حجم الظل؟'],
  [6, 'الدائرة الكهربائية', 'رموز الدائرة وسطوع المصباح'],
  [7, 'الشبكات الغذائية', 'اتجاه الطاقة وأثر تغيّر الأعداد'],
  [8, 'إعادة ترتيب الذرات', 'ماذا يحدث للذرات في التفاعل؟']
];
const gradePicker = () =>
  `<div class="card"><h2>اختر صفك</h2><p class="mu">نعرض لك نشاط صفك. يمكنك تغيير الصف لاحقًا من الإعدادات.</p><div class="grid gpick">${GRP.map(g => `<button class="card gp" onclick="pickGr(${g[0]})"><b>الصف ${['', '', '', '', '', 'الخامس', 'السادس', 'السابع', 'الثامن'][g[0]]}</b><span>${g[1]}</span><span class="mu sm">${g[2]}</span></button>`).join('')}</div></div>`;
const LANDING = () =>
  `<div class="landing"><div class="lhead"><div class="llogo">${($('#lg img') || {}).outerHTML || ''}</div><div><h1>أنا أستطيع | علوم</h1><p class="mu">أنشطة علوم تكيفية للصفوف من الخامس إلى الثامن. اختر الدور الذي تريد معاينته.</p></div></div><div class="grid roles3">${[
    ['student', 'book', 'الطالب', 'أبدأ أنشطتي وأتعلّم خطوة بخطوة'],
    ['teacher', 'users', 'المعلم', 'أصمّم نشاطًا وأتابع تقدّم شعبتي'],
    ['admin', 'shield', 'إدارة المنصة', 'أدير الحسابات والمناهج والموافقات']
  ]
    .map(x => `<button class="card rolec" onclick="setRole('${x[0]}')">${ic(x[1])}<b>${x[2]}</b><span class="mu sm">${x[3]}</span></button>`)
    .join('')}</div><details class="card about"><summary><b>عن هذا النموذج</b></summary><ul class="sm"><li>نموذج أولي لمعاينة التصميم: بيانات افتراضية، بلا تسجيل دخول، ولا بيانات حقيقية، ولا اتصال بخدمات خارجية.</li><li>المحتوى والمخرجات تجريبية، وليست نقلًا معتمدًا من المنهج العُماني.</li><li>تلميحات الطالب نصوص مكتوبة مسبقًا؛ لا يتصل الطالب بأي ذكاء اصطناعي.</li><li>محاولة الطالب تُحفظ في هذا المتصفح فقط، ويمكن مسحها من الإعدادات.</li><li>للعودة إلى هذه الصفحة: الإعدادات ← «صفحة البداية».</li></ul></details></div>`;
/* UX-10 (قرار 10 ديسمبر): تنبيه قبل دقيقتين، وتمديد واحد 5 دقائق يطلبه الطالب بنفسه ويُسجَّل في المحاولة */
const TW_SEC = 120,
  TW_MIN = 5;
function timeWarn() {
  let el = document.getElementById('tmwarn');
  const A = S.A,
    c = typeof Attempts !== 'undefined' && Attempts ? Attempts.cur : null,
    own = !!c && Attempts.A === A && c.status === 'active',
    show = S.role === 'student' && A && (A.ph === 'learn' || A.ph === 'fin') && A.t > 0 && A.t <= TW_SEC;
  if (!show) {
    if (el) el.remove();
    return;
  }
  const used = own && c.extensions.some(x => x.by === 'student'),
    key = own ? (used ? 'u' : 'n') : 'x';
  if (!el) {
    el = document.createElement('div');
    el.id = 'tmwarn';
    el.className = 'tmwarn';
    el.setAttribute('role', 'alert');
    document.body.appendChild(el);
  }
  if (el.dataset.k === key) return;
  el.dataset.k = key;
  el.innerHTML =
    `<b>${ic('clock')} بقي أقل من دقيقتين على انتهاء الوقت.</b> ` +
    (key === 'n'
      ? `<button class="btn" onclick="extendMe()">أحتاج ${TW_MIN} دقائق أخرى</button>`
      : key === 'u'
        ? '<span>استخدمتَ التمديد المتاح. أكمل ما تستطيع؛ إجاباتك محفوظة.</span>'
        : '<span>إجاباتك محفوظة.</span>');
}
function extendMe() {
  const c = Attempts.cur;
  if (!c || c.extensions.some(x => x.by === 'student')) return;
  if (Attempts.extend(TW_MIN, 'طلب الطالب بعد تنبيه الدقيقتين', 'student')) {
    timeWarn();
    toast('أُضيفت ' + TW_MIN + ' دقائق إلى وقتك.');
    const m = document.querySelector('#main h1');
    if (m) {
      m.tabIndex = -1;
      m.focus({ preventScroll: true });
    }
  }
}
function tick() {
  clearInterval(T);
  T = setInterval(() => {
    const A = S.A;
    if (!A) return;
    const c = typeof Attempts !== 'undefined' && Attempts ? Attempts.cur : null,
      own = !!c && Attempts.A === A;
    if (own) {
      if (c.status !== 'active') return;
      A.t = Math.max(0, Math.ceil((c.deadline - Date.now()) / 1000));
    } else A.t--;
    const e = $('#tm');
    if (e) {
      e.textContent = fmt(A.t);
      e.classList.toggle('tlow', A.t <= TW_SEC);
    }
    timeWarn();
    if (A.t <= 0) {
      clearInterval(T);
      if (own) Attempts.expire();
      else toast('انتهى الوقت الأساسي؛ يقرّر المعلم التمديد');
    }
  }, 1000);
}
function hint() {
  if (S.A.hs < 3) {
    S.A.hs++;
    render(0);
    setTimeout(() => {
      const p = [...document.querySelectorAll('.bub p')].pop();
      if (p) {
        p.tabIndex = -1;
        p.focus();
      }
    }, 0);
  }
}
const V = {
  admin: {
    home() {
      const on = S.tch.filter(x => x[2]).length;
      return `<div class="grid"><div class="card"><div class="mu">معلمون فعّالون</div><h1 style="margin:0">${on} <small class="mu">من 30</small></h1></div><div class="card"><div class="mu">مراحل التشغيل</div><div class="stages" style="margin-top:8px"><span class="on">5</span><span>+10</span><span>+15</span></div></div><div class="card"><div class="mu">بلاغات مفتوحة</div><h1 style="margin:0">0</h1></div></div>
<div class="two" style="margin-top:16px"><div class="card"><h2>حسابات المعلمين</h2><table>${S.tch.map((x, i) => `<tr><td>${x[0]}<div class="mu">${x[1]}</div></td><td>${x[2] ? '<span class="b ok">فعّال</span>' : '<span class="b">معطّل</span>'}</td><td><button class="sw ${x[2] ? 'on' : ''}" role="switch" aria-checked="${!!x[2]}" aria-label="تفعيل ${x[0]}" onclick="S.tch[${i}][2]^=1;render(0)"></button></td></tr>`).join('')}</table><p class="mu">الإدارة وحدها تنشئ الحسابات؛ لا تسجيل ذاتي.</p></div>
<div><div class="note"><b>بوابة اعتماد المحتوى</b><br>ربط الدروس بعبارات «أنا أستطيع» لم يُحقَّق بعد؛ تلزم مطابقة بشرية مع المصدر قبل أي تشغيل فعلي.</div><div class="note"><b>حالة الذكاء الاصطناعي حسب الدور</b><br>• الطالب: معطّل دائمًا. لا تُرسل استجابات القاصرين إلى أي خدمة خارجية، والتلميحات نصوص مكتوبة مسبقًا.<br>• المعلم والإدارة: ${typeof aiReal === 'function' && aiReal() ? 'المساعد يعمل بالذكاء الاصطناعي في هذه المعاينة، ويرى الدرس وما يكتبه المستخدم فقط، وكل ما يقترحه مسودة بانتظار الاعتماد.' : 'المساعد يعرض ردودًا جاهزة (محاكاة)؛ لا اتصال بخدمة ذكاء اصطناعي.'}</div></div></div>${typeof apprHome === 'function' ? apprHome() : ''}`;
    }
  },
  teacher: {
    home() {
      return `<div class="row" style="margin-bottom:14px"><div><h2 style="margin:0">شعبي الدراسية</h2><span class="mu">بيانات افتراضية فقط</span></div><button class="btn big" onclick="go('design')">${ic('plus')} إنشاء نشاط جديد</button> <button class="btn big g" onclick="go('live')">${ic('bolt')} ابدأ النشاط الصفي</button></div>
<div class="grid">${CLS.map(c => `<div class="card"><div class="row"><h3>الشعبة ${c[0]}</h3><span class="b pr">${c[1]} طالبًا</span></div><p class="mu">رمز الانضمام: <b dir="ltr">${c[2]}</b><br>وسيلة انضمام لا وسيلة دخول.</p></div>`).join('')}</div>
<div class="card" style="margin-top:14px"><div class="row"><div><h3>طلبات انضمام بانتظار موافقتك</h3><span class="mu">لا تصبح العضوية فعّالة إلا بموافقتك.</span></div>${S.pend ? `<button class="btn" onclick="S.pend--;toast('قُبل الطلب');render(0)">قبول طلب (${S.pend})</button>` : '<span class="b ok">لا طلبات</span>'}</div></div>`;
    },

    res() {
      const R = [
          [14, 8, 4, 2],
          [9, 10, 6, 3],
          [3, 4, 2, 19]
        ],
        C = ['var(--ok)', 'var(--pri)', 'var(--warn)', 'var(--ln)'],
        N = ['متقن', 'قيد التقدم', 'يحتاج دعمًا', 'أدلة غير كافية'];
      return `<div class="card"><h2>الشعبة 5/1 — حالة الإتقان لكل مخرج</h2><p class="mu">أعداد مجهولة الهوية لنموذج افتراضي.</p>${OC.map((o, k) => `<p style="margin:14px 0 4px">${o}</p><div class="bar" role="img" aria-label="${N.map((n, i) => n + ' ' + R[k][i]).join('، ')}">${R[k].map((v, i) => `<i style="width:${v / 0.28}%;background:${C[i]}"></i>`).join('')}</div>`).join('')}<div class="chips" style="margin-top:14px">${N.map((n, i) => `<span class="b" style="border-inline-start:10px solid ${C[i]}">${n}</span>`).join('')}</div><div class="note">يقترح النظام مجموعات دعم أو إثراء، ولا يُسند شيء إلا بعد اعتمادك.</div><button class="btn g" onclick="toast('اقتراح فقط — لا يُسند دون اعتمادك')">اقتراح مجموعة دعم</button></div>`;
    }
  },
  student: {
    act() {
      return V.student.home();
    },
    res() {
      return results(S.done);
    }
  }
};

/* ───── الرسم: تُستدعى بعده خطافات الميزات (شارات القائمة، المساعد) ───── */
/* دوال تُستدعى بعد كل رسم؛ تسجّلها الميزات بالترتيب */
const AFTER_RENDER = [() => typeof timeWarn === 'function' && timeWarn()];
/* UX-11: حفظ موضع التركيز قبل إعادة الرسم وإرجاعه بعدها، وإلا فإلى التالي منطقيًا */
const FK_ATTR = ['onclick', 'aria-label', 'name', 'data-k'];
function focusKey() {
  const a = document.activeElement,
    app = document.querySelector('.app');
  if (!a || a === document.body || !app || !app.contains(a)) return null;
  const at = FK_ATTR.find(x => a.getAttribute(x));
  const same = e => e.tagName === a.tagName && (at ? e.getAttribute(at) === a.getAttribute(at) : e.textContent === a.textContent);
  const list = [...app.querySelectorAll(a.tagName)].filter(same);
  return { id: a.id, tag: a.tagName, at, v: at ? a.getAttribute(at) : a.textContent, i: list.indexOf(a), hadFb: !!app.querySelector('#main .fb[role=status]') };
}
function focusBack(k) {
  if (!k) return;
  const app = document.querySelector('.app'),
    cur = document.activeElement;
  if (cur && cur !== document.body && app.contains(cur)) return;
  const ok = e => e && !e.disabled && e.getClientRects().length;
  let e = k.id && document.getElementById(k.id);
  if (!ok(e)) {
    const list = [...app.querySelectorAll(k.tag)].filter(x => (k.at ? x.getAttribute(k.at) === k.v : x.textContent === k.v));
    e = list[k.i] || list[0];
  }
  if (!ok(e)) {
    const fb = app.querySelector('#main .fb[role=status]');
    e = app.querySelector('#main [onclick="nxt()"]') || (fb && !k.hadFb ? fb : null) || app.querySelector('#main h1');
    if (e && !e.matches('button,a,input,select,textarea,[tabindex]')) e.tabIndex = -1;
  }
  if (e) e.focus({ preventScroll: true });
}
function render(anim = 1) {
  const fk = focusKey();
  const _rv = _render(anim);
  if (typeof Attempts !== 'undefined' && Attempts) Attempts.afterRender();
  AFTER_RENDER.forEach(f => f());
  try {
    focusBack(fk);
  } catch (e) {}
  return _rv;
}
function _render(anim = 1) {
  if (!S.role) {
    $('#nav').innerHTML = '';
    $('#roles').innerHTML = '';
    document.querySelector('.app').dataset.role = '';
    document.querySelector('.app').dataset.q = '';
    $('#main').innerHTML = `<div class="${anim ? 'view ' : ''}">${LANDING()}</div>`;
    return;
  }
  const r = S.role,
    vw = (typeof gateV === 'function' && gateV(r)) || (V[r][S.view] || V[r].home)(),
    t =
      {
        home: r === 'student' ? 'أنشطتي' : 'لوحة ' + RN[r],
        design: 'إنشاء نشاط جديد',
        live: 'النشاط الصفي',
        res: r === 'student' ? 'تقدّمي' : 'نتائج الشعبة',
        tch: 'حسابات المعلمين',
        cur: 'المناهج والمخرجات',
        sec: 'الأمان والإصدارات',
        classes: 'شعبي الدراسية',
        code: 'لديّ رمز نشاط',
        apr: 'موافقات الشعب',
        stu: 'حسابات الطلبة',
        ana: 'تحليلات التعلم',
        fb: 'ملاحظات للإدارة',
        fbk: 'ملاحظات المعلمين'
      }[S.view] || '';
  $('#nav').innerHTML = NAV[r]
    .map(
      n =>
        `<button class="${n[2] === S.view ? 'on' : ''}" onclick="go(${n[2] ? `'${n[2]}'` : ''})" ${n[2] === S.view ? 'aria-current="page"' : ''}>${ic(n[0])}<span>${n[1]}</span></button>`
    )
    .join('');
  $('#roles').innerHTML =
    r === 'student'
      ? ''
      : Object.keys(RN)
          .map(
            k =>
              `<button class="${r === k ? 'on' : ''}" ${r === k ? 'aria-current="true"' : ''} onclick="setRole('${k}')">${ic({ admin: 'shield', teacher: 'users', student: 'book' }[k])}<span>${RN[k]}</span></button>`
          )
          .join('') + `<button onclick="goLanding()">${ic('home')}<span>صفحة البداية</span></button>`;
  document.querySelector('.app').dataset.role = r;
  document.querySelector('.app').dataset.q =
    r === 'student' && S.A && (S.A.ph === 'learn' || S.A.ph === 'fin') && !S.sub ? '1' : '';
  const dark =
    (document.documentElement.dataset.theme ||
      (matchMedia('(prefers-color-scheme:dark)').matches ? 'dark' : 'light')) === 'dark';
  $('#main').innerHTML = `<div class="top"><h1>${t}</h1><div class="tools">${
    r === 'student' && curGr()
      ? `<div class="seg" role="group" aria-label="الصف">${[
          [5, '56'],
          [6, '56'],
          [7, '78'],
          [8, '78']
        ]
          .map(
            g =>
              `<button class="${curGr() === g[0] ? 'on' : ''}" aria-pressed="${curGr() === g[0]}" onclick="S.gr=${g[0]};S.g='${g[1]}';render(0)">الصف ${g[0]}</button>`
          )
          .join('')}</div>`
      : ''
  }${
    r === 'student'
      ? ''
      : `<div class="seg" role="group" aria-label="معاينة الواجهة">${Object.keys(RN)
          .map(k => `<button class="${r === k ? 'on' : ''}" onclick="setRole('${k}')">${RN[k]}</button>`)
          .join('')}</div>`
  }<button id="gearbtn" class="btn g gear" onclick="openSettings()" aria-label="الإعدادات" aria-haspopup="dialog">${ic('gear')}</button></div></div>${r === 'student' ? '' : '<div class="demo">نموذج أولي لمعاينة التصميم — بيانات افتراضية، بلا تسجيل دخول.</div>'}<div class="${anim ? 'view ' : ''}g${S.g}">${vw}</div>`;
}
$('#lg').innerHTML = ic('bolt');
