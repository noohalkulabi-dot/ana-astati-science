/*
 * واجهة الطالب: «أنشطتي» حسب الصف، توزيع العرض على النشاط المناسب، صفحة رمز النشاط
 */
/* فصل «أنشطتي» بحسب الصف: 5 الظل، 6 الدائرة، 7 الشبكات، 8 الذرات (بعد أن يختار الطالب صفًا) */
const GRL = { 5: 'shad', 6: 'circ', 7: 'web', 8: 'atom' },
  GRO = { shad: [0, 1], circ: [0, 1, 2], web: [0, 1], atom: [0] };
/* إذا اختار الطالب صفًا ولم يبدأ نشاطًا: افتح نشاط ذلك الصف تلقائيًا */
function gradeDefault() {
  const gl = S.gr ? GRL[S.gr] : null,
    a = S.act;
  if (
    gl &&
    !S.A &&
    !S.fromT &&
    !S.done &&
    (!a || (!a.gpin && (a.gdef || (a.lid === 'circ' && !a.el.length)))) &&
    (!a || a.lid !== gl)
  ) {
    S.sub = null;
    S.tk = null;
    S.act = build(GRO[gl], [], gl);
    S.act.gdef = 1;
  }
}
/* الواجهة العامة: المختبرات، الرحلة، أسئلة المهام، ثم سؤال الاختيار العام */
function defaultHome() {
  const ac = S.act || (S.act = build([0, 1, 2], [])),
    A = S.A;
  let h;
  if (S.sub) h = SUB[S.sub]();
  else if (!A) h = hub();
  else if (A.ph === 'done' || A.ph === 'fi') h = mcView();
  else {
    const q = ac.qs[A.id];
    h = q.ty && q.ty !== 'mc' ? tq(A, ac, q) : mcView();
    h = `<div style="text-align:end;margin-bottom:8px">${sbtn()}</div>` + h;
  }
  return h + (S.rw ? `<div class="rw" id="rw" role="status">⭐ ${S.rw} ⭐</div>` : '');
}
V.student.home = () => {
  /* أول فتح بلا صف ولا نشاط: شاشة «اختر صفك» بدل افتراض صف (UX-01) */
  if (!S.gr && !S.act && !S.A && !S.done && !S.fromT && !S.sub) return gradePicker();
  gradeDefault();
  const ac = S.act,
    view = ac && STUDENT_VIEW[ac.lid],
    h = view ? view(ac, S.A) : null;
  return h != null ? h : defaultHome();
};
V.student.code = () => codeBox().replace('margin-top:14px', 'margin-top:0');
