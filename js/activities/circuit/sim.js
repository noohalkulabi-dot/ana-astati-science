/*
 * الدائرة الكهربائية: المحاكاة (هل يضيء المصباح؟)، الرموز، الرسم، السحب والإفلات
 */
const GEO = [
  [
    [40, 40],
    [220, 40],
    [220, 130],
    [40, 130]
  ],
  [
    [70, 40],
    [190, 40],
    [190, 135],
    [70, 135]
  ],
  [
    [130, 35],
    [225, 95],
    [130, 145],
    [35, 95]
  ],
  [
    [30, 55],
    [110, 35],
    [230, 55],
    [130, 140]
  ]
];
const PN = { b: 'بطارية', l: 'مصباح', s: 'مفتاح', w: 'سلك' };
PN.b = 'خلية 1.5V';
PN.b2 = 'بطارية 3V';
const WHY = {
  nobat: 'لا توجد بطارية تدفع التيار.',
  nolamp: 'لا يوجد مصباح في الدائرة.',
  empty: 'يوجد مكان فارغ يقطع المسار.',
  sw: 'المفتاح مفتوح فالمسار منقطع.',
  cut: 'السلك مفصول فالمسار منقطع.',
  mis: 'طرف السلك غير موصول بالمكان الصحيح.',
  short: 'المسار يتجاوز المصباح فلا يمرّ التيار فيه.',
  ok: 'المسار مغلق من البطارية إلى المصباح وعودةً.'
};
const typ = e => (e.fill !== undefined ? e.fill : e.t);
const rot = (a, r) => a.slice(r).concat(a.slice(0, r));
function sim(sc) {
  let bat = null,
    lamp = null,
    why = '';
  const con = [];
  sc.e.forEach((e, i) => {
    const t = typ(e),
      a = i,
      b = e.to !== undefined ? e.to : (i + 1) % 4;
    if (t === 'b' || t === 'b2') bat = [a, b];
    else if (t === 'l') {
      lamp = [a, b];
      con.push([a, b, 1]);
    } else if ((t === 'w' && !e.cut) || (t === 's' && e.on)) con.push([a, b]);
    if (!why) {
      if (e.t === 'x' && !e.fill) why = 'empty';
      else if (t === 's' && !e.on) why = 'sw';
      else if (t === 'w' && e.cut) why = 'cut';
      else if (e.to === 4) why = 'mis';
    }
  });
  if (!bat) return { lit: 0, why: 'nobat' };
  if (!lamp) return { lit: 0, why: 'nolamp' };
  const cn = sk => {
    const p = [0, 1, 2, 3, 4],
      f = x => (p[x] === x ? x : (p[x] = f(p[x])));
    con.forEach(c => {
      if (!(sk && c[2])) p[f(c[0])] = f(c[1]);
    });
    return f(bat[0]) === f(bat[1]);
  };
  if (cn(0)) return cn(1) ? { lit: 0, why: 'short' } : { lit: 1, why: 'ok' };
  return { lit: 0, why: why || 'empty' };
}
function mkS(g, r, o = {}) {
  const e = rot(
      [{ t: 'b' }, { t: 'l' }, { t: 's', on: o.on === undefined ? 1 : o.on }, { t: 'w', cut: o.cut ? 1 : 0 }],
      r
    ),
    sc = { g, e };
  if (o.miss) {
    const i = e.findIndex(x => x.t === o.miss);
    e[i] = { t: 'x', fill: null, need: o.miss };
  }
  if (o.mis) {
    const j = e.findIndex(x => x.t === 'w'),
      p = GEO[g][(j + 1) % 4];
    e[j].to = 4;
    sc.x = [p[0] + 14, p[1] - 18];
  }
  return sc;
}
function mkB(g, pre = {}) {
  return {
    g,
    e: [0, 1, 2, 3].map(i => (pre[i] ? { t: 'x', fill: pre[i], lock: 1, on: 0 } : { t: 'x', fill: null }))
  };
}
const faultIdx = sc =>
  sc.e.findIndex(
    e => (typ(e) === 's' && !e.on) || (typ(e) === 'w' && (e.cut || e.to === 4)) || (e.t === 'x' && !e.fill)
  );
const SYB = n => {
  const x0 = -6 * n + 1;
  let s = `<path d="M-27 0H${x0}M${x0 + (n - 1) * 12 + 6} 0H27"/>`;
  for (let i = 0; i < n; i++) {
    const a = x0 + i * 12;
    s += `<path d="M${a}-14V14M${a + 6}-8V8" stroke-width="5"/>`;
    if (i < n - 1) s += `<path d="M${a + 6} 0H${a + 12}" stroke-width="2"/>`;
  }
  return s + `<text x="${x0 - 8}" y="-9" font-size="13" fill="currentColor" stroke="none">+</text>`;
};
const symSvg = (t, e) =>
  `<svg viewBox="-30 -20 60 40" width="64" height="40" aria-hidden="true"><g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">${SY(t, e || {}, false)}</g></svg>`;
const symIcon = t => symSvg(t, { on: 1 });
const SY = (t, e, lit) =>
  t === 'b' || t === 'b2'
    ? SYB(t === 'b2' ? 2 : e.n || 1)
    : t === 'l'
      ? `<path d="M-27 0H-15M15 0H27"/><circle r="15" fill="${lit ? 'var(--acc)' : 'var(--sf)'}" fill-opacity="${lit ? e.br || 1 : 1}" style="${lit ? 'filter:drop-shadow(0 0 ' + Math.round(3 + 5 * (e.br || 1)) + 'px var(--acc))' : ''}"/><path d="M-7-7L7 7M-7 7L7-7" stroke-width="2"/>`
      : t === 's'
        ? `<path d="M-27 0H-16M16 0H27"/><circle cx="-16" r="3.5" fill="currentColor"/><circle cx="16" r="3.5" fill="currentColor"/><path d="${e.on ? 'M-16 0L16 0' : 'M-16 0L11-16'}" stroke="${e.on ? 'currentColor' : 'var(--warn)'}"/>`
        : t === 'w'
          ? '<path d="M-27 0H27"/>'
          : '<rect x="-25" y="-13" width="50" height="26" rx="6" stroke-dasharray="4 3" stroke="var(--mu)" stroke-width="2"/>';
function draw(sc, o = {}) {
  const Q4 = GEO[sc.g].concat([sc.x || [0, 0]]),
    r = sim(sc),
    lit = r.lit && o.run !== false,
    cx = 130,
    cy = 88,
    neu = o.m === 'tap' || o.int === 0,
    nb = sc.e.reduce((a, e) => a + (typ(e) === 'b2' ? 2 : typ(e) === 'b' ? e.n || 1 : 0), 0) || 1,
    nl = sc.e.filter(e => typ(e) === 'l').length || 1,
    brt = 0.3 + (0.7 * Math.min(nb / nl, 2)) / 2;
  let s = `<svg viewBox="0 0 260 170" role="img" aria-label="${o.alt || 'رسم دائرة كهربائية'}">`;
  if (lit)
    s += `<polygon class="flow" points="${Q4.slice(0, 4)
      .map(p => p.join(','))
      .join(' ')}"/>`;
  sc.e.forEach((e, i) => {
    const a = Q4[i],
      b = Q4[e.to !== undefined ? e.to : (i + 1) % 4],
      t = typ(e),
      mx = (a[0] + b[0]) / 2,
      my = (a[1] + b[1]) / 2,
      dx = b[0] - a[0],
      dy = b[1] - a[1],
      Ln = Math.hypot(dx, dy) || 1,
      ux = dx / Ln,
      uy = dy / Ln,
      deg = (Math.atan2(dy, dx) * 180) / Math.PI,
      can =
        o.int !== 0 &&
        (o.m === 'tap' || t === 's' || e.t === 'x' || (t === 'w' && (e.cut || e.to === 4 || o.lab))),
      nm =
        e.t === 'x' && !e.fill
          ? 'مكان فارغ'
          : t === 'w'
            ? e.t === 'x'
              ? 'سلك'
              : !neu && e.cut
                ? 'سلك مفصول'
                : ''
            : t === 's' && !neu
              ? e.on
                ? 'مفتاح مغلق'
                : 'مفتاح مفتوح'
              : PN[t] || '';
    s += `<g class="ed${can ? ' hit' : ''}"${can ? ` tabindex="0" role="button" aria-label="${nm || 'سلك'}" ${e.t === 'x' && !e.fill && !e.lock ? `data-slot="${i}"` : ''} onclick="act(${i})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();act(${i})}"` : ''}>`;
    if (can)
      s += `<circle cx="${mx}" cy="${my}" r="24" fill="transparent"/><circle class="fr" cx="${mx}" cy="${my}" r="27"/>`;
    if (o.sel === i)
      s += `<circle cx="${mx}" cy="${my}" r="27" fill="none" stroke="var(--pri)" stroke-width="3" stroke-dasharray="5 4"/>`;
    s += '<g fill="none" stroke="currentColor" stroke-width="3" stroke-linecap="round">';
    if (t === 'w' && e.cut) {
      const p1 = [mx - ux * 13, my - uy * 13],
        p2 = [mx + ux * 13, my + uy * 13];
      s += `<path d="M${a} L${p1} M${p2} L${b}"/><circle cx="${p1[0]}" cy="${p1[1]}" r="3.5" fill="currentColor"/><circle cx="${p2[0]}" cy="${p2[1]}" r="3.5" fill="currentColor"/>`;
    } else if (t === 'w') {
      s += `<path d="M${a} L${b}"/>`;
      if (e.to === 4) s += `<circle cx="${b[0]}" cy="${b[1]}" r="6" class="free"/>`;
    } else
      s += `<path d="M${a} L${b}"/><g transform="translate(${mx} ${my}) rotate(${deg})"><rect x="-27" y="-17" width="54" height="34" rx="8" class="bg"/>${SY(t, { ...e, br: brt }, lit)}</g>`;
    s += '</g>';
    let vx = -uy,
      vy = ux;
    if ((mx - cx) * vx + (my - cy) * vy < 0) {
      vx = -vx;
      vy = -vy;
    }
    /* السلك الجانبي (عمودي): التسمية فوق الرمز على سلكه نفسه، بهالة بلون الخلفية حتى لا يقطعها السلك.
       لا تخرج عن الرسم ولا تلتقي بتسمية السلك المقابل. */
    const side = Math.abs(vx) > Math.abs(vy);
    if (nm)
      s += side
        ? `<text x="${mx}" y="${Math.max(17, my - 32)}" text-anchor="middle" font-size="11" fill="currentColor" stroke="var(--sf2)" stroke-width="5" stroke-linejoin="round" paint-order="stroke" opacity=".9">${nm}</text>`
        : `<text x="${mx}" y="${Math.min(163, Math.max(17, my + vy * 32 + 4))}" text-anchor="middle" font-size="11" fill="currentColor" opacity=".85">${nm}</text>`;
    s += '</g>';
  });
  if (o.node)
    [0, 1, 2, 3].forEach(n => {
      const p = Q4[n];
      s += `<g class="hit ed" tabindex="0" role="button" aria-label="موضع توصيل ${n + 1}" onclick="N(${n})" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();N(${n})}"><circle cx="${p[0]}" cy="${p[1]}" r="11" class="nd"/><circle class="fr" cx="${p[0]}" cy="${p[1]}" r="15"/></g>`;
    });
  return svgRole(s + '</svg>');
}
function diagram(d, alt) {
  const id = (S.A && S.A.id) || 'g0',
    c0 = id.charCodeAt(0),
    c1 = id.charCodeAt(1) || 0;
  return draw(mkS((c0 + c1) % 4, (c0 * 3 + c1) % 4, { on: d[0], cut: d[1] }), { int: 0, alt });
}
const cscene = (c, l, g) => ({
  g: g || 1,
  e: [{ t: 'b', n: c }, { t: 'l' }, l > 1 ? { t: 'l' } : { t: 'w' }, { t: 's', on: 1 }]
});
const ratioTx = (c, l) => {
  const r = c / l;
  return r < 1 ? 'خافت' : r === 1 ? 'عادي' : r <= 2 ? 'ساطع' : 'ساطع جدًا';
};

/* ───── لوحة التركيب والسحب والإفلات ───── */
const tray = k =>
  `${k.tray.length ? '<p class="trayhint" id="trayhint"><b>كيف أركّب؟</b> اسحب الجزء إلى مكان فارغ في المخطط، أو اضغطه ثم اضغط المكان.</p>' : ''}<div class="tray" aria-label="الأجزاء المتاحة"${k.tray.length ? ' aria-describedby="trayhint"' : ''}>${k.tray.map(t => `<button class="pc${k.hold === t ? ' on' : ''}" onpointerdown="pdn(event,'${t}')" onclick="hold('${t}')">${symIcon(t)} ${PN[t]}</button>`).join('') || '<span class="mu sm">وُضعت كل الأجزاء</span>'}</div>`;
const board = (k, alt, int) =>
  `<div class="dg">${draw(k.sc, { m: k.m, lab: k.lab, sel: k.sel, run: k.run !== 0, int: int === 0 ? 0 : 1, alt, node: int !== 0 && k.sel != null && k.sc.e[k.sel] && k.sc.e[k.sel].to === 4 })}</div>${k.tray ? tray(k) : ''}`;
const CUR = () => (S.sub === 'eng' ? S.eng.k : S.sub === 'flt' ? S.flt.k : S.sub === 'lab' ? S.lab.k : S.tk);
let DR = null;
function pdn(ev, t) {
  if (ev.button > 0) return;
  DR = { t, x: ev.clientX, y: ev.clientY };
  document.addEventListener('pointermove', pmv);
  document.addEventListener('pointerup', pup, { once: true });
}
function pmv(e) {
  if (!DR) return;
  if (!DR.g && Math.hypot(e.clientX - DR.x, e.clientY - DR.y) > 6) {
    DR.g = document.createElement('div');
    DR.g.className = 'ghost';
    DR.g.textContent = PN[DR.t];
    document.body.appendChild(DR.g);
  }
  if (DR.g) {
    DR.g.style.left = e.clientX + 'px';
    DR.g.style.top = e.clientY + 'px';
  }
}
function pup(e) {
  document.removeEventListener('pointermove', pmv);
  const d = DR;
  DR = null;
  if (!d || !d.g) return;
  d.g.remove();
  S.nc = 1;
  setTimeout(() => (S.nc = 0), 60);
  const el = document.elementFromPoint(e.clientX, e.clientY),
    sl = el && el.closest && el.closest('[data-slot]');
  if (sl) {
    const k = CUR();
    if (k && k.tray && k.tray.includes(d.t)) {
      put(k, +sl.dataset.slot, d.t);
      post(k);
      render(0);
    }
  }
}
function hold(t) {
  if (S.nc) return;
  const k = CUR();
  k.hold = k.hold === t ? null : t;
  sfx('pick');
  render(0);
}
function put(k, i, t) {
  const e = k.sc.e[i];
  e.fill = t;
  if (t === 's') e.on = 0;
  k.tray.splice(k.tray.indexOf(t), 1);
  k.hold = null;
  if (k.run !== undefined) k.run = 0;
  sfx('pick');
}
function act(i) {
  const k = CUR();
  if (!k) return;
  const e = k.sc.e[i];
  if (k.m === 'tap') {
    if (S.sub === 'flt') return fFind(i);
    k.sel = i;
    sfx('pick');
    return render(0);
  }
  if (e.t === 'x') {
    if (!e.fill) {
      if (k.hold) put(k, i, k.hold);
    } else if (e.fill === 's') {
      e.on = e.on ? 0 : 1;
      sfx('pick');
    } else if (!e.lock) {
      k.tray.push(e.fill);
      e.fill = null;
      sfx('pick');
    }
  } else if (e.t === 's') {
    e.on = e.on ? 0 : 1;
    sfx('pick');
  } else if (e.t === 'w') {
    if (e.to === 4) {
      k.sel = k.sel === i ? null : i;
      k.msg = '';
    } else if (e.cut) {
      e.cut = 0;
      sfx('pick');
    } else if (k.lab) {
      e.cut = 1;
      sfx('pick');
    }
  }
  if (k.run !== undefined) k.run = 0;
  post(k);
  render(0);
}
function N(n) {
  const k = CUR(),
    j = k.sel,
    e = k.sc.e[j];
  if (n === (j + 1) % 4) {
    delete e.to;
    k.sel = null;
    k.msg = '';
    sfx('ok');
  } else {
    k.msg = 'هذا المكان لا يكمل المسار؛ جرّب مكانًا آخر.';
    sfx('again');
  }
  post(k);
  render(0);
}
function post(k) {
  if (S.sub === 'flt') {
    const F = S.flt;
    if (F.ph === 'fix' && sim(k.sc).lit) {
      F.ph = 'won';
      award('f' + F.r, 10, F.r === 2 ? 'محقق العطل' : 0);
      sfx('ok');
    }
  } else if (
    !S.sub &&
    S.tk &&
    S.A &&
    S.A.ans === null &&
    (S.tk.q.ty === 'tog' || S.tk.q.ty === 'fix') &&
    sim(k.sc).lit
  )
    tkend(true);
}
