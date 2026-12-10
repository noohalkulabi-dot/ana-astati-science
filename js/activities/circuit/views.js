/*
 * الدائرة الكهربائية: واجهات الأسئلة والمهام، المختبر، مهندس الدائرة، اكتشف العطل، الرحلة
 */

/* ───── أسئلة المهام (ضغط، توقع، تبديل، إصلاح، تركيب، ترتيب، تصنيف، مطابقة) ───── */
function tq(A, ac, q) {
  return finishQ(tqHtml(A, ac, q), A, q, S.tk);
}
function tqHtml(A, ac, q) {
  const fin = A.ph === 'fin';
  if (!S.tk || S.tk.key !== A.id) S.tk = TI(q);
  const k = S.tk,
    done = A.ans !== null,
    t = q.ty,
    tot = ac.os.length * 3 + ac.ex.length + ac.fo.length,
    pct = Math.min(95, Math.round(((A.hist.length + Object.keys(A.fin).length) / tot) * 100)),
    st = fin ? 2 : q.lv === 'تشخيص' ? 0 : 1,
    dis = done ? 'disabled' : '';
  let Lh = '',
    R = '';
  const tg = (a, b) =>
      `<button class="opt${k.pr === a ? ' pick' : ''}" ${dis} onclick="S.tk.pr='${a}';render(0)">${b}</button>`,
    cb = (f, l, x) => `<button class="btn" ${x || done ? 'disabled' : ''} onclick="${f}">${l}</button>`,
    gb = (f, l) => `<button class="btn g" ${dis} onclick="${f}">${l}</button>`;
  if (k.sc) Lh = board(k, 'مشهد المهمة', t === 'pred' || done ? 0 : 1);
  if (t === 'tap')
    R = `<p class="mu">اضغط على الجزء ثم أكّد اختيارك.</p>${cb('tkchk()', 'تأكيد الاختيار', k.sel == null)}`;
  else if (t === 'pred')
    R = `${tg('y', 'سيضيء المصباح')}${tg('n', 'لن يضيء المصباح')}${cb('tkrun()', fin ? 'أكّد توقعي' : 'شغّل المحاكاة', !k.pr)}`;
  else if (t === 'tog' || t === 'fix')
    R = `<div class="note" aria-live="polite">${k.msg || (sim(k.sc).lit ? 'المصباح مضاء!' : 'المصباح مطفأ. جرّب بنفسك.')}</div>${gb('tkreset()', 'أعد الضبط')} ${gb('tkskip()', 'تخطَّ المهمة')}`;
  else if (t === 'build') {
    const full = k.sc.e.every(e => typ(e));
    R = `<div class="note" aria-live="polite">${k.msg || (full ? 'اكتملت الأجزاء. تأكد من المفتاح ثم شغّل.' : 'ضع الأجزاء في الأماكن الفارغة.')}</div>${cb('tkbrun()', 'شغّل الدائرة', !full)} ${gb('tkreset()', 'أعد الضبط')} ${gb('tkskip()', 'تخطَّ المهمة')}`;
  } else if (t === 'ord')
    R = `<p class="mu">اضغط الخطوات بالترتيب. اضغط خطوة مرة أخرى لإلغائها.</p><div class="ot">${k.disp
      .map(i => {
        const n = k.ord.indexOf(i);
        return `<button class="opt${n > -1 ? ' pick' : ''}" ${dis} onclick="tko(${i})">${n > -1 ? `(${n + 1}) ` : ''}${q.items[i]}</button>`;
      })
      .join('')}</div>${cb('tkchk()', 'تحقق من الترتيب')}`;
  else if (t === 'cls')
    R =
      q.items
        .map(
          (x, i) =>
            `<div class="cl"><b>${x[0]}</b>${q.cats.map((c, j) => `<button class="${k.as[i] === j ? 'on' : ''}" ${dis} onclick="tkcl(${i},${j})">${c}</button>`).join('')}</div>`
        )
        .join('') + cb('tkchk()', 'تحقق');
  else if (t === 'mat')
    R = `<p class="mu">اضغط الجزء ثم وظيفته.</p><div class="mt"><div>${q.items.map((x, i) => `<button class="opt${k.sl === i || k.pr[i] !== undefined ? ' pick' : ''}" ${dis} onclick="tkm('L',${i})">${x[0]}${k.pr[i] !== undefined ? ' ← ' + q.items[k.pr[i]][1] : ''}</button>`).join('')}</div><div>${k.disp.map(j => `<button class="opt" ${done || Object.values(k.pr).includes(j) ? 'disabled' : ''} onclick="tkm('R',${j})">${q.items[j][1]}</button>`).join('')}</div></div>${cb('tkchk()', 'تحقق')} <button class="btn g" ${dis} onclick="mreset()">أعد ضبط المطابقة</button>`;
  else if (t === 'wri')
    R = `<textarea rows="3" aria-label="إجابتك" ${dis} oninput="S.tk.tx=this.value">${esc(k.tx)}</textarea><div class="mu sm">فحص محلي بكلمات مفتاحية؛ ليس ذكاءً اصطناعيًا، ويراجع المعلم الإجابات الحقيقية.</div>${cb('tkchk()', 'تحقق')}`;
  const body = Lh
    ? `<p class="q">${q.q}</p><div class="two qs"><div>${Lh}</div><div>${R}</div></div>`
    : `<div><p class="q">${q.q}</p>${R}</div>`;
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
${done && !fin ? `<div class="fb ${k.last ? 'ok' : 'wn'}" role="status">${k.last ? 'صحيح. ' : 'ليس تمامًا. '}${t === 'pred' && k.fb ? k.fb.t + ' ' : ''}${q.e}<br><span class="mu">${ntx(ac, A.id, k.first)}</span></div>` : ''}${done && fin ? '<div class="fb ok">تم حفظ إجابتك.</div>' : ''}
${done ? `<button class="btn big" onclick="nxt()">${fin && A.fi === ac.fo.length - 1 ? 'تسليم النشاط' : 'التالي'}</button>` : ''}</div>`;
}
/* تشغيل دائرة التركيب، مع تفصيل الأجزاء الناقصة أو الزائدة */
function tkbrun() {
  tkbrunCore();
  const k = S.tk,
    A = S.A;
  if (
    k &&
    k.q &&
    k.q.ty === 'build' &&
    k.msg &&
    A &&
    A.ans === null &&
    A.ph !== 'fin' &&
    /عدّل ثم شغّل مرة أخرى\.$/.test(k.msg)
  ) {
    const p = bparts(k.q, k);
    if (p.length) {
      k.msg = k.msg.replace(/\s*عدّل ثم شغّل مرة أخرى\.$/, '') + ' ' + p.join('؛ ') + '. عدّل ثم شغّل مرة أخرى.';
      render(0);
    }
  }
}
function tkbrunCore() {
  const k = S.tk,
    q = k.q,
    r = sim(k.sc);
  k.run = 1;
  let okc = 1;
  if (q.need) {
    const c = {};
    k.sc.e.forEach(e => {
      const t = typ(e);
      if (t) c[t] = (c[t] || 0) + 1;
    });
    okc =
      Object.keys(q.need).every(t => c[t] === q.need[t]) &&
      Object.keys(c).every(t => t in q.need || t === 'w');
  }
  if (r.lit && okc) tkend(true);
  else {
    k.msg =
      S.A.ph === 'fin'
        ? 'لم يكتمل المخطط بعد.'
        : (r.lit ? 'يضيء المصباح لكن المكوّنات لا تطابق المطلوب. ' : WHY[r.why] + ' ') +
          'عدّل ثم شغّل مرة أخرى.';
    sfx('again');
    render(0);
  }
}

/* ───── أسئلة المطابقة والمقارنة والاستقصاء ───── */
const pm = (pid, k) => {
  const m = PILMAP[pid] || {};
  return m[k] && !Array.isArray(m[k]) ? m[k] : Object.values(m).some(v => Array.isArray(v)) ? m : {};
};
const anyM = (pid, i) => {
  const m = PILMAP[pid] || {};
  return Object.keys(m).some(k => k == i) || Object.values(m).some(v => !Array.isArray(v) && i in v);
};
/* ---- واجهات الدوائر الجديدة: مطابقة الرموز، قراءة المخططات، التجريب ---- */
function csm(s, i) {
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
function csmchk() {
  const k = S.tk,
    q = k.q;
  if (Object.keys(k.pr).length < q.items.length) {
    k.fb = { t: 'أكمل المطابقة أولًا.' };
    return render(0);
  }
  tkend(q.items.every((x, i) => k.pr[i] === i));
}
function cadj(w, d) {
  const k = S.tk;
  const v = k[w] + d;
  if (w === 'cells' && (v < 1 || v > 3)) return;
  if (w === 'lamps' && (v < 1 || v > 2)) return;
  k[w] = v;
  k.mv = 1;
  sfx('pick');
  render(0);
}
function cexcmp() {
  const r = cexcmpCore();
  afterTask();
  return r;
}
function cexcmpCore() {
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
function ctq(A, ac, q) {
  if (!S.tk || S.tk.key !== A.id) S.tk = TI(q);
  const k = S.tk,
    done = A.ans !== null,
    t = q.ty,
    dis = done ? 'disabled' : '';
  k.locked = done;
  let L = '',
    R = '';
  const opts = (arr, key) =>
    arr
      .map(
        (x, i) =>
          `<button class="opt${k[key] === i ? ' pick' : ''}" ${dis} onclick="S.tk.${key}=${i};render(0)">${x}</button>`
      )
      .join('');
  if (t === 'cmc') {
    L = `<div class="cmp">${k.cs.map((s, i) => `<div>${k.cs.length > 1 ? `<b>الدائرة ${'أبج'[i]}</b>` : ''}<div class="dg">${draw(s, { int: 0, alt: 'مخطط دائرة كهربائية' })}</div></div>`).join('')}</div>`;
    R +=
      opts(q.o, 'pr') +
      `<button class="btn" ${k.pr == null || done ? 'disabled' : ''} onclick="tkend(S.tk.pr===S.tk.q.c)">تأكيد</button>`;
  } else if (t === 'smat')
    R += `<p class="mu sm">اضغط الاسم ثم الرمز المناسب.</p><div class="mt"><div>${q.items.map((x, i) => `<button class="opt${k.sl === i || k.pr[i] !== undefined ? ' pick' : ''}" ${dis} onclick="csm('L',${i})">${x[0]}${k.pr[i] !== undefined ? ' ✓' : ''}</button>`).join('')}</div><div>${k.disp.map(j => `<button class="opt" aria-label="رمز" ${done || Object.values(k.pr).includes(j) ? 'disabled' : ''} onclick="csm('R',${j})">${symSvg(q.items[j][1], q.items[j][2])}</button>`).join('')}</div></div><button class="btn" ${dis} onclick="csmchk()">تحقق</button> <button class="btn g" ${dis} onclick="mreset()">أعد ضبط المطابقة</button>`;
  else if (t === 'cexp') {
    const sc = cscene(k.cells, k.lamps, 2);
    L = `<div class="dg">${draw(sc, { int: 0, alt: 'مخطط دائرة كهربائية' })}</div><div class="note" role="status" aria-live="polite">الخلايا: <b>${k.cells}</b> · المصابيح: <b>${k.lamps}</b> · السطوع: <b>${ratioTx(k.cells, k.lamps)}</b></div>`;
    R += k.stage
      ? `<p class="mu">توقعك: ${q.o[k.pr]}</p><p>غيّر الدائرة وراقب سطوع المصابيح.</p><button class="btn g" ${dis} onclick="cadj('cells',1)">أضف خلية</button> <button class="btn g" ${dis} onclick="cadj('cells',-1)">أزل خلية</button> <button class="btn g" ${dis} onclick="cadj('lamps',1)">أضف مصباحًا</button> <button class="btn g" ${dis} onclick="cadj('lamps',-1)">أزل مصباحًا</button><p><button class="btn" ${k.mv && !done ? '' : 'disabled'} onclick="cexcmp()">قارن مع توقعي</button></p>`
      : opts(q.o, 'pr') +
        `<button class="btn" ${k.pr == null ? 'disabled' : ''} onclick="S.tk.stage=1;render(0)">جرّب في المحاكاة</button>`;
  }
  return tshell(
    A,
    ac,
    q,
    k,
    `<p class="q">${q.q}</p><div class="two qs"><div>${L}</div><div>${R}</div></div>`
  );
}
TI_INIT.push((k, q) => {
  if (q.cs) k.cs = q.cs.map(f => f());
  if (q.ty === 'smat') k.pr = {};
  if (q.ty === 'cexp') {
    k.cells = q.cells;
    k.lamps = q.lamps;
    k.stage = 0;
    k.mv = 0;
  }
  if (q.ty === 'shrec') {
    k.rows = [];
    k.pr2 = null;
  }
  if (q.ty === 'wcls') k.as = {};
});

/* ───── المختبر ───── */
/* المختبر */
const LABS = [
  ['دائرة مغلقة', () => mkS(1, 0, { on: 1 })],
  ['مفتاح مفتوح', () => mkS(2, 1, { on: 0 })],
  ['سلك مفصول', () => mkS(3, 2, { cut: 1 })],
  ['ينقصها بطارية', () => mkS(0, 3, { miss: 'b' })],
  ['خطأ في التوصيل', () => mkS(1, 1, { mis: 1 })]
];
function labInit(n) {
  S.lab = {
    n,
    k: { sc: LABS[n][1](), m: 'live', lab: 1, tray: n === 3 ? ['b'] : [], hold: null, sel: null, msg: '' },
    pr: null,
    res: null,
    help: S.lab ? S.lab.help : 0
  };
}
function labRun() {
  const L = S.lab,
    r = sim(L.k.sc),
    ok = (L.pr === 'y') === !!r.lit;
  L.res = { ok, t: (ok ? 'توقّعك تطابق مع النتيجة. ' : 'لم يتطابق توقعك مع النتيجة. ') + WHY[r.why] };
  if (ok) award('lab', 10, 'مستكشف');
  sfx(ok ? 'ok' : 'again');
  render(0);
}
SUB.lab = () => {
  if (!S.lab) labInit(0);
  const L = S.lab,
    k = L.k,
    r = sim(k.sc);
  return (
    head('المختبر: جرّب بنفسك') +
    `<div class="card"><div class="chips" role="group" aria-label="اختر موقفًا">${LABS.map((x, i) => `<button class="${L.n === i ? 'on' : ''}" onclick="labInit(${i});render(0)">${x[0]}</button>`).join('')}</div><div class="two" style="margin-top:12px"><div>${board(k, 'مختبر الدائرة')}<div class="note" role="status" aria-live="polite">${r.lit ? 'المصباح مضاء ✓ — ' + WHY.ok : 'المصباح مطفأ — ' + WHY[r.why]}${k.msg ? '<br>' + k.msg : ''}</div></div><div><h3>توقّع ثم شغّل</h3><p class="mu">ماذا سيحدث للمصباح كما هي الدائرة الآن؟</p><button class="opt${L.pr === 'y' ? ' pick' : ''}" onclick="S.lab.pr='y';render(0)">سيضيء</button><button class="opt${L.pr === 'n' ? ' pick' : ''}" onclick="S.lab.pr='n';render(0)">لن يضيء</button><button class="btn" title="يقارن توقعك بنتيجة المحاكاة" ${L.pr ? '' : 'disabled'} onclick="labRun()">شغّل وقارن</button>${L.res ? `<div class="fb ${L.res.ok ? 'ok' : 'wn'}" role="status">${L.res.t}</div>` : ''}<p><button class="btn g" title="يعيد الدائرة إلى حالتها الأولى" onclick="labInit(S.lab.n);render(0)">إعادة الضبط</button> <button class="btn g" onclick="S.lab.help^=1;render(0)">كيف أستخدم التجربة؟</button></p>${L.help ? '<div class="note"><b>فقاعات الإرشاد</b><br>• اضغط المفتاح لفتحه أو إغلاقه.<br>• اضغط السلك لفصله أو لوصله.<br>• السلك ذو الطرف البرتقالي: اضغطه ثم اضغط موضع التوصيل.<br>• المكان الفارغ: اضغط الجزء من الأسفل ثم المكان.<br>• اختر توقعك أولًا ثم «شغّل وقارن».</div>' : ''}</div></div></div>`
  );
};

/* ───── مهندس الدائرة ───── */
/* مهندس الدائرة */
const ENG = [
  { t: 'ركّب دائرة من الصفر', m: () => ({ sc: mkB(0), tray: ['b', 'b2', 'l', 'l', 's', 's', 'w'] }) },
  {
    t: 'أكمل دائرة بدأ غيرك تركيبها',
    m: () => ({ sc: mkB(3, { 0: 'b', 2: 'l' }), tray: ['s', 'w', 's', 'l', 'b'] })
  },
  {
    t: 'أصلح دائرة ينقصها جزء',
    m: () => ({ sc: mkS(2, 1, { on: 0, miss: 'b' }), tray: ['b', 'b2', 'l', 's'] })
  }
];
function engInit(i) {
  S.eng = {
    i,
    k: Object.assign(ENG[i].m(), { m: 'live', run: 0, hold: null, sel: null, msg: '' }),
    res: null
  };
}
function engRun() {
  const E = S.eng,
    k = E.k,
    r = sim(k.sc);
  k.run = 1;
  if (r.lit) {
    E.res = { ok: 1, t: 'أضاء المصباح. ' + WHY.ok };
    award('e' + E.i, 10, E.i === 2 ? 'مهندس الدائرة' : 0);
  } else {
    E.res = { ok: 0, t: 'لم يضئ بعد: ' + WHY[r.why] + ' عدّل ثم شغّل ثانية؛ لا تُخصم نقاط.' };
    sfx('again');
  }
  render(0);
}
SUB.eng = () => {
  if (!S.eng) engInit(0);
  const E = S.eng,
    k = E.k,
    full = k.sc.e.every(e => typ(e));
  return (
    head('مهندس الدائرة') +
    `<div class="card"><div class="row"><h3>التحدي ${E.i + 1} من 3: ${ENG[E.i].t}</h3><span class="stages">${ENG.map((x, i) => `<span class="${i === E.i ? 'on' : ''}">${G.dn['e' + i] ? '✓' : i + 1}</span>`).join('')}</span></div><div class="two"><div>${board(k, 'لوحة تركيب الدائرة')}</div><div><p>اجعل المصباح يضيء: ضع كل جزء في مكانه، وتأكد أن المفتاح مغلق، ثم شغّل.</p>${E.res ? `<div class="fb ${E.res.ok ? 'ok' : 'wn'}" role="status">${E.res.t}</div>` : ''}<button class="btn" ${full ? '' : 'disabled'} onclick="engRun()">شغّل الدائرة</button> <button class="btn g" onclick="engInit(S.eng.i);render(0)">أعد الضبط</button>${E.res && E.res.ok ? `<p>${E.i < 2 ? `<button class="btn big" onclick="engInit(${E.i + 1});render()">التحدي التالي</button>` : '<button class="btn big" onclick="S.sub=null;render()">العودة للرحلة</button>'}</p>` : ''}</div></div></div>`
  );
};

/* ───── اكتشف العطل ───── */
/* اكتشف العطل */
const KINDS = ['sw', 'cut', 'miss', 'mis'];
function fltInit(r, s) {
  const kd = KINDS[(s + r) % 4],
    g = (s + r * 2 + 1) % 4,
    rt = (s * 3 + r + 1) % 4,
    sc =
      kd === 'sw'
        ? mkS(g, rt, { on: 0 })
        : kd === 'cut'
          ? mkS(g, rt, { cut: 1 })
          : kd === 'miss'
            ? mkS(g, rt, { miss: ['s', 'w', 's'][r % 3] })
            : mkS(g, rt, { mis: 1 });
  S.flt = {
    r,
    seed: s,
    ph: 'find',
    k: {
      sc,
      m: 'tap',
      tray: kd === 'miss' ? [sc.e.find(x => x.t === 'x').need] : null,
      hold: null,
      sel: null,
      msg: ''
    }
  };
}
function fFind(i) {
  const F = S.flt,
    k = F.k;
  if (i === faultIdx(k.sc)) {
    F.ph = 'fix';
    k.m = 'live';
    k.sel = null;
    k.msg = 'أصبت! الآن أصلح العطل حتى يضيء المصباح.';
    sfx('ok');
  } else {
    k.sel = i;
    k.msg = 'هذا الجزء سليم. تتبّع المسار: أين ينقطع التيار؟';
    sfx('again');
  }
  render(0);
}
function fnext() {
  const F = S.flt;
  F.r < 2 ? fltInit(F.r + 1, F.seed) : fltInit(0, F.seed + 1);
  render();
}
SUB.flt = () => {
  if (!S.flt) fltInit(0, 0);
  const F = S.flt,
    k = F.k;
  return (
    head('اكتشف العطل') +
    `<div class="card"><div class="row"><h3>الجولة ${F.r + 1} من 3</h3><span class="stages">${[0, 1, 2].map(i => `<span class="${i === F.r ? 'on' : ''}">${G.dn['f' + i] ? '✓' : i + 1}</span>`).join('')}</span></div><div class="two"><div>${board(k, 'دائرة بها عطل', F.ph === 'won' ? 0 : 1)}</div><div><p>${F.ph === 'find' ? 'المصباح لا يضيء. اضغط على الجزء الذي فيه العطل.' : F.ph === 'fix' ? 'حدّدتَ العطل. أصلحه حتى يضيء المصباح.' : 'أصلحتَ العطل وأضاء المصباح.'}</p>${k.msg && F.ph !== 'won' ? `<div class="note" role="status">${k.msg}</div>` : ''}${F.ph === 'won' ? `<div class="fb ok" role="status">عاد المسار مغلقًا.<br><button class="btn big" onclick="fnext()">${F.r < 2 ? 'الجولة التالية' : 'جولة جديدة بأعطال مختلفة'}</button></div>` : ''}<button class="btn g" onclick="fltInit(${F.r},${F.seed});render(0)">أعد الجولة</button></div></div></div>`
  );
};

/* ───── الرحلة وواجهة الطالب ───── */
/* الرحلة */
function hub() {
  const dn = G.dn,
    A = S.A,
    on = A && A.ph !== 'done';
  return journeyHub('رحلة الدائرة الكهربائية', [
    ['النشاط التكيفي', 'أسئلة ومهام تتغير بحسب إجاباتك', on ? "go('act')" : 'startA()', dn.ad, on, 1],
    ['المختبر', 'جرّب المفتاح والأسلاك وتوقّع النتيجة', "S.sub='lab';S.lab=null;render()", dn.lab],
    ['مهندس الدائرة', 'ركّب دائرة تعمل من أجزاء تسحبها', "S.sub='eng';S.eng=null;render()", dn.e0 && dn.e1 && dn.e2],
    ['اكتشف العطل', 'حدّد العطل وأصلحه', "S.sub='flt';S.flt=null;render()", dn.f0 && dn.f1 && dn.f2]
  ]);
}
/* أسئلة المطابقة والمقارنة والاستقصاء لها واجهتها؛ وبقية الدائرة تعرضها الواجهة العامة */
STUDENT_VIEW.circ = (ac, A) => {
  if (!A || S.sub || (A.ph !== 'learn' && A.ph !== 'fin')) return null;
  const q = ac.qs[A.id];
  if (!['smat', 'cmc', 'cexp'].includes(q.ty)) return null;
  return (
    `<div style="text-align:end;margin-bottom:8px">${sbtn()}</div>` +
    ctq(A, ac, q) +
    (S.rw ? `<div class="rw" id="rw" role="status">⭐ ${S.rw} ⭐</div>` : '')
  );
};
