/*
 * شاشات الإدارة: المعلمون (مع الإضافة اليدوية)، الأمان والإصدارات
 */
V.admin.tch = () =>
  `<div class="card"><div class="row"><h2>حسابات المعلمين</h2><button class="btn" onclick="tchOpen()" aria-expanded="${S.ta.open ? 'true' : 'false'}">${ic('plus')} إضافة معلم</button></div>${tchForm()}<table>${S.tch.map((x, i) => `<tr><td>${esc(x[0])}<div class="mu">${esc(x[1])}</div></td><td>${x[2] ? '<span class="b ok">فعّال</span>' : '<span class="b">معطّل</span>'}</td><td><button class="sw ${x[2] ? 'on' : ''}" role="switch" aria-checked="${!!x[2]}" aria-label="تفعيل ${esc(x[0])}" onclick="S.tch[${i}][2]^=1;render(0)"></button></td></tr>`).join('')}</table><p class="mu">الإدارة وحدها تنشئ الحسابات؛ لا تسجيل ذاتي. الأسماء والمدارس هنا تجريبية.</p></div>`;
V.admin.sec = () =>
  `<div class="grid"><div class="card"><div class="mu">إصدار عقد البيانات</div><h2 style="margin:4px 0" dir="ltr">${typeof MODEL_VER !== 'undefined' ? MODEL_VER : '—'}</h2><span class="b wn">نموذج تجريبي</span></div><div class="card"><div class="mu">الذكاء الاصطناعي الخارجي</div><h2 style="margin:4px 0">معطّل</h2><span class="b ok">لا تُرسل استجابات القاصرين</span></div><div class="card"><div class="mu">حفظ المحاولات</div><h2 style="margin:4px 0">محلي على هذا الجهاز</h2><span class="b">IndexedDB</span></div></div><div class="two" style="margin-top:16px"><div class="card"><h2>ما يتوفر في النموذج</h2><ul><li>سجل أحداث لمحاولة الطالب (بدء، إجابة، تلميح، تمديد، تسليم) مع تحقق من اتصال التسلسل.</li><li>بصمة إصدار لكل نشاط؛ إن تغيّرت البصمة عند الاستعادة تُعلَّم المحاولة «غير متوافقة».</li><li>التلميحات نصوص مكتوبة مسبقًا ومفحوصة.</li></ul></div><div class="card"><h2>ما لا يتوفر بعد</h2><ul><li>سجل تدقيق لأفعال الإدارة.</li><li>موافقات أولياء الأمور وتسجيل الدخول.</li><li>سجل إصدارات للمحتوى وتاريخ نشره.</li></ul><div class="note">هذه الثلاثة تعمل في النسخة الآمنة (الخادم) التي تُختبر على المحاكي، وليس في هذا النموذج.</div></div></div>`;

/* ───── إضافة معلم يدويًا (الاسم والمدرسة) ───── */
S.ta = S.ta || { open: 0, n: '', s: '', err: '' };
var F =
  'style="min-height:44px;padding:8px 12px;border:2px solid var(--bd);border-radius:10px;background:var(--sf);color:var(--ink);font:inherit;width:100%;box-sizing:border-box"';
/* نموذج إدخال المعلم الجديد (يظهر بعد الضغط على «إضافة معلم») */
function tchForm() {
  var a = S.ta;
  var f = a.open
    ? '<form class="card" style="box-shadow:none;margin:12px 0" onsubmit="tchSave();return false" aria-labelledby="tfh"><h3 id="tfh" style="margin-top:0">بيانات المعلم الجديد</h3>' +
      '<label class="f" for="tn">اسم المعلم</label><input id="tn" ' +
      F +
      ' maxlength="60" autocomplete="off" value="' +
      esc(a.n) +
      '" oninput="S.ta.n=this.value" placeholder="مثال: أحمد بن سالم">' +
      '<label class="f" for="ts">المدرسة</label><input id="ts" ' +
      F +
      ' maxlength="80" autocomplete="off" value="' +
      esc(a.s) +
      '" oninput="S.ta.s=this.value" placeholder="مثال: مدرسة الشاطئ للتعليم الأساسي">' +
      (a.err ? '<div class="fb wn" role="alert" style="margin-top:10px">' + esc(a.err) + '</div>' : '') +
      '<p class="row" style="justify-content:flex-start;margin-bottom:0"><button class="btn" type="submit">حفظ المعلم</button><button class="btn g" type="button" onclick="tchCancel()">إلغاء</button></p></form>'
    : '';
  return f;
}
function tchOpen() {
  S.ta = { open: 1, n: '', s: '', err: '' };
  render(0);
  setTimeout(function () {
    var i = document.getElementById('tn');
    i && i.focus();
  }, 30);
}
function tchCancel() {
  S.ta = { open: 0, n: '', s: '', err: '' };
  render(0);
}
function tchSave() {
  var a = S.ta,
    n = (a.n || '').replace(/\s+/g, ' ').trim(),
    sc = (a.s || '').replace(/\s+/g, ' ').trim(),
    e = '';
  if (n.length < 2) e = 'اكتب اسم المعلم (حرفان على الأقل).';
  else if (sc.length < 2) e = 'اكتب اسم المدرسة (حرفان على الأقل).';
  else if (
    S.tch.some(function (x) {
      return x[0] === n && x[1] === sc;
    })
  )
    e = 'هذا المعلم مسجّل في المدرسة نفسها.';
  if (e) {
    a.err = e;
    render(0);
    setTimeout(function () {
      var i = document.getElementById(n.length < 2 ? 'tn' : 'ts');
      i && i.focus();
    }, 30);
    return;
  }
  S.tch.push([n, sc, 1]);
  S.ta = { open: 0, n: '', s: '', err: '' };
  toast('أُضيف المعلم: ' + n);
  render(0);
}
