/*
 * المساعد الذكي: حقيقي للمعلم والإدارة، وردود جاهزة للطالب
 */
try {
  (function () {
    var E = function (x) {
      return typeof esc === 'function' ? esc(x) : String(x);
    };
    var LN = {
      circ: 'الدائرة الكهربائية (الصف 6)',
      shad: 'حجم الظل (الصف 5)',
      web: 'الشبكات الغذائية (الصف 7)',
      atom: 'إعادة ترتيب الذرات (الصف 8)'
    };
    var K = {
      circ: {
        q: {
          lv: 'تقويم',
          t: 'قارنت سلمى بين دائرتين: الأولى بخلية واحدة والثانية بأربع خلايا. غيّرت أيضًا المصباح في الدائرة الثانية، ثم قالت: «زيادة الخلايا جعلت المصباح أسطع». قيّم استقصاءها.',
          o: [
            'استقصاء غير عادل: غيّرت المصباح مع عدد الخلايا، فلا نعرف سبب الفرق',
            'استقصاء عادل: النتيجة واضحة',
            'لا يمكن تقويمه دون قياس الزمن'
          ],
          c: 0,
          e: 'الاستقصاء العادل يغيّر متغيرًا واحدًا (عدد الخلايا) ويُبقي المصباح والأسلاك ثابتة.'
        },
        h: {
          o: 'أستطيع أن أتنبأ، ثم أستقصي ما يحدث عند إجراء تغيير على عدد الخلايا',
          a: [
            'ماذا تفعل الخلية في الدائرة؟',
            'ماذا تتوقع لسطوع المصباح إذا زاد ما «يدفع» التيار في الدائرة؟',
            'زيادة عدد الخلايا تزيد الدفع فيزداد السطوع، ضمن حدّ تحمّل المصباح.'
          ]
        },
        f: {
          er: 'المصباح لا يضيء رغم وجود البطارية',
          m: 'اتبع السلك بإصبعك من الطرف الموجب للخلية حتى طرفها السالب. هل يوجد مكان ينقطع فيه المسار؟ وما حالة المفتاح؟'
        }
      },
      shad: {
        q: {
          lv: 'تقويم',
          t: 'وضع سالم الدمية على بعد 40 سم من المصباح فكان الظل 70 سم، ثم على بعد 80 سم فكان الظل 35 سم. قال: «الظل صار أصغر لأن الدمية صارت أصغر». قيّم قوله.',
          o: [
            'غير صحيح: حجم الدمية لم يتغير؛ ابتعادها عن المصباح هو ما صغّر الظل',
            'صحيح: الدمية تبدو أصغر كلما ابتعدت',
            'لا يمكن الحكم دون تغيير حجم المصباح'
          ],
          c: 0,
          e: 'المتغير الذي تغيّر هو البعد عن مصدر الضوء، أما حجم الدمية فبقي ثابتًا.'
        },
        h: {
          o: 'أستطيع أن أشرح كيف يغير موضع جسم ما حجم ظله',
          a: [
            'ماذا غيّرنا في التجربة وماذا أبقيناه ثابتًا؟',
            'قارن طول الظل حين تقترب الدمية من المصدر وحين تبتعد.',
            'كلما اقترب الجسم من مصدر الضوء كبر ظله، وكلما ابتعد صغر.'
          ]
        },
        f: {
          er: '«الظل يكبر عندما يبتعد الجسم عن المصدر»',
          m: 'راقب الجدول: عندما زاد البعد، ماذا حدث لطول الظل؟ هل يوافق ذلك توقعك الأول؟'
        }
      },
      web: {
        q: {
          lv: 'تقويم',
          t: 'في شبكة فيها العشب والجندب والضفدع والثعبان والصقر، قال طالب: «إذا قلّت الثعابين فسيقل عدد الضفادع أيضًا لأن الثعابين تُطعمها». قيّم قوله.',
          o: [
            'غير صحيح: الثعبان يأكل الضفدع، فقلّته تعني افتراسًا أقل فيزيد الضفدع عادةً',
            'صحيح: الثعبان يطعم الضفدع',
            'لا أثر للثعبان في الضفدع'
          ],
          c: 0,
          e: 'الأسهم تتجه من المأكول إلى الآكل؛ الثعبان هو الآكل، فقلّته تخفف الضغط على الضفدع.'
        },
        h: {
          o: 'أستطيع أن أتوقع أثر انخفاض أعداد أحد الكائنات في الشبكة الغذائية وأبرّر توقعي',
          a: [
            'من يأكل الكائن الذي قلّ عدده؟ وماذا يأكل هو؟',
            'اتبع الأسهم خطوة خطوة في الاتجاهين، وسجّل كل أثر.',
            'قلّة المفترِس تزيد المفترَس عادةً، فيقل ما يأكله هذا المفترَس.'
          ]
        },
        f: {
          er: 'رسم السهم من المستهلِك إلى المنتِج',
          m: 'اسأل نفسك عن كل سهم: من يأكل من؟ ثم انظر إلى رأس السهم: هل يشير إلى الكائن الذي يحصل على الطاقة؟'
        }
      },
      atom: {
        q: {
          lv: 'تفسير',
          t: 'احترق ورق في وعاء مفتوح فنقصت كتلة ما في الوعاء. قال طالب: «الكتلة اختفت». فسّر ما حدث باستخدام معادلة لفظية.',
          o: [
            'ورق + أكسجين ← رماد + ثاني أكسيد الكربون + بخار الماء؛ خرجت الغازات من الوعاء المفتوح فنقصت الكتلة المقيسة',
            'الورق تحوّل إلى لا شيء فاختفت كتلته',
            'الكتلة تنقص دائمًا في كل تفاعل'
          ],
          c: 0,
          e: 'الكتلة محفوظة في التفاعل؛ نقصانها هنا ظاهري لأن بعض النواتج غازية خرجت من الوعاء.'
        },
        h: {
          o: 'أستطيع أن أشرح ما يحدث في التفاعلات الكيميائية باستخدام المعادلات اللفظية ومبدأ الحفاظ على الكتلة',
          a: [
            'ما المادة التي تتفاعل مع الورق من الهواء؟',
            'ما النواتج الغازية؟ وأين يمكن أن تذهب؟',
            'لو أغلقنا الوعاء، هل تتوقع أن تبقى الكتلة كما هي؟'
          ]
        },
        f: {
          er: '«الكتلة تنقص بعد الاحتراق»',
          m: 'هل كان الوعاء مغلقًا أم مفتوحًا؟ أين يمكن أن تذهب الغازات الناتجة؟ وكيف نتأكد من وجودها؟'
        }
      }
    };
    var VB = [
      'أحدد',
      'أرسم',
      'أتنبأ',
      'أستقصي',
      'أشرح',
      'أجد',
      'أتوقع',
      'أبرر',
      'أستنتج',
      'أصنف',
      'أفسر',
      'أقارن',
      'أحلل',
      'أقيّم',
      'أقيم',
      'أصمم',
      'أحسب',
      'أقيس',
      'أصف',
      'أعدّد',
      'أعدد'
    ];
    var ACTG = { 5: 'shad', 6: 'circ', 7: 'web', 8: 'atom' };
    var ST = (S.ai = S.ai || { l: null, msgs: [], dr: [], busy: 0 }),
      opener = null,
      SM = null,
      AB = null;
    try {
      if (window.claude && claude.use)
        claude
          .use('sample')
          .then(function (x) {
            SM = x || null;
            sync();
            if (document.getElementById('ai')) draw();
          })
          .catch(function () {});
    } catch (e) {}
    var role = function () {
        return S.role;
      },
      real = function () {
        return !!SM && (S.role === 'teacher' || S.role === 'admin');
      };
    window.aiReal = real;
    var av = function (w) {
      var i = document.querySelector('#lg img');
      return (
        '<img src="' +
        (i ? i.src : '') +
        '" alt="" width="' +
        w +
        '" height="' +
        w +
        '" style="border-radius:50%;background:#e8f1f5;object-fit:cover">'
      );
    };
    var lid = function () {
      if (S.role === 'student')
        return (S.act && S.act.lid && K[S.act.lid] ? S.act.lid : ACTG[S.gr]) || 'shad';
      return ST.l || (typeof LES !== 'undefined' && S.D && LES[S.D.key] ? S.D.key : 'shad');
    };
    var md = function (t) {
      var L = E(t).split('\n'),
        o = '',
        u = 0,
        n = 0,
        cl = function () {
          if (u) {
            o += '</ul>';
            u = 0;
          }
          if (n) {
            o += '</ol>';
            n = 0;
          }
        };
      L.forEach(function (l) {
        var b = l.replace(/\*\*(.+?)\*\*/g, '<b>$1</b>'),
          m;
        if ((m = b.match(/^\s*[-•*]\s+(.*)/))) {
          if (!u) {
            cl();
            o += '<ul>';
            u = 1;
          }
          o += '<li>' + m[1] + '</li>';
        } else if ((m = b.match(/^\s*\d+[.)]\s+(.*)/))) {
          if (!n) {
            cl();
            o += '<ol>';
            n = 1;
          }
          o += '<li>' + m[1] + '</li>';
        } else if ((m = b.match(/^#{1,4}\s+(.*)/))) {
          cl();
          o += '<p><b>' + m[1] + '</b></p>';
        } else if (!b.trim()) {
          cl();
        } else {
          cl();
          o += '<p>' + b + '</p>';
        }
      });
      cl();
      return o;
    };
    var G = function (i) {
      return typeof anaGen === 'function' ? anaGen(i) : null;
    };
    var pc = function (a, b) {
      return b ? Math.round((a / b) * 100) : 0;
    };
    var cls = function () {
      var d = G(Math.min((S.an && S.an.c) || 0, CLS.length - 1));
      if (!d) return '';
      return (
        'الشعبة ' +
        d.c[0] +
        ' (الصف ' +
        d.g +
        ') — ' +
        d.L.n +
        ': أنهى ' +
        pc(d.done, d.n) +
        '% من ' +
        d.n +
        ' طالبًا؛ متوسط الزمن ' +
        d.time +
        ' دقيقة؛ متوسط التلميحات ' +
        d.hint +
        '؛ ' +
        d.oc
          .map(function (o) {
            return 'مخرج «' + o.t + '» متقنه ' + pc(o.v[0], d.n) + '%';
          })
          .join('، ') +
        '؛ دقة التشخيص ' +
        Math.round(d.dx * 100) +
        '% والتعلّم ' +
        Math.round(d.lr * 100) +
        '% والتحقق النهائي ' +
        Math.round(d.fin * 100) +
        '%؛ مقترح للدعم ' +
        d.sup.length +
        ' طلاب وللإثراء ' +
        d.enr.length +
        '.'
      );
    };
    var plat = function () {
      var all = CLS.map(function (c, i) {
          return G(i);
        }).filter(Boolean),
        rows = [];
      all.forEach(function (d) {
        d.oc.forEach(function (o) {
          rows.push({ g: d.g, l: d.L.n, t: o.t, r: Math.round((o.v[0] / d.done) * 100) });
        });
      });
      rows.sort(function (a, b) {
        return a.r - b.r;
      });
      return {
        all: all,
        rows: rows,
        txt:
          all
            .map(function (d) {
              return (
                'الصف ' +
                d.g +
                ' (' +
                d.L.n +
                '): أنهى ' +
                pc(d.done, d.n) +
                '%، إتقان ' +
                Math.round(d.fin * 100) +
                '%، زمن ' +
                d.time +
                ' د، إعادة محاولة ' +
                d.retry +
                '%'
              );
            })
            .join('؛ ') +
          '. المخرجات الأقل إتقانًا: ' +
          rows
            .slice(0, 4)
            .map(function (x) {
              return '«' + x.t + '» (الصف ' + x.g + ') ' + x.r + '%';
            })
            .join('، ') +
          '.'
      };
    };
    var OCT = function (l) {
      var L = typeof LES !== 'undefined' && LES[l];
      return L
        ? L.oc
            .map(function (t, i) {
              return i + 1 + '. ' + t;
            })
            .join('\n')
        : '';
    };
    var SYS =
      'أنت «مساعد أنا أستطيع»، مساعد تربوي في منصة أنشطة علوم لصفوف 5–8 في سلطنة عُمان. اكتب بالعربية الفصحى المبسطة، باختصار وبنية واضحة (عناوين قصيرة وقوائم). كل ما تقترحه مسودة بانتظار اعتماد إنسان؛ لا تدّعِ أنك غيّرت شيئًا في المنصة. لا تطلب أسماء طلبة ولا بيانات شخصية، وإن ظهرت في الطلب فنبّه إلى حذفها. أرقام التحليلات المعطاة بيانات تجريبية مولّدة لمعاينة التصميم، فاذكر ذلك عند تفسيرها ولا تستنتج منها قرارات نهائية. لا تخترع أرقامًا أو مصادر غير معطاة. مخرجات التعلم تبدأ بـ«أستطيع أن». في التلميحات لا تكشف الإجابة في المستويين الأولين.';
    var REQ = {
      q: 'اقترح سؤالًا واحدًا من نوع الاختيار من متعدد بمستوى تقويم أو تحليل (وليس تذكّرًا) لمخرجات الدرس. اكتب نص السؤال وثلاثة خيارات، وحدّد الصحيح، واشرح السبب، وبيّن الفكرة البديلة التي يكشفها كل خيار خاطئ.',
      h: 'اكتب ثلاثة تلميحات متدرجة (تذكير ثم توجيه ثم قبل الكشف) لأصعب مخرج في الدرس.',
      f: 'اكتب تغذية راجعة لطالب وقع في خطأ شائع في هذا الدرس: سمِّ الخطأ الشائع، ثم اكتب رسالة قصيرة للطالب تدفعه إلى مراجعة الدليل دون أن تكشف الإجابة.',
      r: 'راجع صياغة عبارات المخرجات المعطاة: قابلية الفعل للقياس، والصيغة، والطول، وقابلية التقويم. اقترح صياغة محسّنة لكل عبارة تحتاج تحسينًا.',
      a: 'فسّر بيانات تحليلات الشعبة المعطاة، وحدّد أبرز ما يستحق الانتباه، واقترح ثلاثة إجراءات صفية عملية قصيرة.',
      low: 'حلّل المخرجات الأقل إتقانًا في البيانات المعطاة، واقترح لكل منها سببًا محتملًا يستحق التحقق وإجراءً مناسبًا (تعديل صياغة العبارة أو دعم المعلمين أو مراجعة الأنشطة).',
      sum: 'لخّص أداء المنصة من البيانات المعطاة في ست نقاط للإدارة، مع تنبيه إلى حدود هذه البيانات التجريبية.',
      msg: 'اكتب رسالة قصيرة وودّية من إدارة المنصة إلى المعلمين تلخّص أبرز ما في البيانات المعطاة وتطلب تغذية راجعة محددة عن المخرجات الأقل إتقانًا.'
    };
    var QB = {
      teacher: [
        ['q', 'اقترح سؤالًا بمستوى أعلى'],
        ['h', 'تلميحات متدرجة'],
        ['f', 'تغذية راجعة لخطأ شائع'],
        ['r', 'راجع صياغة العبارة'],
        ['a', 'فسّر تحليلات شعبتي']
      ],
      admin: [
        ['low', 'المخرجات الأقل إتقانًا'],
        ['r', 'راجع صياغة العبارات'],
        ['sum', 'لخّص أداء المنصة'],
        ['msg', 'رسالة للمعلمين']
      ],
      student: [
        ['s1', 'كيف أبدأ؟'],
        ['s2', 'ساعدني أفكر'],
        ['s3', 'أريد تحديًا']
      ]
    };
    var QL = function (k) {
      for (var r in QB) for (var i = 0; i < QB[r].length; i++) if (QB[r][i][0] === k) return QB[r][i][1];
      return k;
    };
    var prompt = function (kind, extra) {
      var l = lid(),
        ctx = 'الدرس: ' + LN[l] + '\nمخرجات الدرس:\n' + OCT(l);
      if (kind === 'a') ctx += '\nبيانات تحليلات الشعبة: ' + cls();
      if (kind === 'low' || kind === 'sum' || kind === 'msg') ctx += '\nبيانات المنصة: ' + plat().txt;
      var who = S.role === 'admin' ? 'المستخدم يعمل في إدارة المنصة.' : 'المستخدم معلم علوم يصمم نشاطًا.';
      return SYS + '\n' + who + '\n\n' + ctx + '\n\nالطلب: ' + (extra || REQ[kind]);
    };
    var body = function (kind) {
      var l = lid(),
        k = K[l];
      if (kind === 'q')
        return {
          tt: 'سؤال مقترح · مستوى ' + k.q.lv,
          html:
            '<p>' +
            E(k.q.t) +
            '</p><ol>' +
            k.q.o
              .map(function (x, i) {
                return '<li>' + E(x) + (i === k.q.c ? ' <span class="b ok">الصحيح</span>' : '') + '</li>';
              })
              .join('') +
            '</ol><p class="mu sm">' +
            E(k.q.e) +
            '</p>',
          txt:
            k.q.t +
            '\n' +
            k.q.o
              .map(function (x, i) {
                return i + 1 + ') ' + x;
              })
              .join('\n') +
            '\nالصحيح: ' +
            (k.q.c + 1) +
            '. ' +
            k.q.e
        };
      if (kind === 'h')
        return {
          tt: 'تلميحات متدرجة',
          html:
            '<p class="mu sm">للمخرج: ' +
            E(k.h.o) +
            '</p><ol>' +
            k.h.a
              .map(function (x, i) {
                return '<li><b>' + ['تذكير', 'توجيه', 'قبل الكشف'][i] + ':</b> ' + E(x) + '</li>';
              })
              .join('') +
            '</ol>',
          txt:
            'تلميحات للمخرج: ' +
            k.h.o +
            '\n' +
            k.h.a
              .map(function (x, i) {
                return i + 1 + ') ' + x;
              })
              .join('\n')
        };
      if (kind === 'f')
        return {
          tt: 'تغذية راجعة لخطأ شائع',
          html:
            '<p><b>الخطأ:</b> ' +
            E(k.f.er) +
            '</p><p><b>الرسالة للطالب:</b> ' +
            E(k.f.m) +
            '</p><p class="mu sm">لا تكشف الإجابة؛ تدفع الطالب إلى مراجعة الدليل.</p>',
          txt: 'الخطأ: ' + k.f.er + '\nالرسالة: ' + k.f.m
        };
      if (kind === 'a') {
        var t = cls() || 'لا بيانات.';
        return {
          tt: 'قراءة سريعة للتحليلات (جاهزة)',
          html: '<p>' + E(t) + '</p><p class="mu sm">ملخص آلي بلا تفسير؛ فعّل الذكاء الاصطناعي للتفسير.</p>',
          txt: t
        };
      }
      if (kind === 'low' || kind === 'sum') {
        var P = plat(),
          t2 =
            kind === 'low'
              ? P.rows
                  .slice(0, 4)
                  .map(function (x) {
                    return '«' + x.t + '» (الصف ' + x.g + '): ' + x.r + '%';
                  })
                  .join('\n')
              : P.txt;
        return {
          tt: kind === 'low' ? 'المخرجات الأقل إتقانًا (جاهزة)' : 'ملخص أداء المنصة (جاهز)',
          html:
            '<p style="white-space:pre-line">' +
            E(t2) +
            '</p><p class="mu sm">بيانات تجريبية؛ فعّل الذكاء الاصطناعي للتحليل.</p>',
          txt: t2
        };
      }
      if (kind === 'msg') {
        var t3 =
          'زملاءنا المعلمين، شكرًا لاستخدامكم المنصة. نرجو تغذيتكم الراجعة عن المخرجات التي ظهر فيها إتقان أقل، وهل ترون صياغتها أو أنشطتها تحتاج تعديلًا؟';
        return { tt: 'رسالة للمعلمين (جاهزة)', html: '<p>' + E(t3) + '</p>', txt: t3 };
      }
      if (kind === 's1')
        return {
          tt: 'كيف أبدأ؟',
          html: '<ol><li>اقرأ السؤال مرتين.</li><li>اسأل نفسك: ماذا أعرف؟ وماذا يُطلب مني؟</li><li>انظر إلى الصورة أو الجدول قبل الخيارات.</li><li>إذا تعثرت فاطلب تلميحًا من زر التلميح.</li></ol>',
          txt: ''
        };
      if (kind === 's2')
        return {
          tt: 'أسئلة تساعدك على التفكير',
          html:
            '<p class="mu sm">درس: ' +
            E(LN[l]) +
            '</p><ul>' +
            k.h.a
              .slice(0, 2)
              .map(function (x) {
                return '<li>' + E(x) + '</li>';
              })
              .join('') +
            '</ul><p class="mu sm">فكّر في الأسئلة ثم أجب في النشاط.</p>',
          txt: ''
        };
      if (kind === 's3')
        return {
          tt: 'تحدٍّ إضافي',
          html:
            '<p>' +
            E(k.q.t) +
            '</p><ol>' +
            k.q.o
              .map(function (x) {
                return '<li>' + E(x) + '</li>';
              })
              .join('') +
            '</ol><p class="mu sm">ناقش إجابتك وسببها مع معلمك.</p>',
          txt: ''
        };
      var d = S.D,
        L = typeof LES !== 'undefined' && LES[l],
        txt = (d && L && d.o && d.o.length && L.oc[d.o[0]]) || (L && L.oc[0]) || '',
        w = txt.replace(/^أستطيع أن\s*/, '').split(/\s+/)[0] || '',
        ok = VB.indexOf(w) >= 0;
      return {
        tt: 'مراجعة صياغة العبارة',
        html:
          '<p class="mu sm">' +
          E(txt) +
          '</p><ul><li>' +
          (ok
            ? 'تبدأ بفعل قابل للقياس («' + E(w) + '»): جيد.'
            : 'الفعل «' + E(w) + '» غامض؛ اختر فعلًا يمكن ملاحظته مثل: أحدد، أشرح، أتنبأ.') +
          '</li><li>' +
          (/^أستطيع أن/.test(txt) ? 'الصيغة موافقة لوثيقة العبارات.' : 'ابدأ العبارة بـ«أستطيع أن».') +
          '</li><li>' +
          (txt.length > 150 ? 'العبارة طويلة؛ فكّر في تقسيمها إلى عبارتين.' : 'الطول مناسب لعبارة واحدة.') +
          '</li></ul>',
        txt: 'مراجعة العبارة: ' + txt
      };
    };
    var badge = function () {
      return S.role === 'student'
        ? '<span class="b">ردود جاهزة</span>'
        : real()
          ? '<span class="b ok">ذكاء اصطناعي حقيقي</span>'
          : '<span class="b wn">نموذج محاكاة · ردود جاهزة</span>';
    };
    var panel = function () {
      var l = lid(),
        r = S.role,
        st = r === 'student',
        rl = real();
      var notice = st
        ? 'مرشد يساعدك على التفكير بأسئلة جاهزة، ولا يعطيك إجابات النشاط.'
        : rl
          ? 'يعمل بالذكاء الاصطناعي ويرى فقط الدرس وما تكتبه هنا وأرقامًا تجريبية مجمّعة. لا تكتب أسماء طلبة أو بيانات شخصية. كل ما يقترحه مسودة بانتظار اعتمادك.'
          : 'الذكاء الاصطناعي غير متاح في هذه النسخة؛ الردود جاهزة. كل ما يقترحه مسودة بانتظار اعتمادك.';
      return (
        '<div class="stg aip" role="dialog" aria-modal="true" aria-labelledby="aih"><div class="row" style="justify-content:flex-start;gap:12px">' +
        av(52) +
        '<div style="flex:1"><h2 id="aih">' +
        (st ? 'مرشد الطالب' : 'المساعد الذكي') +
        '</h2>' +
        badge() +
        '</div><button class="btn g" onclick="aiClose()" aria-label="إغلاق">'+ic('x')+'</button></div>' +
        '<p class="mu sm" style="margin:10px 0 0">' +
        notice +
        '</p>' +
        (st
          ? ''
          : '<label class="f" for="ail">الدرس</label><select id="ail" onchange="aiLes(this.value)" style="width:100%;min-height:44px;padding:8px 12px;border:2px solid var(--bd);border-radius:10px;background:var(--sf);color:var(--ink);font:inherit">' +
            Object.keys(LN)
              .map(function (k) {
                return '<option value="' + k + '"' + (k === l ? ' selected' : '') + '>' + LN[k] + '</option>';
              })
              .join('') +
            '</select>') +
        '<div class="aiq" role="group" aria-label="اطلب من المساعد">' +
        QB[r]
          .map(function (q) {
            return (
              '<button onclick="aiAsk(\'' +
              q[0] +
              '\')"' +
              (ST.busy ? ' disabled' : '') +
              '>' +
              q[1] +
              '</button>'
            );
          })
          .join('') +
        '</div>' +
        '<div class="aimid" id="aimid"><div id="ailog" role="log" aria-live="polite">' +
        ST.msgs
          .filter(function (m) {
            return !m.r || m.r === r;
          })
          .map(function (m, i) {
            var j = ST.msgs.indexOf(m);
            return m.u
              ? '<div class="aib u">' + E(m.u) + '</div>'
              : '<div class="aib a"><b>' +
                  E(m.tt) +
                  (m.ai ? ' <span class="b ok">ذكاء اصطناعي</span>' : '') +
                  '</b>' +
                  m.html +
                  (m.err || m.added || !m.txt
                    ? m.added
                      ? '<span class="b ok">أُضيف إلى المسودات</span>'
                      : ''
                    : '<button class="btn g" onclick="aiAdd(' + j + ')">أضف إلى المسودات</button>') +
                  '</div>';
          })
          .join('') +
        (ST.busy && !ST.part
          ? '<div class="aib a aid" aria-label="يكتب"><span></span><span></span><span></span></div>'
          : '') +
        '</div>' +
        (r !== 'student' && ST.dr.length
          ? '<h3 style="margin:16px 0 6px">مسودات المساعد (بانتظار اعتمادك)</h3>' +
            ST.dr
              .map(function (d, i) {
                return (
                  '<div class="note"><div class="row"><b>' +
                  E(d.tt) +
                  ' · ' +
                  E(LN[d.l]) +
                  '</b>' +
                  (d.st === 'ok' ? '<span class="b ok">معتمدة</span>' : '') +
                  '</div><div class="mu sm" style="white-space:pre-line">' +
                  E(d.txt) +
                  '</div>' +
                  (d.st === 'ok'
                    ? ''
                    : '<p class="row" style="justify-content:flex-start;margin:8px 0 0"><button class="btn" onclick="aiDec(' +
                      i +
                      ',1)">اعتماد</button><button class="btn g" onclick="aiDec(' +
                      i +
                      ',0)">حذف</button></p>') +
                  '</div>'
                );
              })
              .join('') +
            '<p class="mu sm">لا تُدرج المسودات المعتمدة في أسئلة الطلبة تلقائيًا؛ تُربط بمحرك الأسئلة بعد المراجعة التربوية.</p>'
          : '') +
        '</div>' +
        (st
          ? ''
          : '<form onsubmit="aiFree();return false" style="margin-top:10px;display:flex;gap:8px"><input id="aiin" aria-label="اكتب طلبك" placeholder="اكتب طلبك…" autocomplete="off" style="flex:1;min-height:44px;padding:8px 12px;border:2px solid var(--bd);border-radius:10px;background:var(--sf);color:var(--ink);font:inherit"><button class="btn" type="submit"' +
            (ST.busy ? ' disabled' : '') +
            '>إرسال</button></form>') +
        '</div>'
      );
    };
    var draw = function () {
      var o = document.getElementById('ai');
      if (!o) return;
      var m0 = o.querySelector('#aimid'),
        x = o.querySelector('#aiin'),
        v = x ? x.value : '',
        f = document.activeElement && document.activeElement.id === 'aiin';
      o.innerHTML = panel();
      var n = o.querySelector('#aimid');
      if (n) n.scrollTop = n.scrollHeight;
      var y = o.querySelector('#aiin');
      if (y) {
        y.value = v;
        if (f) y.focus();
      }
    };
    var key = function (e) {
      if (e.key === 'Escape') {
        e.preventDefault();
        aiClose();
      }
    };
    window.aiOpen = function () {
      opener = document.activeElement;
      if (document.getElementById('ai')) return;
      var o = document.createElement('div');
      o.id = 'ai';
      o.className = 'stg-ov';
      o.innerHTML = panel();
      o.addEventListener('click', function (e) {
        if (e.target === o) aiClose();
      });
      document.body.appendChild(o);
      document.addEventListener('keydown', key, true);
      var b = o.querySelector('.aiq button');
      b && b.focus();
    };
    window.aiClose = function () {
      if (AB) {
        try {
          AB.abort();
        } catch (e) {}
      }
      var o = document.getElementById('ai');
      if (o) o.remove();
      document.removeEventListener('keydown', key, true);
      if (opener && opener.focus) opener.focus();
    };
    window.aiLes = function (k) {
      ST.l = k;
      draw();
    };
    var hist = function () {
      var h = [];
      ST.msgs.forEach(function (m) {
        if (m.r && m.r !== S.role) return;
        if (m.u) h.push({ role: 'user', content: m.u });
        else if (m.raw) h.push({ role: 'assistant', content: m.raw });
      });
      return h.slice(-6);
    };
    var fail = function (e) {
      var c = e && e.code,
        t =
          c === 'not_granted'
            ? 'لم يُمنح إذن استخدام الذكاء الاصطناعي. اضغط الزر مرة أخرى ووافق عند ظهور الطلب.'
            : c === 'rate_limited'
              ? 'تجاوزت حد الطلبات مؤقتًا. حاول بعد قليل.'
              : 'تعذّر الحصول على رد الآن. حاول مرة أخرى بعد قليل.';
      return { tt: 'المساعد', err: 1, html: '<p>' + E(t) + '</p>', txt: '', r: S.role };
    };
    var run = function (label, kind, extra) {
      if (ST.busy) return;
      ST.msgs.push({ u: label, r: S.role });
      ST.busy = 1;
      ST.part = 0;
      draw();
      if (!real()) {
        setTimeout(function () {
          var m = body(kind);
          m.l = lid();
          m.r = S.role;
          ST.msgs.push(m);
          ST.busy = 0;
          draw();
        }, 600);
        return;
      }
      var l = lid(),
        m = {
          tt: QL(kind) !== kind ? QL(kind) : 'رد المساعد',
          ai: 1,
          l: l,
          r: S.role,
          raw: '',
          html: '',
          txt: ''
        },
        pend = 1,
        input = hist().concat([{ role: 'user', content: prompt(kind, extra) }]);
      AB = new AbortController();
      SM(input, {
        cache: false,
        modelTier: 'default',
        signal: AB.signal,
        onText: function (o) {
          if (!document.getElementById('ai')) return;
          if (pend) {
            ST.msgs.push(m);
            pend = 0;
          }
          ST.part = 1;
          m.raw = o.text;
          m.txt = o.text;
          m.html = md(o.text);
          draw();
        }
      })
        .then(function (res) {
          if (pend) {
            ST.msgs.push(m);
            pend = 0;
          }
          m.raw = res.text;
          m.txt = res.text;
          m.html = md(res.text) + (res.truncated ? '<p class="mu sm">اختُصر الرد لطوله.</p>' : '');
          ST.busy = 0;
          ST.part = 0;
          draw();
        })
        .catch(function (e) {
          if (pend) {
            ST.msgs.push(fail(e));
          } else {
            m.html += md('\n— انقطع الرد.');
          }
          ST.busy = 0;
          ST.part = 0;
          draw();
        });
    };
    window.aiAsk = function (kind) {
      run(QL(kind) + (S.role === 'student' ? '' : ' — ' + LN[lid()]), kind);
    };
    window.aiFree = function () {
      var i = document.getElementById('aiin'),
        t = ((i && i.value) || '').trim();
      if (!t || ST.busy || S.role === 'student') return;
      i.value = '';
      if (real()) return run(t, 'free', t);
      ST.msgs.push({ u: t, r: S.role });
      ST.busy = 1;
      draw();
      setTimeout(function () {
        ST.msgs.push({
          tt: 'المساعد',
          l: lid(),
          r: S.role,
          html: '<p>الذكاء الاصطناعي غير متاح في هذه النسخة، وأفهم الطلبات الجاهزة أعلاه فقط.</p>',
          txt: '',
          err: 1
        });
        ST.busy = 0;
        draw();
      }, 500);
    };
    window.aiAdd = function (i) {
      var m = ST.msgs[i];
      if (!m || m.added || !m.txt) return;
      m.added = 1;
      ST.dr.push({ tt: m.tt, l: m.l, txt: m.txt, st: 'p' });
      draw();
    };
    window.aiDec = function (i, ok) {
      if (ok) ST.dr[i].st = 'ok';
      else ST.dr.splice(i, 1);
      draw();
    };
    var fab = document.createElement('button');
    fab.type = 'button';
    fab.className = 'aifab';
    fab.id = 'aifab';
    fab.hidden = true;
    fab.onclick = window.aiOpen;
    document.body.appendChild(fab);
    var sync = function () {
      if (!fab.dataset.ok && document.querySelector('#lg img')) {
        fab.innerHTML = av(52) + '<span></span>';
        fab.dataset.ok = '1';
      }
      var st = S.role === 'student',
        t = st ? 'سعيد، مرشد الطالب' : 'المساعد الذكي';
      fab.setAttribute('aria-label', t);
      fab.title = t;
      var sp = fab.querySelector('span');
      if (sp) sp.textContent = st ? 'سعيد' : 'المساعد';
      var app = document.querySelector('.app'),
        inQ = app && app.getAttribute('data-q') === '1';
      fab.hidden = !S.role || !!(inQ && st);
    };
    AFTER_RENDER.push(sync);
    sync();
  })();
} catch (e) {
  console.warn('assistant', e);
}
