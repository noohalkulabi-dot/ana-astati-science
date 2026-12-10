/*
 * الشبكات الغذائية: الكائنات والشبكات، الرسم، بناء الأسهم وتصحيحها، التحقق
 */
const FWL = 'الشبكات الغذائية وانتقال الطاقة',
  FOC = [
    'أستطيع أن أبني شبكة غذائية وأحدد اتجاه انتقال الطاقة فيها',
    'أستطيع أن أتوقع أثر انخفاض أعداد أحد الكائنات في الشبكة الغذائية وأبرّر توقعي'
  ],
  FOCs = ['بناء الشبكة واتجاه الطاقة', 'توقع الأثر وتبريره'];
L['7-1'] = [FWL, 'المخاليط والمحاليل'];
const WEBS = {
  gm: {
    o: [
      ['🌿', 'العشب', 90, 95],
      ['🦗', 'الجندب', 250, 95]
    ]
  },
  w3n: {
    o: [
      ['🌿', 'العشب', 50, 95],
      ['🦗', 'الجندب', 170, 95],
      ['🐸', 'الضفدع', 290, 95]
    ]
  },
  w1: {
    o: [
      ['🌿', 'العشب', 50, 50],
      ['🦗', 'الجندب', 170, 50],
      ['🐸', 'الضفدع', 290, 50],
      ['🐍', 'الثعبان', 290, 150],
      ['🦅', 'الصقر', 170, 150]
    ]
  },
  w2: {
    o: [
      ['🟢', 'الطحالب', 45, 100],
      ['🦐', 'الروبيان', 130, 100],
      ['🐟', 'السردين', 215, 100],
      ['🐠', 'الهامور', 295, 155],
      ['🐦', 'النورس', 295, 45]
    ]
  },
  w3: {
    o: [
      ['🌱', 'الأعشاب', 45, 100],
      ['🦗', 'الجراد', 150, 45],
      ['🐇', 'الأرنب', 150, 155],
      ['🐦', 'العصفور', 255, 45],
      ['🦊', 'الثعلب', 255, 155]
    ]
  },
  w4: {
    o: [
      ['🌿', 'نباتات الوادي', 50, 45],
      ['🐀', 'الجربوع', 170, 45],
      ['🦅', 'العقاب', 290, 100],
      ['🐜', 'الحشرات', 50, 155],
      ['🦎', 'السحلية', 170, 155]
    ]
  }
};
/* ---- نشاط الشبكات الغذائية (كتاب السابع 7-3: المحيط الجنوبي) ---- */
WEBS.so = {
  hh: 250,
  o: [
    ['🟢', 'العوالق النباتية', 285, 205],
    ['🔹', 'العوالق الحيوانية', 55, 205],
    ['🦐', 'القريدس', 170, 185],
    ['🦑', 'الحبّار', 40, 140],
    ['🐟', 'الأسماك', 300, 140],
    ['🐧', 'البطريق', 40, 80],
    ['🦭', 'الفقمة', 300, 80],
    ['🐋', 'الحوت القاتل', 170, 28]
  ]
};
const WL = {
  w1: [
    [0, 1],
    [1, 2],
    [2, 3],
    [3, 4]
  ],
  w2: [
    [0, 1],
    [1, 2],
    [2, 3],
    [2, 4]
  ],
  w3: [
    [0, 1],
    [0, 2],
    [1, 3],
    [3, 4],
    [2, 4]
  ],
  w4: [
    [0, 1],
    [0, 3],
    [1, 2],
    [3, 4],
    [4, 2]
  ]
};
WL.so = [
  [0, 1],
  [0, 2],
  [1, 2],
  [1, 3],
  [2, 3],
  [2, 4],
  [3, 5],
  [3, 6],
  [4, 6],
  [4, 5],
  [4, 7],
  [5, 6],
  [5, 7],
  [6, 7]
];
const lkey = l => l[0] + '>' + l[1],
  rkey = x => x.split('>').reverse().join('>');
function wdraw(w, Lk, o = {}) {
  let s = `<svg viewBox="0 0 340 ${w.hh || 200}" role="img" aria-label="${o.alt || 'شبكة غذائية: السهم يشير من الكائن المأكول إلى الكائن الذي يأكله'}"><defs>${[
    ['ah', 'currentColor'],
    ['ahp', 'var(--pri)'],
    ['aho', 'var(--ok)'],
    ['ahw', 'var(--warn)']
  ]
    .map(
      ([i, c]) =>
        `<marker id="${i}" viewBox="0 0 10 10" refX="8" refY="5" markerWidth="7" markerHeight="7" orient="auto"><path d="M0 0L10 5L0 10z" fill="${c}"/></marker>`
    )
    .join('')}</defs>`;
  Lk.forEach((l, i) => {
    const A = w.o[l[0]],
      B = w.o[l[1]],
      dx = B[2] - A[2],
      dy = B[3] - A[3],
      n = Math.hypot(dx, dy) || 1,
      ux = dx / n,
      uy = dy / n,
      x1 = A[2] + ux * 26,
      y1 = A[3] + uy * 26,
      x2 = B[2] - ux * 31,
      y2 = B[3] - uy * 31,
      m = o.mark && o.mark[i],
      hi = o.ev === i || o.hl === i,
      mk = m === 'ok' ? 'aho' : m === 'bad' ? 'ahw' : hi ? 'ahp' : l[2] || o.plain ? 'ah' : 'ahp',
      col =
        m === 'ok'
          ? 'var(--ok)'
          : m === 'bad'
            ? 'var(--warn)'
            : hi
              ? 'var(--pri)'
              : l[2] || o.plain
                ? 'currentColor'
                : 'var(--pri)';
    s += `<g class="ed${o.arrows ? ' hit' : ''}"${o.arrows ? ` tabindex="0" role="button" aria-label="سهم: ${B[1]} يأكل ${A[1]}" onclick="warrow(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();warrow(${i})}"` : ''}><line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="transparent" stroke-width="36"/>${o.arrows ? `<circle cx="${(x1 + x2) / 2}" cy="${(y1 + y2) / 2}" r="29" fill="transparent"/>` : ''}<line x1="${x1}" y1="${y1}" x2="${x2}" y2="${y2}" stroke="${col}" stroke-width="${hi ? 4 : 2.5}" marker-end="url(#${mk})"/><circle class="fr" cx="${(x1 + x2) / 2}" cy="${(y1 + y2) / 2}" r="14"/></g>`;
  });
  w.o.forEach((c, i) => {
    s += `<g data-node="${i}" class="ed${o.nodes ? ' hit' : ''}"${o.nodes ? ` tabindex="0" role="button" aria-label="${c[1]}" onpointerdown="wdn(event,${i})" onkeydown="wkey(event,${i})" style="touch-action:none"` : ''}>${o.nodes ? `<circle cx="${c[2]}" cy="${c[3]}" r="29.5" fill="transparent"/>` : ''}<circle cx="${c[2]}" cy="${c[3]}" r="22" fill="var(--sf)" stroke="${o.sel === i ? 'var(--pri)' : 'currentColor'}" stroke-width="${o.sel === i ? 4 : 2}"/><text x="${c[2]}" y="${c[3] + 8}" text-anchor="middle" font-size="22">${c[0]}</text><text x="${c[2]}" y="${c[3] + 39}" text-anchor="middle" font-size="11" fill="currentColor">${c[1]}</text>${o.dec === i ? `<circle cx="${c[2]}" cy="${c[3]}" r="27" fill="none" stroke="var(--warn)" stroke-width="2" stroke-dasharray="4 3"/><text x="${c[2]}" y="${c[3] - 31}" text-anchor="middle" font-size="11" font-weight="700" fill="var(--warn)">↓ يقل</text>` : ''}<circle class="fr" cx="${c[2]}" cy="${c[3]}" r="27"/></g>`;
  });
  return svgRole(s + '</svg>');
}
const WK = () => (S.sub === 'wlab' ? S.wl : S.tk);
const wnm = k => WEBS[S.sub === 'wlab' ? 'w1' : k.q.web].o;
function wlmark() {
  const k = S.wl,
    tg = WL.w1.map(lkey);
  k.mark = {};
  k.lk.forEach((l, i) => (k.mark[i] = tg.includes(lkey(l)) ? 'ok' : 'bad'));
  const g = k.lk.filter(l => tg.includes(lkey(l))).length;
  k.msg += ' ' + g + ' علاقات صحيحة حتى الآن.';
  if (g >= 2) award('wlab', 10, 'باني الشبكات');
}
function wlink(a, b) {
  const k = WK(),
    o = wnm(k);
  if (a === b) return;
  if (k.lk.some(l => l[0] === a && l[1] === b)) {
    k.msg = 'هذا السهم موجود بالفعل.';
    return;
  }
  k.lk.push([a, b, 0]);
  k.sel = null;
  k.mark = {};
  k.msg = 'أُنشئ سهم: من ' + o[a][1] + ' (المأكول) إلى ' + o[b][1] + ' (الذي يأكله).';
  sfx('pick');
  if (S.sub === 'wlab') wlmark();
}
function wnode(i) {
  const k = WK();
  if (!k || k.locked) return;
  const o = wnm(k);
  if (k.sel == null) {
    k.sel = i;
    k.msg = 'المأكول: ' + o[i][1] + ' — اختر الآن الكائن الذي يأكله.';
    sfx('pick');
  } else if (k.sel === i) {
    k.sel = null;
    k.msg = '';
  } else wlink(k.sel, i);
  render(0);
}
function wkey(e, i) {
  if (e.key === 'Enter' || e.key === ' ') {
    e.preventDefault();
    wnode(i);
  }
}
let WD = null;
function wdn(ev, i) {
  const k = WK();
  if (!k || k.locked) return;
  ev.preventDefault();
  WD = i;
  window.addEventListener('pointerup', wup, { once: true });
}
function wup(e) {
  const i = WD;
  WD = null;
  const el = document.elementFromPoint(e.clientX, e.clientY),
    nd = el && el.closest && el.closest('[data-node]'),
    j = nd ? +nd.dataset.node : -1;
  if (j >= 0 && j !== i) {
    const k = WK();
    wlink(i, j);
    k.sel = null;
    render(0);
  } else wnode(i);
}
function warrow(i) {
  const k = WK();
  if (!k || k.locked) return;
  const ty = S.sub === 'wlab' ? 'wbuild' : k.q.ty;
  if (ty === 'wfix') {
    k.lk[i] = [k.lk[i][1], k.lk[i][0], 0];
    k.msg = 'عُكس اتجاه السهم.';
  } else if (ty === 'wbuild') {
    if (!k.lk[i][2]) k.lk.splice(i, 1);
    k.msg = 'حُذف السهم.';
  } else if (ty === 'wpred') {
    k.ev = i;
    k.msg = '';
  }
  k.mark = {};
  sfx('pick');
  if (S.sub === 'wlab') wlmark();
  render(0);
}
function wreset() {
  const k = S.tk,
    q = k.q;
  k.lk = (q.init || q.pre || []).map(l => [l[0], l[1], q.pre && !q.init ? 1 : 0]);
  k.sel = null;
  k.mark = {};
  k.msg = '';
  sfx('pick');
  render(0);
}
function wundo() {
  const k = S.tk;
  for (let i = k.lk.length - 1; i >= 0; i--)
    if (!k.lk[i][2]) {
      k.lk.splice(i, 1);
      break;
    }
  k.mark = {};
  k.sel = null;
  render(0);
}
function wchk() {
  const k = S.tk,
    q = k.q,
    A = S.A,
    fin = A.ph === 'fin',
    tg = q.tgt.map(lkey),
    got = k.lk.map(lkey),
    ok = tg.length === got.length && tg.every(x => got.includes(x));
  if (q.ty === 'wbuild' && !k.lk.some(l => !l[2])) {
    k.msg = 'أنشئ رابطًا واحدًا على الأقل أولًا.';
    return render(0);
  }
  if (!fin) {
    k.mark = {};
    k.lk.forEach((l, i) => (k.mark[i] = tg.includes(lkey(l)) ? 'ok' : 'bad'));
    const g = got.filter(x => tg.includes(x)).length,
      rv = got.filter(x => tg.includes(rkey(x))).length;
    k.msg = ok
      ? ''
      : `${g} من ${tg.length} علاقات صحيحة${rv ? ' · ' + rv + ' باتجاه معكوس' : ''}${got.length < tg.length ? ' · تنقصك علاقات' : ''}.`;
  }
  tkend(ok);
}
function wpchk() {
  const k = S.tk,
    q = k.q,
    A = S.A;
  if (k.pr == null || (q.ev && k.ev == null) || k.tx.trim().length < 8) {
    k.msg =
      k.pr == null
        ? 'اختر توقعك أولًا.'
        : q.ev && k.ev == null
          ? 'اضغط سهمًا في الشبكة يدعم توقعك.'
          : 'اكتب تفسيرك بجملة قصيرة.';
    return render(0);
  }
  const lk = k.ev != null ? k.lk[k.ev] : null,
    o = WEBS[q.web].o,
    ok = k.pr === q.c && (!q.ev || q.evok.includes(k.ev));
  (A.pend = A.pend || {})[A.id] = { tx: k.tx, evt: lk ? o[lk[1]][1] + ' يأكل ' + o[lk[0]][1] : '', ok };
  k.msg = '';
  tkend(ok);
}
function wclschk() {
  const k = S.tk,
    q = k.q,
    n = WEBS[q.web].o.length;
  if (Object.keys(k.as).length < n) {
    k.fb = { t: 'صنّف كل الكائنات أولًا.' };
    return render(0);
  }
  tkend(WEBS[q.web].o.every((c, i) => k.as[i] === (q.links.some(l => l[1] === i) ? 1 : 0)));
}
TI_INIT.push((k, q) => {
  if (q.web) {
    k.lk = (q.links || q.init || q.pre || []).map(l => [l[0], l[1], q.links ? 1 : q.pre && !q.init ? 1 : 0]);
    k.sel = null;
    k.mark = {};
    k.ev = null;
    k.pr2 = null;
    k.tx = '';
  }
});
