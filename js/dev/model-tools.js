/*
 * أدوات نموذج البيانات للمطوّر (للتجربة من وحدة التحكم؛ لا تستخدمها الواجهة)
 */
/* ===== v8: طبقة نموذج البيانات (إضافية — لا تغيّر الواجهة) =====
   تفصل: النشاط / المحاولات / نتيجة الإتقان / نقاط اللعب. هذا هو عقد البيانات المقترح لقاعدة البيانات. */
const MODEL_VER = '1.0';
const LESSON_ID = {
  circ: ['G06-T02-U05-L05', 'G06-T02-U05-L06'],
  shad: ['G05-T02-U05-L04'],
  web: ['G07-T02-U07-L03'],
  atom: ['G08-T01-U05-L05']
};
function exportModel(act, A, g) {
  act = act || S.act;
  A = A || S.A;
  g = g || G;
  if (!act) return null;
  const lid = act.lid || 'circ',
    oc = act.oc || OC;
  const activity = {
    id: 'act-' + lid,
    lesson_ids: LESSON_ID[lid] || [],
    status: 'experimental_unapproved',
    outcomes: act.os.map(k => ({
      index: k,
      text: oc[k],
      official_id: PILMAP[lid] && PILMAP[lid][k] ? PILMAP[lid][k][0] : null,
      source: 'proposed'
    })),
    questions: Object.keys(act.qs).map(id => {
      const q = act.qs[id];
      return {
        id,
        outcome_index: qk(q),
        type: q.ty || 'mc',
        level: q.lv == null ? null : q.lv,
        phase: id[0] === 'f' ? 'final' : 'learning'
      };
    })
  };
  const hist = (A && A.hist) || [],
    fin = (A && A.fin) || {};
  const attempts = hist.map((h, i) => ({
    seq: i + 1,
    question_id: h.id,
    outcome_index: h.k == null ? null : h.k,
    phase: 'learning',
    first_try_correct: !!h.ok,
    hints_used: h.h || 0
  }));
  const mastery = act.os.map(k => {
    const f = fin['f' + k];
    return {
      outcome_index: k,
      final_task_answered: f !== undefined,
      final_correct: f === undefined ? null : !!f,
      learning_evidence_count: hist.filter(h => h.k === k).length,
      final_ids: (act.fo || []).filter(id => id.slice(1) === String(k)),
      status: msK({ fin, hist }, act, k),
      basis: 'final_tasks_only_plus_learning_evidence'
    };
  });
  const game = { points: g.pts, stars: g.st, badges: [...g.bd], affects_mastery: false };
  return { schema_version: MODEL_VER, activity, attempts, mastery, game };
}
function validateModel(m) {
  const e = [];
  if (!m) return ['no model'];
  const qid = new Set(m.activity.questions.map(q => q.id)),
    oi = new Set(m.activity.outcomes.map(o => o.index));
  if (!m.activity.lesson_ids.length) e.push('activity has no lesson_ids');
  m.activity.lesson_ids.forEach(id => {
    if (!lessonByRef(id)) e.push('unknown lesson ' + id);
  });
  m.activity.questions.forEach(q => {
    if (!oi.has(q.outcome_index)) e.push('question ' + q.id + ' has no valid outcome');
  });
  m.attempts.forEach(a => {
    if (!qid.has(a.question_id)) e.push('attempt on unknown question ' + a.question_id);
    if (a.phase !== 'learning') e.push('non-learning attempt in attempts');
  });
  m.mastery.forEach(x => {
    if (!oi.has(x.outcome_index)) e.push('mastery for unknown outcome');
  });
  if (m.game.affects_mastery !== false) e.push('game points must not affect mastery');
  return e;
}
function lessonByRef(id) {
  const [g, t, u, l] = id.match(/G0(\d)-T0(\d)-U(\d+)-L(\d+)/).slice(1);
  const T = CRR.find(x => x.g === +g && x.s === +t);
  if (!T) return null;
  for (const un of T.u)
    for (const ls of un.l) {
      const key = ls.k;
      if (PILL[lidOfKey(+g, +t, key)] && LESSON_ID[lidOfKey(+g, +t, key)].includes(id)) return ls;
    }
  return null;
}
function lidOfKey(g, s, k) {
  return pilotOf(g, s, k) || '';
}
/* فحص تسرّب التلميحات: لا يجوز أن يحتوي تلميح على نص الإجابة الصحيحة، ولا أن تُعرض تلميحات في المهام النهائية */
function lintHints(act) {
  const e = [],
    nz = t => String(t).replace(/[ً-ْـ]/g, '');
  for (const id in act.qs) {
    const q = act.qs[id],
      hs = q.h || [];
    if (Array.isArray(q.o) && typeof q.c === 'number') {
      const a = nz(q.o[q.c]);
      hs.forEach((h, i) => {
        const n = nz(h);
        if (
          a.length > 3 &&
          (n.includes(a) || (a.includes(n.replace(/^تلميح:\s*/, '').replace(/[.؟?]$/, '')) && n.length > 12))
        )
          e.push(id + ' hint' + (i + 1) + ' reveals answer');
      });
    }
    if (id[0] === 'f' && hs.length && act.finalHints) e.push(id + ' final shows hints');
  }
  return e;
}
