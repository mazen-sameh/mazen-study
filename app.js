/* ============================================================
   Study — Grade 11, Term 1
   All content lives in data/subjects.js. Progress is stored per device.
   ============================================================ */
(function () {
  "use strict";

  var DATA = window.STUDY_DATA;
  var STORE_KEY = "mazen-study-v1";
  var memoryFallback = null;

  /* ---------- storage ---------- */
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
    } catch (e) { return memoryFallback || blankState(); }
  }
  function saveState(s) {
    s.updatedAt = new Date().toISOString();
    memoryFallback = s;
    try { localStorage.setItem(STORE_KEY, JSON.stringify(s)); } catch (e) { /* no storage */ }
  }
  var state = loadState();

  /* ---------- helpers ---------- */
  function esc(str) {
    return String(str == null ? "" : str)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#39;");
  }
  /* [[...]] renders as a left-to-right run (formulas, numbers, codes) */
  function rich(s) { return esc(s).replace(/\[\[(.+?)\]\]/g, '<span class="ltr">$1</span>'); }
  function ltr(s) { return '<span class="ltr">' + esc(s) + '</span>'; }

  function hexToRgba(hex, a) {
    var h = String(hex || "#0f766e").replace("#", "");
    if (h.length === 3) h = h[0] + h[0] + h[1] + h[1] + h[2] + h[2];
    var n = parseInt(h, 16);
    return "rgba(" + ((n >> 16) & 255) + "," + ((n >> 8) & 255) + "," + (n & 255) + "," + a + ")";
  }

  var ICONS = {
    flask: '<path d="M9 3h6M10 3v5.4L5.7 17.3A2 2 0 0 0 7.5 20h9a2 2 0 0 0 1.8-2.7L14 8.4V3"/><path d="M7.6 15.2h8.8"/>',
    atom: '<circle cx="12" cy="12" r="1.9"/><ellipse cx="12" cy="12" rx="9" ry="3.9"/><ellipse cx="12" cy="12" rx="9" ry="3.9" transform="rotate(60 12 12)"/><ellipse cx="12" cy="12" rx="9" ry="3.9" transform="rotate(-60 12 12)"/>',
    graph: '<path d="M4 19V5"/><path d="M4 19h15"/><path d="M7 16c3-1 4-9 8-9 2 0 3 1 4 2"/>',
    gear: '<circle cx="12" cy="12" r="3.2"/><path d="M12 3.5v2.2M12 18.3v2.2M4.7 7.9l1.9 1.1M17.4 15l1.9 1.1M4.7 16.1l1.9-1.1M17.4 9l1.9-1.1"/>',
    dna: '<path d="M8 3c0 5 8 5 8 9s-8 4-8 9"/><path d="M16 3c0 5-8 5-8 9s8 4 8 9"/><path d="M9.2 8h5.6M9.2 16h5.6M10.4 12h3.2"/>',
    globe: '<circle cx="12" cy="12" r="8.5"/><path d="M3.5 12h17"/><path d="M12 3.5c2.6 2.4 4 5.4 4 8.5s-1.4 6.1-4 8.5c-2.6-2.4-4-5.4-4-8.5s1.4-6.1 4-8.5z"/>',
    right: '<path d="M9 6l6 6-6 6"/>',
    left: '<path d="M15 6l-6 6 6 6"/>',
    chart: '<path d="M4 20h16"/><path d="M7 17v-5M12 17V7M17 17v-3"/>'
  };
  function icon(name) {
    return '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" ' +
      'stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
      (ICONS[name] || ICONS.flask) + '</svg>';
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
    (DATA.subjects || []).forEach(function (s) { var c = counts(s); done += c.done; total += c.total; });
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
    try { return new Date(iso).toLocaleDateString("en-GB", { day: "numeric", month: "short" }); } catch (e) { return ""; }
  }

  /* ---------- segmented progress ring ---------- */
  function ringSvg() {
    var subjects = DATA.subjects || [];
    var totalLOs = subjects.reduce(function (n, s) { return n + (s.los || []).length; }, 0) || 1;
    var R = 40, C = 2 * Math.PI * R;
    var gap = 2.2;
    var offset = 0;
    var arcs = "";
    subjects.forEach(function (s) {
      var c = counts(s);
      var share = ((s.los || []).length / totalLOs) * C;
      var len = Math.max(share - gap, 0.6);
      var fill = len * (c.pct / 100);
      var col = s.color || "#0f766e";
      arcs += '<circle cx="50" cy="50" r="' + R + '" fill="none" stroke="' + hexToRgba(col, .16) +
        '" stroke-width="9" stroke-dasharray="' + len.toFixed(2) + ' ' + (C - len).toFixed(2) +
        '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 50 50)"/>';
      if (fill > 0.3) {
        arcs += '<circle cx="50" cy="50" r="' + R + '" fill="none" stroke="' + col +
          '" stroke-width="9" stroke-linecap="round" stroke-dasharray="' + fill.toFixed(2) + ' ' + (C - fill).toFixed(2) +
          '" stroke-dashoffset="' + (-offset).toFixed(2) + '" transform="rotate(-90 50 50)"/>';
      }
      offset += share;
    });
    var o = overall();
    return '<div class="ring"><svg viewBox="0 0 100 100" width="104" height="104" aria-hidden="true">' + arcs + '</svg>' +
      '<span class="ring-label">' + o.pct + '%</span></div>';
  }

  function backBtn(href, label) {
    return '<div class="top"><a class="back" href="' + href + '" aria-label="Back">' + icon("right") + '</a>' +
      '<div><h1>' + label + '</h1></div></div>';
  }

  /* ---------- grading ---------- */
  var AR_DIGITS = "٠١٢٣٤٥٦٧٨٩";
  function normalizeAnswer(str) {
    var s = String(str == null ? "" : str);
    s = s.replace(/[٠-٩]/g, function (d) { return String(AR_DIGITS.indexOf(d)); });
    s = s.replace(/[\u064B-\u0652\u0670\u0640]/g, "");
    s = s.replace(/[.,;:!?"'()\[\]]/g, " ");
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
    var gn = numbersIn(g), an = numbersIn(q.answer);
    if (gn.length && an.length && gn.length <= an.length) {
      return gn.every(function (n) { return an.indexOf(n) > -1; });
    }
    return false;
  }
  function qKind(q) {
    if (q.options && q.options.length) return "mcq";
    if (q.accept && q.accept.length) return "short";
    return "self";
  }
  function answerState(qid) { return (state.answers || {})[qid] || null; }
  function recordAnswer(qid, raw, correct) {
    state.answers = state.answers || {};
    state.answers[qid] = { raw: raw, correct: !!correct, at: new Date().toISOString() };
    saveState(state);
  }

  function questionHtml(q, qid, i) {
    var kind = qKind(q);
    var a = answerState(qid);
    var h = '<div class="q" data-q="' + qid + '">' +
      '<div class="qtext"><span class="qn">' + (i + 1) + '.</span> ' + rich(q.q) + '</div>' +
      (q.hint ? '<div class="hint">Hint: ' + rich(q.hint) + '</div>' : '');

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
        '<input class="short" type="text" placeholder="Type your answer…" aria-label="Your answer"' +
        ' value="' + (a ? esc(a.raw) : '') + '"' + (a ? ' disabled' : '') + ' data-q="' + qid + '">' +
        (a ? '' : '<button class="btn primary" data-act="check" data-q="' + qid + '">Check</button>') +
        '</div>';
    } else {
      h += '<div class="actions">' +
        '<button class="btn primary" data-act="reveal" data-q="' + qid + '">Show answer</button>' +
        '<span class="self-tag">self-check</span></div>';
    }

    if (a) {
      h += '<div class="fb ' + (a.correct ? "ok" : "bad") + '">' +
        (a.correct ? "Correct" : "Not quite — read the model answer") + '</div>';
    }
    h += '<div class="answer" id="ans-' + qid + '"><b>Model answer</b>' + rich(q.answer) + '</div>' +
      '</div>';
    return h;
  }

  /* ---------- progress report ---------- */
  function progressReport() {
    var date = new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric" });
    var lines = ["Study progress | " + date];
    (DATA.subjects || []).forEach(function (s) {
      var c = counts(s);
      var correct = 0, graded = 0, selfCheck = 0;
      (s.los || []).forEach(function (lo) {
        ["easy", "medium", "hard"].forEach(function (level) {
          ((lo.questions && lo.questions[level]) || []).forEach(function (q, i) {
            if (qKind(q) === "self") { selfCheck++; return; }
            graded++;
            var a = answerState(lo.id + "-" + level + "-" + i);
            if (a && a.correct === true) correct++;
          });
        });
      });
      lines.push(s.name + ": " + c.done + "/" + c.total + " LOs, " + correct + "/" + graded + " correct, " + selfCheck + " self-check");
    });
    lines.push("LOs marked done; correct out of auto-graded; self-checks aren't scored.");
    return lines.join("\n");
  }

  function copyReport(text, status) {
    function showResult(copied) {
      status.textContent = copied ? "Copied to clipboard." : "Couldn't copy automatically. Select the report below to copy it.";
    }
    function copyLegacy() {
      var oldFocus = document.activeElement;
      var field = document.createElement("textarea");
      field.value = text;
      field.readOnly = true;
      field.style.cssText = "position:fixed;inset:0 auto auto 0;opacity:0;pointer-events:none;font-size:16px";
      document.body.appendChild(field);
      var copied = false;
      try {
        field.focus();
        field.select();
        copied = document.execCommand("copy");
      } catch (e) { /* Manual selection is still available. */ }
      field.remove();
      if (oldFocus) oldFocus.focus({ preventScroll: true });
      showResult(copied);
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(function () { showResult(true); }, copyLegacy);
    } else {
      copyLegacy();
    }
  }

  function showProgressReport() {
    var text = progressReport();
    var panel = document.getElementById("progress-report");
    var status = document.getElementById("report-status");
    document.getElementById("report-text").textContent = text;
    document.getElementById("report-share").href = "https://wa.me/?text=" + encodeURIComponent(text);
    status.textContent = "";
    panel.hidden = false;
    copyReport(text, status);
  }

  /* ---------- views ---------- */
  function viewHome() {
    var o = overall();
    var name = state.name || "Mazen";
    var html = '<div class="top"><div><h1>Hi ' + esc(name) + '</h1>' +
      '<div class="sub">' + esc(DATA.meta.grade) + ' · ' + esc(DATA.meta.term) + '</div></div></div>';

    html += '<div class="card hero">' + ringSvg() +
      '<div class="txt"><div class="label">Overall progress</div>' +
      '<div class="big">' + o.done + ' <span class="of">of</span> ' + o.total + '</div>' +
      '<div class="note">learning outcomes marked done</div></div></div>';

    html += '<div class="legend">';
    (DATA.subjects || []).forEach(function (s) {
      html += '<span class="lg"><i style="background:' + esc(s.color || "#0f766e") + '"></i>' + esc(s.name) + '</span>';
    });
    html += '</div>';

    html += '<div class="report-tools"><button type="button" class="btn primary" data-act="report"' +
      ' aria-controls="progress-report" aria-expanded="false">Copy progress report</button>' +
      '<div class="card report-panel" id="progress-report" hidden>' +
      '<div class="report-status" id="report-status" role="status"></div>' +
      '<pre id="report-text" class="report-text" aria-label="Progress report" tabindex="0"></pre>' +
      '<a id="report-share" class="btn" target="_blank" rel="noopener noreferrer">Share on WhatsApp</a></div></div>';

    (DATA.subjects || []).forEach(function (s) {
      var c = counts(s);
      var col = s.color || "#0f766e";
      html += '<a class="card subj" href="#/s/' + esc(s.id) + '" style="--sc:' + esc(col) + ';--sc-soft:' + hexToRgba(col, .12) + '">' +
        '<div class="icon">' + icon(s.icon) + '</div>' +
        '<div class="meta"><div class="name">' + esc(s.name) + '</div>' +
        '<div class="count">' + c.done + ' of ' + c.total + ' · ' + c.pct + '%</div>' +
        '<div class="bar"><i style="width:' + c.pct + '%"></i></div></div>' +
        '<div class="chev">' + icon("left") + '</div></a>';
    });

    html += '<a class="card subj" href="#/progress">' +
      '<div class="icon">' + icon("chart") + '</div><div class="meta"><div class="name">All progress</div>' +
      '<div class="count">Per subject and overall</div></div><div class="chev">' + icon("left") + '</div></a>';

    html += '<div class="footnote">Progress is saved on this device.' +
      (DATA.meta.sourceNote ? '<br>' + esc(DATA.meta.sourceNote) : '') + '</div>';
    return html;
  }

  function viewSubject(sid) {
    var s = subjectById(sid);
    if (!s) return viewNotFound();
    var c = counts(s);
    var col = s.color || "#0f766e";
    var html = backBtn("#/", esc(s.name));
    html += '<div class="card" style="--sc:' + esc(col) + ';padding:14px 16px">' +
      '<div class="line"><span class="note">' + c.done + ' of ' + c.total + ' done</span>' +
      '<span class="pc">' + c.pct + '%</span></div>' +
      '<div class="bar"><i style="width:' + c.pct + '%"></i></div></div>';

    if (s.note) html += '<div class="banner">' + rich(s.note) + '</div>';

    html += '<div class="card" style="--sc:' + esc(col) + ';padding:4px 16px">';
    if (!(s.los || []).length) html += '<div class="empty">No LOs in this subject yet.</div>';
    (s.los || []).forEach(function (l) {
      var done = isDone(l.id);
      html += '<div class="lo' + (done ? " done" : "") + '" data-lo="' + esc(l.id) + '">' +
        '<button class="check" data-act="toggle" data-lo="' + esc(l.id) + '" aria-label="Mark as done">✓</button>' +
        '<a class="body" href="#/s/' + esc(s.id) + '/lo/' + esc(l.id) + '">' +
        '<div class="code">' + esc(l.code || "") + (l.week ? ' · ' + esc(l.week) : '') + '</div>' +
        '<div class="title">' + rich(l.title) + '</div>' + '</a>' +
        '<a class="open" href="#/s/' + esc(s.id) + '/lo/' + esc(l.id) + '" aria-label="Open">' + icon("left") + '</a></div>';
    });
    html += '</div>';
    return html;
  }

  function liList(arr) {
    return arr.map(function (c) { return '<li>' + rich(c) + '</li>'; }).join("");
  }

  function viewLO(sid, lid, level) {
    var s = subjectById(sid), l = loById(s, lid);
    if (!s || !l) return viewNotFound();
    level = level || "easy";
    var col = s.color || "#0f766e";
    var levels = [
      { key: "easy", label: "Easy" },
      { key: "medium", label: "Medium" },
      { key: "hard", label: "Hard" }
    ];
    var qs = (l.questions && l.questions[level]) || [];

    var html = backBtn("#/s/" + esc(s.id), esc(s.name));
    html += '<div class="card">' +
      '<div class="code">' + esc(l.code || "") + (l.week ? ' · ' + esc(l.week) : '') + '</div>' +
      '<h2>' + rich(l.title) + '</h2>' +
      '<div class="section-title">Key points</div>' +
      '<ul class="points">' + (l.summary || []).map(function (p) { return '<li>' + rich(p) + '</li>'; }).join("") + '</ul>' +
      (l.note ? '<div class="note-line">' + rich(l.note) + '</div>' : '') +
      '</div>';

    if ((l.concepts && l.concepts.length) || (l.skills && l.skills.length) || l.essentialQuestion || (l.subCodes && l.subCodes.length)) {
      html += '<div class="card">';
      if (l.subCodes && l.subCodes.length) {
        html += '<div class="section-title">Document sub-codes</div><div class="codes">' +
          l.subCodes.map(function (c) { return '<span class="tag">' + esc(c) + '</span>'; }).join("") + '</div>';
      }
      if (l.concepts && l.concepts.length) {
        html += '<div class="section-title">Core concepts</div><ul class="mini">' + liList(l.concepts) + '</ul>';
      }
      if (l.skills && l.skills.length) {
        html += '<div class="section-title" style="margin-top:14px">Skills</div><ul class="mini">' + liList(l.skills) + '</ul>';
      }
      if (l.essentialQuestion) {
        html += '<div class="eq"><b>Big question</b>' + rich(l.essentialQuestion) + '</div>';
      }
      html += '</div>';
    }

    html += '<div class="card" style="--sc:' + esc(col) + '">' +
      '<div class="section-title">Pick a level</div>' +
      '<div class="tabs" role="tablist">' + levels.map(function (lv) {
        var n = ((l.questions && l.questions[lv.key]) || []).length;
        return '<button class="tab" role="tab" data-act="level" data-level="' + lv.key + '" data-lo="' + esc(l.id) +
          '" aria-selected="' + (lv.key === level) + '">' + lv.label +
          '<span class="n">' + n + (n === 1 ? ' question' : ' questions') + '</span></button>';
      }).join("") + '</div>';

    if (!qs.length) {
      html += '<div class="empty">No questions at this level yet.</div>';
    } else {
      qs.forEach(function (q, i) { html += questionHtml(q, esc(l.id) + "-" + level + "-" + i, i); });
    }
    html += '</div>';

    var done = isDone(l.id);
    html += '<div class="donebox"><button class="btn ' + (done ? "ghost" : "primary") + '" data-act="toggle" data-lo="' + esc(l.id) + '">' +
      (done ? "✓ Marked as done — tap to undo" : "Mark as done ✓") + '</button></div>';

    var list = s.los || [];
    var idx = list.findIndex(function (x) { return x.id === l.id; });
    var prev = idx > 0 ? list[idx - 1] : null;
    var next = idx > -1 && idx < list.length - 1 ? list[idx + 1] : null;
    if (prev || next) {
      html += '<div class="pager">';
      if (prev) html += '<a class="btn" href="#/s/' + esc(s.id) + '/lo/' + esc(prev.id) + '">Previous</a>';
      if (next) html += '<a class="btn" href="#/s/' + esc(s.id) + '/lo/' + esc(next.id) + '">Next</a>';
      html += '</div>';
    }
    return html;
  }

  function viewProgress() {
    var o = overall();
    var html = backBtn("#/", "All progress");
    html += '<div class="card hero">' + ringSvg() +
      '<div class="txt"><div class="label">Overall</div>' +
      '<div class="big">' + o.done + ' <span class="of">of</span> ' + o.total + '</div>' +
      '<div class="note">' + (state.updatedAt ? "Last updated " + esc(fmtDate(state.updatedAt)) : "Nothing marked yet") + '</div>' +
      '</div></div>';

    html += '<div class="card">';
    (DATA.subjects || []).forEach(function (s) {
      var c = counts(s);
      var col = s.color || "#0f766e";
      html += '<div class="prow" style="--sc:' + esc(col) + '">' +
        '<div class="line"><span class="nm"><i class="dot" style="background:' + esc(col) + '"></i>' + esc(s.name) + '</span>' +
        '<span class="pc">' + c.pct + '%</span></div>' +
        '<div class="dt">' + c.done + ' of ' + c.total + ' learning outcomes</div>' +
        '<div class="bar"><i style="width:' + c.pct + '%"></i></div></div>';
    });
    html += '</div>';
    html += '<div class="footnote">' + esc(DATA.meta.sourceNote || "") + '</div>';
    return html;
  }

  function viewNotFound() {
    return '<div class="top"><a class="back" href="#/">' + icon("right") + '</a><h1>Not found</h1></div>' +
      '<div class="card">Go back to the home screen and pick a subject.</div>';
  }

  /* ---------- router ---------- */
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

  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-act]") : null;
    if (!el) return;
    var act = el.getAttribute("data-act");

    if (act === "report") {
      el.setAttribute("aria-expanded", "true");
      showProgressReport();
      return;
    }
    if (act === "toggle") {
      ev.preventDefault();
      ev.stopPropagation();
      var loId = el.getAttribute("data-lo");
      toggle(loId);
      render();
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
        el.textContent = "Hide answer";
        el.setAttribute("data-act", "hide");
      }
      return;
    }
    if (act === "hide") {
      ev.preventDefault();
      var b2 = document.getElementById("ans-" + el.getAttribute("data-q"));
      if (b2) {
        b2.classList.remove("show");
        el.textContent = "Show answer";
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
