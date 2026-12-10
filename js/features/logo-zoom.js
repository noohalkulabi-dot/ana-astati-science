/*
 * تكبير الشعار: الضغط على الشعار في القائمة الجانبية يعرضه بحجم كبير.
 * يُغلق بزر الإغلاق أو بمفتاح Esc أو بالضغط خارج البطاقة، ويعود التركيز إلى الشعار.
 */
let logoOpener = null;

function logoKey(e) {
  const o = document.getElementById('lgz');
  if (!o) return;
  if (e.key === 'Escape') {
    e.preventDefault();
    logoClose();
  } else if (e.key === 'Tab') {
    /* زر الإغلاق هو العنصر الوحيد القابل للتركيز داخل النافذة */
    e.preventDefault();
    o.querySelector('button').focus();
  }
}

function logoZoom() {
  logoClose();
  logoOpener = document.activeElement;
  const o = document.createElement('div');
  o.id = 'lgz';
  o.className = 'stg-ov lgz-ov';
  o.innerHTML =
    '<div class="stg lgz" role="dialog" aria-modal="true" aria-labelledby="lgzt">' +
    '<div class="row"><h2 id="lgzt">أنا أستطيع</h2>' +
    '<button class="btn g" onclick="logoClose()" aria-label="إغلاق الشعار المكبّر">'+ic('x')+'</button></div>' +
    '<img src="img/logo.webp" width="640" height="640" alt="شعار «أنا أستطيع»: طالب عُماني يرتدي الكمّة وقبعة التخرج ويحمل كتابًا">' +
    '<p class="mu sm">علوم · نموذج أولي</p></div>';
  o.addEventListener('click', e => {
    if (e.target === o) logoClose();
  });
  document.body.appendChild(o);
  document.addEventListener('keydown', logoKey, true);
  o.querySelector('button').focus();
}

function logoClose() {
  const o = document.getElementById('lgz');
  if (!o) return;
  o.remove();
  document.removeEventListener('keydown', logoKey, true);
  const back = logoOpener && document.body.contains(logoOpener) ? logoOpener : document.getElementById('lg');
  if (back) back.focus();
  logoOpener = null;
}
