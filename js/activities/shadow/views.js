/*
 * الظل: واجهة الأسئلة، جدول القياسات، مختبر الظل، الرحلة
 */
function stq(A, ac, q) {
  return finishQ(stqHtml(A, ac, q), A, q, S.tk);
}
/* واجهة الطالب لنشاط الظل */
function stqHtml(A, ac, q) {
  const fin = A.ph === 'fin';
  if (!S.tk || S.tk.key !== A.id) S.tk = TI(q);
  const k = S.tk,
    done = A.ans !== null,
    t = q.ty,
    tot = ac.os.length * 3 + ac.ex.length + ac.fo.length,
    pct = Math.min(95, Math.round(((A.hist.length + Object.keys(A.fin).length) / tot) * 100)),
    st = fin ? 2 : q.lv === 'تشخيص' ? 0 : 1,
    dis = done ? 'disabled' : '';
  k.locked = !!(done || (t === 'sprd' && !k.stage) || (t === 'shadv' && k.pos));
  let Lh = '',
    R = '';
  const opts = q.o
      .map(
        (o, i) =>
          `<button class="opt${k.pr === i ? ' pick' : ''}" ${dis} onclick="S.tk.pr=${i};render(0)">${o}</button>`
      )
      .join(''),
    sm = () =>
      `${shbox(k.sh, k.locked ? 0 : 1)}<div class="note" id="shr" role="status" aria-live="polite">${shro(k.sh)}</div>`,
    tk = () =>
      `${shctl(k.sh, k.locked)}<button class="btn" ${k.locked ? 'disabled' : ''} onclick="shfix()">ثبّت الموضع</button> <button class="btn g" ${k.locked ? 'disabled' : ''} onclick="shreset()">أعد الضبط</button>`;
  if (t === 'sprd') {
    Lh = sm();
    R = k.stage
      ? `<p class="mu">توقعك: ${q.o[k.pr]}</p><p>حرّك الجسم بين المصدر والشاشة وراقب ارتفاع الظل.</p>${shctl(k.sh, done)}<button id="shgo" class="btn" ${k.mv && !done ? '' : 'disabled'} onclick="skp()">قارن مع توقعي</button>`
      : `<p class="mu">اختر توقعك ثم جرّب.</p>${opts}<button class="btn" ${k.pr == null ? 'disabled' : ''} onclick="S.tk.stage=1;render(0)">جرّب في المحاكاة</button>`;
  } else if (t === 'smc') {
    Lh = `<div class="cmp">${k.shs.map((s, i) => `<div>${k.shs.length > 1 ? `<b>الموضع ${'أبج'[i]}</b>` : ''}${shbox(s, 0, 0)}</div>`).join('')}</div>`;
    R = `${opts}<button class="btn" ${k.pr == null || done ? 'disabled' : ''} onclick="tkend(S.tk.pr===S.tk.q.c)">تأكيد</button>`;
  } else if (t === 'shtask') {
    Lh = sm();
    R = tk();
  } else if (t === 'shrec') {
    Lh = sm();
    R = `${shctl(k.sh, k.locked)}<button class="btn" ${k.locked ? 'disabled' : ''} onclick="shradd()">سجّل القياس</button> <button class="btn g" ${k.locked ? 'disabled' : ''} onclick="shrdel()">احذف آخر قياس</button>${shtab(k)}${k.rows.length >= q.minr ? `<p class="mu">اختر النمط:</p>${opts}${q.o2 ? `<p class="mu">العامل الثابت:</p>${q.o2.map((x, i) => `<button class="opt${k.pr2 === i ? ' pick' : ''}" ${dis} onclick="S.tk.pr2=${i};render(0)">${x}</button>`).join('')}` : ''}<button class="btn" ${k.pr == null || (q.o2 && k.pr2 == null) || done ? 'disabled' : ''} onclick="shrchk()">تأكيد</button>` : `<p class="mu sm">سجّل ${q.minr - k.rows.length} قياسات أخرى على الأقل.</p>`}`;
  } else if (t === 'shadv') {
    Lh = sm();
    R = k.pos
      ? `<div class="note">وصلتَ إلى الحجم المطلوب.</div><p class="q">لماذا وضعتَ الجسم في هذا الموضع؟</p>${opts}<button class="btn" ${k.pr == null || done ? 'disabled' : ''} onclick="tkend(S.tk.pr===S.tk.q.c&&!S.tk.bad)">أكّد تفسيري</button>`
      : tk();
  }
  return `<div class="card"><div class="row"><div class="stages">${['تشخيص', 'تعلّم', 'تحقق نهائي'].map((s, i) => `<span class="${i === st ? 'on' : ''}">${s}</span>`).join('')}</div><div class="stages"><span class="ptsb${S.pd ? ' pop' : ''}" id="ptsb" aria-label="رصيدك: ${G.st} نجوم و${G.pts} نقطة">⭐ <b>${G.st}</b> · <b>${G.pts}</b> <span class="ptl">نقطة</span>${S.pd ? `<i class="ptd" id="ptsd" dir="ltr">+${S.pd}</i>` : ''}</span><span id="sv" role="status" aria-live="polite"></span><span>${ic('clock')} <b id="tm">${fmt(A.t)}</b></span></div></div><div class="bar" style="margin:14px 0" role="progressbar" aria-label="تقدّم تقريبي" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${pct}"><i style="width:${pct}%;background:var(--pri)"></i></div><p class="q">${q.q}</p><div class="two qs"><div>${Lh}</div><div>${R}</div></div>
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
${done && !fin ? `<div class="fb ${k.last ? 'ok' : 'wn'}" role="status">${k.last ? 'صحيح. ' : 'ليس تمامًا. '}${t === 'sprd' && k.fb ? k.fb.t + ' ' : ''}${q.e}<br><span class="mu">${ntx(ac, A.id, k.first)}</span></div>` : ''}${done && fin ? '<div class="fb ok">تم حفظ إجابتك.</div>' : ''}
${done ? `<button class="btn big" onclick="nxt()">${fin && A.fi === ac.fo.length - 1 ? 'تسليم النشاط' : 'التالي'}</button>` : ''}</div>`;
}
function shradd() {
  const k = S.tk,
    s = k.sh,
    d = Math.round((s.x - s.xl) * 1.5),
    H = Math.round(shH(s) * 1.5);
  if (k.rows.some(r => Math.abs(r[0] - d) < 10)) {
    k.fb = { t: 'هذا الموضع مسجّل. حرّك الدمية إلى موضع مختلف.' };
    return render(0);
  }
  k.rows.push([d, H]);
  k.rows.sort((a, b) => a[0] - b[0]);
  k.fb = null;
  sfx('pick');
  render(0);
}
function shrdel() {
  S.tk.rows.pop();
  render(0);
}
function shrchk() {
  const k = S.tk,
    q = k.q,
    ds = k.rows.map(r => r[0]),
    sp = Math.max(...ds) - Math.min(...ds);
  tkend(sp >= 40 && k.pr === q.c && (!q.o2 || k.pr2 === q.c2));
}
const shtab = k =>
  `<table class="sm"><tr><th>بُعد الدمية عن المصدر (سم)</th><th>طول الظل (سم)</th></tr>${k.rows.map(r => `<tr><td>${r[0]}</td><td>${r[1]}</td></tr>`).join('') || '<tr><td colspan="2" class="mu">لا قياسات بعد</td></tr>'}</table>`;
function shlInit() {
  const s = mkSh({});
  s.x0 = s.x;
  S.shl = { sh: s, mv: 0, locked: 0 };
}
SUB.shlab = () => {
  if (!S.shl) shlInit();
  const k = S.shl,
    s = k.sh;
  k.locked = 0;
  return (
    head('مختبر الظل') +
    `<div class="card"><div class="two"><div>${shbox(s, 1)}<div class="note" id="shr" role="status" aria-live="polite">${shro(s)}</div></div><div><p>حرّك الجسم المعتم بين مصدر الضوء والشاشة وراقب ظله.</p>${shctl(s)}<p class="row" style="justify-content:flex-start"><button class="btn g" onclick="shpos(80);render(0)">قريب من المصدر</button><button class="btn g" onclick="shpos(200);render(0)">قريب من الشاشة</button><button class="btn g" onclick="shreset()">أعد الضبط</button></p><div class="note"><b>كيف أستخدم التجربة؟</b><br>• اسحب الجسم الأسود بالإصبع أو الفأرة.<br>• أو استخدم المنزلق والأزرار، أو اضغط الجسم ثم الأسهم.<br>• راقب ارتفاع الظل في الأسفل.</div></div></div></div>`
  );
};
function shub() {
  const A = S.A,
    on = A && A.ph !== 'done';
  return journeyHub('رحلة الظل', [
    ['النشاط التكيفي', 'أسئلة ومهام تتغير بحسب إجاباتك', on ? "go('act')" : 'startA()', G.dn.ad, on, 1],
    ['مختبر الظل', 'حرّك الجسم وراقب تغير ظله', "S.sub='shlab';S.shl=null;render()", G.dn.slab]
  ]);
}
STUDENT_VIEW.shad = (ac, A) => {
  let h;
  if (S.sub === 'shlab') h = SUB.shlab();
  else if (!A) h = shub();
  else if (A.ph === 'done' || A.ph === 'fi') return null;
  else {
    const q = ac.qs[A.id];
    h = `<div style="text-align:end;margin-bottom:8px">${sbtn()}</div>` + stq(A, ac, q);
  }
  return h + (S.rw ? `<div class="rw" id="rw" role="status">⭐ ${S.rw} ⭐</div>` : '');
};
