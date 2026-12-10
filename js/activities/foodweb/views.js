/*
 * الشبكات الغذائية: بناء النشاط، واجهة الأسئلة، مختبر الشبكة، الرحلة، التفسيرات بانتظار المراجعة
 */
function buildWeb(os, el) {
  os = [...os].sort();
  const qs = {},
    put = (id, src) => {
      const b = FB[src],
        r = (id.charCodeAt(0) + id.charCodeAt(1)) % 3;
      qs[id] = { ...b, id, o: b.o.slice(r).concat(b.o.slice(0, r)), c: (b.c - r + 3) % 3 };
    };
  os.forEach(k =>
    ['g', 'b', 'm', 'a', 'f'].forEach(t => {
      const id = t + k;
      put(
        id,
        id === 'm0' && el.includes('ff') && !el.includes('fb')
          ? 'm0f'
          : id === 'm1' && el.includes('fp')
            ? 'm1p'
            : id
      );
    })
  );
  os.forEach(k => ['r', 'v'].forEach(t => FB[t + k] && put(t + k, t + k)));
  const ex = os.includes(0) && el.includes('fb') && el.includes('ff') ? ['xf'] : [];
  ex.forEach(x => put(x, x));
  return {
    lid: 'web',
    oc: FOC,
    os,
    ex,
    qs,
    fo: finIds(qs, os),
    skip: el.filter(x => !os.includes(FB[x].k)),
    el
  };
}
BUILDERS.web = (os, el) => addEnrichment(buildWeb(os, el || []), 'web');
function wtq(A, ac, q) {
  if (!S.tk || S.tk.key !== A.id) S.tk = TI(q);
  const k = S.tk,
    done = A.ans !== null,
    t = q.ty,
    dis = done ? 'disabled' : '';
  k.locked = done;
  const o = {
      nodes: t === 'wbuild' && !done,
      arrows: !done && (t === 'wfix' || t === 'wbuild' || (t === 'wpred' && q.ev)),
      sel: k.sel,
      mark: k.mark,
      dec: q.dec,
      ev: k.ev,
      hl: q.hl,
      plain: t !== 'wbuild'
    },
    opts = (arr, key) =>
      arr
        .map(
          (x, i) =>
            `<button class="opt${k[key] === i ? ' pick' : ''}" ${dis} onclick="S.tk.${key}=${i};render(0)">${x}</button>`
        )
        .join(''),
    note = k.msg ? `<div class="note" role="status" aria-live="polite">${k.msg}</div>` : '';
  let R = `<p class="q">${q.q}</p>`;
  if (t === 'wmc')
    R +=
      opts(q.o, 'pr') +
      `<button class="btn" ${k.pr == null || done ? 'disabled' : ''} onclick="tkend(S.tk.pr===S.tk.q.c)">تأكيد</button>`;
  else if (t === 'wmc2')
    R += `<p class="mu">١) التوقع</p>${opts(q.o, 'pr')}<p class="mu">٢) السبب</p>${opts(q.o2, 'pr2')}<button class="btn" ${k.pr == null || k.pr2 == null || done ? 'disabled' : ''} onclick="tkend(S.tk.pr===S.tk.q.c&&S.tk.pr2===S.tk.q.c2)">تأكيد</button>`;
  else if (t === 'wbuild' || t === 'wfix')
    R += `<p class="mu sm">${t === 'wbuild' ? 'اختر الكائن المأكول ثم الكائن الذي يأكله، أو اسحب من الأول إلى الثاني. اضغط سهمًا أنشأته لحذفه.' : 'اضغط السهم لعكس اتجاهه. السهم يبدأ من المأكول وينتهي عند الآكل.'}</p>${note}<button class="btn" ${dis} onclick="wchk()">تحقق من الشبكة</button> <button class="btn g" ${dis} onclick="wreset()">أعد الضبط</button>${t === 'wbuild' ? ` <button class="btn g" ${dis} onclick="wundo()">تراجع</button>` : ''}`;
  else if (t === 'wcls')
    R += `<p class="mu sm">اضغط «منتج» أو «مستهلك» لكل كائن.</p>${WEBS[q.web].o.map((c, i) => `<div class="cl"><b>${c[0]} ${c[1]}</b><button class="${k.as[i] === 0 ? 'on' : ''}" ${dis} onclick="tkcl(${i},0)">منتج</button><button class="${k.as[i] === 1 ? 'on' : ''}" ${dis} onclick="tkcl(${i},1)">مستهلك</button></div>`).join('')}<button class="btn" ${dis} onclick="wclschk()">تحقق</button>`;
  else if (t === 'wpred')
    R +=
      (q.ev ? `<p class="mu">١) اضغط سهمًا في الشبكة يدعم توقعك${k.ev != null ? ' ✓' : ''}</p>` : '') +
      `<p class="mu">${q.ev ? '٢' : '١'}) توقعك</p>${opts(q.o, 'pr')}<p class="mu">${q.ev ? '٣' : '٢'}) اكتب تفسيرك</p><textarea rows="3" aria-label="تفسيرك" ${dis} oninput="S.tk.tx=this.value">${esc(k.tx)}</textarea><div class="mu sm">يُحفظ التفسير ويراجعه المعلم؛ لا يُصحَّح آليًا.</div>${note}<button class="btn" ${done ? 'disabled' : ''} onclick="wpchk()">تأكيد</button>`;
  return tshell(
    A,
    ac,
    q,
    k,
    `<div class="two qs"><div><div class="dg">${wdraw(WEBS[q.web], k.lk, o)}</div>${t === 'wbuild' || t === 'wfix' ? '' : note && t !== 'wpred' ? note : ''}</div><div>${R}</div></div>`
  );
}
SUB.wlab = () => {
  if (!S.wl) S.wl = { lk: [], sel: null, mark: {}, locked: 0, msg: '' };
  const k = S.wl;
  return (
    head('مختبر الشبكات الغذائية') +
    `<div class="card"><div class="two"><div><div class="dg">${wdraw(WEBS.w1, k.lk, { nodes: 1, arrows: 1, sel: k.sel, mark: k.mark })}</div></div><div><p>اختر الكائن المأكول ثم الكائن الذي يأكله، أو اسحب من الأول إلى الثاني. السهم يشير إلى الآكل.</p><div class="note" role="status" aria-live="polite">${k.msg || 'ابدأ باختيار كائن.'}</div><p><button class="btn g" onclick="S.wl=null;render(0)">أعد الضبط</button></p><div class="note"><b>كيف أستخدم التجربة؟</b><br>• اضغط كائنًا ثم كائنًا آخر لرسم سهم.<br>• أو اسحب بالإصبع/الفأرة من كائن إلى آخر.<br>• استخدم Tab ثم Enter للتحكم بلوحة المفاتيح.<br>• اضغط سهمًا لحذفه. الأخضر صحيح والبرتقالي يحتاج مراجعة.</div></div></div></div>`
  );
};
function whub() {
  const A = S.A,
    on = A && A.ph !== 'done';
  return journeyHub('رحلة الشبكات الغذائية', [
    ['النشاط التكيفي', 'مهام تتغير بحسب إجاباتك', on ? "go('act')" : 'startA()', G.dn.ad, on, 1],
    ['مختبر الشبكات', 'ابنِ شبكة وراقب صحة اتجاه الأسهم', "S.sub='wlab';S.wl=null;render()", G.dn.wlab]
  ]);
}
STUDENT_VIEW.web = (ac, A) => {
  let h;
  if (S.sub === 'wlab') h = SUB.wlab();
  else if (!A) h = whub();
  else if (A.ph === 'done' || A.ph === 'fi') return null;
  else h = `<div style="text-align:end;margin-bottom:8px">${sbtn()}</div>` + wtq(A, ac, ac.qs[A.id]);
  return h + (S.rw ? `<div class="rw" id="rw" role="status">⭐ ${S.rw} ⭐</div>` : '');
};

/* ───── التفسيرات المكتوبة بانتظار مراجعة المعلم ───── */
/* تفسيرات بانتظار المراجعة */
const pendEntries = (R, ac) => {
  const e = [];
  R.forEach(r => {
    if (r.A && r.A.pend)
      Object.keys(r.A.pend).forEach(id =>
        e.push({ n: r.n, sim: r.sim, l: qlab(ac.qs[id]), tx: r.A.pend[id].tx, evt: r.A.pend[id].evt })
      );
  });
  return e;
};
const pendCard = (en, t) =>
  `<div class="card" style="margin-top:14px"><h2>${t}</h2>${en.length ? en.map(e => `<div style="padding:8px 0;border-bottom:1px solid var(--ln)"><div class="row"><b>${e.n}</b>${e.sim ? '<span class="b">بيانات محاكاة</span>' : '<span class="b ok">بيانات فعلية</span>'}<span class="b wn">بانتظار المراجعة</span></div><div class="sm mu">${e.l}</div>${e.evt ? `<div class="sm">الرابط المستشهد به: ${e.evt}</div>` : ''}<div>${esc(e.tx)}</div></div>`).join('') : '<p class="mu">لا توجد إجابات تفسيرية بعد.</p>'}<p class="mu sm">لا تدخل هذه التفسيرات في حالة الإتقان قبل مراجعتك.</p></div>`;
