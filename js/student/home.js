/*
 * واجهة الطالب: «أنشطتي» حسب الصف، توزيع العرض على النشاط المناسب، صفحة رمز النشاط
 */
/* فصل «أنشطتي» بحسب الصف: 5 الظل، 6 الدائرة، 7 الشبكات، 8 الذرات (بعد أن يختار الطالب صفًا) */
const GRL = { 5: 'shad', 6: 'circ', 7: 'web', 8: 'atom' },
  GRO = { shad: [0, 1], circ: [0, 1, 2], web: [0, 1], atom: [0] };
/* إذا اختار الطالب صفًا ولم يبدأ نشاطًا: افتح نشاط ذلك الصف تلقائيًا */
function gradeDefault() {
  const gl = S.gr ? GRL[S.gr] : null,
    a = S.act;
  if (
    gl &&
    !S.A &&
    !S.fromT &&
    !S.done &&
    (!a || (!a.gpin && (a.gdef || (a.lid === 'circ' && !a.el.length)))) &&
    (!a || a.lid !== gl)
  ) {
    S.sub = null;
    S.tk = null;
    S.act = build(GRO[gl], [], gl);
    S.act.gdef = 1;
  }
}
/* الواجهة العامة: المختبرات، الرحلة، أسئلة المهام، ثم سؤال الاختيار العام */
function defaultHome() {
  const ac = S.act || (S.act = build([0, 1, 2], [])),
    A = S.A;
  let h;
  if (S.sub) h = SUB[S.sub]();
  else if (!A) h = hub();
  else if (A.ph === 'done' || A.ph === 'fi') h = mcView();
  else {
    const q = ac.qs[A.id];
    h = q.ty && q.ty !== 'mc' ? tq(A, ac, q) : mcView();
    h = `<div style="text-align:end;margin-bottom:8px">${sbtn()}</div>` + h;
  }
  return h + (S.rw ? `<div class="rw" id="rw" role="status">⭐ ${S.rw} ⭐</div>` : '');
}
/* «النشاط الحالي»: النشاط الذي يعمل عليه الطالب الآن (الرحلة والأسئلة والنتيجة) */
V.student.act = () => {
  gradeDefault();
  const ac = S.act,
    view = ac && STUDENT_VIEW[ac.lid],
    h = view ? view(ac, S.A) : null;
  return h != null ? h : defaultHome();
};

/* ───── «أنشطتي»: الأنشطة المرسلة من المعلم وحالة كل نشاط ───── */
/* النموذج الأولي بلا خادم: الأنشطة الأربعة مرسلة افتراضيًا من «معلم ١» (قرار 10 ديسمبر) */
const ASG_ORDER = ['shad', 'circ', 'web', 'atom'],
  ASG_FROM = 'معلم ١';
const asgList = () => {
  const g = curGr(),
    own = g && GRL[g];
  return own ? [own].concat(ASG_ORDER.filter(l => l !== own)) : ASG_ORDER.slice();
};
/* سجلات المحاولات من التخزين المحلي (تُقرأ بلا انتظار، وتُحدَّث في الخلفية) */
const REC = { list: [], sig: '', busy: 0 };
function recRefresh() {
  if (REC.busy || typeof AttemptStore === 'undefined') return;
  REC.busy = 1;
  AttemptStore.latest()
    .then(l => {
      REC.busy = 0;
      const list = (l || []).filter(r => r && r.spec && ['active', 'completed', 'timed_out'].includes(r.status)),
        sig = list.map(r => r.id + ':' + r.status + ':' + (r.updatedAt || 0)).join('|');
      if (sig !== REC.sig) {
        REC.list = list;
        REC.sig = sig;
        /* تغيّر السجلات يحدّث «أنشطتي» وشارات القائمة */
        if (S.role === 'student') render(0);
      }
    })
    .catch(() => (REC.busy = 0));
}
const recLast = lid => REC.list.find(r => r.spec.lid === lid);
const recDone = lid => REC.list.find(r => r.spec.lid === lid && r.status !== 'active');
const liveLid = () => (S.act && S.A && S.A.ph !== 'done' && !S.fromT ? S.act.lid : null);
/* فتح نشاط من القائمة (أو إعادته). محاولة واحدة جارية في كل مرة. */
function openAct(lid, spec) {
  const live = liveLid();
  if (live && live !== lid) {
    toast('لديك نشاط لم يكتمل. أكمله أولًا من «النشاط الحالي».');
    return;
  }
  if (live === lid && !spec) return go('act');
  clearInterval(T);
  S.sub = null;
  S.tk = null;
  Object.assign(G, { pts: 0, st: 0, bd: [], dn: {} });
  S.act = spec && Attempts.rebuild ? Attempts.rebuild(spec) || build(GRO[lid], [], lid) : build(GRO[lid], [], lid);
  S.act.gpin = 1;
  S.A = null;
  S.done = null;
  S.fromT = 0;
  S.g = LES[lid].g < 7 ? '56' : '78';
  go('act');
}
/* «أعد التجربة» من النتيجة: النشاط نفسه بعباراته وعناصره، من البداية */
function retryAct() {
  if (S.fromT) {
    S.A = null;
    S.done = null;
    return go('act');
  }
  const p = S.view === 'pres' && S.pres ? S.pres : null,
    ac = p ? p.act : S.act;
  if (!ac) return go('home');
  if (!p) {
    S.A = null;
    S.done = null;
  }
  openAct(ac.lid, { lid: ac.lid, os: [...ac.os], el: [...(ac.el || [])] });
}
/* عرض نتيجة نشاط سابق من سجلّه، دون المساس بالنشاط الجاري */
function openRes(id) {
  const r = REC.list.find(x => x.id === id);
  if (!r) return;
  const act = Attempts.rebuild(r.spec);
  if (!act || !r.A) return toast('تعذّرت قراءة هذه النتيجة.');
  S.pres = { act, A: Object.assign({ hist: [], fin: {} }, r.A), G: r.G || {}, timedOut: r.status === 'timed_out' };
  go('pres');
}
V.student.pres = () => {
  const p = S.pres;
  if (!p) return V.student.home();
  const keep = S.act;
  let h;
  S.act = p.act;
  try {
    h =
      (p.timedOut
        ? '<div class="note" role="status"><b>انتهى وقت هذه المحاولة.</b> الأسئلة التي لم تصل إليها لا تعني أنك لم تتقن؛ تظهر «أدلة غير كافية».</div>'
        : '') +
      `<p class="mu"><b>${LES[p.act.lid].n}</b></p>` +
      resultsCore(p.A) +
      ach(p.G);
  } finally {
    S.act = keep;
  }
  return h + '<p><button class="btn g" onclick="go(\'home\')">العودة إلى أنشطتي</button></p>';
};
/* بطاقة الاستعادة: نشاط لم يكتمل، أو إجابات لم تُحفظ، أو انقطاع الاتصال */
function restoreCard() {
  const c = typeof Attempts !== 'undefined' ? Attempts.cur : null,
    live = liveLid(),
    st = typeof Attempts !== 'undefined' ? Attempts.status : '',
    unsaved = st === 'failed' || st === 'conflict',
    off = typeof navigator !== 'undefined' && navigator.onLine === false;
  if (!live && !unsaved && !off) return '';
  const t = off ? 'انقطع الاتصال بالإنترنت' : unsaved ? 'بعض إجاباتك لم تُحفظ بعد' : 'لديك نشاط لم يكتمل';
  let b = '';
  if (live) b += `<button class="btn" onclick="go('act')">تابع من حيث توقفت</button>`;
  /* زرا «أعد محاولة الحفظ» و«حمّل أحدث حالة» يضيفهما سطر حالة الحفظ نفسه عند الحاجة */
  return `<div class="card restore" role="region" aria-label="استعادة النشاط"><h3>${ic('clock')} ${t}</h3><p>${
    live ? `«${LES[live].n}» — بقي ${fmt(S.A.t)}. ` : ''
  }إجاباتك تُحفظ على هذا الجهاز أولًا بأول، فلا تضيع إذا انقطع الإنترنت أو أُغلقت الصفحة، وتكمل من حيث توقفت.</p><p class="mu sm">حالة الحفظ: <b class="svx" role="status" aria-live="polite"></b></p><p class="row" style="justify-content:flex-start">${b}</p></div>`;
}
function actCard(lid) {
  const L = LES[lid],
    live = liveLid() === lid,
    r = recLast(lid),
    cur = live ? null : r && r.status !== 'active' ? r : null,
    own = curGr() && GRL[curGr()] === lid;
  let st, body;
  if (live) {
    st = '<span class="b pr">قيد التنفيذ</span>';
    const prev = recDone(lid);
    body = `<p class="mu sm">بقي ${fmt(S.A.t)} من وقت النشاط.</p><p class="row" style="justify-content:flex-start"><button class="btn" onclick="openAct('${lid}')">تابع</button>${prev ? `<button class="btn g" onclick="openRes('${prev.id}')">النتيجة السابقة</button>` : ''}</p>`;
  } else if (cur) {
    const act = Attempts.rebuild(cur.spec),
      ms = act && cur.A ? act.os.map(k => msK(Object.assign({ hist: [], fin: {} }, cur.A), act, k)) : [],
      n = ms.filter(m => m === 'متقن').length;
    st = '<span class="b ok">تم التسليم</span>';
    body = `<p class="done1"><b>تم تسليم نشاطك ✓</b></p><p class="sm">الإتقان النهائي: <b>${n} من ${ms.length}</b> ${ms.length === 1 ? 'عبارة' : 'عبارات'} متقنة${cur.status === 'timed_out' ? ' · انتهى الوقت' : ''}</p><p class="row" style="justify-content:flex-start"><button class="btn" onclick="openRes('${cur.id}')">عرض النتيجة</button><button class="btn g" onclick="openAct('${lid}',{lid:'${lid}',os:[${act ? act.os : GRO[lid]}],el:[${act && act.el ? act.el.map(x => "'" + x + "'").join(',') : ''}]})">أعد التجربة</button></p>`;
  } else {
    st = '<span class="b wn">نشاط جديد</span>';
    body = `<button class="btn" onclick="openAct('${lid}')">ابدأ النشاط</button>`;
  }
  return `<div class="card actc${live ? ' live' : ''}"><div class="row"><h3>${L.n}</h3>${st}</div><p class="mu sm">الصف ${['', '', '', '', '', 'الخامس', 'السادس', 'السابع', 'الثامن'][L.g]}${own ? ' (صفك)' : ''} · أرسله: ${ASG_FROM} · مدة النشاط 15 دقيقة</p>${body}</div>`;
}
V.student.home = () => {
  /* أول فتح بلا صف ولا نشاط: شاشة «اختر صفك» بدل افتراض صف (UX-01) */
  if (!S.gr && !S.act && !S.A && !S.done && !S.fromT && !S.sub) return gradePicker();
  if (S.fromT) return V.student.act();
  gradeDefault();
  recRefresh();
  return `${restoreCard()}<div class="card" style="margin-bottom:14px"><h2>الأنشطة المرسلة من معلمك</h2><p class="mu">ابدأ النشاط الجديد، أو تابع ما لم يكتمل، أو راجع نتيجة ما سلّمته.</p></div><div class="actlist">${asgList().map(actCard).join('')}</div>`;
};
addEventListener('online', () => S.role === 'student' && S.view === 'home' && render(0));
addEventListener('offline', () => S.role === 'student' && S.view === 'home' && render(0));
V.student.code = () => codeBox().replace('margin-top:14px', 'margin-top:0');
