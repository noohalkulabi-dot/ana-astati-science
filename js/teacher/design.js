/*
 * مصمم النشاط للمعلم: اختيار الدرس والعبارات، التصاميم المقترحة، المراجعة والاعتماد، المسودات لكل درس
 */
const lid_ = () => {
  const D = S.D;
  return D && D.key && typeof pilotOf === 'function' ? pilotOf(D.g, D.s, D.key) : null;
};

/* ───── حالة المصمم والأزرار ───── */
function dset(k, v) {
  const D = S.D;
  D[k] = v;
  D.err = '';
  if ('gsl'.includes(k)) {
    if (k !== 'l') D.l = '';
    D.o = [];
    D.el = [];
    D.gen = 0;
    D.act = null;
    D.ap = 0;
  }
  render(0);
}
function dstep(n) {
  S.D.step = n;
  S.D.err = '';
  render();
}
function tog(k, v) {
  const a = S.D[k],
    i = a.indexOf(v);
  i < 0 ? a.push(v) : a.splice(i, 1);
  a.sort();
  S.D.err = '';
  if (k === 'o') {
    const C = LES[lid_()];
    if (C) S.D.el = S.D.el.filter(x => S.D.o.includes(C.bk[x].k));
  }
  render(0);
}
function dgen() {
  S.D.gen = 1;
  render(0);
  setTimeout(() => {
    S.D.gen = 2;
    render(0);
  }, 900);
}
function useD(i) {
  S.D.el = [...DS[i][2]];
  S.D.err = '';
  render(0);
}
function dappr() {
  S.D.ap = 1;
  render(0);
  setTimeout(() => {
    S.D.ap = 2;
    toast('اعتُمد النشاط داخل النموذج فقط');
    render(0);
  }, 800);
}
function dmake() {
  const D = S.D,
    C = LES[lid_(D.l)];
  if (!D.el.length) {
    D.err = 'اختر تصميمًا أو عنصرًا واحدًا على الأقل قبل إنشاء النشاط.';
    return render(0);
  }
  if (!D.el.every(x => D.o.includes(C.bk[x].k))) {
    D.err = 'العناصر المختارة لا تخص عبارات التعلم التي اخترتها. غيّر العناصر أو ارجع لاختيار عبارة أخرى.';
    return render(0);
  }
  D.err = '';
  D.mk = 1;
  render(0);
  setTimeout(() => {
    D.act = build(D.o, D.el, lid_(D.l));
    D.mk = 0;
    D.ap = 0;
    D.step = 4;
    render();
  }, 1000);
}
/* تصاميم مقترحة صالحة فقط: كل عنصر معروض يخدم عبارة اختارها المعلم */
function dsOk(C, D) {
  return C.ds
    .map((d, i) => {
      const els = d[2].filter(x => D.o.includes(C.bk[x].k));
      return { i, d, els, trim: els.length < d[2].length };
    })
    .filter(v => v.els.length);
}
function dsCards(C, D) {
  const V = dsOk(C, D);
  if (!V.length) {
    const have = [...new Set(C.ds.flatMap(d => d[2].map(x => C.bk[x].k)))].sort();
    return `<div class="note" role="status"><b>لا يوجد تصميم جاهز يخدم العبارات التي اخترتها.</b><br>التصاميم التجريبية المتاحة لهذا الدرس تخدم: ${have.map(k => C.ocs[k]).join('، ')}. ارجع إلى الخطوة السابقة واختر عبارة منها.</div>`;
  }
  return V.map(
    v =>
      `<div class="card" style="margin:10px 0;box-shadow:none"><h3>${v.d[0]}</h3><p class="mu">${v.d[1]}</p>${v.trim ? '<p class="mu sm"><span class="b wn">معدَّل</span> عُرضت منه العناصر التي تخدم عباراتك المختارة فقط.</p>' : ''}${v.els.map(x => `<label class="ck"><input type="checkbox" ${D.el.includes(x) ? 'checked' : ''} onchange="tog('el','${x}')"><span>${C.en[x]}<span class="mu"> — يخدم: ${C.ocs[C.bk[x].k]}</span></span></label>`).join('')}<button class="btn g" onclick="useDs(${v.i})">اعتماد التصميم كاملًا</button></div>`
  ).join('');
}
function useDs(i) {
  const D = S.D,
    C = LES[lid_()],
    v = C && dsOk(C, D).find(x => x.i === i);
  D.el = v ? [...v.els] : [];
  D.err = v ? '' : 'هذا التصميم لا يخدم العبارات المختارة.';
  render(0);
}

/* ───── المسودات: يحتفظ المصمم باختيارات كل درس عند التنقل بين الدروس ───── */
S.DD = S.DD || {};
const draftKey = D => (D.key ? D.g + '|' + D.s + '|' + D.key : '');
function draftSave() {
  const D = S.D,
    k = draftKey(D);
  if (k && (D.o.length || D.el.length || D.act))
    S.DD[k] = {
      g: D.g,
      s: D.s,
      key: D.key,
      l: D.l,
      o: D.o.slice(),
      el: D.el.slice(),
      gen: D.gen,
      act: D.act,
      ap: D.ap,
      mk: D.mk
    };
}
/* يحفظ مسودة الدرس الحالي، ينفّذ التغيير، ثم يستعيد مسودة الدرس الجديد إن وُجدت */
function withDraft(change, args) {
  draftSave();
  const r = change.apply(null, args),
    k = draftKey(S.D),
    sv = S.DD[k];
  if (k && sv) {
    S.D.o = sv.o.slice();
    S.D.el = sv.el.slice();
    S.D.gen = sv.gen;
    S.D.act = sv.act;
    S.D.ap = sv.ap;
    S.D.mk = sv.mk;
    S.D.err = '';
    render(0);
  }
  return r;
}
function dpick() {
  return withDraft(dpickCore, arguments);
}
function dgr() {
  return withDraft(dgrCore, arguments);
}
function dsm() {
  return withDraft(dsmCore, arguments);
}
function dls() {
  return withDraft(dlsCore, arguments);
}

/* ───── الخطوة 1 والخطوة 2: اختيار الدرس ثم العبارات ───── */
function dpickCore(id) {
  const [g, s, k] = PILL[id][0].split('|'),
    r = lessonOf(+g, +s, k);
  Object.assign(S.D, { g: +g, s: +s, key: k, l: r.l.t, o: [], el: [], gen: 0, act: null, err: '', ap: 0 });
  render(0);
}
function dclr() {
  Object.assign(S.D, { o: [], el: [], gen: 0, act: null, err: '', ap: 0 });
}
function dgrCore(g) {
  const D = S.D;
  D.g = g;
  D.key = '';
  D.l = '';
  dclr();
  render(0);
}
function dsmCore(s) {
  const D = S.D;
  D.s = s;
  D.key = '';
  D.l = '';
  dclr();
  render(0);
}
function dlsCore(k) {
  const D = S.D,
    r = k ? lessonOf(D.g, D.s, k) : null;
  D.key = k;
  D.l = r ? r.l.t : '';
  dclr();
  render(0);
}
const STAT = {
  documented: 'عبارات موثقة',
  inquiry_linked: 'مرتبط بالاستقصاء',
  pending_teacher_review: 'مقترحات بانتظار مراجعة المعلم'
};
const srcB = o =>
  (o[3] === 'admin' ? 'مضافة من الإدارة' : o[3] === 'student_book' ? 'من كتاب الطالب' : 'من وثيقة العبارات') +
  (o[4] ? ' · معدّلة من الإدارة' : '');
const stgNav = st =>
  `<div class="stages" style="margin-bottom:14px">${['الدرس', 'العبارات', 'التصميم', 'المراجعة والاعتماد'].map((s, i) => `<span class="${i + 1 === st ? 'on' : ''}">${i + 1}. ${s}</span>`).join('')}</div>`;
const covB = (pid, o) => {
  if (!pid) return '';
  const m = Object.values(pm(pid, S.D.key)).find(x => x[0] === o[0]);
  return m
    ? `<span class="b ok">${m[1] === 'full' ? 'يغطيه النشاط التجريبي' : 'يغطيه النشاط جزئيًا'}</span>`
    : '<span class="b">لا يغطيه النشاط التجريبي بعد</span>';
};
/* الخطوة 1 مع قائمة التصاميم المحفوظة في هذه الجلسة */
function dstep1() {
  draftSave();
  const h = dstep1Html(),
    ks = Object.keys(S.DD).filter(k => k !== draftKey(S.D));
  if (!ks.length) return h;
  const n =
    '<div class="note" role="status"><b>تصاميم محفوظة في هذه الجلسة:</b> ' +
    ks
      .map(k => {
        const d = S.DD[k];
        return d.l + ' (' + d.o.length + ' عبارة' + (d.ap === 2 ? ' · معتمد' : '') + ')';
      })
      .join('، ') +
    '. تعود إليها باختيار الدرس نفسه.</div>';
  return h.replace('<p><button class="btn"', n + '<p><button class="btn"');
}
function dstep1Html() {
  const D = S.D,
    T = CRR.find(t => t.g === D.g && t.s === D.s),
    r = D.key ? lessonOf(D.g, D.s, D.key) : null,
    pid = r ? pilotOf(D.g, D.s, D.key) : null;
  return `<div class="card"><div class="row"><h2>اختيار الدرس من المنهج</h2><span class="b pr">${CRR.reduce((a, t) => a + t.u.reduce((b, u) => b + u.l.length, 0), 0)} درسًا · ${CRR.reduce((a, t) => a + t.u.reduce((b, u) => b + u.l.reduce((c, l) => c + l.o.length, 0), 0), 0)} عبارة</span></div>
<p class="mu sm">الأنشطة التجريبية الجاهزة (★ في القائمة):</p><div class="chips">${[
    ['circ', 'رموز الدائرة الكهربائية · الصف 6 · الفصل 2'],
    ['shad', 'ما الذي يؤثر على حجم الظل؟ · الصف 5 · الفصل 2'],
    ['web', 'الشبكات الغذائية وانتقال الطاقة · الصف 7 · الفصل 2'],
    ['atom', 'إعادة ترتيب الذرات · الصف 8 · الفصل 1']
  ]
    .map(c => `<button class="${pid === c[0] ? 'on' : ''}" onclick="dpick('${c[0]}')">${c[1]}</button>`)
    .join('')}</div>
<label class="f">الصف</label><div class="chips">${[5, 6, 7, 8].map(g => `<button class="${D.g === g ? 'on' : ''}" onclick="dgr(${g})">الصف ${g}</button>`).join('')}</div>
<label class="f">الفصل الدراسي</label><div class="chips">${[1, 2].map(s => `<button class="${D.s === s ? 'on' : ''}" onclick="dsm(${s})">${s === 1 ? 'الأول' : 'الثاني'}</button>`).join('')}</div>
<label class="f" for="ls">الوحدة والدرس</label><select id="ls" onchange="dls(this.value)"><option value="">اختر الدرس…</option>${T.u.map(u => `<optgroup label="الوحدة ${u.n}: ${u.t}">${u.l.map(l => `<option value="${l.k}" ${D.key === l.k ? 'selected' : ''}>${l.k} — ${l.t}${pilotOf(D.g, D.s, l.k) ? ' ★' : ''}</option>`).join('')}</optgroup>`).join('')}</select><p class="mu sm">الدروس في هذا الصف والفصل: ${T.u.reduce((a, u) => a + u.l.length, 0)} درسًا في ${T.u.length} وحدات.</p>
${
  r
    ? `<div class="card" style="margin-top:14px;box-shadow:none"><h3>${r.l.k} — ${r.l.t}</h3><p class="mu sm">الصف ${D.g} · الفصل ${D.s === 1 ? 'الأول' : 'الثاني'} · الوحدة ${r.u.n}: ${r.u.t}${r.l.p ? ' · صفحة ' + r.l.p : ''} <span class="b ${r.l.s === 'documented' ? 'ok' : 'wn'}">${STAT[r.l.s] || r.l.s}</span></p>
<p><b>عبارات «أستطيع» الفعلية</b></p>${r.l.o.length ? r.l.o.map(o => `<div class="ck" style="cursor:default"><span>${o[1]}<br><span class="b">${o[2] || ''}</span> <span class="b">${srcB(o)}</span> ${covB(pid, o)}</span></div>`).join('') : '<p class="mu">لا توجد عبارات مباشرة لهذا الدرس في المصادر.</p>'}
${
  r.l.i.length
    ? `<p><b>عبارات الاستقصاء المرتبطة</b></p>${r.l.i
        .map(id => {
          const q = r.T.iq[id];
          return q
            ? `<div class="ck" style="cursor:default"><span>${q[0]}<br><span class="b">${q[1]}</span> <span class="b">من وثيقة العبارات</span></span></div>`
            : '';
        })
        .join('')}`
    : ''
}
${r.l.pr.length ? `<p><b>مقترحات للمراجعة</b></p>${r.l.pr.map(t => `<div class="ck" style="cursor:default"><span>${t}<br><span class="b wn">مقترحة — ليست معتمدة</span></span></div>`).join('')}` : ''}
${r.l.d.length ? `<div class="note">اختلاف صياغة بين الإصدارين: «${r.l.d[0][0]}» في وثيقة العبارات، و«${r.l.d[0][1]}» في الكتاب.</div>` : ''}
${pid ? `<div class="note">يتوفر نشاط تجريبي لهذا الدرس. النصوص والأسئلة تجريبية، أما العبارات أعلاه فمأخوذة من وثائق المنهج.</div>` : '<div class="note" role="status">لا يوجد نشاط تجريبي لهذا الدرس بعد؛ العبارات معروضة للاطلاع فقط. اختر درسًا عليه ★.</div>'}</div>`
    : '<p class="mu">اختر الصف والفصل والدرس لتظهر عباراته الفعلية.</p>'
}
<p><button class="btn" ${pid ? '' : 'disabled'} onclick="dstep(2)">متابعة</button></p></div>`;
}
function dstep2(pid, C) {
  const D = S.D,
    r = lessonOf(D.g, D.s, D.key),
    map = pm(pid, D.key),
    mappedIds = Object.values(map).map(m => m[0]),
    prop = C.oc.map((t, i) => i).filter(i => !anyM(pid, i));
  return `<div class="card"><div class="row"><h2>عبارات الدرس</h2><span class="b wn">الأنشطة والأسئلة تجريبية</span></div><p class="mu">${r.l.k} — ${r.l.t}. اختر عبارة واحدة أو أكثر من العبارات التي يغطيها النشاط.</p>
<p><b>عبارات المنهج</b></p>${r.l.o
    .map(o => {
      const e = Object.entries(map).find(([i, m]) => m[0] === o[0]);
      return e
        ? `<label class="ck"><input type="checkbox" ${D.o.includes(+e[0]) ? 'checked' : ''} onchange="tog('o',${e[0]})"><span>${o[1]}<br><span class="b">${o[2] || ''}</span> ${covB(pid, o)}</span></label>`
        : `<label class="ck" style="opacity:.6"><input type="checkbox" disabled><span>${o[1]}<br><span class="b">${o[2] || ''}</span> ${covB(pid, o)}</span></label>`;
    })
    .join('')}
${prop.length ? `<p><b>عبارات مقترحة للنشاط التجريبي</b> <span class="b wn">ليست من المنهج — للمراجعة</span></p>${prop.map(i => `<label class="ck"><input type="checkbox" ${D.o.includes(i) ? 'checked' : ''} onchange="tog('o',${i})"><span>${C.oc[i]}</span></label>`).join('')}` : ''}
${D.o.length === 3 ? '<div class="note">اخترتَ ثلاث عبارات؛ قد لا تكفي 15 دقيقة لتقويمها جميعًا.</div>' : ''}
<p class="row" style="justify-content:flex-start"><button class="btn g" onclick="dstep(1)">رجوع</button><button class="btn" ${D.o.length ? '' : 'disabled aria-describedby="needo"'} onclick="dstep(3)">متابعة</button>${D.o.length ? '' : '<span class="mu sm" id="needo">اختر عبارة واحدة على الأقل للمتابعة.</span>'}</p></div>`;
}

/* ───── الخطوتان 3 و4: التصميم ثم المراجعة والاعتماد ───── */
/* الخطوة 3 (التصميم) والخطوة 4 (المراجعة والاعتماد) */
const designReview = () => {
  const D = S.D,
    ls = L[D.g + '-' + D.s],
    id = lid_(D.l),
    C = id && LES[id],
    st = D.step,
    s1 = st === 1 || (!C && st < 4);
  const nav = `<div class="stages" style="margin-bottom:14px">${['الدرس', 'العبارات', 'التصميم', 'المراجعة والاعتماد'].map((s, i) => `<span class="${i + 1 === (s1 ? 1 : st) ? 'on' : ''}">${i + 1}. ${s}</span>`).join('')}</div>`;
  let b = '';
  if (st === 3)
    b = `<div class="card"><h2>تصميم النشاط</h2>${D.gen === 0 ? `<p class="mu">تُولَّد المقترحات هنا بقواعد محلية مكتوبة مسبقًا؛ لا اتصال بالذكاء الاصطناعي.</p><button class="btn" onclick="dgen()">اقتراح تصاميم</button>` : D.gen === 1 ? '<p aria-busy="true"><span class="spin"></span>جارٍ إعداد المقترحات…</p>' : `<p class="mu">اعتمد تصميمًا كاملًا، أو امزج عناصر من أكثر من تصميم.</p>${dsCards(C, D)}${D.err ? `<div class="err" role="alert">${D.err}</div>` : ''}<p class="row" style="justify-content:flex-start"><button class="btn g" onclick="dstep(2)">رجوع</button><button class="btn" ${D.mk ? 'disabled' : ''} onclick="dmake()">${D.mk ? '<span class="spin"></span>جارٍ بناء المسارات…' : 'إنشاء النشاط (' + arCount(D.el.length, AR_E) + ')'}</button></p>`}</div>`;
  else if (st === 4 && D.act) {
    const A = D.act,
      R = LES[A.lid],
      o = order(A),
      lab = i2 => (i2 === 'F' ? 'س' + (o.indexOf(A.fo[0]) + 1) + ' (تحقق نهائي)' : 'س' + (o.indexOf(i2) + 1));
    b = `${D.ap === 2 ? '<div class="okb" role="status">اعتُمد النشاط داخل النموذج. لا نشر حقيقي ولا حفظ خارجي.</div>' : ''}<div class="card"><div class="row"><h2>مراجعة النشاط قبل الاعتماد</h2>${PB}</div><p class="mu">${R.n} · ${arCount(A.os.length, AR_O)} · أسئلة التعلّم المحتملة: ${o.length - A.fo.length} · أسئلة التحقق النهائي: ${A.fo.length}${A.skip.length ? ` · تجاهلنا ${arCount(A.skip.length, AR_E)} لا تخص العبارات المختارة` : ''}</p>${R.sc ? `<h3>معايير النجاح كما يراها الطالب ${R.scDraft ? '<span class="b wn">مسودة — تحتاج مراجعة</span>' : ''}</h3><ul class="sm">${A.os.map(k => `<li><b>${R.ocs[k]}:</b> سأعرف أني نجحت عندما ${R.sc[k] || '—'}</li>`).join('')}</ul>` : ''}<h3>مسارات التكيف</h3>${A.os.map(k => `<p class="sm"><b>${R.ocs[k]}:</b> ${lab('g' + k)} تشخيص ← إن صحّت: متوسط ← إن صحّت: متقدم · إن أخطأت: أساسي ← متوسط${A.qs['r' + k] ? ' · إن تعثّر في المتوسط: سؤال علاجي ثم العبارة التالية' : ''}</p>`).join('')}<p class="sm">${A.ex.length ? 'بعدها أسئلة التعميق لمن نجح في عبارتها: ' + A.ex.map(x => R.en[x]).join('، ') + '. ' : ''}ثم التحقق النهائي المستقل بلا تلميحات${A.fo.length > A.os.length ? '؛ لكل عبارة سؤالا تحقق، ولا تُعدّ «متقنة» إلا إذا صحّ السؤالان' : ''}.</p><div class="sc"><table><tr><th>#</th><th>المستوى</th><th>السؤال والإجابة الصحيحة</th><th>التلميحات</th><th>الانتقال</th></tr>${o
      .map(i2 => {
        const q = A.qs[i2],
          f = 'fv'.includes(i2[0]);
        return `<tr><td>${lab(i2).split(' ')[0]}</td><td><span class="b ${f ? 'wn' : 'pr'}">${q.lv}</span></td><td>${q.draft && !(typeof DRAFTS_APPROVED !== 'undefined' && DRAFTS_APPROVED) ? '<span class="b wn">مسودة — تحتاج مراجعة</span> ' : ''}${q.tn ? `<span class="b">${q.tn}</span> ` : ''}${q.q}<br><b class="sm" style="color:var(--ok)">✓ ${q.o[q.c]}</b></td><td class="sm">${f ? 'لا توجد' : q.h.map((h, j) => j + 1 + '. ' + h).join('<br>')}</td><td class="sm">${f ? 'مستقل بلا تغذية فورية' : `صحيح ← ${lab(nx(A, i2, 1))}<br>خطأ ← ${lab(nx(A, i2, 0))}`}</td></tr>`;
      })
      .join(
        ''
      )}</table></div></div><p class="row" style="justify-content:flex-start"><button class="btn" onclick="prev()">معاينة النشاط كطالب</button><button class="btn g" ${D.ap ? 'disabled' : ''} onclick="dappr()">${D.ap === 1 ? '<span class="spin"></span>جارٍ الاعتماد…' : D.ap === 2 ? 'اعتُمد ✓' : 'اعتماد النشاط'}</button><button class="btn g" onclick="dstep(3)">تعديل التصميم</button></p>`;
  }
  return nav + b;
};

/* ───── الشاشة: تجمع الخطوات وبطاقة المشاركة وملاحظات الدروس التجريبية ───── */
V.teacher.design = () => {
  const D = S.D,
    pid = lid_(D.l),
    C = pid && LES[pid];
  if (D.step > 1 && !C) D.step = 1;
  let h;
  if (D.step === 1) h = stgNav(1) + dstep1();
  else if (D.step === 2) h = stgNav(2) + dstep2(pid, C);
  else {
    h = designReview();
    if (
      D.step === 4 &&
      D.act &&
      D.act.lid === 'web' &&
      S.act === D.act &&
      S.A &&
      S.A.pend &&
      Object.keys(S.A.pend).length
    )
      h += pendCard(
        pendEntries([{ n: 'طالب المعاينة', sim: 0, A: S.A }], D.act),
        'إجابات المعاينة التفسيرية'
      );
  }
  if (S.D && S.D.step === 4 && S.D.act && S.D.ap === 2) h += shareCard(S.D.act);
  return h + atomDesignNotes();
};
