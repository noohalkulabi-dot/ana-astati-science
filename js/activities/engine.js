/*
 * محرك النشاط التكيفي المشترك بين الأنشطة: السجلات، النقاط، مسار الأسئلة، حالة المهمة، النتائج
 */

/* ───── سجلات الأنشطة: كل نشاط يسجّل نفسه هنا بدل استبدال دوال غيره ───── */
/* الدروس/الأنشطة: الاسم، الصف، المخرجات، التصاميم المقترحة، العناصر الإضافية، بنك الأسئلة */
const LES = {};
/* المفاهيم الخاطئة الشائعة لكل سؤال، لكل نشاط (تظهر للمعلم) */
const MISM = {};
/* الشاشات الفرعية للطالب: المختبرات والألعاب */
const SUB = {};
/* بنّاء خاص لنشاط له بنية أسئلة مختلفة (الشبكات الغذائية، الذرات) */
const BUILDERS = {};
/* تهيئة إضافية لحالة السؤال حسب نوعه، تسجّلها الأنشطة */
const TI_INIT = [];
/* واجهة الطالب الخاصة بكل نشاط: تُرجع HTML أو null لتُستخدم الواجهة العامة */
const STUDENT_VIEW = {};
/* رسائل تغذية راجعة خاصة بكل خيار خاطئ: fxm للسؤال الأول وfxm2 للسؤال الثاني */
const setFx = (B, id, m, m2) => {
  const q = B[id];
  if (!q) return;
  q.fxm = m;
  if (m2) q.fxm2 = m2;
};

/* ───── النقاط والنجوم والأصوات (تشجيع فقط؛ لا تدخل في الإتقان) ───── */
const G = { pts: 0, st: 0, bd: [], dn: {} };
const MSG = ['نجمة جديدة.', 'أنهيتَ مهمة أخرى.', 'نجمة أخرى في رصيدك.'];
let AC;
function sfx(n) {
  if (!S.snd) return;
  try {
    AC = AC || new (window.AudioContext || window.webkitAudioContext)();
    const N = {
      pick: [[520, 0.06]],
      ok: [
        [523, 0.09],
        [784, 0.14]
      ],
      again: [
        [330, 0.1],
        [294, 0.15]
      ],
      win: [
        [523, 0.1],
        [659, 0.1],
        [784, 0.1],
        [1047, 0.28]
      ]
    }[n];
    let t = AC.currentTime;
    N.forEach(([f, d]) => {
      const o = AC.createOscillator(),
        g = AC.createGain();
      o.frequency.value = f;
      g.gain.setValueAtTime(0.0001, t);
      g.gain.exponentialRampToValueAtTime(0.1, t + 0.01);
      g.gain.exponentialRampToValueAtTime(0.0001, t + d);
      o.connect(g);
      g.connect(AC.destination);
      o.start(t);
      o.stop(t + d + 0.02);
      t += d;
    });
  } catch (e) {}
}
function snd() {
  S.snd ^= 1;
  sfx('pick');
  render(0);
}
const sbtn = () =>
  `<button class="btn g" aria-pressed="${!!S.snd}" onclick="snd()">${S.snd ? ic('spk') + ' الصوت مفعّل' : ic('mute') + ' الصوت مكتوم'}</button>`;
function award(k, p, b) {
  if (G.dn[k]) return;
  G.dn[k] = 1;
  G.pts += p;
  G.st++;
  if (b && !G.bd.includes(b)) G.bd.push(b);
  S.rw = MSG[(G.st - 1) % MSG.length];
  sfx('ok');
  S.pd = p;
  clearTimeout(S.pdt);
  S.pdt = setTimeout(() => {
    S.pd = 0;
    const e = $('#ptsd');
    e && e.remove();
    const c = $('#ptsb');
    c && c.classList.remove('pop');
  }, 3200);
  setTimeout(() => {
    S.rw = '';
    const e = $('#rw');
    e && e.remove();
  }, 2200);
}
const ach = (g = G) =>
  `<div class="card" style="margin-top:14px"><h3>إنجازاتي <small class="mu">(منفصلة عن الإتقان النهائي)</small></h3><p>⭐ ${g.st || 0} نجوم · ${g.pts || 0} نقطة إنجاز</p><div class="chips">${(g.bd || []).map(b => `<span class="b ok">🏅 ${b}</span>`).join('') || '<span class="mu">لا شارات بعد</span>'}</div></div>`;

/* ───── مصانع الأسئلة ومسار التنقل بينها ───── */
const Z = (lv, d, q, o, c, h1, h2, e, k) => ({ lv, d, q, o, c, h: [h1, h2], e, k });
const FZ = (lv, q, o, c, h1, h2, e, k) => Z(lv, 0, q, o, c, h1, h2, e, k);
const qk = q => (q.k !== undefined ? q.k : +q.id[1]);
/* هل أظهر الطالب نجاحًا مستقلًا في العبارة k؟ (متوسط أو متقدم أو علاجي، من أول محاولة وبلا تلميح) */
const okOutcome = (hist, k) =>
  !hist ||
  hist.some(h => h.k === k && 'mar'.includes(h.id[0]) && (h.ind !== undefined ? h.ind : h.ok));
/* أسئلة التعميق لمن نجح في عبارتها فقط؛ المتعثر أخذ السؤال العلاجي بدلًا منها */
function nextEx(A, from, hist) {
  for (let j = from; j < A.ex.length; j++) {
    const x = A.ex[j],
      q = A.qs && A.qs[x];
    if (!q || okOutcome(hist, qk(q))) return x;
  }
  return 'F';
}
/* hist اختياري: بدونه (جدول مراجعة المعلم) تظهر كل أسئلة التعميق */
function nx(A, id, ok, hist) {
  if (id[0] === 'x') return nextEx(A, A.ex.indexOf(id) + 1, hist);
  const k = +id[1],
    t = id[0];
  if (t === 'g') return ok ? 'm' + k : 'b' + k;
  if (t === 'b') return 'm' + k;
  if (t === 'm' && ok) return 'a' + k;
  if (t === 'm' && A.qs && A.qs['r' + k]) return 'r' + k;
  if (t === 'a' && ok && A.qs && A.qs['z' + k]) return 'z' + k;
  const i = A.os.indexOf(k);
  if (A.os[i + 1] !== undefined) return 'g' + A.os[i + 1];
  return nextEx(A, 0, hist);
}
const order = A => {
  const l = [];
  A.os.forEach(k => ['g', 'b', 'm', 'r', 'a', 'z'].forEach(t => A.qs[t + k] && l.push(t + k)));
  return l.concat(A.ex, A.fo);
};
/* أسئلة التحقق النهائي لكل عبارة: f ثم v (سؤال تحقق ثانٍ إن وُجد) */
const finIds = (qs, os) => os.flatMap(k => ['f' + k, 'v' + k].filter(id => qs[id]));

/* ───── بناء النشاط من الدرس والعبارات والعناصر المختارة ───── */
function build(os, el, lid = 'circ') {
  if (BUILDERS[lid]) return BUILDERS[lid](os, el);
  const bk = LES[lid].bk;
  os = [...os].sort();
  const qs = {},
    put = id => {
      const b = bk[id],
        r = (id.charCodeAt(0) + id.charCodeAt(1)) % 3;
      qs[id] = { ...b, id, o: b.o.slice(r).concat(b.o.slice(0, r)), c: (b.c - r + 3) % 3 };
    };
  os.forEach(k => ['g', 'b', 'm', 'r', 'a', 'z', 'f', 'v'].filter(t => bk[t + k]).forEach(t => put(t + k)));
  const ex = el.filter(x => os.includes(bk[x].k));
  ex.forEach(put);
  return {
    lid,
    oc: LES[lid].oc,
    os,
    ex,
    qs,
    fo: finIds(qs, os),
    skip: el.filter(x => !ex.includes(x)),
    el
  };
}
/* أسئلة الإثراء (z) تُضاف للمتقن حسب العبارات المختارة */
function addEnrichment(a, lid) {
  try {
    if (lid === 'web' || lid === 'atom') {
      var src = lid === 'web' ? FB : LES.atom.bk;
      (a.os || []).forEach(function (k) {
        var b = src['z' + k],
          id = 'z' + k;
        if (b && !a.qs[id]) {
          if (lid === 'web') {
            var r = (id.charCodeAt(0) + id.charCodeAt(1)) % 3;
            a.qs[id] = Object.assign({}, b, {
              id: id,
              o: b.o.slice(r).concat(b.o.slice(0, r)),
              c: (b.c - r + 3) % 3
            });
          } else a.qs[id] = Object.assign({}, b, { id: id });
        }
      });
    }
  } catch (e) {
    console.warn('z-build', e);
  }
  return a;
}

/* ───── مسار النشاط: البدء، الإجابة، الانتقال، التحقق النهائي، الإتقان، النتائج ───── */
function startA() {
  S.tk = null;
  S.sub = null;
  const ac = S.act;
  S.A = { ph: 'learn', id: 'g' + ac.os[0], hist: [], hs: 0, ans: null, fin: {}, fi: 0, t: 900 };
  S.txt = '';
  tick();
  render();
  if (typeof Attempts !== 'undefined' && Attempts) Attempts.begin();
  sesOnStart();
}
/* الإجابة عن سؤال اختيار: نجمة للإجابة الصحيحة أثناء التعلم، ثم تحديث لوحة النشاط الصفي */
function pick(i) {
  const a = S.A;
  if (a.ans === null && a.ph === 'learn' && i === ((S.act && S.act.qs && S.act.qs[a.id]) || Q[a.id]).c)
    award('q' + a.id, 5);
  pickCore(i);
  sesSync();
}
function pickCore(i) {
  const a = S.A,
    q = S.act.qs[a.id];
  if (a.ans !== null) return;
  a.ans = i;
  const ok = i === q.c;
  if (a.ph === 'learn') a.hist.push({ id: a.id, lv: q.lv, ok, h: a.hs, k: qk(q), i });
  else a.fin[a.id] = ok;
  render(0);
}
/* الانتقال إلى السؤال التالي (ينتظر نجاح الحفظ أولًا) */
function nxt() {
  const go = () => {
    nxtCore();
    sesSync();
  };
  if (typeof Attempts !== 'undefined' && Attempts && Attempts.gate(go)) return;
  return go();
}
function nxtCore() {
  const a = S.A,
    ac = S.act;
  S.txt = '';
  if (a.ph === 'learn') {
    const h = a.hist[a.hist.length - 1],
      n = nx(ac, a.id, h.ind !== undefined ? h.ind : h.ok, a.hist);
    if (n === 'F') a.ph = 'fi';
    else {
      a.id = n;
      a.hs = 0;
      a.ans = null;
    }
  } else {
    a.fi++;
    if (a.fi >= ac.fo.length) {
      a.ph = 'done';
      S.done = a;
      clearInterval(T);
    } else {
      a.id = ac.fo[a.fi];
      a.ans = null;
    }
  }
  render();
}
function toFinal() {
  if (typeof Attempts !== 'undefined' && Attempts && Attempts.gate(toFinal)) return;
  const a = S.A;
  a.ph = 'fin';
  a.fi = 0;
  a.id = S.act.fo[0];
  a.ans = null;
  render();
}
/* حالة الإتقان لعبارة واحدة: «متقن» فقط إذا صحّت كل أسئلة التحقق النهائي لها (سؤالان عادةً).
   النقاط لا تدخل هنا إطلاقًا. */
function msK(a, ac, k) {
  if (!a) return 'أدلة غير كافية';
  const fs = ['f' + k, 'v' + k].filter(id => (ac.fo || []).includes(id)),
    vals = (fs.length ? fs : ['f' + k]).map(id => a.fin[id]),
    ev = a.hist.filter(h => h.k === k);
  if (vals.every(v => v === true)) return 'متقن';
  if (vals.some(v => v === undefined)) return 'أدلة غير كافية';
  if (vals.some(v => v)) return 'قيد التقدم';
  return ev.length < 2 ? 'أدلة غير كافية' : ev.some(h => h.ok) ? 'قيد التقدم' : 'يحتاج دعمًا';
}
function mastery(a) {
  const oc = S.act.oc || OC;
  return S.act.os.map(k => [oc[k], msK(a, S.act, k)]);
}
/* صفحة النتائج: نجمة «متعلّم»، تنبيه انتهاء الوقت، النتيجتان، الإنجازات، والتفسيرات المكتوبة بانتظار المعلم */
function results(a) {
  if (
    !G.dn.ad &&
    a &&
    (a.hist.some(function (h) {
      return h.ok || h.rc;
    }) ||
      Object.keys(a.fin || {}).some(function (x) {
        return a.fin[x];
      })) &&
    !(typeof Attempts !== 'undefined' && Attempts.cur && Attempts.cur.status === 'timed_out')
  ) {
    award('ad', 10, 'متعلّم');
    setTimeout(() => sfx('win'), 350);
  }
  const c = typeof Attempts !== 'undefined' && Attempts ? Attempts.cur : null,
    nt =
      c && c.status === 'timed_out' && Attempts.A === a
        ? '<div class="note" role="status"><b>انتهى وقت المحاولة.</b> حُفظت إجاباتك وأُغلقت المحاولة. الأسئلة التي لم تصل إليها لا تعني أنك لم تتقن؛ تظهر «أدلة غير كافية».</div>'
        : '';
  let h = nt + resultsCore(a) + ach();
  if (a.pend && Object.keys(a.pend).length)
    h += `<div class="card" style="margin-top:14px"><h3>تفسيراتك المكتوبة</h3>${Object.keys(a.pend)
      .map(
        id =>
          `<p style="margin:8px 0">${esc(a.pend[id].tx)}<br><span class="b wn">بانتظار مراجعة المعلم</span></p>`
      )
      .join('')}</div>`;
  return h;
}
function resultsCore(a) {
  const m = mastery(a),
    h = a.hist,
    ft = h.filter(x => x.ok && !x.h).length,
    hs = h.reduce((s, x) => s + x.h, 0);
  return `<div class="card" style="margin-bottom:14px"><h2>تم تسليم نشاطك ✓</h2><p class="mu">لديك نتيجتان منفصلتان: رحلة تعلّمك، وإتقانك النهائي.</p></div><div class="two"><div class="card"><h3>الأداء أثناء التعلم</h3><p class="mu">نتيجة تكوينية تصف مسارك، وليست درجة. الأخضر إجابة صحيحة والبرتقالي فرصة للمراجعة.</p><div class="trace">${h.map((x, i) => `${i ? '←' : ''}<span class="b ${x.ok ? 'ok' : 'wn'}">${x.lv === 'علاجي' ? 'مراجعة' : x.lv}</span>`).join('')}</div><p>أسئلة أجبتها: <b>${h.length}</b><br>صحيحة من أول مرة: <b>${ft}</b><br>تلميحات استخدمتها: <b>${hs}</b></p></div><div class="card"><h3>الإتقان النهائي</h3><p class="mu">أجبتَ عنه وحدك بلا تلميحات.</p>${m.map(x => `<p style="margin:10px 0">${x[0]}<br><span class="b ${ST[x[1]][0]}">${ST[x[1]][1]}</span></p>`).join('')}</div></div>${nextStep(m)}<p class="row" style="justify-content:flex-start"><button class="btn g" onclick="retryAct()">أعد التجربة</button>${S.fromT ? '<button class="btn g" onclick="backT()">' + (S.fromS ? 'العودة للوحة الجلسة' : 'العودة لمراجعة المعلم') + '</button>' : ''}</p>`;
}

/* «الخطوة التالية» بعد التسليم: تُبنى من حالة الإتقان فقط (لا من النقاط) */
function nextStep(m) {
  const sh = (S.act && LES[S.act.lid] && LES[S.act.lid].ocs) || [],
    os = (S.act && S.act.os) || [],
    nm = i => sh[os[i]] || m[i][0],
    rev = m.map((x, i) => (x[1] === 'قيد التقدم' || x[1] === 'يحتاج دعمًا' ? nm(i) : null)).filter(Boolean),
    gap = m.some(x => x[1] === 'أدلة غير كافية');
  let t;
  if (m.every(x => x[1] === 'متقن'))
    t = 'أتقنتَ كل ما في هذا النشاط. جرّب المختبر بحرية، وابحث عن موقف لم تُسأل عنه.';
  else if (rev.length) t = 'راجع مع معلمك: ' + rev.map(x => '«' + x + '»').join('، ') + '. ثم أعد التجربة.';
  else t = 'لم تكتمل أدلة الإتقان بعد. أعد التجربة وأجب عن كل أسئلة التحقق.';
  if (gap && rev.length) t += ' وبعض العبارات تحتاج أدلة أكثر.';
  const v = typeof FB_VARY !== 'undefined' && FB_VARY;
  return `<div class="card" style="margin-top:14px"><h3>الخطوة التالية</h3>${v ? `<div class="say">${charAv()}<p><b class="sname">${FBT.next}</b> ${t}</p></div>` : `<p>${t}</p>`}</div>`;
}

/* ───── صفحة الرحلة الموحّدة لكل الأنشطة ───── */
/* st: [[الاسم، الوصف، onclick، مكتمل؟، متابعة؟، تكيفي؟]]؛ النشاط التكيفي يظهر أولًا بشارة «ابدأ هنا» */
/* بطاقة «كيف أعمل؟» مفتوحة أول مرة لكل نشاط، ويتذكّر الجهاز إغلاقها */
const howOpen = ac => {
  try {
    return localStorage.getItem('ana_how_' + (ac && ac.lid)) === '0' ? '' : 'open';
  } catch (e) {
    return 'open';
  }
};
function howSave(el, lid) {
  try {
    localStorage.setItem('ana_how_' + lid, el.open ? '1' : '0');
  } catch (e) {}
}
function journeyHub(title, st, extra) {
  const ac = S.act,
    R = (ac && LES[ac.lid]) || {},
    os = (ac && ac.os) || [],
    oc = (ac && ac.oc) || R.oc || [],
    sc = R.sc || [],
    done = st.filter(x => x[3]).length,
    pct = st.length ? Math.round((done / st.length) * 100) : 0,
    list = [...st].sort((a, b) => (b[5] ? 1 : 0) - (a[5] ? 1 : 0));
  const hi =
    typeof FB_VARY !== 'undefined' && FB_VARY && ac && FBT.hello[ac.lid]
      ? `<div class="say">${charAv()}<p><b class="sname">${CHAR.name}:</b> ${S.A && S.A.ph !== 'done' ? FBT.helloBack : FBT.hello[ac.lid]}</p></div>`
      : '';
  return `<div class="card hub"><div class="row"><h2>${title}</h2><span class="stages"><span class="on">⭐ ${G.st}</span><span>${G.pts} نقطة</span></span>${sbtn()}</div><div class="bar" style="margin:12px 0" role="progressbar" aria-label="تقدّم الرحلة" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%;background:var(--ok)"></i></div>${hi}<div class="two"><div><h3>ما سأتعلمه</h3><ul>${os.map(k => `<li>${oc[k]}</li>`).join('')}</ul></div>${sc.length ? `<div><h3>سأعرف أني نجحت عندما…</h3><ul>${os.map(k => (sc[k] ? `<li>${sc[k]}</li>` : '')).join('')}</ul></div>` : ''}</div>${extra || ''}<details class="note how" ${howOpen(ac)} ontoggle="howSave(this,'${ac ? ac.lid : ''}')"><summary><b>كيف أعمل؟</b></summary><ol class="sm"><li>أبدأ بأسئلة قصيرة تكشف ما أعرفه، بلا تلميحات.</li><li>ثم أتعلّم: إن أخطأتُ أحاول مرة ثانية، ويمكنني طلب تلميح.</li><li>في النهاية أجيب وحدي بلا تلميحات؛ هذه الإجابات تحدد إتقاني.</li><li>النجوم والنقاط للتشجيع فقط: لا تُخصم بالخطأ ولا تدخل في الإتقان.</li></ol></details><div class="grid">${list.map(s => `<div class="card${s[5] ? ' start' : ''}" style="box-shadow:none"><div class="row"><h3>${s[0]}</h3>${s[3] ? '<span class="b ok">مكتمل ✓</span>' : s[5] ? '<span class="b pr">ابدأ هنا</span>' : '<span class="b">اختياري</span>'}</div><p class="mu">${s[1]}</p><button class="btn${s[5] ? '' : ' g'}" onclick="${s[2]}">${s[3] && !s[4] ? 'العب مجددًا' : s[4] ? 'تابع' : 'ابدأ'}</button></div>`).join('')}</div><div class="chips" style="margin-top:12px">${G.bd.map(b => `<span class="b ok">🏅 ${b}</span>`).join('') || '<span class="mu sm">الشارات تظهر هنا عند إكمال المهمات.</span>'}</div>${S.fromT ? `<p><button class="btn g" onclick="backT()">${S.fromS ? 'العودة للوحة الجلسة' : 'العودة لمراجعة المعلم'}</button></p>` : ''}</div>`;
}

/* ───── معاينة المعلم للنشاط كطالب والعودة ───── */
function prev() {
  S.fromS = 0;
  S.sub = null;
  S.tk = null;
  Object.assign(G, { pts: 0, st: 0, bd: [], dn: {} });
  S.act = S.D.act;
  S.A = null;
  S.done = null;
  S.fromT = 1;
  S.role = 'student';
  S.view = 'act';
  toast('معاينة النشاط كما يراه الطالب');
  render();
}
function backT() {
  clearInterval(T);
  S.role = 'teacher';
  S.view = S.fromS && S.ses ? 'live' : 'design';
  render();
}

/* ───── حالة المهمة التفاعلية (S.tk) وأدوات التحقق المشتركة ───── */
/* مهام النشاط التكيفي */
const nrm = s => s.replace(/[\u064B-\u065F\u0640]/g, '').replace(/[أإآ]/g, 'ا');
function TI(q) {
  const k = {
    q,
    key: S.A.id,
    tries: 0,
    first: null,
    last: null,
    fb: null,
    hold: null,
    sel: null,
    msg: '',
    pr: null,
    ord: [],
    as: {},
    sl: null,
    tx: ''
  };
  if (q.mk) {
    k.sc = q.mk();
    k.tray = q.tray ? [...q.tray] : null;
  }
  k.m = q.ty === 'tap' ? 'tap' : 'live';
  if (q.ty === 'build' || q.ty === 'pred') k.run = 0;
  if (q.ty === 'mat') k.pr = {};
  k.disp = rot(q.items ? q.items.map((x, i) => i) : [], q.ty === 'ord' ? 2 : 1);
  TI_INIT.forEach(f => f(k, q));
  return k;
}
/* بعد كل محاولة في مهمة: تحديث لوحة النشاط الصفي ثم تسجيل مسار الاستجابة */
function afterTask() {
  sesSync();
  try {
    respRoute();
  } catch (e) {}
}
function tkend(ok) {
  const r = tkendCore(ok);
  afterTask();
  return r;
}
function tkrun() {
  const r = tkrunCore();
  afterTask();
  return r;
}
function skp() {
  const r = skpCore();
  afterTask();
  return r;
}
function tkendCore(ok) {
  const A = S.A,
    k = S.tk,
    q = k.q,
    fin = A.ph === 'fin';
  if (k.first === null) k.first = ok;
  k.last = ok;
  if (!ok && !fin && q.lv !== 'تشخيص' && k.tries < 1) {
    k.tries++;
    k.fb = {
      t:
        (typeof FB_VARY !== 'undefined' && FB_VARY
          ? fbPick(FBT.retry, A.hist.length) + ' ' + FBT.retryHint
          : 'جرّب مرة أخرى. ' + q.h[1]) +
        (q.ty === 'smat' || q.ty === 'mat'
          ? ' لتغيير زوج اضغط اسمه ثم اختر الرمز الجديد، أو اضغط «أعد ضبط المطابقة» لتبدأ من جديد.'
          : '')
    };
    sfx('again');
    return render(0);
  }
  A.ans = 0;
  k.fb = null;
  if (fin) A.fin[A.id] = k.first;
  else {
    A.hist.push({ id: A.id, lv: q.lv, ok: k.first, h: A.hs, k: qk(q) });
    if (k.last) award('q' + A.id, 5);
  }
  sfx(k.last ? 'ok' : 'again');
  render(0);
}
function tkchk() {
  const k = S.tk,
    q = k.q,
    t = q.ty;
  let ok = 0;
  if (
    (t === 'ord' && k.ord.length < q.items.length) ||
    (t === 'cls' && Object.keys(k.as).length < q.items.length) ||
    (t === 'mat' && Object.keys(k.pr).length < q.items.length) ||
    (t === 'wri' && k.tx.trim().length < 8)
  ) {
    k.fb = { t: 'أكمل إجابتك أولًا.' };
    return render(0);
  }
  if (t === 'tap') {
    const i = k.sel;
    ok = q.tgt === 'f' ? i === faultIdx(k.sc) : typ(k.sc.e[i]) === q.tgt;
  } else if (t === 'ord') ok = k.ord.every((v, j) => v === j);
  else if (t === 'cls') ok = q.items.every((x, i) => k.as[i] === x[1]);
  else if (t === 'mat') ok = q.items.every((x, i) => k.pr[i] === i);
  else if (t === 'wri') {
    const s = nrm(k.tx);
    ok = q.kw.filter(r => r.test(s)).length >= 2;
  }
  tkend(ok);
}
function tkrunCore() {
  const A = S.A,
    k = S.tk,
    r = sim(k.sc),
    ok = (k.pr === 'y') === !!r.lit;
  if (A.ph !== 'fin') {
    k.run = 1;
    k.fb = { t: (ok ? 'توقّعك تطابق مع النتيجة. ' : 'توقّعك لم يتطابق مع النتيجة. ') + WHY[r.why] };
  }
  k.last = ok;
  if (k.first === null) k.first = ok;
  A.ans = 0;
  if (A.ph === 'fin') A.fin[A.id] = ok;
  else {
    A.hist.push({ id: A.id, lv: k.q.lv, ok, h: A.hs, k: qk(k.q) });
    if (ok) award('q' + A.id, 5);
  }
  sfx(ok ? 'ok' : 'again');
  render(0);
}
function skpCore() {
  const A = S.A,
    k = S.tk,
    q = k.q,
    ok = k.pr === q.c;
  k.last = ok;
  if (k.first === null) k.first = ok;
  k.fb = { t: ok ? 'توقّعك تطابق مع ما لاحظته.' : 'توقّعك لم يتطابق مع ما لاحظته.' };
  A.ans = 0;
  A.hist.push({ id: A.id, lv: q.lv, ok, h: A.hs, k: qk(q) });
  if (ok) award('q' + A.id, 5);
  sfx(ok ? 'ok' : 'again');
  render(0);
}
function tkskip() {
  S.tk.tries = 9;
  tkend(false);
}
function tkreset() {
  const o = S.tk,
    k = TI(o.q);
  k.tries = o.tries;
  k.first = o.first;
  S.tk = k;
  render(0);
}
function tko(i) {
  const k = S.tk,
    j = k.ord.indexOf(i);
  j < 0 ? k.ord.push(i) : k.ord.splice(j, 1);
  sfx('pick');
  render(0);
}
function tkcl(i, c) {
  S.tk.as[i] = c;
  sfx('pick');
  render(0);
}
function tkm(s, i) {
  const k = S.tk;
  if (s === 'L') {
    if (k.pr[i] !== undefined) delete k.pr[i];
    k.sl = i;
  } else if (k.sl != null) {
    for (const x in k.pr) if (k.pr[x] === i) delete k.pr[x];
    k.pr[k.sl] = i;
    k.sl = null;
  }
  sfx('pick');
  render(0);
}
function mreset() {
  const k = S.tk;
  if (!k || S.A.ans !== null) return;
  k.pr = {};
  k.sl = null;
  sfx('pick');
  render(0);
}
const ntx = (ac, id, ok) => {
  const hh = S.A && S.A.hist && S.A.hist[S.A.hist.length - 1],
    cur = hh && hh.id === id ? hh : null,
    ind = cur && cur.ind !== undefined ? cur.ind : ok,
    n = nx(ac, id, ind, S.A && S.A.hist),
    pre =
      cur && cur.rc && !cur.ind && id[0] !== 'x'
        ? cur.h
          ? 'أصبتَ بعد تلميح، فنثبّت الفكرة قبل رفع الصعوبة. '
          : 'أصبتَ بعد محاولة ثانية، فنثبّت الفكرة قبل رفع الصعوبة. '
        : '';
  return n === 'F'
    ? pre + 'حان وقت التحقق النهائي.'
    : pre +
        {
          أساسي: 'سنراجع الفكرة بسؤال أبسط.',
          متقدم: 'سننتقل إلى سؤال أعمق.',
          متوسط: 'سننتقل إلى سؤال متوسط.',
          علاجي: 'سنراجع الفكرة نفسها بطريقة أخرى قبل أن ننتقل.',
          تشخيص: 'سننتقل إلى فكرة أخرى.',
          تعميق: 'سؤال تعميق إضافي.',
          إثراء: 'أحسنتَ التقدّم؛ سنجرّب مهمة إثرائية أعمق (تحليل أو تقويم أو تصميم).'
        }[ac.qs[n].lv];
};

/* ───── الواجهات العامة للسؤال ───── */
/* سؤال اختيار من متعدد عام + شاشة البداية + شاشة التحقق النهائي + النتائج */
const mcView = () => {
  const ac = S.act || (S.act = build([0, 1, 2], [])),
    A = S.A;
  if (!A)
    return `<div class="card"><div class="row"><h2>أهلًا بك <span aria-hidden="true">👋</span></h2><span class="b pr">${ic('clock')} 15 دقيقة</span></div><div class="two"><div><h3>${LS}</h3><p>ما سأتعلمه:</p><ul>${ac.os.map(k => `<li>${OC[k]}</li>`).join('')}</ul></div><div><h3>قبل أن تبدأ</h3><ol><li>سؤال واحد في كل شاشة.</li><li>يمكنك طلب تلميح أثناء التعلّم.</li><li>في النهاية تجيب وحدك بلا تلميحات.</li></ol><button class="btn big" onclick="startA()">ابدأ النشاط</button> ${S.fromT ? '<button class="btn g" onclick="backT()">' + (S.fromS ? 'العودة للوحة الجلسة' : 'العودة لمراجعة المعلم') + '</button>' : ''}</div></div></div>`;
  if (A.ph === 'fi')
    return `<div class="card" style="text-align:center;padding:36px"><h2>الآن اختبر نفسك وحدك</h2><p>${arCount(ac.fo.length, AR_Q)} بلا تلميحات ولا إجابات فورية. أجب بما تعلّمته.</p><button class="btn big" onclick="toFinal()">هيا نبدأ</button></div>`;
  if (A.ph === 'done') return results(A);
  const q = ac.qs[A.id],
    fin = A.ph === 'fin',
    done = A.ans !== null,
    ok = done && A.ans === q.c,
    tot = ac.os.length * 3 + ac.ex.length + ac.fo.length,
    pct = Math.min(95, Math.round(((A.hist.length + Object.keys(A.fin).length) / tot) * 100)),
    st = fin ? 2 : q.lv === 'تشخيص' ? 0 : 1,
    al = `رسم لدائرة كهربائية فيها بطارية ومصباح ومفتاح ${q.d[0] ? 'مغلق' : 'مفتوح'}${q.d[1] ? '، وفي السلك الأيمن فراغ' : ''}`;
  let nt = '';
  if (done && !fin) {
    const n = nx(ac, A.id, ok, A.hist);
    nt =
      n === 'F'
        ? 'حان وقت التحقق النهائي.'
        : {
            أساسي: 'سنراجع الفكرة بسؤال أبسط.',
            متقدم: 'سننتقل إلى سؤال أعمق.',
            متوسط: 'سننتقل إلى سؤال متوسط.',
            علاجي: 'سنراجع الفكرة نفسها بطريقة أخرى قبل أن ننتقل.',
            تشخيص: 'سننتقل إلى فكرة أخرى.',
            تعميق: 'سؤال تعميق إضافي.'
          }[ac.qs[n].lv];
  }
  return `<div class="card"><div class="row"><div class="stages">${['تشخيص', 'تعلّم', 'تحقق نهائي'].map((s, i) => `<span class="${i === st ? 'on' : ''}">${s}</span>`).join('')}</div><div class="stages"><span class="ptsb${S.pd ? ' pop' : ''}" id="ptsb" aria-label="رصيدك: ${G.st} نجوم و${G.pts} نقطة">⭐ <b>${G.st}</b> · <b>${G.pts}</b> <span class="ptl">نقطة</span>${S.pd ? `<i class="ptd" id="ptsd" dir="ltr">+${S.pd}</i>` : ''}</span><span id="sv" role="status" aria-live="polite"></span><span>${ic('clock')} <b id="tm">${fmt(A.t)}</b></span></div></div><div class="bar" style="margin:14px 0" role="progressbar" aria-label="تقدّم تقريبي" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%;background:var(--pri)"></i></div><div class="two qs"><div class="dg">${diagram(q.d, al)}</div><div><p class="q">${q.q}</p>${q.o.map((o, i) => `<button class="opt ${done ? (i === q.c && !fin ? 'right' : i === A.ans ? (fin ? 'pick' : 'miss') : '') : ''}" ${done ? 'disabled' : ''} onclick="pick(${i})">${o}</button>`).join('')}${S.g === '78' ? `<label class="f" for="tx">فكّر بصوت مكتوب (اختياري — لا يُقيَّم آليًا)</label><textarea id="tx" rows="2" oninput="S.txt=this.value">${esc(S.txt)}</textarea>` : ''}</div></div>${
    !fin && !done
      ? `<div style="margin-top:12px">${q.h
          .slice(0, A.hs)
          .map(h => `<div class="bub"><b>${ic('bulb')}</b><p>${h}</p></div>`)
          .join(
            ''
          )}<button class="btn g" ${A.hs >= 2 ? 'disabled' : ''} onclick="S.A.hs++;render(0)">${ic('bulb')} ${A.hs ? 'تلميح آخر' : 'أحتاج تلميحًا'} (${A.hs}/2)</button><!--HE--></div>`
      : ''
  }${done && !fin ? `<div class="fb ${ok ? 'ok' : 'wn'}">${ok ? 'صحيح. ' : 'ليس تمامًا. '}${q.e}<br><span class="mu">${nt}</span></div>` : ''}${done && fin ? '<div class="fb ok">تم حفظ إجابتك.</div>' : ''}${done ? `<button class="btn big" onclick="nxt()">${fin && A.fi === ac.fo.length - 1 ? 'تسليم النشاط' : 'التالي'}</button>` : ''}</div>`;
};
/* إطار السؤال المشترك (المراحل، النقاط، الوقت، التقدم، التلميحات، التغذية الراجعة، التالي) */
function tshell(A, ac, q, k, body) {
  return finishQ(tshellHtml(A, ac, q, k, body), A, q, k);
}
function tshellHtml(A, ac, q, k, body) {
  const fin = A.ph === 'fin',
    done = A.ans !== null,
    tot = ac.os.length * 3 + ac.ex.length + ac.fo.length,
    pct = Math.min(95, Math.round(((A.hist.length + Object.keys(A.fin).length) / tot) * 100)),
    st = fin ? 2 : q.lv === 'تشخيص' ? 0 : 1;
  return `<div class="card"><div class="row"><div class="stages">${['تشخيص', 'تعلّم', 'تحقق نهائي'].map((s, i) => `<span class="${i === st ? 'on' : ''}">${s}</span>`).join('')}</div><div class="stages"><span class="ptsb${S.pd ? ' pop' : ''}" id="ptsb" aria-label="رصيدك: ${G.st} نجوم و${G.pts} نقطة">⭐ <b>${G.st}</b> · <b>${G.pts}</b> <span class="ptl">نقطة</span>${S.pd ? `<i class="ptd" id="ptsd" dir="ltr">+${S.pd}</i>` : ''}</span><span id="sv" role="status" aria-live="polite"></span><span>${ic('clock')} <b id="tm">${fmt(A.t)}</b></span></div></div><div class="bar" style="margin:14px 0" role="progressbar" aria-label="تقدّم تقريبي" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%;background:var(--pri)"></i></div>${body}
${
  !fin && !done
    ? `<div style="margin-top:12px">${q.h
        .slice(0, A.hs)
        .map(h => `<div class="bub"><b>${ic('bulb')}</b><p>${h}</p></div>`)
        .join(
          ''
        )}<button class="btn g" ${A.hs >= 2 ? 'disabled' : ''} onclick="S.A.hs++;render(0)">${ic('bulb')} ${A.hs ? 'تلميح آخر' : 'أحتاج تلميحًا'} (${A.hs}/2)</button><!--HE--></div>`
    : ''
}
${!done && k.fb ? `<div class="fb wn" role="status">${k.fb.t}</div>` : ''}
${done && !fin ? `<div class="fb ${k.last ? 'ok' : 'wn'}" role="status">${k.last ? 'صحيح. ' : 'ليس تمامًا. '}${q.e}<br><span class="mu">${ntx(ac, A.id, k.first)}</span></div>` : ''}${done && fin ? '<div class="fb ok">تم حفظ إجابتك.' + (q.ty === 'wpred' ? ' سيراجع المعلم تفسيرك.' : '') + '</div>' : ''}
${done && !fin && q.ty === 'wpred' ? '<div class="note">تفسيرك المكتوب محفوظ وبانتظار مراجعة المعلم.</div>' : ''}
${done ? `<button class="btn big" onclick="nxt()">${fin && A.fi === ac.fo.length - 1 ? 'تسليم النشاط' : 'التالي'}</button>` : ''}</div>`;
}
const head = t =>
  `<div class="row" style="margin-bottom:12px"><button class="btn g" onclick="S.sub=null;render()">→ العودة للرحلة</button><h2 style="margin:0">${t}</h2>${sbtn()}</div>`;
