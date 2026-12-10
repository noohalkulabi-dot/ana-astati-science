/*
 * تغذية راجعة مشتركة بين الأنشطة: إخفاء التلميحات في التشخيص، تشخيص سبب الخطأ، تسجيل مسار الاستجابة
 */

/* ───── لا تلميحات في أسئلة التشخيص (قياس قبلي) ───── */
function stripHint(h) {
  /* <!--HE--> علامة نهاية كتلة التلميحات (بدل نص المطوّر الذي كان علامة سابقًا) */
  var m = h.indexOf('<!--HE-->');
  if (m < 0) return h;
  var s = h.lastIndexOf('<div style="margin-top:12px">', m),
    e = m + '<!--HE--></div>'.length;
  return s < 0 ? h : h.slice(0, s) + h.slice(e);
}

/* ───── تشخيص سبب الخطأ لكل نوع سؤال ───── */
const NM = { b: 'خلية', b2: 'بطارية 3V', l: 'مصباح', s: 'مفتاح', w: 'سلك' };
const fxPick = (arr, t) => {
  if (!arr || t == null) return '';
  const r = arr.find(x => x[0] !== '*' && t.startsWith(x[0])) || arr.find(x => x[0] === '*');
  return r ? r[1] : '';
};
function bparts(q, k) {
  const c = {};
  k.sc.e.forEach(e => {
    const y = typ(e);
    if (y) c[y] = (c[y] || 0) + 1;
  });
  const need = q.need || {},
    out = [];
  Object.keys(need).forEach(y => {
    const d = need[y] - (c[y] || 0);
    if (d > 0) out.push('ينقصك ' + (d > 1 ? d + ' ' : '') + NM[y]);
  });
  Object.keys(c).forEach(y => {
    if (y !== 'w' && (c[y] || 0) > (need[y] || 0)) out.push('عندك ' + NM[y] + ' زائدة أو غير مطلوبة');
  });
  return out;
}
function webDiag(q, k) {
  const tg = q.tgt.map(lkey),
    got = k.lk.map(lkey),
    o = WEBS[q.web].o,
    say = p => '«' + o[p[1]][1] + '» يأكل «' + o[p[0]][1] + '»';
  const miss = q.tgt.filter((p, i) => !got.includes(tg[i]) && !got.includes(rkey(tg[i])));
  const rev = k.lk.filter(l => !tg.includes(lkey(l)) && tg.includes(rkey(lkey(l))));
  const ext = k.lk.filter(l => !tg.includes(lkey(l)) && !tg.includes(rkey(lkey(l))));
  const out = [];
  if (rev.length)
    out.push(
      'سهم معكوس: ' +
        rev
          .slice(0, 2)
          .map(l => '«' + o[l[0]][1] + '» يأكل «' + o[l[1]][1] + '»')
          .join(' و') +
        '، فيجب أن يشير السهم إلى الآكل.'
    );
  if (miss.length) out.push('ينقصك سهم: ' + miss.slice(0, 2).map(say).join(' و') + '.');
  if (ext.length)
    out.push(
      'سهم زائد: ' +
        ext
          .slice(0, 2)
          .map(l => '«' + o[l[1]][1] + '» يأكل «' + o[l[0]][1] + '»')
          .join(' و') +
        ' غير مذكور في النص.'
    );
  return out.join(' ');
}
function fxMsg(q, k) {
  try {
    const t = q.ty;
    if (q.fxm && ['cmc', 'cexp', 'sprd', 'smc', 'shrec', 'wmc', 'wmc2', 'wpred', 'shadv'].includes(t)) {
      if (k.pr !== q.c) return fxPick(q.fxm, q.o[k.pr]);
      if (t === 'shrec') {
        const ds = (k.rows || []).map(r => r[0]);
        if (ds.length && Math.max(...ds) - Math.min(...ds) < 40)
          return 'قياساتك متقاربة في البعد؛ اجعل الفرق بين أقرب موضع وأبعده 40 سم على الأقل ليظهر النمط.';
      }
      if (q.o2 && k.pr2 !== q.c2)
        return (
          fxPick(q.fxm2, q.o2[k.pr2]) ||
          (t === 'shrec'
            ? 'العامل الثابت هو ما لا نغيّره أثناء التجربة، وهنا هو المسافة بين مصدر الضوء والشاشة.'
            : '')
        );
      if (t === 'wpred' && q.ev && !q.evok.includes(k.ev))
        return 'توقعك صحيح، لكن الرابط الذي اخترته لا يدعم التفسير؛ اختر السهم الذي يصل الكائن الذي قلّ بالكائن الذي يتغذى عليه.';
      return '';
    }
    if (t === 'tap') {
      const e = k.sc.e[k.sel],
        ty = typ(e),
        n = NM[ty] || 'جزءًا آخر';
      if (q.tgt === 'f')
        return 'اخترتَ ' + n + ' وهو متصل بشكل سليم. ابحث عن الموضع الذي ينقطع فيه السلك فيمنع مرور التيار.';
      return (
        'اخترتَ ' +
        n +
        ' وليس ' +
        (q.tgt === 'l' ? 'المصباح (دائرة بداخلها ×)' : 'المفتاح') +
        '. ابحث عن ' +
        (q.tgt === 'l' ? 'الرمز الذي بداخله علامة ×' : 'رمز المفتاح بذراعه الملامسة للطرف الآخر') +
        '.'
      );
    }
    if (t === 'smat') {
      const bad = q.items.map((x, i) => i).filter(i => k.pr[i] !== i);
      return bad.length
        ? 'راجع مطابقة: ' +
            bad
              .slice(0, 2)
              .map(i => '«' + q.items[i][0] + '»')
              .join(' و') +
            '.'
        : '';
    }
    if (t === 'build') {
      const out = bparts(q, k),
        r = sim(k.sc);
      if (!r.lit) out.push(String(WHY[r.why]).replace(/[.،\s]+$/, ''));
      return out.join('؛ ') + (out.length ? '.' : '');
    }
    if (t === 'shtask') {
      const H = shH(k.sh) * 1.5,
        lo = k.sh.lo,
        hi = k.sh.hi,
        h = Math.round(H);
      return H > hi
        ? 'طول ظلك نحو ' + h + ' سم، أكبر من المطلوب؛ أبعد الدمية عن المصدر ليصغر الظل.'
        : H < lo
          ? 'طول ظلك نحو ' + h + ' سم، أصغر من المطلوب؛ قرّب الدمية من المصدر ليكبر الظل.'
          : '';
    }
    if (t === 'wbuild' || t === 'wfix') return webDiag(q, k);
    if (t === 'wcls') {
      const o = WEBS[q.web].o,
        bad = o.map((c, i) => i).filter(i => k.as[i] !== (q.links.some(l => l[1] === i) ? 1 : 0));
      return bad.length
        ? bad
            .slice(0, 2)
            .map(
              i =>
                '«' +
                o[i][1] +
                '» ' +
                (q.links.some(l => l[1] === i) ? 'يتغذى على غيره فهو مستهلك' : 'لا يتغذى على غيره فهو منتج')
            )
            .join('، و') + '.'
        : '';
    }
    return '';
  } catch (x) {
    return '';
  }
}
const inj = (r, A, q, k) => {
  if (typeof r !== 'string' || !A || A.ans === null || A.ph === 'fin' || !k || k.last) return r;
  const m = fxMsg(q, k);
  return m ? r.replace(/(role="status">)ليس تمامًا\. /, '$1ليس تمامًا. ' + m + ' ') : r;
};
/* اللمسة الأخيرة على HTML السؤال: إخفاء التلميحات في التشخيص ثم إضافة رسالة الخطأ الخاصة */
/* UX-28 (قرار 10 ديسمبر): بعد خطأ في التشخيص لا نشرح الفكرة؛ نؤجّل شرحها إلى ما بعد السؤال الأبسط */
const DIAG_WRONG = 'لا بأس؛ هذا السؤال لنعرف من أين نبدأ، وسنعود إلى فكرته بعد السؤال التالي.';
const diagHold = (h, A, q, k) =>
  A && A.ans !== null && A.ph !== 'fin' && k && !k.last
    ? h.replace(/(<div class="fb wn" role="status">)ليس تمامًا\. [\s\S]*?(<br><span class="mu">)/, '$1' + DIAG_WRONG + '$2')
    : h;
/* بعد السؤال الأبسط (b) لمن أخطأ في التشخيص: يظهر شرح سؤال البداية المؤجَّل */
const diagLater = (h, A, q) => {
  if (!A || A.ans === null || A.ph === 'fin' || !q || !q.id || q.id[0] !== 'b' || !S.act) return h;
  const g = S.act.qs['g' + q.id.slice(1)],
    miss = g && A.hist.some(x => x.id === g.id && !x.ok);
  return miss && g.e
    ? h.replace(/(<div class="fb (?:ok|wn)" role="status">[\s\S]*?)(<br><span class="mu">)/, '$1<br><b>عودة إلى سؤال البداية:</b> ' + g.e + '$2')
    : h;
};
/* المرحلة الثالثة: تبديل البداية الثابتة («صحيح.» / «ليس تمامًا.») بصيغة متنوّعة يقولها «سعيد» — أثناء التعلّم فقط.
   يُطبَّق آخرًا، بعد رسالة الخطأ الخاصة وشرح التشخيص المؤجَّل، فلا يغيّر محتواهما. */
const vary = (h, A, q, k) => {
  if (typeof FB_VARY === 'undefined' || !FB_VARY || !A || A.ans === null || A.ph === 'fin' || !k) return h;
  const n = A.hist.length,
    set = k.last ? (A.hs > 0 ? FBT.okHint : k.first ? FBT.ok1 : FBT.okRetry) : FBT.wrong,
    t = fbPick(set, n);
  return h.replace(
    /<div class="fb (ok|wn)" role="status">(?:صحيح|ليس تمامًا)\. /,
    (m, c) => `<div class="fb ${c} sa" role="status">${charAv()}<b class="sname">${CHAR.name}:</b> ${t} `
  );
};
function finishQ(h, A, q, k) {
  if (q && q.lv === 'تشخيص') return diagHold(stripHint(h), A, q, k);
  return vary(diagLater(inj(h, A, q, k), A, q), A, q, k);
}

/* ───── مسار الاستجابة: هل كانت الإجابة صحيحة من أول مرة بلا تلميح؟ ───── */
function respRoute() {
  var A = S.A,
    k = S.tk,
    h = A && A.hist && A.hist[A.hist.length - 1];
  if (h && k && h.id === A.id && h.ind === undefined && A.ans !== null) {
    h.ind = !!k.first && !h.h;
    h.rc = !!k.last;
    render(0);
  }
}
