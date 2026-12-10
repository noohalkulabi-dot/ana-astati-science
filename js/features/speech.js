/*
 * UX-29 (قرار 10 ديسمبر): قراءة السؤال وخياراته بصوت المتصفح العربي — في كل الأسئلة، بما فيها التشخيص والتحقق النهائي.
 * أداة وصول لا مساعدة في المحتوى: تقرأ نص السؤال والخيارات كما هي فقط، ولا تقرأ تلميحًا ولا إجابة.
 * لا يُرسل شيء إلى خدمة خارجية (speechSynthesis في الجهاز). إن لم يتوفر صوت عربي لا يظهر الزر.
 * للتراجع: احذف سطر هذا الملف من index.html.
 */
try {
  (function () {
    var SS = window.speechSynthesis;
    if (!SS || typeof SpeechSynthesisUtterance === 'undefined') return;
    var voice = null,
      speaking = false,
      lastQ = '';
    var pick = function () {
      var v = SS.getVoices() || [];
      voice = v.find(function (x) { return /^ar(-|_|$)/i.test(x.lang); }) || null;
      return voice;
    };
    var text = function () {
      var q = document.querySelector('#main p.q');
      if (!q) return '';
      var t = q.innerText.trim(),
        o = [].slice.call(document.querySelectorAll('#main .opt')).map(function (b) { return b.innerText.trim(); }).filter(Boolean);
      var ORD = ['الأول', 'الثاني', 'الثالث', 'الرابع', 'الخامس', 'السادس'],
        end = function (x) { return /[.؟?!:]$/.test(x) ? x : x + '.'; };
      return o.length
        ? end(t) + ' ' + o.map(function (x, i) { return 'الخيار ' + (ORD[i] || i + 1) + ': ' + end(x); }).join(' ')
        : end(t);
    };
    var label = function (b) {
      b.innerHTML = speaking ? ic('stop') + ' إيقاف القراءة' : ic('spk') + ' استمع';
      b.setAttribute('aria-label', speaking ? 'إيقاف القراءة' : 'استمع إلى السؤال');
      b.setAttribute('aria-pressed', speaking ? 'true' : 'false');
    };
    window.speakQ = function () {
      var b = document.getElementById('spkbtn');
      if (speaking) {
        SS.cancel();
        speaking = false;
        if (b) label(b);
        return;
      }
      var t = text();
      if (!t || !pick()) return;
      SS.cancel();
      var u = new SpeechSynthesisUtterance(t);
      u.voice = voice;
      u.lang = voice.lang;
      u.rate = 0.9;
      u.onend = u.onerror = function () {
        speaking = false;
        var x = document.getElementById('spkbtn');
        if (x) label(x);
      };
      speaking = true;
      if (b) label(b);
      SS.speak(u);
    };
    var sync = function () {
      var q = document.querySelector('#main p.q'),
        on = S.role === 'student' && S.A && (S.A.ph === 'learn' || S.A.ph === 'fin') && q && pick();
      var cur = q ? q.innerText : '';
      if (cur !== lastQ) {
        lastQ = cur;
        if (speaking) {
          SS.cancel();
          speaking = false;
        }
      }
      if (!on || document.getElementById('spkbtn')) return;
      var b = document.createElement('button');
      b.type = 'button';
      b.id = 'spkbtn';
      b.className = 'btn g spk';
      b.onclick = window.speakQ;
      label(b);
      q.insertAdjacentElement('afterend', b);
    };
    AFTER_RENDER.push(sync);
    if (SS.addEventListener) SS.addEventListener('voiceschanged', sync);
    else SS.onvoiceschanged = sync;
  })();
} catch (e) {
  console.warn('speech', e);
}
