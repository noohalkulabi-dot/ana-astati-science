/*
 * حفظ المحاولات على الجهاز (IndexedDB) وسجل الأحداث وبوابة الحفظ
 */
/* AttemptStore + سجل الأحداث:
   تخزين تجريبي محلي (IndexedDB) على هذا الجهاز فقط — ليس سحابيًا.
   تنبيه: هذا ليس نظام مصادقة ولا حماية؛ يستطيع الطالب تعديل هذه البيانات من المتصفح،
   وليس تصحيحًا آمنًا. في النسخة الفعلية يُحسب الإتقان على الخادم ولا يُقبل من المتصفح.
   لا تُخزَّن هنا مفاتيح خدمات ولا بيانات طلبة حقيقية. */
var AttemptStore = (() => {
  const DB = 'ana-astati-proto',
    VER = 1;
  let dbp = null,
    fail = false,
    delay = 0;
  const E = m => new Error(m),
    rq = r =>
      new Promise((ok, no) => {
        r.onsuccess = () => ok(r.result);
        r.onerror = () => no(r.error || E('request'));
      });
  const open = () =>
    dbp ||
    (dbp = new Promise((ok, no) => {
      if (typeof indexedDB === 'undefined' || !indexedDB)
        return no(E('التخزين المحلي غير متاح في هذا المتصفح'));
      let r;
      try {
        r = indexedDB.open(DB, VER);
      } catch (e) {
        return no(e);
      }
      r.onupgradeneeded = () => {
        const d = r.result;
        d.createObjectStore('attempts', { keyPath: 'id' });
        const e = d.createObjectStore('events', { keyPath: 'eid' });
        e.createIndex('byAttempt', 'attemptId');
        e.createIndex('dk', 'dk', { unique: true });
      };
      r.onsuccess = () => ok(r.result);
      r.onerror = () => no(r.error || E('open'));
      r.onblocked = () => no(E('blocked'));
    }).catch(e => {
      dbp = null;
      throw e;
    }));
  async function tx(stores, mode, fn) {
    if (delay) await new Promise(r => setTimeout(r, delay));
    if (fail === true) throw E('فشل حفظ تجريبي (محاكاة)');
    const db = await open(),
      t = db.transaction(stores, mode);
    const done = new Promise((ok, no) => {
      t.oncomplete = ok;
      t.onerror = () => no(t.error || E('tx'));
      t.onabort = () => no(t.error || E('abort'));
    });
    done.catch(() => {});
    let out;
    try {
      out = await fn(t);
    } catch (e) {
      try {
        t.abort();
      } catch (_) {}
      throw e;
    }
    await done;
    return out;
  }
  return {
    open,
    simulateFailure: b => {
      fail = b;
    },
    simulateDelay: ms => {
      delay = ms || 0;
    },
    /* يحفظ لقطة المحاولة دون المساس بآخر رقم تسلسلي للأحداث (للاختبارات والتوافق) */
    putAttempt: rec =>
      tx(['attempts'], 'readwrite', async t => {
        const s = t.objectStore('attempts'),
          old = await rq(s.get(rec.id));
        await rq(
          s.put(Object.assign({}, rec, { lastSeq: old ? old.lastSeq : 0, rev: old ? old.rev || 0 : 0 }))
        );
      }),
    /* إضافة حدث مرة واحدة فقط: التكرار (نفس المفتاح) يُتجاهل، والتسلسل يجب أن يكون متصلًا */
    appendEvent: ev =>
      tx(['attempts', 'events'], 'readwrite', async t => {
        const a = t.objectStore('attempts'),
          e = t.objectStore('events'),
          rec = await rq(a.get(ev.attemptId));
        if (!rec) throw E('لا توجد محاولة لهذا الحدث');
        if (await rq(e.index('dk').get(ev.dk))) return 'duplicate';
        if (ev.seq !== rec.lastSeq + 1)
          throw E('تسلسل الأحداث غير متصل: المتوقع ' + (rec.lastSeq + 1) + ' والوارد ' + ev.seq);
        await rq(e.add(ev));
        rec.lastSeq = ev.seq;
        await rq(a.put(rec));
        return 'added';
      }),
    /* كتابة ذرّية واحدة: الأحداث + لقطة المحاولة معًا أو لا شيء. تفشل بتعارض إن تغيّر السجل في تبويب آخر (rev) */
    commit: (rec, events, expectRev) =>
      tx(['attempts', 'events'], 'readwrite', async t => {
        const a = t.objectStore('attempts'),
          e = t.objectStore('events'),
          old = await rq(a.get(rec.id)),
          oldRev = old ? old.rev || 0 : 0;
        if ((old && expectRev !== oldRev) || (!old && expectRev > 0)) {
          const x = E('تعارض: تغيّرت المحاولة في تبويب آخر');
          x.conflict = true;
          throw x;
        }
        let last = old ? old.lastSeq : 0;
        for (const ev of events) {
          if (await rq(e.index('dk').get(ev.dk))) continue;
          if (ev.seq !== last + 1)
            throw E('تسلسل الأحداث غير متصل: المتوقع ' + (last + 1) + ' والوارد ' + ev.seq);
          await rq(e.add(ev));
          last = ev.seq;
        }
        if (fail === 'mid') throw E('انقطاع تجريبي أثناء الكتابة (محاكاة)');
        await rq(a.put(Object.assign({}, rec, { lastSeq: last, rev: oldRev + 1 })));
        return oldRev + 1;
      }),
    getAttempt: id => tx(['attempts'], 'readonly', t => rq(t.objectStore('attempts').get(id))),
    latest: () =>
      tx(['attempts'], 'readonly', async t =>
        (await rq(t.objectStore('attempts').getAll())).sort((a, b) => b.updatedAt - a.updatedAt)
      ),
    events: id =>
      tx(['events'], 'readonly', async t =>
        (await rq(t.objectStore('events').index('byAttempt').getAll(id))).sort((a, b) => a.seq - b.seq)
      ),
    clearAll: () =>
      tx(['attempts', 'events'], 'readwrite', async t => {
        await rq(t.objectStore('attempts').clear());
        await rq(t.objectStore('events').clear());
      })
  };
})();
const TKF = [
  'first',
  'last',
  'tries',
  'fb',
  'pr',
  'pr2',
  'tx',
  'as',
  'ord',
  'sel',
  'ev',
  'mark',
  'lk',
  'sc',
  'stage',
  'mv',
  'pos',
  'bad',
  'run',
  'msg',
  'cells',
  'lamps',
  'sl',
  'disp'
];
var Attempts = {
  cur: null,
  A: null,
  seq: 0,
  rev: 0,
  seen: new Set(),
  pending: [],
  backlog: [],
  last: null,
  status: 'idle',
  dirty: false,
  flushing: null,
  tm: null,
  slowTm: null,
  slow: 0,
  gateWait: 0,
  armed: 0,
  integrity: null,
  tab: Math.random().toString(36).slice(2, 8),
  bc: null,
  POLICY: { minutes: 15, onExpire: 'close' },
  hash(s) {
    let h = 5381;
    for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
    return (h >>> 0).toString(36);
  },
  verOf(act) {
    let s;
    try {
      s = JSON.stringify(act.qs, (k, v) => (typeof v === 'function' ? undefined : v));
    } catch (e) {
      s = '';
    }
    return 'v' + this.hash(s + JSON.stringify([act.lid, act.os, act.el]));
  },
  rebuild(sp) {
    try {
      return sp.lid === 'web' ? buildWeb(sp.os, sp.el) : build(sp.os, sp.el, sp.lid);
    } catch (e) {
      return null;
    }
  },
  begin() {
    const A = S.A,
      act = S.act;
    if (!A || !act) return null;
    if (this.cur && this.cur.status === 'active') this.close('abandoned');
    if (this.cur) this.stash();
    const now = Date.now(),
      sp = { lid: act.lid || 'circ', os: [...act.os], el: [...(act.el || [])] };
    this.cur = {
      id: 'att-' + now.toString(36) + Math.random().toString(36).slice(2, 6),
      spec: sp,
      activityId: 'act-' + sp.lid,
      activityVer: this.verOf(act),
      status: 'active',
      startedAt: now,
      deadline: now + this.POLICY.minutes * 60000,
      policy: Object.assign({}, this.POLICY),
      extensions: [],
      student: 'تجريبي (بيانات غير حقيقية)',
      updatedAt: now
    };
    this.A = A;
    this.seq = 0;
    this.rev = 0;
    this.seen = new Set();
    this.pending = [];
    this.last = { ph: null, id: null, hs: 0, dn: new Set(Object.keys(G.dn)), pts: G.pts };
    if (this.status === 'conflict') this.status = 'idle';
    this.emit('start', { spec: sp, ver: this.cur.activityVer, deadline: this.cur.deadline }, 'start');
    this.sync();
    this.mark();
    return this.cur;
  },
  stash() {
    const s = this.snap();
    this.backlog.push({
      rec: Object.assign({}, s, { updatedAt: Date.now() }),
      events: this.pending.splice(0),
      rev: this.rev
    });
  },
  close(reason) {
    const c = this.cur;
    if (!c || c.status !== 'active') return;
    this.sync();
    c.status = reason;
    c.endedAt = Date.now();
    this.emit('closed', { reason }, 'closed:' + reason);
    this.mark();
  },
  emit(type, payload, dk, qid) {
    const c = this.cur;
    if (!c || this.seen.has(dk)) return false;
    this.seen.add(dk);
    const seq = ++this.seq;
    this.pending.push({
      eid: c.id + ':' + String(seq).padStart(5, '0'),
      attemptId: c.id,
      seq,
      type,
      qid: qid || null,
      payload: payload || {},
      dk: c.id + '|' + dk,
      ts: Date.now()
    });
    return true;
  },
  /* يشتق الأحداث من انتقالات حالة الطالب الفعلية؛ لكل حدث مفتاح فريد فلا يتكرر */
  sync() {
    const c = this.cur,
      A = S.A;
    if (!c || c.status !== 'active' || A !== this.A) return;
    const L = this.last,
      tk = S.tk && S.tk.key === A.id ? S.tk : null;
    if (A.ph !== L.ph) {
      this.emit('phase', { from: L.ph, to: A.ph }, 'phase:' + A.ph);
      L.ph = A.ph;
    }
    if (A.id !== L.id) {
      if (A.ph !== 'done') this.emit('question', {}, 'enter:' + A.id, A.id);
      L.id = A.id;
      L.hs = A.hs || 0;
    }
    while (L.hs < (A.hs || 0)) {
      L.hs++;
      this.emit('hint', { n: L.hs }, 'hint:' + A.id + ':' + L.hs, A.id);
    }
    if (tk && tk.first != null)
      this.emit('answer', { kind: 'first', ok: !!tk.first }, 'ans:' + A.id + ':first', A.id);
    if (tk && tk.tries >= 1 && A.ans !== null)
      this.emit('answer', { kind: 'revision', ok: !!tk.last, closed: true }, 'ans:' + A.id + ':rev', A.id);
    for (const h of A.hist)
      this.emit(
        'answer',
        { kind: 'first', ok: !!h.ok, hints: h.h || 0, phase: 'learn' },
        'ans:' + h.id + ':first',
        h.id
      );
    for (const id in A.fin)
      this.emit('answer', { kind: 'first', ok: !!A.fin[id], phase: 'final' }, 'ans:' + id + ':first', id);
    for (const k in G.dn)
      if (!L.dn.has(k)) {
        L.dn.add(k);
        this.emit('points', { key: k, delta: G.pts - L.pts }, 'pts:' + k);
      }
    L.pts = G.pts;
    if (A.ph === 'done') {
      c.status = 'completed';
      c.endedAt = Date.now();
      this.emit('complete', {}, 'complete');
      clearInterval(T);
    }
    const s = JSON.stringify(this.snap());
    if (this.pending.length || s !== this.lastSaved) this.mark();
  },
  pickTk(k) {
    const f = {};
    for (const n of TKF)
      if (k[n] !== undefined && typeof k[n] !== 'function') {
        try {
          f[n] = JSON.parse(JSON.stringify(k[n]));
        } catch (e) {}
      }
    return { f, shx: k.sh && typeof k.sh.x === 'number' ? k.sh.x : null };
  },
  snap() {
    const c = this.cur,
      A = S.A;
    if (!c || !A) return Object.assign({}, c || {});
    const tk = S.tk && S.tk.key === A.id ? this.pickTk(S.tk) : null;
    const o = Object.assign({}, c);
    delete o.updatedAt;
    o.A = {
      ph: A.ph,
      id: A.id,
      hist: A.hist,
      hs: A.hs || 0,
      ans: A.ans,
      fin: A.fin,
      fi: A.fi || 0,
      pend: A.pend || null
    };
    o.tk = tk;
    o.G = { pts: G.pts, st: G.st, bd: G.bd, dn: G.dn };
    return JSON.parse(JSON.stringify(o));
  },
  mark() {
    this.dirty = true;
    if (this.status === 'conflict') return;
    this.setStatus('saving');
    clearTimeout(this.tm);
    this.tm = setTimeout(() => this.flush(), this.pending.length ? 0 : 120);
  },
  /* الحفظ: كتابة ذرّية واحدة (أحداث + لقطة). لا يُعلَن «تم الحفظ» إلا بعد نجاحها فعليًا */
  flush() {
    if (this.flushing) return this.flushing;
    this.flushing = (async () => {
      try {
        if (this.status === 'conflict') return;
        while (this.backlog.length) {
          const b = this.backlog[0],
            n = b.events.length;
          b.rev = await AttemptStore.commit(b.rec, b.events.slice(), b.rev || 0);
          b.events.splice(0, n);
          this.backlog.shift();
        }
        while (this.dirty && this.cur) {
          this.dirty = false;
          const s = this.snap(),
            str = JSON.stringify(s),
            evs = this.pending.slice();
          this.rev = await AttemptStore.commit(
            Object.assign({}, s, { updatedAt: Date.now() }),
            evs,
            this.rev
          );
          this.pending.splice(0, evs.length);
          this.lastSaved = str;
          if (this.bc)
            try {
              this.bc.postMessage({ id: this.cur.id, rev: this.rev, tab: this.tab });
            } catch (e) {}
        }
        this.err = null;
        this.toasted = 0;
        this.setStatus(this.cur ? 'saved' : 'idle');
      } catch (e) {
        this.dirty = true;
        this.err = e;
        if (e && e.conflict) this.setStatus('conflict');
        else {
          this.setStatus('failed');
          if (!this.toasted) {
            this.toasted = 1;
            try {
              toast('تعذّر حفظ المحاولة. إجابتك في الذاكرة فقط حتى ينجح الحفظ؛ اضغط «أعد محاولة الحفظ».');
            } catch (_) {}
          }
        }
      } finally {
        this.flushing = null;
      }
    })();
    return this.flushing;
  },
  retry() {
    this.toasted = 0;
    this.dirty = true;
    this.setStatus('saving');
    return this.flush();
  },
  setStatus(s) {
    this.status = s;
    clearTimeout(this.slowTm);
    this.slow = 0;
    if (s === 'saving')
      this.slowTm = setTimeout(() => {
        if (this.status === 'saving') {
          this.slow = 1;
          this.paint();
        }
      }, 1500);
    this.paint();
  },
  /* بوّابة الانتقال: لا يُسمح بالمتابعة إلا بعد نجاح حفظ الإجابة؛ وإلا تبقى الإجابة في الذاكرة ويُتاح إعادة الحفظ */
  gate(fn) {
    const c = this.cur;
    if (!c || c.status !== 'active' || this.A !== S.A) return false;
    if (this.status === 'conflict') {
      try {
        toast('لا يمكن المتابعة: تغيّرت المحاولة في تبويب آخر. اضغط «حمّل أحدث حالة».');
      } catch (e) {}
      return true;
    }
    if (this.status === 'saved' && !this.pending.length && !this.dirty) return false;
    if (this.gateWait) return true;
    this.gateWait = 1;
    this.paint();
    this.flush().then(() => {
      this.gateWait = 0;
      const okS = this.status === 'saved' && !this.pending.length && !this.dirty;
      this.paint();
      if (okS && this.A === S.A) fn();
      else {
        try {
          toast(
            this.status === 'conflict'
              ? 'لا يمكن المتابعة: تغيّرت المحاولة في تبويب آخر.'
              : 'لم تنجح كتابة الحفظ، فبقيتَ في السؤال. إجابتك في الذاكرة؛ اضغط «أعد محاولة الحفظ» ثم تابع.'
          );
        } catch (e) {}
      }
    });
    return true;
  },
  TXT() {
    if (this.gateWait) return 'ننتظر نجاح الحفظ قبل المتابعة…';
    return {
      saved: 'تم الحفظ على هذا الجهاز ✓',
      saving: this.slow ? 'الحفظ معلّق… انتظر قليلًا ولا تغلق الصفحة' : 'جارٍ الحفظ…',
      failed: 'فشل الحفظ — إجابتك في الذاكرة فقط وقد تضيع إن أغلقت الصفحة',
      conflict: 'تغيّرت هذه المحاولة في تبويب آخر',
      idle: ''
    }[this.status];
  },
  paint() {
    const key = this.status + '|' + this.slow + '|' + this.gateWait;
    document.querySelectorAll('#sv,.svx').forEach(e => {
      const t = this.status === 'idle' && e.classList.contains('svx') ? 'لا توجد محاولة نشطة' : this.TXT();
      if (e.dataset.s === key) return;
      e.dataset.s = key;
      e.textContent = t;
      if (this.status === 'failed' || this.status === 'conflict') {
        const b = document.createElement('button');
        b.className = 'btn g';
        b.style.marginInlineStart = '8px';
        if (this.status === 'failed') {
          b.textContent = 'أعد محاولة الحفظ';
          b.onclick = () => Attempts.retry();
        } else {
          b.textContent = 'حمّل أحدث حالة';
          b.onclick = () => Attempts.reloadFromStore();
        }
        e.appendChild(b);
      }
    });
  },
  afterRender() {
    try {
      this.sync();
      this.paint();
    } catch (e) {
      console.error('Attempts', e);
    }
  },
  expire() {
    const c = this.cur;
    if (!c || c.status !== 'active') return;
    this.sync();
    const A = S.A;
    c.phBefore = A.ph;
    c.status = 'timed_out';
    c.endedAt = Date.now();
    this.emit(
      'timeout',
      { policy: c.policy.onExpire, unansweredCurrent: A.ans === null ? A.id : null },
      'timeout:' + c.extensions.length,
      A.id
    );
    this.emit('phase', { from: c.phBefore, to: 'done', reason: 'timeout' }, 'phase:done');
    A.ph = 'done';
    S.done = A;
    this.last.ph = 'done';
    clearInterval(T);
    this.mark();
    render(0);
  },
  extend(min, reason, by) {
    const c = this.cur;
    if (!c || !reason || !String(reason).trim() || !(min > 0)) return false;
    if (c.status === 'timed_out') {
      c.status = 'active';
      delete c.endedAt;
      S.A.ph = c.phBefore || 'learn';
      S.done = null;
      this.last.ph = S.A.ph;
    } else if (c.status !== 'active') return false;
    c.deadline = Math.max(c.deadline, Date.now()) + min * 60000;
    const n = c.extensions.length + 1;
    c.extensions.push({ n, min, reason: String(reason).trim(), ts: Date.now(), by: by || 'teacher' });
    this.emit('extension', { n, min, reason: String(reason).trim(), by: by || 'teacher' }, 'ext:' + n);
    this.mark();
    tick();
    render(0);
    return true;
  },
  async verify(id) {
    const ev = await AttemptStore.events(id || this.cur.id),
      gaps = [];
    ev.forEach((e, i) => {
      if (e.seq !== i + 1) gaps.push(i + 1);
    });
    return { ok: !gaps.length, n: ev.length, gaps };
  },
  async restore(quiet) {
    const list = await AttemptStore.latest(),
      r = list && list[0];
    if (!r || !['active', 'timed_out', 'completed'].includes(r.status)) return null;
    const act = this.rebuild(r.spec);
    if (!act) return null;
    if (this.verOf(act) !== r.activityVer) {
      r.status = 'incompatible_version';
      await AttemptStore.putAttempt(r);
      try {
        toast('تغيّر إصدار النشاط؛ لا يمكن استئناف المحاولة القديمة.');
      } catch (e) {}
      return null;
    }
    const ev = await AttemptStore.events(r.id);
    this.integrity = await this.verify(r.id);
    const o = Object.assign({}, r);
    const A = o.A,
      tk = o.tk,
      g = o.G;
    this.rev = o.rev || 0;
    delete o.A;
    delete o.tk;
    delete o.G;
    delete o.rev;
    delete o.lastSeq;
    this.cur = o;
    this.seen = new Set(ev.map(e => e.dk.slice(r.id.length + 1)));
    this.seq = ev.length ? ev[ev.length - 1].seq : 0;
    this.pending = [];
    S.act = act;
    Object.assign(G, { pts: g.pts, st: g.st, bd: g.bd, dn: g.dn });
    S.A = Object.assign({ ans: null, fi: 0 }, A);
    this.A = S.A;
    S.sub = null;
    S.tk = null;
    S.A.t = o.status === 'active' ? Math.max(0, Math.ceil((o.deadline - Date.now()) / 1000)) : 0;
    if (tk && act.qs[A.id] && A.ph !== 'done') {
      try {
        S.tk = TI(act.qs[A.id]);
        Object.assign(S.tk, tk.f);
        if (tk.shx != null && S.tk.sh) S.tk.sh.x = tk.shx;
      } catch (e) {
        S.tk = null;
      }
    }
    this.last = { ph: A.ph, id: A.id, hs: A.hs || 0, dn: new Set(Object.keys(G.dn)), pts: G.pts };
    this.lastSaved = JSON.stringify(this.snap());
    this.dirty = false;
    if (this.status === 'conflict' || this.status === 'failed') this.status = 'saved';
    if (o.status === 'active') {
      const n = ev.filter(e => e.type === 'resume').length + 1;
      if (!quiet) this.emit('resume', { n, integrity: this.integrity.ok }, 'resume:' + n);
      S.role = 'student';
      S.view = 'home';
      tick();
      if (Date.now() >= o.deadline) this.expire();
      else if (!quiet) this.mark();
      if (!quiet)
        try {
          toast('استُعيدت محاولتك من حيث توقفت.');
        } catch (e) {}
    } else {
      S.done = S.A;
      this.setStatus('saved');
    }
    return this.cur;
  },
  /* بعد تعارض بين تبويبين: نعتمد ما في التخزين ونتخلى عن تغييرات هذا التبويب غير المحفوظة */
  async reloadFromStore() {
    clearTimeout(this.tm);
    if (this.flushing) await this.flushing;
    this.pending = [];
    this.dirty = false;
    this.gateWait = 0;
    this.status = 'idle';
    try {
      await this.restore(true);
      this.setStatus(this.cur ? 'saved' : 'idle');
    } catch (e) {
      this.err = e;
      this.setStatus('failed');
    }
    render(0);
  },
  init() {
    try {
      this.bc = new BroadcastChannel('ana-attempts');
      this.bc.onmessage = m => {
        const d = m.data;
        if (d && this.cur && d.id === this.cur.id && d.tab !== this.tab && d.rev > this.rev) {
          if (!this.dirty && !this.pending.length && !this.flushing && !this.gateWait) this.reloadFromStore();
          else this.setStatus('conflict');
        }
      };
    } catch (e) {}
    this.ready = (async () => {
      try {
        await AttemptStore.open();
        if (await this.restore()) render(0);
      } catch (e) {
        this.err = e;
        this.setStatus('failed');
      }
    })();
    return this.ready;
  },
  async clearAll() {
    clearTimeout(this.tm);
    if (this.flushing) await this.flushing;
    try {
      await AttemptStore.clearAll();
    } catch (e) {
      this.setStatus('failed');
      return false;
    }
    this.cur = null;
    this.A = null;
    this.pending = [];
    this.backlog = [];
    this.seen = new Set();
    this.seq = 0;
    this.rev = 0;
    this.dirty = false;
    this.lastSaved = '';
    clearInterval(T);
    S.A = null;
    S.done = null;
    S.tk = null;
    S.sub = null;
    Object.assign(G, { pts: 0, st: 0, bd: [], dn: {} });
    this.setStatus('idle');
    try {
      toast('مُسحت بيانات الاختبار. ابدأ المحاولة من جديد.');
    } catch (e) {}
    render();
    return true;
  },
  clickClear() {
    if (!this.armed) {
      this.armed = 1;
      render(0);
      setTimeout(() => {
        this.armed = 0;
        render(0);
        if (typeof stgDraw === 'function') stgDraw();
      }, 4000);
      return;
    }
    this.armed = 0;
    this.clearAll().then(() => typeof stgDraw === 'function' && stgDraw());
  },
  bar() {
    return `<div class="card" style="margin-top:14px" id="attbar"><div class="row"><span class="mu sm">حفظ المحاولة: <b class="svx" role="status" aria-live="polite"></b></span><button class="btn g" onclick="Attempts.clickClear()">${this.armed ? 'تأكيد: امسح بيانات الاختبار' : 'مسح بيانات الاختبار وإعادة المحاولة'}</button></div><p class="mu sm"><b>الحفظ محلي على هذا الجهاز وليس سحابيًا</b>: لن تظهر محاولتك على جهاز آخر، وتضيع إن مُسحت بيانات المتصفح. لا يُضمن استرجاع إجابة لم ينجح حفظها. هذا تخزين تجريبي: ليس نظام مصادقة ولا حماية، ويمكن تعديله، وليس تصحيحًا آمنًا. في النسخة الفعلية يُحسب الإتقان على الخادم.</p></div>`;
  }
};
addEventListener('visibilitychange', () => {
  if (document.hidden && Attempts.dirty && Attempts.cur) Attempts.flush();
});
addEventListener('pagehide', () => {
  if (Attempts.dirty && Attempts.cur) Attempts.flush();
});
/* تحذير فقط؛ لا يُعتمد على أحداث الإغلاق لضمان الحفظ — الحفظ يتم أثناء العمل وتمنع البوّابة المتابعة قبل نجاحه */
addEventListener('beforeunload', e => {
  const c = Attempts.cur;
  if (
    c &&
    c.status === 'active' &&
    (Attempts.dirty ||
      Attempts.pending.length ||
      Attempts.status === 'failed' ||
      Attempts.status === 'conflict')
  ) {
    e.preventDefault();
    e.returnValue = '';
  }
});
