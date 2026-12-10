/*
 * إرسال النشاط كرابط أو رمز (بلا خادم): الترميز، الفتح، بطاقة المشاركة، صفحة «لديّ رمز نشاط»
 */
const SHR = { c: '', u: '' };
const shEnc = ac =>
  btoa(JSON.stringify({ v: 1, l: ac.lid, o: ac.os, e: ac.ex }))
    .replace(/\+/g, '-')
    .replace(/\//g, '_')
    .replace(/=+$/, '');
const shUrl = c =>
  /^https?:$/.test(location.protocol) ? location.href.split('#')[0].replace(/"/g, '%22') + '#a=' + c : '';
function shParse(s) {
  s = String(s || '').trim();
  if (!s || s.length > 900) return null;
  const m = s.match(/[#&?]a=([A-Za-z0-9_-]+)/);
  let c = m ? m[1] : s;
  if (!/^[A-Za-z0-9_-]{8,600}$/.test(c)) return null;
  let o;
  try {
    c = c.replace(/-/g, '+').replace(/_/g, '/');
    while (c.length % 4) c += '=';
    o = JSON.parse(atob(c));
  } catch (e) {
    return null;
  }
  if (
    !o ||
    typeof o !== 'object' ||
    o.v !== 1 ||
    typeof o.l !== 'string' ||
    !Object.prototype.hasOwnProperty.call(LES, o.l)
  )
    return null;
  const C = LES[o.l];
  if (
    !Array.isArray(o.o) ||
    !o.o.length ||
    o.o.length > 6 ||
    !o.o.every(k => Number.isInteger(k) && k >= 0 && k < C.oc.length)
  )
    return null;
  const os = [...new Set(o.o)].sort((a, b) => a - b),
    e = Array.isArray(o.e) ? o.e : [];
  if (
    e.length > 20 ||
    !e.every(
      x =>
        typeof x === 'string' &&
        x.length <= 8 &&
        !/^[gbmaf]\d$/.test(x) &&
        Object.prototype.hasOwnProperty.call(C.bk, x) &&
        os.includes(C.bk[x].k)
    )
  )
    return null;
  return { l: o.l, o: os, e: [...new Set(e)] };
}
/* فتح نشاط من رابط أو رمز؛ النشاط المفتوح بالرمز لا يستبدله اختيار الصف */
function shOpen(c, quiet) {
  const r = shOpenCore(c, quiet);
  if (r && S.act) S.act.gpin = 1;
  return r;
}
function shOpenCore(c, quiet) {
  if (
    typeof Attempts !== 'undefined' &&
    Attempts &&
    Attempts.cur &&
    Attempts.cur.status === 'active' &&
    S.A &&
    S.A.ph !== 'done'
  ) {
    toast('لديك محاولة قيد التنفيذ؛ أنهِها ثم افتح النشاط الجديد');
    return false;
  }
  clearInterval(T);
  S.sub = null;
  S.tk = null;
  Object.assign(G, { pts: 0, st: 0, bd: [], dn: {} });
  S.act = build(c.o, c.e, c.l);
  S.A = null;
  S.done = null;
  S.fromT = 0;
  S.fromS = 0;
  S.role = 'student';
  S.view = 'home';
  if (!quiet) toast('فُتح النشاط الذي أرسله معلمك');
  render();
  return true;
}
function shHash() {
  if (!/^#a=/.test(location.hash)) return;
  const c = shParse(location.hash);
  if (!c) {
    toast('تعذّر فتح الرابط؛ انسخه كاملًا أو اطلب رمزًا جديدًا من معلمك');
    return;
  }
  shOpen(c, 1);
}
addEventListener('hashchange', shHash);
function openCode() {
  const e = $('#cin'),
    er = $('#cerr'),
    c = shParse(e && e.value);
  if (!c) {
    if (er) {
      er.textContent = 'الرمز غير صالح. انسخه كاملًا من رسالة معلمك.';
      er.hidden = false;
    }
    if (e) e.focus();
    return;
  }
  shOpen(c);
}
function shCopy(w) {
  const t = w === 'url' ? SHR.u : SHR.c,
    ok = () => toast(w === 'url' ? 'نُسخ رابط النشاط' : 'نُسخ رمز النشاط'),
    fb = () => {
      const e = $(w === 'url' ? '#shu' : '#shc');
      if (e) {
        e.focus();
        e.select();
        try {
          document.execCommand('copy');
          ok();
        } catch (x) {
          toast('حدّد النص وانسخه يدويًا');
        }
      }
    };
  if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, fb);
  else fb();
}
function shShare() {
  navigator
    .share(SHR.u ? { title: 'نشاط علوم', url: SHR.u } : { title: 'نشاط علوم', text: 'رمز النشاط: ' + SHR.c })
    .catch(() => {});
}
function shareCard(ac) {
  const c = shEnc(ac),
    u = shUrl(c);
  SHR.c = c;
  SHR.u = u;
  const st =
    'style="width:100%;font:inherit;padding:10px;border-radius:12px;border:1px solid var(--bd);background:var(--sf);color:var(--ink)"';
  return `<div class="card" style="margin-top:14px"><h3>إرسال النشاط للطلبة</h3><p class="mu">أرسل الرابط أو الرمز لطلبتك ليفتحوا النشاط نفسه.</p>${u ? `<label class="f" for="shu">رابط النشاط</label><input id="shu" readonly dir="ltr" value="${u}" ${st} onfocus="this.select()">` : '<div class="note">لا يتوفر رابط مباشر في هذا العرض؛ استعمل الرمز أدناه. يعمل الرابط الكامل بعد نشر الصفحة على موقع.</div>'}<label class="f" for="shc">رمز النشاط</label><input id="shc" readonly dir="ltr" value="${c}" ${st} onfocus="this.select()"><p class="row" style="justify-content:flex-start">${u ? '<button class="btn" onclick="shCopy(&quot;url&quot;)">نسخ رابط النشاط</button>' : ''}<button class="btn ${u ? 'g' : ''}" onclick="shCopy(&quot;code&quot;)">نسخ الرمز</button>${navigator.share ? '<button class="btn g" onclick="shShare()">مشاركة</button>' : ''}</p><div class="note">الرابط يفتح النشاط على جهاز الطالب فقط، ولا تصل النتائج إليك في هذا النموذج التجريبي؛ لا تشارك بيانات طلاب.</div></div>`;
}
function codeBox() {
  return `<div class="card" style="margin-top:14px"><h3>لديّ رمز نشاط</h3><p class="mu">الصق الرمز أو الرابط الذي أرسله معلمك.</p><div class="row" style="justify-content:flex-start;align-items:flex-end"><div style="flex:1;min-width:200px"><label class="f" for="cin" style="margin-top:0">رمز النشاط أو رابطه</label><input id="cin" dir="ltr" autocomplete="off" style="width:100%;font:inherit;padding:10px;border-radius:12px;border:1px solid var(--bd);background:var(--sf);color:var(--ink)" onkeydown="if(event.key==='Enter')openCode()"></div><button class="btn" onclick="openCode()">افتح</button></div><div id="cerr" class="err" role="alert" hidden></div></div>`;
}
const codeBusy = () =>
  typeof Attempts !== 'undefined' &&
  Attempts &&
  Attempts.cur &&
  Attempts.cur.status === 'active' &&
  S.A &&
  S.A.ph !== 'done';
/* صفحة «لديّ رمز نشاط» في القائمة الجانبية للطالب */
NAV.student.splice(2, 0, ['bulb', 'لديّ رمز نشاط', 'code']);
