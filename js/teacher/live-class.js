/*
 * النشاط الصفي المباشر: طلبة محاكَون، لوحة المعلم أثناء الحصة، المفاهيم الخاطئة، الدعم
 */
const ar = n => String(n).replace(/\d/g, d => '٠١٢٣٤٥٦٧٨٩'[d]);
function rng(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}
const qlab = q => q.tn || (q.q.length > 30 ? q.q.slice(0, 30) + '…' : q.q);
function misText(ac, q, pk) {
  const t = q.ty;
  if (t === 'pred') {
    const r = sim(q.mk());
    return r.lit
      ? 'توقعوا أن المصباح لن يضيء رغم اكتمال المسار'
      : 'اعتقدوا أن المصباح يضيء رغم ' +
          ({
            sw: 'أن المفتاح مفتوح',
            cut: 'أن السلك مفصول',
            empty: 'وجود مكان فارغ',
            nobat: 'غياب البطارية',
            mis: 'طرف سلك غير موصول'
          }[r.why] || 'وجود قطع في الدائرة');
  }
  if (
    pk !== undefined &&
    pk !== null &&
    pk !== q.c &&
    (!t || ['mc', 'smc', 'sprd', 'shadv', 'wmc', 'wmc2', 'wpred', 'cmc', 'cexp'].includes(t)) &&
    q.o[pk] !== undefined
  )
    return 'اختاروا «' + q.o[pk] + '»';
  return (MISM[ac.lid] || {})[q.id] || 'لم يصلوا إلى الإجابة الصحيحة من أول مرة';
}
const SIMS = [
  [0, 1, 0.9],
  [0, 1, 0.8],
  [1, 2, 0.55],
  [2, 1, 0.7],
  [3, 2, 0.4],
  [5, 3, 0.85],
  [12, 1, 0.6],
  [20, 2, 0.5]
];
const simInit = seed =>
  SIMS.map((p, i) => ({
    n: 'طالب ' + ar(i + 1),
    s0: p[0],
    pace: p[1],
    p: p[2],
    rnd: rng(seed * 31 + i * 17 + 7),
    A: null,
    fpk: {}
  }));
/* خطوة محاكاة لطالب افتراضي؛ وفي الشبكات الغذائية تُسجَّل تفسيراته المكتوبة بانتظار المراجعة */
function simStep(x, s) {
  const h0 = x.A ? x.A.hist.length : 0,
    f0 = x.A ? Object.keys(x.A.fin).length : 0;
  simStepCore(x, s);
  const A = x.A;
  if (!A) return;
  let id = null;
  if (A.hist.length > h0) id = A.hist[A.hist.length - 1].id;
  else if (Object.keys(A.fin).length > f0) id = Object.keys(A.fin).slice(-1)[0];
  const q = id && s.ac.qs[id];
  if (q && q.ty === 'wpred') {
    (A.pend = A.pend || {})[id] = {
      tx: [
        'لأن الكائن يعتمد على الآخر في غذائه فإذا قلّ قلّ غذاؤه.',
        'لأن الرابط في الشبكة يبيّن أنه يأكل الكائن الذي قلّ عدده.',
        'سيقل عدده لأن الطاقة تصله من الكائن المنخفض.'
      ][x.n.length % 3],
      evt: ''
    };
  }
}
function simStepCore(x, s) {
  const ac = s.ac,
    t = s.t;
  if (t < x.s0) return;
  if (!x.A) {
    x.A = { ph: 'learn', id: 'g' + ac.os[0], hist: [], fin: {}, hs: 0, fi: 0 };
    s.ev.push({ t, n: x.n, sim: 1, tx: 'بدأ النشاط' });
    return;
  }
  const A = x.A;
  if (A.ph === 'done' || (t - x.s0) % x.pace) return;
  const q = ac.qs[A.id],
    lv = { تشخيص: 1, أساسي: 1, متوسط: 0.9, متقدم: 0.7, تعميق: 0.85, نهائي: 0.85 }[q.lv] || 1,
    ch = !q.ty || q.ty === 'mc' || q.ty === 'pred' || q.ty === 'sprd',
    ok = x.rnd() < x.p * lv * (ch ? 0.8 : 1);
  let pk;
  if (!ok) {
    const bad = [0, 1, 2].filter(i => i !== q.c);
    pk = q.ty === 'pred' ? (sim(q.mk()).lit ? 'n' : 'y') : x.rnd() < 0.7 ? bad[0] : bad[1];
  }
  const hs = A.ph === 'learn' && x.rnd() < 0.3 ? 1 : 0,
    fn = A.ph === 'learn';
  if (fn) {
    A.hist.push({ id: A.id, lv: q.lv, ok, h: hs, k: qk(q), i: pk });
    const n = nx(ac, A.id, ok, A.hist);
    if (n === 'F') {
      A.ph = 'fin';
      A.fi = 0;
      A.id = ac.fo[0];
    } else A.id = n;
  } else {
    A.fin[A.id] = ok;
    x.fpk[A.id] = pk;
    A.fi++;
    if (A.fi >= ac.fo.length) {
      A.ph = 'done';
    } else A.id = ac.fo[A.fi];
  }
  s.ev.push({
    t,
    n: x.n,
    sim: 1,
    tx: (ok ? 'أجاب بنجاح' : 'أخطأ') + ' في «' + qlab(q) + '»' + (fn ? '' : ' (تحقق نهائي)')
  });
  if (A.ph === 'done') s.ev.push({ t, n: x.n, sim: 1, tx: 'أكمل النشاط' });
}
function sesTick() {
  const s = S.ses;
  if (!s) return;
  s.t++;
  s.sims.forEach(x => simStep(x, s));
  if (s.sims.every(x => x.A && x.A.ph === 'done')) s.auto = 0;
}
function sesSync() {
  const s = S.ses,
    A = S.A;
  if (!s || !A || S.act !== s.ac) return;
  const r = s.real,
    ac = s.ac,
    tk = S.tk && S.tk.q ? S.tk : null;
  while (r.nh < A.hist.length) {
    const h = A.hist[r.nh++],
      q = ac.qs[h.id];
    if (h.i === undefined && tk && tk.q.id === h.id && tk.pr != null) h.i = tk.pr;
    s.ev.push({
      t: s.t,
      n: 'طالب المعاينة',
      sim: 0,
      tx: (h.ok ? 'أجاب بنجاح من أول مرة' : 'أخطأ في المحاولة الأولى') + ' في «' + qlab(q) + '»'
    });
  }
  const fk = Object.keys(A.fin);
  while (r.nf < fk.length) {
    const id = fk[r.nf++],
      q = ac.qs[id];
    if (tk && tk.q.id === id && tk.pr != null) s.fpk[id] = tk.pr;
    s.ev.push({ t: s.t, n: 'طالب المعاينة', sim: 0, tx: 'أجاب في «' + qlab(q) + '» (تحقق نهائي)' });
  }
  if (A.ph === 'done' && !r.done) {
    r.done = 1;
    s.ev.push({ t: s.t, n: 'طالب المعاينة', sim: 0, tx: 'أكمل النشاط' });
  }
}
/* يُستدعى عند بدء الطالب نشاطًا: إن كان نشاط الجلسة الصفية فابدأ تسجيل معاينة المعلم */
function sesOnStart() {
  const s = S.ses;
  if (s && S.act === s.ac) {
    s.real = { nh: 0, nf: 0 };
    s.fpk = {};
    s.ev.push({ t: s.t, n: 'طالب المعاينة', sim: 0, tx: 'بدأ النشاط' });
  }
}
function recs() {
  const s = S.ses,
    R = S.A && S.act === s.ac ? S.A : null;
  return [{ n: 'طالب المعاينة', sim: 0, A: R, fpk: s.fpk }].concat(
    s.sims.map(x => ({ n: x.n, sim: 1, A: x.A, fpk: x.fpk }))
  );
}
const stageOf = A =>
  !A ? 'لم يبدأ' : A.ph === 'done' ? 'أكمل' : A.ph === 'fin' || A.ph === 'fi' ? 'تحقق نهائي' : 'تعلّم';
function msOf(A, ac) {
  return ac.os.map(k => msK(A, ac, k));
}
function supRows() {
  const s = S.ses,
    ac = s.ac,
    m = {},
    tot = {},
    cnt = (id, ok, pk) => {
      tot[id] = (tot[id] || 0) + 1;
      if (!ok) {
        const tx = misText(ac, ac.qs[id], pk),
          key = id + '|' + tx;
        m[key] = m[key] || { id, tx, n: 0 };
        m[key].n++;
      }
    };
  recs().forEach(r => {
    if (!r.A) return;
    r.A.hist.forEach(h => cnt(h.id, h.ok, h.i));
    Object.keys(r.A.fin).forEach(id => cnt(id, r.A.fin[id], r.fpk[id]));
  });
  return Object.values(m)
    .sort((a, b) => b.n - a.n || a.id.localeCompare(b.id))
    .slice(0, 3)
    .map(x => ({ ...x, tot: tot[x.id] }));
}
function sesStart() {
  const F = S.sf;
  if (!F.a || F.c == null) {
    F.err = 'اختر النشاط والشعبة أولًا.';
    return render(0);
  }
  F.err = '';
  F.ld = 1;
  render(0);
  setTimeout(() => {
    const ac =
        F.a === 'mine' ? S.D.act : build(F.a === 'circ' ? [0, 1, 2] : F.a === 'web' ? [0, 1] : [0], [], F.a),
      seed = F.c + (F.a === 'circ' ? 1 : 2),
      s = {
        ac,
        cls: CLS[F.c],
        sims: simInit(seed),
        ev: [],
        t: 0,
        auto: 1,
        fpk: {},
        real: { nh: 0, nf: 0 },
        open: null
      };
    if (S.ses) clearInterval(S.ses.tm);
    S.ses = s;
    const n = Math.max(5, Math.round(order(ac).length * 1.1));
    for (let i = 0; i < n; i++) sesTick();
    s.auto = s.sims.every(x => x.A && x.A.ph === 'done') ? 0 : 1;
    s.tm = setInterval(() => {
      if (S.ses !== s || !s.auto) return;
      sesTick();
      if (S.role === 'teacher' && S.view === 'live') render(0);
    }, 3500);
    F.ld = 0;
    S.view = 'live';
    toast('بدأت الجلسة (محاكاة محلية)');
    render();
  }, 700);
}
function sesPreview() {
  const s = S.ses;
  clearInterval(T);
  S.sub = null;
  S.fromT = 1;
  S.fromS = 1;
  if (!(S.A && S.act === s.ac)) {
    S.tk = null;
    Object.assign(G, { pts: 0, st: 0, bd: [], dn: {} });
    S.act = s.ac;
    S.A = null;
    S.done = null;
  }
  S.role = 'student';
  S.view = 'home';
  toast('معاينة النشاط الصفي كطالب');
  render();
}
function sesEnd() {
  const s = S.ses;
  if (s) clearInterval(s.tm);
  S.ses = null;
  S.sf = null;
  toast('انتهت الجلسة');
  go('home');
}
function sesOpen(i) {
  S.ses.open = supRows()[i];
  render(0);
}
function sesSetup() {
  const F = S.sf || (S.sf = { a: null, c: null, err: '', ld: 0 }),
    acts = [
      ['circ', 'رموز الدائرة الكهربائية وتغيير مكوناتها', 'الصف 6'],
      ['shad', SHL, 'الصف 5'],
      ['web', FWL, 'الصف 7'],
      ['atom', 'إعادة ترتيب الذرات', 'الصف 8']
    ];
  if (S.D && S.D.act && S.D.ap === 2)
    acts.push(['mine', 'نشاطك المعتمد: ' + LES[S.D.act.lid].n, 'من المصمم']);
  const g = { circ: 6, shad: 5, web: 7, atom: 8 }[F.a];
  return `<div class="card"><div class="row"><h2>ابدأ النشاط الصفي</h2>${PB}</div><p class="mu">اختر النشاط والشعبة. تبدأ جلسة محاكاة محلية: بقية الطلبة بيانات محاكاة، وطالب المعاينة يعمل فعليًا داخل النموذج.</p><label class="f">النشاط</label>${acts.map(a => `<label class="ck"><input type="radio" name="sa" ${F.a === a[0] ? 'checked' : ''} onchange="S.sf.a='${a[0]}';S.sf.err='';render(0)"><span><b>${a[1]}</b> <span class="b">${a[2]}</span></span></label>`).join('')}<label class="f">الشعبة</label><div class="chips">${CLS.map((c, i) => `<button class="${F.c === i ? 'on' : ''}" onclick="S.sf.c=${i};S.sf.err='';render(0)">الشعبة ${c[0]}</button>`).join('')}</div>${g && F.c != null && +CLS[F.c][0][0] !== g ? `<div class="note">الشعبة ${CLS[F.c][0]} من الصف ${CLS[F.c][0][0]} والنشاط مُعدّ للصف ${g}؛ يمكنك المتابعة للتجربة.</div>` : ''}${F.err ? `<div class="err" role="alert">${F.err}</div>` : ''}<p><button class="btn big" ${F.ld ? 'disabled' : ''} onclick="sesStart()">${F.ld ? '<span class="spin"></span>جارٍ بدء الجلسة…' : 'ابدأ الجلسة'}</button></p></div>`;
}
const MSL = ['متقن', 'قيد التقدم', 'يحتاج دعمًا', 'أدلة غير كافية'];
const liveView = () => {
  if (!S.ses) return sesSetup();
  sesSync();
  const s = S.ses,
    ac = s.ac,
    C = LES[ac.lid],
    R = recs(),
    stg = R.map(r => stageOf(r.A)),
    n0 = stg.filter(x => x === 'لم يبدأ').length,
    n2 = stg.filter(x => x === 'أكمل').length,
    n1 = R.length - n0 - n2,
    sup = supRows(),
    op = s.open,
    H = [];
  R.forEach(r => r.A && H.push(...r.A.hist));
  const hc = H.filter(h => h.ok).length,
    hh = H.reduce((a, h) => a + h.h, 0),
    sb = R.filter(r => r.A && r.A.hist.some(h => h.lv === 'أساسي')).length,
    sa = R.filter(r => r.A && r.A.hist.some(h => h.lv === 'متقدم')).length,
    bx = (n, l, c) =>
      `<div class="card" style="box-shadow:none;text-align:center"><div style="font-size:2rem;font-weight:700">${ar(n)}</div><span class="b ${c}">${l}</span></div>`,
    tg = r =>
      r.sim ? '<span class="b">بيانات محاكاة</span>' : '<span class="b ok">بيانات فعلية (المعاينة)</span>';
  const q0 = op && ac.qs[op.id];
  return `<div class="card"><div class="row"><div><h2 style="margin:0">${C.n}</h2><span class="mu">الشعبة ${s.cls[0]} · عينة من ${ar(R.length)} طلبة · الجلسة ${s.auto ? 'تتقدّم تلقائيًا' : 'متوقفة مؤقتًا'}</span></div><div class="tools"><button class="btn" onclick="sesPreview()">معاينة كطالب</button><button class="btn g" onclick="sesTick();render(0)">تقدّم المحاكاة</button><button class="btn g" aria-pressed="${!!s.auto}" onclick="S.ses.auto^=1;render(0)">${s.auto ? 'إيقاف التقدم' : 'استئناف التقدم'}</button><button class="btn g" onclick="sesEnd()">إنهاء الجلسة</button></div></div><div class="mu sm" style="margin-top:6px">${PB}</div></div>
<div class="grid" style="margin:14px 0">${bx(n0, 'لم يبدؤوا', '')}${bx(n1, 'يعملون على النشاط', 'pr')}${bx(n2, 'أكملوا', 'ok')}</div>
<div class="card"><h2>أين يحتاج الطلبة إلى دعم؟</h2>${sup.length ? sup.map((x, i) => `<div class="row" style="padding:8px 0;border-bottom:1px solid var(--ln)"><span>${ar(x.n)} من ${ar(x.tot)} ${x.tot === 1 ? 'طالب' : 'طلبة'} ${x.tx}</span><button class="btn g" onclick="sesOpen(${i})">فتح السؤال والتغذية الراجعة</button></div>`).join('') : '<p class="mu">لا توجد أخطاء متكررة بعد.</p>'}</div>
${op ? `<div class="card" style="margin-top:14px"><div class="row"><h3>${qlab(q0)} <span class="b pr">${q0.lv}</span></h3><button class="btn g" onclick="S.ses.open=null;render(0)">إغلاق</button></div><p><b>السؤال:</b> ${q0.q}</p><p><b>الإجابة الصحيحة:</b> <span style="color:var(--ok)">✓ ${q0.o[q0.c]}</span></p><p><b>الاستجابة المتكررة:</b> ${op.tx}</p><p><b>التغذية الراجعة للطالب:</b> ${q0.e ? q0.e : 'لا توجد؛ هذا سؤال تحقق نهائي بلا تغذية فورية.'}</p><p class="sm"><b>التلميحات:</b> ${q0.h && q0.h.length ? q0.h.map((h, j) => j + 1 + '. ' + h).join(' · ') : 'لا توجد'}</p></div>` : ''}
<div class="two" style="margin-top:14px"><div class="card"><h2>الأداء أثناء التعلم</h2><p class="mu sm">نتيجة تكوينية منفصلة عن الإتقان النهائي.</p><p>إجابات صحيحة من أول مرة: <b>${ar(hc)}</b> من <b>${ar(H.length)}</b>${H.length ? ' (' + ar(Math.round((hc / H.length) * 100)) + '٪)' : ''}<br>تلميحات مستخدمة: <b>${ar(hh)}</b><br>وصلوا إلى مستوى أساسي: <b>${ar(sb)}</b> · وصلوا إلى مستوى متقدم: <b>${ar(sa)}</b></p></div>
<div class="card"><h2>الإتقان النهائي</h2><p class="mu sm">يعتمد على أسئلة التحقق المستقلة فقط.</p>${ac.os.map((k, j) => `<p style="margin:8px 0"><b class="sm">${C.ocs[k]}</b><br>${MSL.map(m => `<span class="b ${ST[m][0]}">${m}: ${ar(R.filter(r => msOf(r.A, ac)[j] === m).length)}</span>`).join(' ')}</p>`).join('')}</div></div>
<div class="card" style="margin-top:14px"><h2>متابعة الطلبة</h2><div class="sc"><table><tr><th>الطالب</th><th>المرحلة الحالية</th><th>المهمة وعبارة «أنا أستطيع»</th><th>الأداء أثناء التعلم</th><th>الإتقان النهائي</th></tr>${R.map(
    (r, i) => {
      const A = r.A,
        cur = A && A.ph !== 'done' ? ac.qs[A.ph === 'fi' ? ac.fo[0] : A.id] : null,
        hs = A ? A.hist : [],
        ms = msOf(A, ac);
      return `<tr><td>${r.n}<br>${tg(r)}</td><td><span class="b ${stg[i] === 'أكمل' ? 'ok' : stg[i] === 'لم يبدأ' ? '' : 'pr'}">${stg[i]}</span>${cur ? `<br><span class="sm mu">${cur.lv}</span>` : ''}</td><td class="sm">${cur ? `${qlab(cur)}<br><span class="mu">${ac.oc[qk(cur)]}</span>` : '—'}</td><td class="sm">${hs.length ? `${ar(hs.filter(h => h.ok).length)} من ${ar(hs.length)} من أول مرة · تلميحات ${ar(hs.reduce((a, h) => a + h.h, 0))}` : '—'}</td><td>${ms.map(m => `<span class="b ${ST[m][0]}">${m}</span>`).join(' ')}</td></tr>`;
    }
  ).join('')}</table></div></div>
<div class="card" style="margin-top:14px"><h2>آخر الأحداث</h2>${
    s.ev
      .slice(-8)
      .reverse()
      .map(
        e =>
          `<div class="sm" style="padding:4px 0">${e.n} ${e.sim ? '<span class="b">بيانات محاكاة</span>' : '<span class="b ok">فعلي</span>'} — ${e.tx}</div>`
      )
      .join('') || '<p class="mu">لا أحداث بعد.</p>'
  }<p class="mu sm">نقاط اللعب تظهر للطالب فقط كمكافآت، ولا تدخل في هذه اللوحة.</p></div>`;
};
V.teacher.live = () => {
  let h = liveView();
  if (S.ses && S.ses.ac.lid === 'web')
    h += pendCard(pendEntries(recs(), S.ses.ac), 'إجابات تفسيرية بانتظار المراجعة');
  return S.ses && S.ses.ac ? h + shareCard(S.ses.ac) : h;
};
NAV.teacher.splice(3, 0, ['bolt', 'النشاط الصفي', 'live']);
