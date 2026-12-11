/* ============================================================
   مذاكرة — تطبيق المراجعة
   كل المحتوى في data/subjects.js. التقدم محفوظ في المتصفح باسم مازن.
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.STUDY_DATA;
  var STORE_KEY = "mazen-study-v1";

  /* ---------- الحفظ ---------- */
  var memoryFallback = null;

  function blankState() {
    return { name: (DATA.meta && DATA.meta.student) || "", done: {}, answers: {}, updatedAt: null };
  }

  function loadState() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (!raw) return blankState();
      var s = JSON.parse(raw);
      if (!s || typeof s !== "object") return blankState();
      s.done = s.done && typeof s.done === "object" ? s.done : {};
      s.answers = s.answers && typeof s.answers === "object" ? s.answers : {};
      return s;
    } catch (e) {
      return memoryFallback || blankState();
    }
  }

  function saveState(s) {
    s.updatedAt = new Date().toISOString();
    memoryFallback = s;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* وضع بدون تخزين */ }
  }

  var state = loadState();

  /* ---------- أدوات ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }

  /* أرقام ومعادلات تتكتب من الشمال لليمين جوه نص عربي */
  function ltr(s) { return '<span class="ltr">' + esc(s) + '</span>'; }
  function rich(s) { return esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="ltr">$1</span>'); }

  var ICONS = {
    flask: '<path d="M9 3h6M10 3v5.4L5.7 17.3A2 2 0 0 0 7.5 20h9a2 2 0 0 0 1.8-2.7L14 8.4V3"/><path d="M7.6 15.2h8.8"/>',
    atom: '<circle cx="12" cy="12" r="1.9"/><ellipse cx="12" cy="12" rx="9" ry="3.9"/><ellipse cx="12" cy="12" rx="9" ry="3.9" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.9" transform="rotate(-60 12 12)"/>',
    chart: '<path d="M4 20h16"/><path d="M7 17v-5M12 17V7M17 17v-3"/>',
    graph: '<path d="M4 19V5"/><path d="M4 19h15"/><path d="M7 16c3-1 4-9 8-9 2 0 3 1 4 2"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.2M12 18.3v2.2M4.7 7.9l1.9 1.1M17.4 15l1.9 1.1M4.7 16.1l1.9-1.1M17.4 9l1.9-1.1"/>',
    dna: '<path d="M8 3c0 5 8 5 8 9s-8 4-8 9"/><path d="M16 3c0 5-8 5-8 9s8 4 8 9"/><path d="M9.2 8h5.6M9.2 16h5.6M10.4 12h3.2"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.4 4 5.4 4 8.5s-1.4 6.1-4 8.5c-2.6-2.4-4-5.4-4-8.5s1.4-6.1 4-8.5z"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.flask) + '</svg>';
  }

  function liList(arr) {
    return arr.map(function (c) {
      var en = !/[\u0600-\u06FF]/.test(c);
      return '<li' + (en ? ' class="en"' : '') + '>' + rich(c) + '</li>';
    }).join("");
  }

  function subjectById(id) {
    return (DATA.subjects || []).filter(function (s) { return s.id === id; })[0] || null;
  }

  function loById(subject, id) {
    return ((subject && subject.los) || []).filter(function (l) { return l.id === id; })[0] || null;
  }

  function isDone(loId) { return !!(state.done && state.done[loId]); }

  function counts(subject) {
    var los = subject.los || [];
    var done = los.filter(function (l) { return isDone(l.id); }).length;
    return { done: done, total: los.length, pct: los.length ? Math.round((done / los.length) * 100) : 0 };
  }

  function overall() {
    var done = 0, total = 0;
    (DATA.subjects || []).forEach(function (s) {
      var c = counts(s);
      done += c.done; total += c.total;
    });
    return { done: done, total: total, pct: total ? Math.round((done / total) * 100) : 0 };
  }

  function toggle(loId, force) {
    var next = typeof force === "boolean" ? force : !isDone(loId);
    if (next) state.done[loId] = { at: new Date().toISOString() };
    else delete state.done[loId];
    saveState(state);
  }

  function fmtDate(iso) {
    if (!iso) return "";
    try {
      return new Date(iso).toLocaleDateString("ar-EG", { day: "numeric", month: "long" });
    } catch (e) { return ""; }
  }

  function backBtn(href, label) {
    return '<div class="top"><a class="back" href="' + href + '" aria-label="رجوع">' + icon("right") + '</a>' +
      '<div><h1>' + label + '</h1></div></div>';
  }

  /* ---------- الشاشات ---------- */
  function viewHome() {
    var o = overall();
    var name = state.name || "مازن";
    var html = '<div class="top"><div><h1>أهلاً ' + esc(name) + '</h1>' +
      '<div class="sub">' + esc(DATA.meta.grade) + ' · ' + esc(DATA.meta.term) + '</div></div></div>';

    var hasSample = (DATA.subjects || []).some(function (s) { return s.sample; });
    if (hasSample && DATA.meta.sampleNotice) {
      html += '<div class="banner">' + esc(DATA.meta.sampleNotice) + '</div>';
    }

    html += '<div class="card hero">' +
      '<div class="ring" style="--p:' + o.pct + '"><span>' + ltr(o.pct + '%') + '</span></div>' +
      '<div class="txt"><div class="label">تقدمك الكلي</div>' +
      '<div class="big">' + ltr(o.done + ' / ' + o.total) + '</div>' +
      '<div class="note">LO اتذاكرت من إجمالي ' + o.total + '</div></div></div>';

    (DATA.subjects || []).forEach(function (s) {
      var c = counts(s);
      html += '<a class="card subj" href="#/s/' + esc(s.id) + '">' +
        '<div class="icon">' + icon(s.icon) + '</div>' +
        '<div class="meta"><div class="name">' + esc(s.name) +
        (s.sample ? ' <span class="chip">عيّنة</span>' : '') + '</div>' +
        '<div class="count">' + c.done + ' من ' + c.total + ' · ' + ltr(c.pct + '%') + '</div>' +
        '<div class="bar"><i style="width:' + c.pct + '%"></i></div></div>' +
        '<div class="chev">' + icon("left") + '</div></a>';
    });

    html += '<a class="card subj" href="#/progress">' +
      '<div class="icon">' + icon("chart") + '</div><div class="meta"><div class="name">كل التقدم</div>' +
      '<div class="count">نسبة كل مادة والنسبة الكلية</div></div><div class="chev">' + icon("left") + '</div></a>';

    html += '<div class="footnote">التقدم بيتحفظ على الجهاز ده تلقائيًا.' +
      (DATA.meta.sourceNote ? '<br>' + esc(DATA.meta.sourceNote) : '') + '</div>';
    return html;
  }

  function viewSubject(sid) {
    var s = subjectById(sid);
    if (!s) return viewNotFound();
    var c = counts(s);
    var html = backBtn("#/", esc(s.name) + (s.sample ? ' <span class="chip">عيّنة</span>' : ''));
    html += '<div class="card" style="padding:14px 16px"><div class="line" style="display:flex;justify-content:space-between">' +
      '<span class="note" style="color:var(--ink-soft);font-size:13px">' + c.done + ' من ' + c.total + ' LO</span>' +
      '<span class="pc" style="font-weight:700;color:var(--brand)">' + ltr(c.pct + '%') + '</span></div>' +
      '<div class="bar"><i style="width:' + c.pct + '%"></i></div></div>';

    if (s.sample) html += '<div class="banner">قائمة الـ LO دي عيّنة للشكل بس — مش منهج مدرستك.</div>';
    if (s.note) html += '<div class="banner" style="background:transparent;border:1px solid var(--line);color:var(--ink-soft)">' + rich(s.note) + '</div>';

    html += '<div class="card" style="padding:4px 16px">';
    if (!(s.los || []).length) html += '<div class="empty">مفيش LOs في المادة دي لسه.</div>';
    (s.los || []).forEach(function (l) {
      var done = isDone(l.id);
      html += '<div class="lo' + (done ? " done" : "") + '" data-lo="' + esc(l.id) + '">' +
        '<button class="check" data-act="toggle" data-lo="' + esc(l.id) + '" aria-label="تعليم كمذاكر">✓</button>' +
        '<a class="body" href="#/s/' + esc(s.id) + '/lo/' + esc(l.id) + '">' +
        '<div class="code">' + esc(l.code || "") + (l.sample ? ' · عيّنة' : '') + '</div>' +
        '<div class="title">' + rich(l.title) + '</div>' +
        (l.titleEn ? '<div class="title-en">' + esc(l.titleEn) + '</div>' : '') +
        (l.week ? '<div class="week">' + esc(l.week) + '</div>' : '') + '</a>' +
        '<a class="open" href="#/s/' + esc(s.id) + '/lo/' + esc(l.id) + '" aria-label="افتح">' + icon("left") + '</a></div>';
    });
    html += '</div>';
    return html;
  }


  /* ---------- تصحيح الأسئلة ---------- */
  var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  function normalizeAnswer(str) {
    var s = String(str == null ? "" : str);
    s = s.replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); });
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, "");      // تشكيل وتطويل
    s = s.replace(/[\u0623\u0625\u0622]/g, "ا").replace(/\u0649/g, "ي").replace(/\u0629/g, "ه");
    s = s.replace(/[.,،؛;:!?؟"'()\[\]]/g, " ");
    s = s.replace(/\s+/g, " ").trim().toLowerCase();
    return s;
  }
  function numbersIn(str) {
    var m = String(str || "").replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); })
      .match(/-?\d+(?:[.,]\d+)?/g);
    return m ? m.map(function (x) { return parseFloat(x.replace(",", ".")); }) : [];
  }
  function gradeShort(q, given) {
    var g = normalizeAnswer(given);
    if (!g) return false;
    var acc = (q.accept || []).map(normalizeAnswer);
    if (acc.indexOf(g) > -1) return true;
    var gn = numbersIn(g);
    var an = numbersIn(q.answer);
    if (gn.length && an.length && gn.length <= an.length) {
      var ok = gn.every(function (n) { return an.indexOf(n) > -1; });
      if (ok) return true;
    }
    return false;
  }
  function qKind(q) {
    if (q.options && q.options.length) return "mcq";
    if (q.accept && q.accept.length) return "short";
    return "self";
  }
  function answerState(qid) { return (state.answers || {})[qid] || null; }

  function questionHtml(q, qid, i) {
    var kind = qKind(q);
    var a = answerState(qid);
    var h = '<div class="q" data-q="' + qid + '">' +
      '<div class="qtext">' + (i + 1) + '. ' + rich(q.q) + '</div>' +
      (q.hint ? '<div class="hint">تلميح: ' + rich(q.hint) + '</div>' : '');

    if (kind === "mcq") {
      h += '<div class="opts">';
      (q.options || []).forEach(function (op, oi) {
        var cls = "";
        if (a) {
          if (oi === q.correct) cls = " ok";
          else if (oi === a.raw) cls = " bad";
        }
        h += '<button class="opt' + cls + '" data-act="pick" data-q="' + qid + '" data-val="' + oi + '"' +
          (a ? ' disabled' : '') + '>' + rich(op) + '</button>';
      });
      h += '</div>';
    } else if (kind === "short") {
      h += '<div class="actions">' +
        '<input class="short" type="text" inputmode="text" placeholder="اكتب إجابتك…" aria-label="إجابتك"' +
        ' value="' + (a ? esc(a.raw) : '') + '"' + (a ? ' disabled' : '') + ' data-q="' + qid + '">' +
        (a ? '' : '<button class="btn primary" data-act="check" data-q="' + qid + '">تحقق</button>') +
        '</div>';
    } else {
      h += '<div class="actions">' +
        '<button class="btn primary" data-act="reveal" data-q="' + qid + '">أظهر الإجابة</button>' +
        '<span class="self-tag">تقييم ذاتي</span></div>';
    }

    if (a) {
      h += '<div class="fb ' + (a.correct ? "ok" : "bad") + '">' +
        (a.correct ? "✓ إجابة صحيحة" : "✗ مش دقيقة — شوف الإجابة") + '</div>';
    }
    h += '<div class="answer' + (a || q.kindSelfOpen ? ' show' : '') + '" id="ans-' + qid + '">' +
      '<b>الإجابة النموذجية</b>' + rich(q.answer) + '</div>' +
      '</div>';
    return h;
  }

  function recordAnswer(qid, raw, correct) {
    state.answers = state.answers || {};
    state.answers[qid] = { raw: raw, correct: !!correct, at: new Date().toISOString() };
    saveState(state);
  }

  function viewLO(sid, lid, level) {
    var s = subjectById(sid), l = loById(s, lid);
    if (!s || !l) return viewNotFound();
    level = level || "easy";
    var levels = [
      { key: "easy", label: "سهل", color: "var(--easy)" },
      { key: "medium", label: "متوسط", color: "var(--medium)" },
      { key: "hard", label: "صعب", color: "var(--hard)" }
    ];
    var qs = (l.questions && l.questions[level]) || [];

    var html = backBtn("#/s/" + esc(s.id), esc(s.name));
    html += '<div class="card">' +
      '<div class="code" style="font-size:12px;color:var(--ink-soft)">' + esc(l.code || "") +
      (l.week ? ' · ' + esc(l.week) : '') +
      (l.sample ? ' · <span class="chip">عيّنة</span>' : '') + '</div>' +
      '<h2 style="font-size:19px;margin:4px 0 4px">' + rich(l.title) + '</h2>' +
      (l.titleEn ? '<div class="title-en" style="margin-bottom:12px">' + esc(l.titleEn) + '</div>' : '') +
      '<div class="section-title">أهم النقاط</div>' +
      '<ul class="points">' + (l.summary || []).map(function (p) { return '<li>' + rich(p) + '</li>'; }).join("") + '</ul>' +
      (l.note ? '<div class="note-line">' + rich(l.note) + '</div>' : '') +
      '</div>';

    /* المفاهيم والمهارات والسؤال الكبير كما هي في المستند */
    if ((l.concepts && l.concepts.length) || (l.skills && l.skills.length) || l.essentialQuestion || (l.subCodes && l.subCodes.length)) {
      html += '<div class="card">';
      if (l.subCodes && l.subCodes.length) {
        html += '<div class="section-title">أكواد المستند الفرعية</div>' +
          '<div class="codes">' + l.subCodes.map(function (c) { return '<span class="tag">' + esc(c) + '</span>'; }).join("") + '</div>';
      }
      if (l.concepts && l.concepts.length) {
        html += '<div class="section-title">المفاهيم الأساسية</div>' +
          '<ul class="mini">' + liList(l.concepts) + '</ul>';
      }
      if (l.skills && l.skills.length) {
        html += '<div class="section-title" style="margin-top:14px">المهارات</div>' +
          '<ul class="mini">' + liList(l.skills) + '</ul>';
      }
      if (l.essentialQuestion) {
        html += '<div class="eq"><b>السؤال الكبير</b>' + rich(l.essentialQuestion) + '</div>';
      }
      html += '</div>';
    }

    html += '<div class="card">' +
      '<div class="section-title">اختار مستوى الأسئلة</div>' +
      '<div class="tabs" role="tablist">' + levels.map(function (lv) {
        var n = ((l.questions && l.questions[lv.key]) || []).length;
        return '<button class="tab" role="tab" data-act="level" data-level="' + lv.key + '" data-lo="' + esc(l.id) +
          '" aria-selected="' + (lv.key === level) + '">' + lv.label +
          '<span class="n">' + n + ' سؤال</span></button>';
      }).join("") + '</div>';

    if (!qs.length) {
      html += '<div class="empty">مفيش أسئلة في المستوى ده لسه.</div>';
    } else {
      qs.forEach(function (q, i) {
        var qid = esc(l.id) + "-" + level + "-" + i;
        html += questionHtml(q, qid, i);
      });
    }
    html += '</div>';

    var done = isDone(l.id);
    html += '<div class="donebox">' +
      '<button class="btn ' + (done ? "ghost" : "primary") + '" data-act="toggle" data-lo="' + esc(l.id) + '">' +
      (done ? "✓ اتذاكر — اضغط للتراجع" : "علّمه كمذاكر ✓") + '</button></div>';

    /* تنقّل بين الـ LOs */
    var list = s.los || [];
    var idx = list.findIndex(function (x) { return x.id === l.id; });
    var prev = idx > 0 ? list[idx - 1] : null;
    var next = idx > -1 && idx < list.length - 1 ? list[idx + 1] : null;
    if (prev || next) {
      html += '<div style="display:flex;gap:10px;margin-top:4px">';
      if (prev) html += '<a class="btn" style="flex:1;text-align:center" href="#/s/' + esc(s.id) + '/lo/' + esc(prev.id) + '">السابق</a>';
      if (next) html += '<a class="btn" style="flex:1;text-align:center" href="#/s/' + esc(s.id) + '/lo/' + esc(next.id) + '">اللي بعده</a>';
      html += '</div>';
    }

    return html;
  }


  function currentLO() {
    var r = parseHash();
    if (r.view !== "lo") return null;
    return loById(subjectById(r.sid), r.lid);
  }
  function questionByQid(lo, qid) {
    var parts = String(qid).split("-");
    var i = parseInt(parts[parts.length - 1], 10);
    var level = parts[parts.length - 2];
    var qs = (lo.questions && lo.questions[level]) || [];
    return qs[i] || null;
  }

  function viewProgress() {
    var o = overall();
    var html = backBtn("#/", "كل التقدم");
    html += '<div class="card hero">' +
      '<div class="ring" style="--p:' + o.pct + '"><span>' + ltr(o.pct + '%') + '</span></div>' +
      '<div class="txt"><div class="label">النسبة الكلية</div>' +
      '<div class="big">' + ltr(o.done + ' / ' + o.total) + '</div>' +
      '<div class="note">' + (state.updatedAt ? "آخر تحديث: " + esc(fmtDate(state.updatedAt)) : "لسه مفيش تقدم") + '</div>' +
      '</div></div>';

    html += '<div class="card">';
    (DATA.subjects || []).forEach(function (s) {
      var c = counts(s);
      html += '<div class="prow"><div class="line"><span class="nm">' + esc(s.name) + '</span>' +
        '<span class="pc">' + ltr(c.pct + '%') + '</span></div>' +
        '<div class="dt">' + c.done + ' من ' + c.total + ' LO</div>' +
        '<div class="bar"><i style="width:' + c.pct + '%"></i></div></div>';
    });
    html += '</div>';
    html += '<div class="footnote">' + esc(DATA.meta.sampleNotice) + '</div>';
    return html;
  }

  function viewNotFound() {
    return '<div class="top"><a class="back" href="#/">›</a><h1>الصفحة مش موجودة</h1></div>' +
      '<div class="card">ارجع للرئيسية واختار مادة.</div>';
  }

  /* ---------- الراوتر ---------- */
  var app = document.getElementById("app");
  var currentLevel = "easy";

  function parseHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (parts[0] === "progress") return { view: "progress" };
    if (parts[0] === "s" && parts[1]) {
      if (parts[2] === "lo" && parts[3]) return { view: "lo", sid: parts[1], lid: parts[3] };
      return { view: "subject", sid: parts[1] };
    }
    return { view: "home" };
  }

  function render() {
    var r = parseHash();
    if (r.view === "home") app.innerHTML = viewHome();
    else if (r.view === "subject") app.innerHTML = viewSubject(r.sid);
    else if (r.view === "lo") app.innerHTML = viewLO(r.sid, r.lid, currentLevel);
    else if (r.view === "progress") app.innerHTML = viewProgress();
    else app.innerHTML = viewNotFound();
    window.scrollTo(0, 0);
  }

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (!el) return;
    var act = el.getAttribute("data-act");

    if (act === "toggle") {
      ev.preventDefault();
      ev.stopPropagation();
      var loId = el.getAttribute("data-lo");
      var turningOn = !isDone(loId);
      toggle(loId);
      if (el.classList.contains("check")) {
        var row = el.closest(".lo");
        if (row) row.classList.toggle("done", turningOn);
        var sid = parseHash().sid;
        if (sid) app.innerHTML = viewSubject(sid);
      } else {
        render();
      }
      return;
    }

    if (act === "level") {
      ev.preventDefault();
      currentLevel = el.getAttribute("data-level");
      render();
      return;
    }

    if (act === "pick") {
      ev.preventDefault();
      var qid = el.getAttribute("data-q");
      var val = parseInt(el.getAttribute("data-val"), 10);
      var lo = currentLO();
      var qq = lo && questionByQid(lo, qid);
      if (!qq || answerState(qid)) return;
      recordAnswer(qid, val, val === qq.correct);
      render();
      return;
    }

    if (act === "check") {
      ev.preventDefault();
      var qid2 = el.getAttribute("data-q");
      var input = app.querySelector('input.short[data-q="' + qid2 + '"]');
      var lo2 = currentLO();
      var qq2 = lo2 && questionByQid(lo2, qid2);
      if (!qq2 || !input) return;
      var given = input.value;
      if (!normalizeAnswer(given)) { input.focus(); return; }
      recordAnswer(qid2, given, gradeShort(qq2, given));
      render();
      return;
    }

    if (act === "reveal") {
      ev.preventDefault();
      var box = document.getElementById("ans-" + el.getAttribute("data-q"));
      if (box) {
        box.classList.add("show");
        el.textContent = "إخفاء الإجابة";
        el.setAttribute("data-act", "hide");
        el.setAttribute("data-q", el.getAttribute("data-q"));
      }
      return;
    }

    if (act === "hide") {
      ev.preventDefault();
      var b2 = document.getElementById("ans-" + el.getAttribute("data-q"));
      if (b2) {
        b2.classList.remove("show");
        el.textContent = "أظهر الإجابة";
        el.setAttribute("data-act", "reveal");
      }
      return;
    }
  });

  window.addEventListener("hashchange", function () {
    if (parseHash().view !== "lo") currentLevel = "easy";
    render();
  });

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  render();
})();
