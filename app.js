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

    html += '<a class="card subj" href="#/plan" style="--sc:#0f766e;--sc-soft:rgba(15,118,110,.12)">' +
      '<div class="icon">' + icon("chart") + '</div><div class="meta"><div class="name">Plan</div>' +
      '<div class="count">Next LO, today&#39;s blocks and the day-by-day schedule</div></div>' +
      '<div class="chev">' + icon("left") + '</div></a>';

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

  /* ---------- plan: order, weights, days, checks ---------- */
  /* Study order and per-LO load from the plan classification.
     "H" = heavy, stands alone in a day; "L" = light, may share a day with
     the light LO that follows it. Edit this table when the classification changes. */
  var PLAN_SEQ = [
    ["earth-2-01", "L"],
    ["earth-2-02", "L"],
    ["earth-2-03", "L"],
    ["earth-2-04", "H"],
    ["earth-2-05", "H"],
    ["earth-2-06", "L"],
    ["earth-2-07", "L"],
    ["earth-2-08", "L"],
    ["bio-2-03", "H"],
    ["bio-2-05", "H"],
    ["bio-2-06", "H"],
    ["bio-2-07", "H"],
    ["bio-2-02", "L"],
    ["bio-2-04", "H"],
    ["bio-2-01", "L"],
    ["chem-2-02", "H"],
    ["chem-2-01", "H"],
    ["chem-2-03", "H"],
    ["chem-2-04", "L"],
    ["chem-2-05", "L"],
    ["chem-2-06", "H"],
    ["chem-2-07", "H"],
    ["phys-2", "H"],
    ["phys-3", "H"],
    ["phys-4", "H"],
    ["phys-5", "H"],
    ["phys-6", "H"],
    ["phys-7", "H"],
    ["phys-1", "H"],
    ["mech-2-01", "H"],
    ["mech-2-02", "H"],
    ["mech-2-03", "L"],
    ["mech-2-04", "H"],
    ["mech-2-05", "L"],
    ["math-2-01", "H"],
    ["math-2-02", "H"],
    ["math-2-03", "H"],
    ["math-2-04", "L"],
    ["math-2-05", "H"]  ];

  /* Pace is a property of the week, not of the page. */
  var WEEKS = [
    { n: 1, days: 7, checks: 4, aim: "8-11", max: 11, note: "No school: three blocks a day",
      blocks: [
        { at: "11:00", mins: 45, what: "New LOs", kind: "new" },
        { at: "15:00", mins: 20, what: "Easy and Medium on today's new LOs", kind: "first" },
        { at: "19:00", mins: 25, what: "Quiz on old LOs", kind: "check" }
      ] },
    { n: 2, days: 7, checks: 1, aim: "", note: "School: one new LO and one check",
      blocks: [
        { at: "11:00", mins: 25, what: "New LO", kind: "new" },
        { at: "19:00", mins: 20, what: "Check an old LO", kind: "check" }
      ] },
    { n: 3, days: 7, checks: 1, aim: "", note: "School: one new LO and one check",
      blocks: [
        { at: "11:00", mins: 25, what: "New LO", kind: "new" },
        { at: "19:00", mins: 20, what: "Check an old LO", kind: "check" }
      ] }
  ];

  var WEIGHT = {};
  PLAN_SEQ.forEach(function (r) { WEIGHT[r[0]] = r[1] === "H" ? "heavy" : "light"; });
  function weightOf(loId) { return WEIGHT[loId] || "light"; }
  var PLAN_SUBJECTS = {}, PLAN_ORDER = [];
  (DATA.subjects || []).forEach(function (s) {
    var hit = false;
    (s.los || []).forEach(function (l) { if (WEIGHT[l.id]) hit = true; });
    if (hit) PLAN_SUBJECTS[s.id] = 1;
  });
  PLAN_SEQ.forEach(function (r) {
    var p = planFind(r[0]);
    if (p && PLAN_ORDER.indexOf(p.subject.id) < 0) PLAN_ORDER.push(p.subject.id);
  });

  function planState() {
    if (!state.plan || typeof state.plan !== "object") state.plan = {};
    if (!state.plan.verify || typeof state.plan.verify !== "object") state.plan.verify = {};
    return state.plan;
  }
  function planLOs() {
    var out = [], seen = {};
    PLAN_SEQ.forEach(function (r) {
      var subj = null;
      (DATA.subjects || []).forEach(function (s) {
        if (subj) return;
        (s.los || []).forEach(function (l) { if (l.id === r[0]) subj = s; });
      });
      if (subj) { seen[r[0]] = 1; out.push({ subject: subj, lo: loById(subj, r[0]) }); }
    });
    /* safety: any LO missing from the table is still reachable */
    (DATA.subjects || []).forEach(function (s) {
      (s.los || []).forEach(function (l) { if (!seen[l.id]) out.push({ subject: s, lo: l }); });
    });
    return out;
  }
  function planFind(loId) {
    var all = planLOs();
    for (var i = 0; i < all.length; i++) if (all[i].lo.id === loId) return all[i];
    return null;
  }
  function planRemaining() {
    return planLOs().filter(function (x) { return !isDone(x.lo.id); });
  }
  /* The label is the LO's own number, the last segment of its code: CH.2.04 is LO 4.
     Numbers repeat across subjects, so everything else keys on the app id. */
  function loNumber(lo) {
    if (!lo) return "";
    var parts = String(lo.code || "").split(/[.\s]+/).filter(Boolean);
    var n = parts.length ? parseInt(parts[parts.length - 1], 10) : NaN;
    return isNaN(n) ? (lo.code || lo.id) : "LO " + n;
  }
  function loLabel(lo) { return loNumber(lo) + " · " + (lo && lo.code ? lo.code : ""); }
  function planWeekFor(dayN) {
    var acc = 0;
    for (var i = 0; i < WEEKS.length; i++) {
      acc += WEEKS[i].days;
      if (dayN <= acc) return WEEKS[i];
    }
    return WEEKS[WEEKS.length - 1];
  }
  /* Walk the order, keep what is not done, and pack it into days:
     a heavy LO stands alone, a light LO shares with the next light one,
     and from week 2 on the pace is one new LO a day. */
  function planDays() {
    var rem = planRemaining(), idx = 0, days = [], dayN = 0, weekNew = 0;
    WEEKS.forEach(function (w) {
      weekNew = 0;
      for (var d = 0; d < w.days; d++) {
        dayN++;
        var items = [];
        if (idx < rem.length && !(w.max && weekNew >= w.max)) {
          items.push(rem[idx]); idx++;
          if (w.n === 1 && weightOf(items[0].lo.id) === "light" && idx < rem.length && weightOf(rem[idx].lo.id) === "light") {
            items.push(rem[idx]); idx++;
          }
        }
        weekNew += items.length;
        days.push({ n: dayN, week: w, items: items });
      }
    });
    return days;
  }
  function planCurrentDay(days) {
    for (var i = 0; i < days.length; i++) {
      var d = days[i];
      if (!d.items.length) return d.n;
      for (var j = 0; j < d.items.length; j++) if (!isDone(d.items[j].lo.id)) return d.n;
    }
    return days.length;
  }
  function pad2(n) { return (n < 10 ? "0" : "") + n; }
  function dayKey() {
    var d = new Date();
    return d.getFullYear() + "-" + pad2(d.getMonth() + 1) + "-" + pad2(d.getDate());
  }
  function verifyKey(loId, level) { return dayKey() + ":" + loId + ":" + level; }
  function verifyRec(loId, level) { return planState().verify[verifyKey(loId, level)] || null; }
  function verifiedToday(loId) {
    var v = planState().verify;
    for (var k in v) {
      if (Object.prototype.hasOwnProperty.call(v, k) && v[k] && v[k].day === dayKey() && k.split(":")[1] === loId) return true;
    }
    return false;
  }
  function lastVerified(loId) {
    var v = planState().verify, best = "";
    for (var k in v) {
      if (!Object.prototype.hasOwnProperty.call(v, k)) continue;
      if (k.split(":")[1] === loId && v[k] && v[k].at && v[k].at > best) best = v[k].at;
    }
    return best;
  }
  function loAnsweredRight(lo) {
    var hit = false;
    ["easy", "medium", "hard"].forEach(function (level) {
      ((lo.questions && lo.questions[level]) || []).forEach(function (q, i) {
        if (qKind(q) === "self") return;
        var a = answerState(lo.id + "-" + level + "-" + i);
        if (a && a.correct) hit = true;
      });
    });
    var v = planState().verify;
    for (var k in v) {
      if (Object.prototype.hasOwnProperty.call(v, k) && k.split(":")[1] === lo.id && v[k] && v[k].correct) hit = true;
    }
    return hit;
  }
  function totalGraded() {
    var n = 0;
    planLOs().forEach(function (x) {
      ["easy", "medium", "hard"].forEach(function (level) {
        ((x.lo.questions && x.lo.questions[level]) || []).forEach(function (q) { if (qKind(q) !== "self") n++; });
      });
    });
    return n;
  }
  function answeredGraded() {
    var n = 0;
    planLOs().forEach(function (x) {
      ["easy", "medium", "hard"].forEach(function (level) {
        ((x.lo.questions && x.lo.questions[level]) || []).forEach(function (q, i) {
          if (qKind(q) === "self") return;
          if (answerState(x.lo.id + "-" + level + "-" + i)) n++;
        });
      });
    });
    return n;
  }
  function loFailed(lo) {
    var wrong = false;
    ["easy", "medium", "hard"].forEach(function (level) {
      ((lo.questions && lo.questions[level]) || []).forEach(function (q, i) {
        if (qKind(q) === "self") return;
        var a = answerState(lo.id + "-" + level + "-" + i);
        if (a && !a.correct) wrong = true;
      });
    });
    var v = planState().verify;
    for (var k in v) {
      if (Object.prototype.hasOwnProperty.call(v, k) && k.split(":")[1] === lo.id && v[k] && v[k].correct === false) wrong = true;
    }
    return wrong && !loAnsweredRight(lo);
  }
  /* Today's old-LO checks: done LOs not checked today, the longest-unchecked first. */
  function todayChecks(n) {
    var p = planState();
    var done = planLOs().filter(function (x) { return isDone(x.lo.id); });
    if (!done.length) return [];
    if (p.today && p.today.date === dayKey() && p.today.ids && p.today.ids.length) {
      var pinned = p.today.ids.map(planFind).filter(Boolean);
      if (pinned.length) return pinned;
    }
    var pool = done.filter(function (x) { return !verifiedToday(x.lo.id); });
    if (!pool.length) pool = done;
    var scored = pool.map(function (x, i) { return { x: x, t: lastVerified(x.lo.id), i: i }; });
    scored.sort(function (a, b) { return a.t === b.t ? a.i - b.i : (a.t < b.t ? -1 : 1); });
    var ids = scored.slice(0, n).map(function (s) { return s.x.lo.id; });
    p.today = { date: dayKey(), ids: ids };
    return ids.map(planFind).filter(Boolean);
  }
  function recordVerify(loId, level, raw, correct) {
    var p = planState();
    p.verify[verifyKey(loId, level)] = { raw: raw, correct: !!correct, at: new Date().toISOString(), day: dayKey() };
    saveState(state);
  }
  /* What today can actually hit, given a failed check on the day's own LOs. */
  function dayTarget(d) {
    var items = d.items, blocked = null;
    for (var i = 0; i < items.length; i++) if (loFailed(items[i].lo)) blocked = items[i];
    var target = items.length;
    if (blocked) target = Math.max(1, items.length - 1);
    return { target: target, blocked: blocked };
  }

  /* ---------- plan: questions ready to answer ---------- */
  function planQuestion(lo, level, label) {
    var qs = (lo.questions && lo.questions[level]) || [];
    if (!qs.length) return '<div class="empty">No ' + label + ' question on this LO yet.</div>';
    var q = qs[0], kind = qKind(q), rec = verifyRec(lo.id, level);
    var h = '<div class="q" data-v="' + esc(lo.id + ":" + level) + '">' +
      '<div class="qtext"><span class="qn">' + label + '.</span> ' + rich(q.q) + '</div>' +
      (q.hint ? '<div class="hint">Hint: ' + rich(q.hint) + '</div>' : '');

    if (kind === "mcq") {
      h += '<div class="opts">';
      (q.options || []).forEach(function (op, oi) {
        var cls = "";
        if (rec) { if (oi === q.correct) cls = " ok"; else if (oi === rec.raw) cls = " bad"; }
        h += '<button class="opt' + cls + '" data-pact="vpick" data-lo="' + esc(lo.id) + '" data-level="' + level +
          '" data-val="' + oi + '"' + (rec ? ' disabled' : '') + '>' + rich(op) + '</button>';
      });
      h += '</div>';
    } else if (kind === "short") {
      h += '<div class="actions"><input class="short" type="text" placeholder="Type your answer…" aria-label="Your answer"' +
        ' value="' + (rec ? esc(rec.raw) : '') + '"' + (rec ? ' disabled' : '') + ' data-vinput="' + esc(lo.id + ":" + level) + '">' +
        (rec ? '' : '<button class="btn primary" data-pact="vcheck" data-lo="' + esc(lo.id) + '" data-level="' + level + '">Check</button>') +
        '</div>';
    } else {
      h += '<div class="actions"><button class="btn primary" data-pact="vreveal" data-lo="' + esc(lo.id) + '" data-level="' + level + '">' +
        (rec ? "Hide model answer" : "Reveal model answer") + '</button>' +
        '<span class="self-tag">self-check</span></div>' +
        '<div class="answer' + (rec ? " show" : "") + '" id="vans-' + esc(lo.id + "-" + level) + '"><b>Model answer</b>' + rich(q.answer) + '</div>' +
        '<div class="actions vself" id="vself-' + esc(lo.id + "-" + level) + '">' +
        (rec ? '' : '<button class="btn" data-pact="vself" data-val="1" data-lo="' + esc(lo.id) + '" data-level="' + level + '">I had it right</button>' +
          '<button class="btn ghost" data-pact="vself" data-val="0" data-lo="' + esc(lo.id) + '" data-level="' + level + '">I missed it</button>') +
        '</div>';
      if (rec) h += '<div class="fb ' + (rec.correct ? "ok" : "bad") + '">' + (rec.correct ? "Counted as right" : "Marked as missed") + '</div>';
    }

    if (kind !== "self" && rec) {
      h += '<div class="fb ' + (rec.correct ? "ok" : "bad") + '">' + (rec.correct ? "Correct" : "Not quite — read the model answer") + '</div>';
      if (!rec.correct) h += '<div class="answer show"><b>Model answer</b>' + rich(q.answer) + '</div>';
    }
    return h + '</div>';
  }

  function planCheckRow(entry, openId) {
    var lo = entry.lo, s = entry.subject;
    var doneCount = (verifyRec(lo.id, "easy") ? 1 : 0) + (verifyRec(lo.id, "medium") ? 1 : 0);
    var open = openId === lo.id;
    var h = '<div class="chk' + (open ? " open" : "") + '">' +
      '<button class="chk-head" data-pact="vexpand" data-lo="' + esc(lo.id) + '">' +
      '<span class="chk-dot" style="background:' + esc(s.color || "#0f766e") + '"></span>' +
      '<span class="chk-txt"><span class="chk-code">' + esc(s.name) + ' · ' + esc(lo.code || "") + '</span>' +
      '<span class="chk-title">' + rich(lo.title) + '</span></span>' +
      '<span class="chk-state">' + (doneCount === 2 ? "done" : doneCount ? "1/2" : "") + '</span></button>';
    if (open) {
      h += '<div class="chk-body" style="--sc:' + esc(s.color || "#0f766e") + '">' +
        planQuestion(lo, "easy", "Easy") + planQuestion(lo, "medium", "Medium") + '</div>';
    }
    return h + '</div>';
  }

  /* ---------- plan: to-do list ---------- */
  var TASK_KEY = "mazen-study-plan-v1";
  var tasksCache = null;
  function loadTasks() {
    if (tasksCache) return tasksCache;
    try {
      var raw = localStorage.getItem(TASK_KEY);
      tasksCache = raw ? JSON.parse(raw) : {};
    } catch (e) { tasksCache = {}; }
    if (!tasksCache || typeof tasksCache !== "object") tasksCache = {};
    if (!tasksCache.tasks || typeof tasksCache.tasks !== "object") tasksCache.tasks = {};
    return tasksCache;
  }
  function saveTasks() {
    try { localStorage.setItem(TASK_KEY, JSON.stringify(loadTasks())); } catch (e) { /* no storage */ }
  }
  function isTicked(key) { return !!loadTasks().tasks[key]; }
  function toggleTask(key) {
    var t = loadTasks();
    if (t.tasks[key]) delete t.tasks[key];
    else t.tasks[key] = { at: new Date().toISOString() };
    saveTasks();
  }
  var PLAN_START = new Date(2026, 11, 13);
  function offDays() {
    var t = loadTasks();
    return (t.off && typeof t.off === "object") ? t.off : {};
  }
  function isOffDay(n) { return !!offDays()[String(n)]; }
  function toggleOffDay(n) {
    var t = loadTasks();
    if (!t.off || typeof t.off !== "object") t.off = {};
    if (t.off[String(n)]) delete t.off[String(n)];
    else t.off[String(n)] = { at: new Date().toISOString() };
    saveTasks();
  }
  /* Dates run from 13 Dec, pushed back by the off days taken before each day. */
  function dayDate(n) {
    var offs = offDays(), shift = 0;
    for (var i = 1; i < n; i++) if (offs[String(i)]) shift++;
    var d = new Date(PLAN_START.getTime());
    d.setDate(d.getDate() + (n - 1) + shift);
    return d;
  }
  function fmtDay(d) {
    var days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
    var months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
    return days[d.getDay()] + " " + d.getDate() + " " + months[d.getMonth()];
  }
  function sameDay(a, b) {
    return a.getFullYear() === b.getFullYear() && a.getMonth() === b.getMonth() && a.getDate() === b.getDate();
  }

  function dayTasks(d, isToday, checks) {
    var out = [], codes = [];
    d.items.forEach(function (x) {
      codes.push(esc(x.lo.code || x.lo.id));
      out.push({ key: "new|" + x.lo.id, kind: "new", html: '<b>' + esc(loNumber(x.lo)) + '</b> ' + esc(x.subject.name) +
        '<span class="sub2">' + esc(x.lo.code || "") + ' · ' + rich(x.lo.title) + '</span>' });
    });
    if (d.items.length) {
      out.push({ key: "first|" + d.items.map(function (x) { return x.lo.id; }).join(","), kind: "first",
        html: "Easy and Medium on " + d.items.map(function (x) { return esc(loNumber(x.lo)); }).join(" and ") +
          " · " + esc(d.items[0].subject.name) });
    }
    return out;
  }
  function dayCard(d, isToday, checks, open) {
    var tasks = dayTasks(d, isToday, checks);
    var ticked = tasks.filter(function (t) { return isTicked(t.key); }).length;
    var loDone = d.items.filter(function (x) { return isDone(x.lo.id); }).length;
    var tgt = dayTarget(d);
    var past = d.n < planCurrentDay(planDays()) || dayDate(d.n) < new Date(new Date().toDateString());
    var date = dayDate(d.n), today = new Date();
    var h = '<div class="dcard' + (isToday ? " today" : "") + (past ? " past" : "") + '">' +
      '<button class="dhead" data-pact="dexpand" data-day="' + d.n + '">' +
      '<span class="dnum">' + d.n + '</span>' +
      '<span class="dmeta"><span class="dtitle">' + fmtDay(date) +
      ' <span class="dweek">' + (d.n >= 18 ? "repair and review" : d.week.n === 1 ? "week 1" : "week " + d.week.n) + '</span></span>' +
      '<span class="dsub">' + (sameDay(date, today) ? "Today" : (isToday ? "Next up · day " + d.n : "Day " + d.n)) + (isOffDay(d.n) ? " · off day" : "") +
      ' · ' + ticked + "/" + tasks.length + ' tasks</span></span></button>';
    if (open) {
      h += '<div class="dbody">';
      tasks.forEach(function (t) {
        var on = isTicked(t.key);
        h += '<button class="task' + (on ? " on" : "") + '" data-pact="ptick" data-key="' + esc(t.key) + '">' +
          '<span class="tick">✓</span><span class="ttxt"><span class="tkind">' +
          (t.kind === "new" ? "New LO" : t.kind === "first" ? "Questions" : "Old-LO check") + '</span>' + t.html + '</span></button>';
      });
      h += '<button class="offbtn' + (isOffDay(d.n) ? " on" : "") + '" data-pact="poff" data-day="' + d.n + '">' +
        (isOffDay(d.n) ? "Off day — tap to undo" : "Take this day off") + '</button>';
      h += '<div class="dhonest">' + (d.items.length
        ? 'LOs marked done: ' + loDone + ' of ' + d.items.length + ' · target ' + tgt.target
        : 'No new LOs in this day') +
        (tgt.blocked ? ' · ' + esc(tgt.blocked.lo.code || tgt.blocked.lo.id) + ' failed a check' : '') +
        ((d.items.length && ticked === tasks.length && loDone < tgt.target)
          ? '<span class="warn">All tasks ticked, but only ' + loDone + ' of ' + tgt.target + ' LOs are marked done.</span>' : '') +
        '</div></div>';
    }
    return h + '</div>';
  }

  /* ---------- plan: view ---------- */
  var openCheck = null, openDay = null;
  function viewPlan() {
    var days = planDays();
    var cur = planCurrentDay(days);
    var week = planWeekFor(cur);
    var today = days[cur - 1] || { items: [], n: cur, week: week };
    var checks = todayChecks(week.checks);
    var rem = planRemaining();
    var doneAll = planLOs().filter(function (x) { return isDone(x.lo.id); });
    var verified = doneAll.filter(function (x) { return loAnsweredRight(x.lo); });
    var failed = planLOs().filter(function (x) { return loFailed(x.lo); });
    var weekCount = days.filter(function (d) { return d.week.n === week.n; })
      .reduce(function (n, d) { return n + d.items.length; }, 0);

    var html = '<div class="top"><a class="back" href="#/" aria-label="Back">' + icon("right") + '</a>' +
      '<div><h1>Plan</h1><div class="sub">' + rem.length + ' LOs left · day ' + cur + ' of 21</div></div></div>';

    html += '<div class="banner plan-rule">Write your answer before revealing the self-check, and do the graded questions closed-notes.</div>';

    html += dayCard(today, true, checks, true);

    var nx = rem[0] || null;
    html += '<div class="card">' + (nx
      ? '<div class="section-title">Next LO to study</div>' +
        '<div class="next" style="--sc:' + esc(nx.subject.color || "#0f766e") + '">' +
        '<div class="next-title">' + esc(loNumber(nx.lo)) + ' <i class="w ' + weightOf(nx.lo.id) + '">' + weightOf(nx.lo.id) + '</i></div>' +
        '<div class="next-sub">' + esc(nx.subject.name) + ' · ' + esc(nx.lo.code || "") + '</div>' +
        '<div class="next-meta">' + rich(nx.lo.title) + '</div>' +
        '<div class="next-meta2">' + (nx.lo.summary || []).length + ' key points' + (nx.lo.week ? ' · ' + esc(nx.lo.week) : '') + '</div>' +
        '<a class="btn primary" href="#/s/' + esc(nx.subject.id) + '/lo/' + esc(nx.lo.id) + '">Open ' + esc(loNumber(nx.lo)) + '</a></div>'
      : '<div class="section-title">Next LO to study</div><div class="empty">All 39 LOs are marked done. Use the checks and the repair list.</div>') + '</div>';

    html += '<div class="card"><div class="section-title">What is left</div><div class="prow"><div class="line">' +
      '<span class="nm">Total</span><span class="pc">' + rem.length + ' of ' + planLOs().length + ' left</span></div>' +
      '<div class="dt">' + doneAll.length + ' marked done · ' + verified.length + ' of ' + doneAll.length + ' verified by answering</div>' +
      '<div class="bar"><i style="width:' + Math.round((doneAll.length / (planLOs().length || 1)) * 100) + '%"></i></div></div>';
    PLAN_ORDER.forEach(function (sid) {
      var s = subjectById(sid);
      if (!s) return;
      var c = counts(s), left = c.total - c.done;
      html += '<div class="prow" style="--sc:' + esc(s.color || "#0f766e") + '"><div class="line">' +
        '<span class="nm"><i class="dot" style="background:' + esc(s.color || "#0f766e") + '"></i>' + esc(s.name) + '</span>' +
        '<span class="pc">' + left + ' left</span></div>' +
        '<div class="dt">' + c.done + ' of ' + c.total + ' done</div></div>';
    });
    if (week.aim) {
      html += '<div class="blk-note" style="margin-top:10px">Week ' + week.n + ': ' + weekCount + ' new LOs packed, aim ' + esc(week.aim) + '.</div>';
    }
    html += '</div>';

    html += '<div class="card"><div class="section-title">Days 18-21 · repair and review</div>' +
      (failed.length
        ? '<div class="blk-note">Failed a check: ' + failed.length + '</div>' + failed.map(function (x) {
            return '<a class="blk-lo" href="#/s/' + esc(x.subject.id) + '/lo/' + esc(x.lo.id) + '"><b>' + esc(x.lo.code || "") + '</b> ' + rich(x.lo.title) + '</a>';
          }).join("")
        : '<div class="empty">Nothing has failed a check yet. These four days stay free for whatever does.</div>') +
      '</div>';

    html += '<div class="section-title" style="margin:20px 0 8px 2px">All days</div>';
    days.forEach(function (d) {
      if (d.n === cur) return;
      html += dayCard(d, false, [], openDay === d.n);
    });

    html += '<div class="section-title" style="margin:22px 0 8px 2px">Old-LO checks</div>';
    html += '<div class="card"><div class="line"><div class="section-title" style="margin:0">Optional, but worth it</div>' +
      '<span class="pc">' + checks.length + ' old LOs today</span></div>' +
      '<div class="blk-note" style="margin-top:6px">' + doneAll.length + ' LOs are marked done but ' + answeredGraded() +
      ' of the ' + totalGraded() + ' graded questions have an answer, so these checks show which ones you actually know.</div>';
    if (!checks.length) html += '<div class="empty">Nothing marked done yet, so there is nothing to check.</div>';
    checks.forEach(function (x) {
      if (openCheck === null) openCheck = x.lo.id;
      html += planCheckRow(x, openCheck);
    });
    html += '</div>';

    html += '<div class="footnote">Ticking a task saves on this device. The plan follows your own ticks: days refill from the LOs you have left, and a ticked day still shows how many of its LOs are actually marked done.</div>';
    return html;
  }

  /* ---------- router ---------- */
  var app = document.getElementById("app");
  var currentLevel = "easy";

  function parseHash() {
    var h = (location.hash || "").replace(/^#\/?/, "");
    var parts = h.split("/").filter(Boolean);
    if (parts[0] === "plan") return { view: "plan" };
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
    else if (r.view === "plan") app.innerHTML = viewPlan();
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


  /* ---------- plan interactions ---------- */
  document.addEventListener("click", function (ev) {
    var el = ev.target.closest ? ev.target.closest("[data-pact]") : null;
    if (!el) return;
    var act = el.getAttribute("data-pact");
    var loId = el.getAttribute("data-lo"), level = el.getAttribute("data-level");
    var entry = loId ? planFind(loId) : null;
    var q = entry ? ((entry.lo.questions && entry.lo.questions[level]) || [])[0] : null;

    if (act === "ptick") {
      ev.preventDefault();
      toggleTask(el.getAttribute("data-key"));
      render();
      return;
    }
    if (act === "poff") {
      ev.preventDefault();
      toggleOffDay(parseInt(el.getAttribute("data-day"), 10));
      render();
      return;
    }
    if (act === "dexpand") {
      ev.preventDefault();
      var dn = parseInt(el.getAttribute("data-day"), 10);
      openDay = (openDay === dn) ? null : dn;
      render();
      return;
    }
    if (act === "vexpand") {
      ev.preventDefault();
      openCheck = (openCheck === loId) ? "" : loId;
      render();
      return;
    }
    if (act === "vpick") {
      ev.preventDefault();
      if (!q || verifyRec(loId, level)) return;
      var val = parseInt(el.getAttribute("data-val"), 10);
      recordVerify(loId, level, val, val === q.correct);
      render();
      return;
    }
    if (act === "vcheck") {
      ev.preventDefault();
      var inp = app.querySelector("[data-vinput=\"" + loId + ":" + level + "\"]");
      if (!q || !inp) return;
      if (!normalizeAnswer(inp.value)) { inp.focus(); return; }
      recordVerify(loId, level, inp.value, gradeShort(q, inp.value));
      render();
      return;
    }
    if (act === "vself") {
      ev.preventDefault();
      recordVerify(loId, level, "", el.getAttribute("data-val") === "1");
      render();
      return;
    }
    if (act === "vreveal") {
      ev.preventDefault();
      var box = document.getElementById("vans-" + loId + "-" + level);
      if (box) box.classList.toggle("show");
      return;
    }
  });

  if ("serviceWorker" in navigator && location.protocol.indexOf("http") === 0) {
    window.addEventListener("load", function () {
      navigator.serviceWorker.register("sw.js").catch(function () {});
    });
  }

  render();
})();
