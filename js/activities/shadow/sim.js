/*
 * الظل: محاكاة موضع الدمية وطول ظلها، الرسم، والتحكم بالسحب ولوحة المفاتيح
 */
const SHL = 'ما الذي يؤثر على حجم الظل؟',
  SOC = ['أستطيع أن أفسر كيف يؤثر موضع الجسم في حجم ظله'],
  SOCs = ['أثر موضع الجسم في حجم الظل'];
L['5-1'] = [SHL, 'الحواس'];
function mkSh(o) {
  return Object.assign(
    {
      xl: 30,
      xs: 230,
      h: 10,
      x: 150,
      ox: [44, 163],
      obj: 'دمية الظل',
      src: 'مصدر الضوء',
      scr: 'الشاشة',
      lo: null,
      hi: null
    },
    o
  );
}
const shH = s => (s.h * (s.xs - s.xl)) / (s.x - s.xl);
const shro = s => {
  const H = shH(s) * 1.5,
    c = H < 40 ? 'صغير' : H < 90 ? 'متوسط' : 'كبير';
  return (
    `${s.obj} تبعد <b>${Math.round((s.x - s.xl) * 1.5)}</b> سم عن المصدر · طول الظل <b>${Math.round(H)}</b> سم (${c})` +
    (s.lo != null ? ` · المطلوب: بين ${s.lo} و${s.hi} سم` : '')
  );
};
function sdraw(s, o = {}) {
  const H = shH(s),
    cy = 85,
    hh = s.h / 2,
    Hc = Math.min(H, 150),
    int = o.int !== 0;
  let t = `<svg viewBox="0 0 260 170" role="img" aria-label="${o.alt || 'مصدر ضوء وجسم معتم وشاشة'}">`;
  if (s.lo != null) {
    const x = s.xs + 12;
    t += `<rect x="${x}" y="${cy - s.hi / 3}" width="10" height="${s.hi / 1.5}" rx="3" fill="var(--ok)" opacity=".22"/><rect x="${x}" y="${cy - s.lo / 3}" width="10" height="${s.lo / 1.5}" rx="3" fill="var(--ok)" opacity=".5"/><text x="${x + 10}" y="${cy - s.hi / 3 - 5}" font-size="9" text-anchor="start" fill="currentColor">المطلوب</text>`;
  }
  t += `<rect x="${s.xs}" y="10" width="8" height="150" rx="3" fill="var(--sf)" stroke="currentColor" stroke-width="2"/>
<polygon points="${s.x},${cy - hh} ${s.xs},${cy - Hc / 2} ${s.xs},${cy + Hc / 2} ${s.x},${cy + hh}" fill="currentColor" opacity=".16"/>
<path d="M${s.xl} ${cy}L${s.xs} ${cy - Hc / 2}M${s.xl} ${cy}L${s.xs} ${cy + Hc / 2}" stroke="var(--acc)" stroke-width="2" stroke-dasharray="5 4" fill="none"/>
<rect x="${s.xs - 6}" y="${cy - Hc / 2}" width="8" height="${Hc}" rx="2" fill="currentColor"/>
<circle cx="${s.xl}" cy="${cy}" r="10" fill="var(--acc)" style="filter:drop-shadow(0 0 8px var(--acc))"/>
${shruler(s)}<g font-size="10" fill="currentColor" text-anchor="middle"><text x="${s.xl}" y="${cy + 26}">${s.src}</text><text x="${s.xs + 4}" y="11">${s.scr}</text></g>
<g id="shobj" class="ed${int ? ' hit' : ''}" style="touch-action:none"${int ? ` tabindex="0" role="slider" aria-label="موضع ${s.obj}" aria-valuemin="${s.ox[0]}" aria-valuemax="${s.ox[1]}" aria-valuenow="${s.x}" aria-valuetext="تبعد ${Math.round((s.x - s.xl) * 1.5)} سم عن المصدر" onpointerdown="shdn(event)" onkeydown="shkey(event)"` : ''}><rect x="${s.x - 16}" y="${cy - hh - 8}" width="32" height="${s.h + 16}" fill="transparent"/><rect class="fr" x="${s.x - 12}" y="${cy - hh - 6}" width="24" height="${s.h + 12}" rx="6"/><rect x="${s.x - 5}" y="${cy - hh}" width="10" height="${s.h}" rx="2" fill="currentColor"/><text x="${s.x}" y="${cy + hh + 14}" font-size="11" fill="currentColor" text-anchor="middle">${int ? '⇄' : ''}</text><text x="${s.x}" y="${cy - hh - 8}" font-size="10" fill="currentColor" text-anchor="middle">${s.obj}</text></g></svg>`;
  return svgRole(t);
}
/* ---- نشاط الظل (كتاب الخامس 5-4: أحجام الظل) ---- */
const shruler = s => {
  let t =
    '<g stroke="currentColor" stroke-width="1" fill="currentColor" font-size="7" text-anchor="middle" opacity=".7">';
  for (let d = 0; d <= 200; d += 20) {
    const x = s.xl + d / 1.5;
    if (x > s.xs - 4) break;
    t += `<path d="M${x} 154V159"/>${d % 100 === 0 ? `<text x="${x}" y="168" stroke="none">${d}</text>` : ''}`;
  }
  return t + '<path d="M' + s.xl + ' 154H' + Math.min(s.xs - 4, s.xl + 200 / 1.5) + '"/></g>';
};
const shbox = (s, int, id) => `<div class="dg"${id === 0 ? '' : ' id="shw"'}>${sdraw(s, { int })}</div>`;
const shctl = (s, off) =>
  `<div class="shc" dir="ltr"><button class="btn g" ${off ? 'disabled' : ''} aria-label="◀ المصدر: حرّك الجسم نحو مصدر الضوء" onclick="shstep(-10)">◀ المصدر</button><input id="shs" type="range" dir="ltr" ${off ? 'disabled' : ''} min="${s.ox[0]}" max="${s.ox[1]}" step="1" value="${s.x}" aria-label="موضع الجسم" oninput="shpos(+this.value)"><button class="btn g" ${off ? 'disabled' : ''} aria-label="الشاشة ▶: حرّك الجسم نحو الشاشة" onclick="shstep(10)">الشاشة ▶</button></div>`;
const SHC = () => (S.sub === 'shlab' ? S.shl : S.tk);
function shUpd(keep) {
  const k = SHC();
  if (!k || !k.sh) return;
  const s = k.sh,
    w = $('#shw'),
    r = $('#shr'),
    g = $('#shgo'),
    sl = $('#shs');
  if (w) w.innerHTML = sdraw(s, { int: k.locked ? 0 : 1 });
  if (r) r.innerHTML = shro(s);
  if (g) g.disabled = !k.mv || (S.A && S.A.ans !== null);
  if (sl) sl.value = s.x;
  if (keep) {
    const o = $('#shobj');
    o && o.focus && o.focus();
  }
}
function shpos(v, keep) {
  const k = SHC();
  if (!k || !k.sh || k.locked) return;
  const s = k.sh;
  s.x = Math.round(Math.max(s.ox[0], Math.min(s.ox[1], v)));
  if (Math.abs(s.x - s.x0) >= 20) k.mv = 1;
  if (k.mv && S.sub === 'shlab') award('slab', 10, 'مستكشف الظل');
  shUpd(keep);
}
function shstep(d, keep) {
  const k = SHC();
  if (k && k.sh) shpos(k.sh.x + d, keep);
  sfx('pick');
}
function shkey(e) {
  const d = { ArrowLeft: -5, ArrowRight: 5, ArrowDown: -5, ArrowUp: 5 }[e.key];
  if (d) {
    e.preventDefault();
    shstep(d, 1);
  }
}
function shdn(ev) {
  const k = SHC();
  if (!k || k.locked) return;
  ev.preventDefault();
  window.addEventListener('pointermove', shmv);
  window.addEventListener('pointerup', shup, { once: true });
}
function shmv(e) {
  const sv = $('#shw svg');
  if (!sv) return;
  const r = sv.getBoundingClientRect();
  shpos(((e.clientX - r.left) * 260) / r.width);
}
function shup() {
  window.removeEventListener('pointermove', shmv);
  render(0);
}
function shreset() {
  const k = SHC();
  k.sh.x = k.sh.x0;
  k.mv = 0;
  sfx('pick');
  render(0);
}
function shfix() {
  const k = S.tk,
    q = k.q,
    H = shH(k.sh) * 1.5,
    inb = H >= k.sh.lo && H <= k.sh.hi;
  if (q.ty === 'shadv') {
    if (inb) {
      k.pos = 1;
      k.fb = null;
      sfx('ok');
    } else {
      k.bad = 1;
      k.fb = { t: 'الظل لم يصل إلى الحجم المطلوب بعد. ' + q.h[0] };
      sfx('again');
    }
    render(0);
  } else tkend(inb);
}
TI_INIT.push((k, q) => {
  if (q.mksh) {
    k.sh = q.mksh();
    k.sh.x0 = k.sh.x;
  }
  if (q.shs) k.shs = q.shs.map(f => f());
  k.stage = 0;
  k.mv = 0;
  k.bad = 0;
  k.pos = 0;
});
