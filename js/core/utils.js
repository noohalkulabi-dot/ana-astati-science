/*
 * أدوات عامة: اختصار الاستعلام، الأيقونات، تنسيق الوقت، تهريب النص، الإشعار المؤقت
 */
const $ = s => document.querySelector(s);
const P = {
  home: '<path d="M3 11l9-8 9 8M5 9v11h14V9"/>',
  users:
    '<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-4 3-6 7-6s7 2 7 6M17 5a3.5 3.5 0 010 7M22 20c0-3-2-5-4-5.5"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  book: '<path d="M4 4h7a2 2 0 012 2v14a2 2 0 00-2-2H4zM20 4h-7a2 2 0 00-2 2v14a2 2 0 012-2h7z"/>',
  chart: '<path d="M4 20V4M4 20h16M8 16v-5M13 16V8M18 16v-9"/>',
  shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  sun: '<circle cx="12" cy="12" r="4"/><path d="M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.5 1.5M17.5 17.5L19 19M5 19l1.5-1.5M17.5 6.5L19 5"/>',
  moon: '<path d="M20 14A8 8 0 0110 4a8 8 0 1010 10z"/>',
  bulb: '<path d="M9 18h6M10 21h4M12 3a6 6 0 00-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0012 3z"/>',
  check: '<path d="M5 12l5 5 9-10"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  bolt: '<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>'
};
const ic = n =>
  `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${P[n]}</svg>`;
const fmt = t => {
  t = Math.max(0, t);
  return String(Math.floor(t / 60)).padStart(2, '0') + ':' + String(t % 60).padStart(2, '0');
};
/* العدد مع المعدود بالعربية: [مفرد، مثنى، جمع قلة (3–10)، تمييز مفرد (11+)]
   مثال: arCount(2, ['سؤال', 'سؤالان', 'أسئلة', 'سؤالًا']) ← «سؤالان» */
const arCount = (n, f) =>
  n === 1 ? f[0] + ' واحد' + (f[4] ? 'ة' : '') : n === 2 ? f[1] : n >= 3 && n <= 10 ? n + ' ' + f[2] : n + ' ' + f[3];
const AR_Q = ['سؤال', 'سؤالان', 'أسئلة', 'سؤالًا'],
  AR_O = ['عبارة', 'عبارتان', 'عبارات', 'عبارةً', 1],
  AR_E = ['عنصر', 'عنصران', 'عناصر', 'عنصرًا'];
/* رسم يحوي عناصر قابلة للتفاعل: role="group" بدل role="img" (UX-12، WCAG 4.1.2) */
const svgRole = h => (/tabindex="0"|onclick=|onpointerdown=/.test(h) ? h.replace(' role="img"', ' role="group"') : h);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
function toast(m) {
  const t = $('#toast');
  t.textContent = m;
  t.className = 's';
  clearTimeout(toast.i);
  toast.i = setTimeout(() => (t.className = ''), 2600);
}
