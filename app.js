/*!
 * 전기노트 1분 — app.js
 * data.js의 내용을 읽어 과목 탭 · Day별 암기 노트 · O/X 확인 문제 ·
 * 전체 랜덤 O/X 퀴즈 · 학습 기록(localStorage)을 렌더링합니다.
 * 외부 라이브러리 없이 오프라인에서도 동작합니다.
 */
(function () {
  "use strict";

  var EN = window.ElectricNotes || { subjects: [], days: [] };
  var STORAGE_KEY = "electrician-notes-v1";
  var state = { answers: {}, best: null };
  var ui = { subject: null };
  var rq = { phase: "start", order: [], pos: 0, correct: 0, wrong: [], answered: false, chosen: null };
  var questionMap = {};
  var subjectMap = {};

  /* ---------------------------------- 유틸 ---------------------------------- */
  function byId(id) {
    return document.getElementById(id);
  }

  function all(sel, root) {
    return Array.prototype.slice.call((root || document).querySelectorAll(sel));
  }

  function closestEl(el, sel) {
    while (el && el.nodeType === 1) {
      if (el.matches ? el.matches(sel) : el.msMatchesSelector && el.msMatchesSelector(sel)) return el;
      el = el.parentElement;
    }
    return null;
  }

  function esc(s) {
    return String(s == null ? "" : s)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function shuffle(list) {
    var a = list.slice();
    for (var i = a.length - 1; i > 0; i--) {
      var j = Math.floor(Math.random() * (i + 1));
      var t = a[i];
      a[i] = a[j];
      a[j] = t;
    }
    return a;
  }

  function pct(correct, total) {
    return total > 0 ? Math.round((correct / total) * 100) : 0;
  }

  function today() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }

  function subjectById(id) {
    if (subjectMap[id]) return subjectMap[id];
    for (var i = 0; i < EN.subjects.length; i++) {
      if (EN.subjects[i].id === id) return EN.subjects[i];
    }
    return null;
  }

  function dayById(id) {
    for (var i = 0; i < EN.days.length; i++) {
      if (EN.days[i].id === id) return EN.days[i];
    }
    return null;
  }

  function daysOfSubject(id) {
    var list = [];
    for (var i = 0; i < EN.days.length; i++) {
      if (EN.days[i].subject === id) list.push(EN.days[i]);
    }
    list.sort(function (a, b) {
      return (a.day || 0) - (b.day || 0);
    });
    return list;
  }

  function allQuestions() {
    var out = [];
    for (var i = 0; i < EN.subjects.length; i++) {
      var s = EN.subjects[i];
      var ds = daysOfSubject(s.id);
      for (var j = 0; j < ds.length; j++) {
        var d = ds[j];
        for (var k = 0; k < d.quiz.length; k++) {
          out.push({ day: d, q: d.quiz[k], idx: k, subjectName: s.name });
        }
      }
    }
    return out;
  }

  function quizScopeText() {
    var parts = [];
    for (var i = 0; i < EN.subjects.length; i++) {
      var s = EN.subjects[i];
      var ds = daysOfSubject(s.id);
      if (!ds.length) continue;
      var minD = ds[0].day;
      var maxD = ds[ds.length - 1].day;
      parts.push(s.name + " Day " + (minD === maxD ? minD : minD + "~" + maxD));
    }
    return parts.join(" · ");
  }

  /* ---------------------------------- 저장/인덱스 ---------------------------------- */
  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (parsed.answers && typeof parsed.answers === "object") state.answers = parsed.answers;
        if (parsed.best && typeof parsed.best.correct === "number" && typeof parsed.best.total === "number") {
          state.best = parsed.best;
        }
      }
    } catch (e) {
      /* 저장소를 쓸 수 없으면 기록 없이 동작 */
    }
  }

  function saveState() {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* 저장 실패는 조용히 무시 */
    }
  }

  function getStored(dayId, idx) {
    var key = dayId + ":" + idx;
    return Object.prototype.hasOwnProperty.call(state.answers, key) ? state.answers[key] : undefined;
  }

  function normalizeData() {
    EN.subjects = EN.subjects || [];
    EN.days = EN.days || [];
    for (var i = 0; i < EN.days.length; i++) {
      var d = EN.days[i];
      if (!d.id) d.id = d.subject + "-d" + d.day;
      if (!d.cards) d.cards = [];
      if (!d.traps) d.traps = [];
      if (!d.quiz) d.quiz = [];
    }
    for (var j = 0; j < EN.days.length; j++) {
      var sid = EN.days[j].subject;
      var found = false;
      for (var k = 0; k < EN.subjects.length; k++) {
        if (EN.subjects[k].id === sid) {
          found = true;
          break;
        }
      }
      if (!found) EN.subjects.push({ id: sid, name: sid, blurb: "" });
    }
    buildIndexes();
  }

  function buildIndexes() {
    questionMap = {};
    subjectMap = {};
    for (var i = 0; i < EN.subjects.length; i++) subjectMap[EN.subjects[i].id] = EN.subjects[i];
    for (var j = 0; j < EN.days.length; j++) {
      var d = EN.days[j];
      for (var k = 0; k < d.quiz.length; k++) {
        questionMap[d.id + ":" + k] = { day: d, q: d.quiz[k], idx: k };
      }
    }
  }

  /* ---------------------------------- 통계 ---------------------------------- */
  function dayStats(day) {
    var total = day.quiz.length;
    var answered = 0;
    var correct = 0;
    for (var i = 0; i < total; i++) {
      var v = getStored(day.id, i);
      if (typeof v === "boolean") {
        answered++;
        if (v === day.quiz[i].a) correct++;
      }
    }
    return { total: total, answered: answered, correct: correct };
  }

  function totals() {
    var t = { total: 0, answered: 0, correct: 0 };
    for (var i = 0; i < EN.days.length; i++) {
      var s = dayStats(EN.days[i]);
      t.total += s.total;
      t.answered += s.answered;
      t.correct += s.correct;
    }
    return t;
  }

  function chipSuffix(day) {
    var st = dayStats(day);
    if (st.answered === 0) return "";
    if (st.correct === st.total) return " chip-done";
    return " chip-partial";
  }

  function chipLabel(day) {
    var st = dayStats(day);
    if (st.answered === 0) return "아직 안 풂";
    return "맞힌 " + st.correct + " / " + st.total;
  }

  /* ---------------------------------- 렌더: 상단 ---------------------------------- */
  function renderStaticCopy() {
    var statDays = byId("statDays");
    var statQs = byId("statQs");
    if (statDays) statDays.textContent = String(EN.days.length);
    if (statQs) statQs.textContent = String(allQuestions().length);
    var qd = byId("quizDesc");
    if (qd) {
      var scope = quizScopeText();
      qd.textContent =
        (scope ? scope + "의 " : "") +
        "총 " + allQuestions().length +
        "문항이 매번 무작위 순서로 나옵니다. O/X를 고르면 바로 정답과 해설이 열려요.";
    }
  }

  function renderTabs() {
    var el = byId("subjectTabs");
    if (!el) return;
    var html = "";
    for (var i = 0; i < EN.subjects.length; i++) {
      var s = EN.subjects[i];
      var ds = daysOfSubject(s.id);
      var ready = ds.length > 0;
      var active = ui.subject === s.id;
      var badge = ready ? ds.length + "일차 완료" : "업데이트 예정";
      html +=
        '<button type="button" class="tab ' + (ready ? "is-ready" : "is-soon") + '" data-subject="' + esc(s.id) + '" aria-pressed="' + (active ? "true" : "false") + '">' +
        '<span class="tab-name">' + esc(s.name) + "</span> " +
        '<span class="tab-badge">' + badge + "</span>" +
        "</button>";
    }
    el.innerHTML = html;
  }

  function renderProgress() {
    var el = byId("progressPanel");
    if (!el) return;
    var t = totals();
    var w = t.total ? Math.round((t.answered / t.total) * 100) : 0;
    var text =
      t.answered === 0
        ? "아직 푼 문제가 없어요 · O/X <b>" + t.total + "</b>문항"
        : "<b>" + t.answered + "</b> / " + t.total + "문항 확인 · <b>" + t.correct + "</b>문항 정답";
    el.innerHTML =
      '<span class="pp-label">내 학습 기록</span>' +
      '<span class="pp-text">' + text + "</span>" +
      '<span class="pp-bar" role="progressbar" aria-label="O/X 문항 풀이 진행률" aria-valuemin="0" aria-valuemax="' + t.total + '" aria-valuenow="' + t.answered + '"><span style="width:' + w + '%"></span></span>' +
      (t.answered > 0 ? '<button type="button" class="pp-reset" data-action="reset">기록 초기화</button>' : "");
  }

  /* ---------------------------------- 렌더: Day 노트 ---------------------------------- */
  function renderNav(days) {
    var html = "";
    for (var i = 0; i < days.length; i++) {
      var d = days[i];
      html +=
        '<a class="day-chip' + chipSuffix(d) + '" href="#day-' + esc(d.id) + '" data-chip="' + esc(d.id) + '" aria-label="Day ' + d.day + " " + esc(d.title) + " — " + chipLabel(d) + '">Day ' + d.day + "</a>";
    }
    return html;
  }

  function renderTable(t) {
    if (!t) return "";
    var head = "<tr>";
    for (var i = 0; i < t.head.length; i++) head += '<th scope="col">' + t.head[i] + "</th>";
    head += "</tr>";
    var rows = "";
    for (var r = 0; r < t.rows.length; r++) {
      rows += "<tr>";
      for (var c = 0; c < t.rows[r].length; c++) {
        rows += c === 0 ? '<th scope="row">' + t.rows[r][c] + "</th>" : "<td>" + t.rows[r][c] + "</td>";
      }
      rows += "</tr>";
    }
    return (
      '<h3 class="block-title table">공식·비교 표</h3>' +
      '<p class="table-hint">표가 길면 좌우로 밀어서 보세요 ↔</p>' +
      '<div class="table-wrap"><table>' +
      '<caption class="table-caption">' + t.title + "</caption>" +
      "<thead>" + head + "</thead><tbody>" + rows + "</tbody></table></div>" +
      (t.note ? '<p class="table-note">' + t.note + "</p>" : "")
    );
  }

  function feedbackInner(q, chosen) {
    var ok = chosen === q.a;
    return (
      '<p class="fb-head">' + (ok ? "정답입니다! ✔" : "아쉬워요. 정답은 " + (q.a ? "O" : "X") + "입니다.") + "</p>" +
      '<p class="fb-exp">' + q.exp + "</p>"
    );
  }

  function oxBtnClass(v, q, chosen, answered) {
    var cls = "ox-btn " + (v ? "ox-o" : "ox-x");
    if (!answered) return cls;
    if (v === q.a) cls += " is-correct";
    else if (chosen === v) cls += " is-wrong";
    else cls += " is-muted";
    return cls;
  }

  function renderQuestion(day, q, idx) {
    var key = day.id + ":" + idx;
    var stored = getStored(day.id, idx);
    var answered = typeof stored === "boolean";
    var chosen = answered ? stored : null;
    var vals = [true, false];
    var btns = "";
    for (var i = 0; i < vals.length; i++) {
      var v = vals[i];
      btns +=
        '<button type="button" class="' + oxBtnClass(v, q, chosen, answered) + '" data-ox="' + v + '"' +
        (answered ? " disabled" : "") + ' aria-pressed="' + (answered && chosen === v ? "true" : "false") + '">' +
        '<span class="ox-mark" aria-hidden="true">' + (v ? "O" : "X") + "</span><span>" + (v ? "맞다" : "아니다") + "</span></button>";
    }
    var fb =
      '<div class="q-feedback' + (answered ? (chosen === q.a ? " ok" : " ng") : "") + '" aria-live="polite"' + (answered ? "" : " hidden") + ">" +
      (answered ? feedbackInner(q, chosen) : "") + "</div>";
    return (
      '<div class="q-card" data-qid="' + esc(key) + '">' +
      '<div class="q-head"><span class="q-no">Q' + (idx + 1) + '</span><span class="q-kind">O / X</span></div>' +
      '<p class="q-text">' + q.q + "</p>" +
      '<div class="ox-row" role="group" aria-label="O 또는 X 선택">' + btns + "</div>" +
      fb +
      "</div>"
    );
  }

  function renderDay(day) {
    var cards = "";
    for (var i = 0; i < day.cards.length; i++) {
      cards +=
        '<li class="memo"><div><span class="memo-key">' + day.cards[i].t + '</span><span class="memo-text">' + day.cards[i].d + "</span></div></li>";
    }
    var traps = "";
    for (var j = 0; j < day.traps.length; j++) traps += "<li>" + day.traps[j] + "</li>";

    var quizzes = "";
    for (var k = 0; k < day.quiz.length; k++) quizzes += renderQuestion(day, day.quiz[k], k);

    var st = dayStats(day);
    var scoreHtml = '<span class="day-score' + (st.answered >= st.total ? " is-done" : "") + '" data-day-score="' + esc(day.id) + '">' +
      (st.answered ? "맞힌 " + st.correct + " / " + st.total : "0 / " + st.total) + "</span>";

    return (
      '<article class="day-card" id="day-' + esc(day.id) + '" data-day-id="' + esc(day.id) + '" aria-labelledby="title-' + esc(day.id) + '">' +
      '<header class="day-head">' +
      '<div class="day-badge" aria-hidden="true"><small>DAY</small><strong>' + day.day + "</strong></div>" +
      '<div class="day-meta">' +
      '<span class="day-subject">' + esc(subjectById(day.subject) ? subjectById(day.subject).name : day.subject) + "</span>" +
      '<h2 class="day-title" id="title-' + esc(day.id) + '">' + day.title + "</h2>" +
      (day.topic ? '<p class="day-topic">' + day.topic + "</p>" : "") +
      "</div></header>" +
      (day.summary ? '<p class="day-summary">' + day.summary + "</p>" : "") +
      '<h3 class="block-title">3줄 핵심 암기</h3>' +
      '<ol class="memo-list">' + cards + "</ol>" +
      '<div class="trap-box"><h3 class="block-title trap">단골 함정 포인트</h3><ul class="trap-list">' + traps + "</ul></div>" +
      renderTable(day.table) +
      '<h3 class="block-title quiz">O/X 확인 문제 ' + scoreHtml + "</h3>" +
      '<div class="quiz-list">' + quizzes + "</div>" +
      "</article>"
    );
  }

  function renderSoon(s) {
    var steps = "";
    var first = null;
    for (var i = 0; i < EN.subjects.length; i++) {
      var x = EN.subjects[i];
      var n = daysOfSubject(x.id).length;
      if (n > 0 && !first) first = x;
      var cls = n > 0 ? "rm-done" : x.id === s.id ? "rm-current" : "";
      var stateTxt = n > 0 ? "완료 · " + n + "일차" : x.id === s.id ? "준비 중" : "예정";
      steps +=
        '<li class="' + cls + '"><span class="rm-step" aria-hidden="true">' + (i + 1) + "</span><span>" + esc(x.name) + '</span><span class="rm-state">' + stateTxt + "</span></li>";
    }
    return (
      '<div class="soon-icon" aria-hidden="true">🧩</div>' +
      "<h3>" + esc(s.name) + " 노트 · 업데이트 예정</h3>" +
      "<p>" + esc(s.blurb || "다음 과목 노트를 준비하고 있습니다.") + "</p>" +
      '<p class="soon-hint">새 Day가 추가되면 이 탭이 자동으로 ‘완료’로 바뀝니다.</p>' +
      '<ol class="roadmap" aria-label="학습 순서">' + steps + "</ol>" +
      (first ? '<button type="button" class="btn btn-primary" data-goto="' + esc(first.id) + '">' + esc(first.name) + " 노트 보기</button>" : "")
    );
  }

  function renderNotesArea() {
    var s = subjectById(ui.subject) || EN.subjects[0] || null;
    var ds = s ? daysOfSubject(s.id) : [];
    var eyebrow = byId("notesEyebrow");
    var desc = byId("notesDesc");
    if (eyebrow) eyebrow.textContent = s ? s.name + (ds.length ? " · " + ds.length + "일차" : " · 업데이트 예정") : "";
    if (desc) {
      desc.textContent = s ? (ds.length ? s.blurb || "" : "이 과목은 아직 준비 중입니다.") : "";
    }
    var nav = byId("dayNav");
    var list = byId("notesList");
    var soon = byId("comingSoon");
    if (!nav || !list || !soon) return;

    if (ds.length) {
      nav.hidden = false;
      list.hidden = false;
      soon.hidden = true;
      soon.innerHTML = "";
      nav.innerHTML = renderNav(ds);
      list.innerHTML = ds.map(renderDay).join("");
    } else {
      nav.hidden = true;
      list.hidden = true;
      nav.innerHTML = "";
      list.innerHTML = "";
      soon.hidden = false;
      soon.innerHTML = s ? renderSoon(s) : "";
    }
    renderProgress();
  }

  function refreshStatsUI() {
    renderProgress();
    var chips = all("[data-chip]");
    for (var i = 0; i < chips.length; i++) {
      var day = dayById(chips[i].getAttribute("data-chip"));
      if (!day) continue;
      chips[i].className = "day-chip" + chipSuffix(day);
      chips[i].setAttribute("aria-label", "Day " + day.day + " " + day.title + " — " + chipLabel(day));
    }
    var scores = all("[data-day-score]");
    for (var j = 0; j < scores.length; j++) {
      var d = dayById(scores[j].getAttribute("data-day-score"));
      if (!d) continue;
      var st = dayStats(d);
      scores[j].textContent = st.answered ? "맞힌 " + st.correct + " / " + st.total : "0 / " + st.total;
      scores[j].className = "day-score" + (st.answered >= st.total ? " is-done" : "");
    }
  }

  function paintQuestion(card, day, q, idx) {
    var chosen = getStored(day.id, idx);
    var answered = typeof chosen === "boolean";
    var btns = all(".ox-btn", card);
    for (var i = 0; i < btns.length; i++) {
      var v = btns[i].getAttribute("data-ox") === "true";
      btns[i].className = oxBtnClass(v, q, chosen, answered);
      if (answered) btns[i].setAttribute("disabled", "disabled");
      else btns[i].removeAttribute("disabled");
      btns[i].setAttribute("aria-pressed", answered && chosen === v ? "true" : "false");
    }
    var fb = card.querySelector(".q-feedback");
    if (!fb) return;
    if (answered) {
      fb.hidden = false;
      fb.className = "q-feedback " + (chosen === q.a ? "ok" : "ng");
      fb.innerHTML = feedbackInner(q, chosen);
    } else {
      fb.hidden = true;
      fb.className = "q-feedback";
      fb.innerHTML = "";
    }
  }

  /* ---------------------------------- 렌더: 랜덤 O/X 퀴즈 ---------------------------------- */
  function renderRandomQuiz() {
    var el = byId("randomQuiz");
    if (!el) return;
    var totalQs = allQuestions().length;

    if (rq.phase === "playing") {
      var item = rq.order[rq.pos];
      if (!item) {
        rq.phase = "start";
        renderRandomQuiz();
        return;
      }
      var total = rq.order.length;
      var answeredNow = rq.answered;
      var chosen = rq.chosen;
      var vals = [true, false];
      var oxBtns = "";
      for (var i = 0; i < vals.length; i++) {
        var v = vals[i];
        oxBtns +=
          '<button type="button" class="' + oxBtnClass(v, item.q, chosen, answeredNow) + '" data-rq-ox="' + v + '"' +
          (answeredNow ? " disabled" : "") + ' aria-pressed="' + (answeredNow && chosen === v ? "true" : "false") + '">' +
          '<span class="ox-mark" aria-hidden="true">' + (v ? "O" : "X") + "</span><span>" + (v ? "맞다" : "아니다") + "</span></button>";
      }
      var fb = "";
      if (answeredNow) {
        fb =
          '<div class="q-feedback ' + (chosen === item.q.a ? "ok" : "ng") + '" aria-live="polite">' + feedbackInner(item.q, chosen) + "</div>" +
          '<div class="rq-next-row"><button type="button" class="btn btn-primary" data-rq-action="next">' +
          (rq.pos + 1 >= total ? "결과 보기 →" : "다음 문제 →") + "</button></div>";
      }
      el.innerHTML =
        '<div class="rq-top"><span>문제 <b>' + (rq.pos + 1) + "</b> / " + total + "</span><span>맞힘 <b>" + rq.correct + "</b></span></div>" +
        '<div class="rq-bar"><span style="width:' + Math.round((rq.pos / total) * 100) + '%"></span></div>' +
        '<span class="rq-source">' + esc(item.subjectName) + " · Day " + item.day.day + " — " + esc(item.day.title) + "</span>" +
        '<p class="rq-question">' + item.q.q + "</p>" +
        '<div class="rq-ox" role="group" aria-label="O 또는 X 선택">' + oxBtns + "</div>" +
        fb;
      return;
    }

    if (rq.phase === "result") {
      var totalR = rq.order.length;
      var p = pct(rq.correct, totalR);
      var msg =
        p === 100
          ? "전 문항 정답입니다. 오늘 복습 끝!"
          : p >= 90
          ? "거의 다 왔어요. 틀린 문제만 다시 보면 완벽합니다!"
          : p >= 70
          ? "탄탄합니다. 헷갈린 포인트를 한 번 더 확인해 보세요."
          : "괜찮아요. 틀린 문제의 해설을 읽고 다시 도전해 보세요.";
      var review = "";
      if (rq.wrong.length) {
        var lis = "";
        for (var w = 0; w < rq.wrong.length; w++) {
          var wr = rq.wrong[w];
          lis +=
            '<li><p class="rv-q">' + wr.q.q + "</p>" +
            '<p class="rv-ans">' + esc(wr.subjectName) + " Day " + wr.day.day +
            ' · 내 답 <b class="ng">' + (wr.chosen ? "O" : "X") + "</b>" +
            ' · 정답 <b class="ok">' + (wr.q.a ? "O" : "X") + "</b></p>" +
            '<p class="rv-exp">' + wr.q.exp + "</p></li>";
        }
        review = '<div class="rq-review"><h3>틀린 문제 ' + rq.wrong.length + '개</h3><ol>' + lis + "</ol></div>";
      } else {
        review = '<p class="rq-perfect">전 문항 정답! 완벽합니다 🎉</p>';
      }
      el.innerHTML =
        '<div class="rq-result"><p class="rq-result-label">RESULT</p>' +
        '<p class="rq-score">' + rq.correct + "<small> / " + totalR + "</small></p>" +
        '<p class="rq-pct">정답률 <b>' + p + "%</b> · " + msg + "</p>" +
        review +
        '<div class="rq-actions"><button type="button" class="btn btn-primary" data-rq-action="start">다시 도전</button>' +
        '<button type="button" class="btn btn-ghost" data-rq-action="home">처음으로</button></div></div>';
      return;
    }

    /* 시작 화면 */
    var scope = quizScopeText();
    var best = state.best;
    var bestHtml =
      best && best.total
        ? '<p class="rq-best">최고 기록 <b>' + best.correct + " / " + best.total + "</b> (" + pct(best.correct, best.total) + "%)" + (best.date ? " · " + esc(best.date) : "") + "</p>"
        : '<p class="rq-best">아직 기록이 없어요. 첫 도전을 시작해 보세요.</p>';
    el.innerHTML =
      '<div class="rq-start">' +
      '<p class="rq-lead">' + (scope ? esc(scope) + "의 " : "") + "<b>총 " + totalQs + "문항</b>이 매번 무작위 순서로 출제됩니다.<br>O/X를 고르면 바로 정답과 해설이 열려요.</p>" +
      bestHtml +
      '<button type="button" class="btn btn-primary btn-lg" data-rq-action="start">랜덤 퀴즈 시작 →</button></div>';
  }

  function scrollToQuizTop() {
    var el = byId("randomQuiz");
    if (el && el.scrollIntoView) el.scrollIntoView({ behavior: "smooth", block: "start" });
  }

  function startRandomQuiz() {
    var pool = allQuestions();
    if (!pool.length) return;
    rq.phase = "playing";
    rq.order = shuffle(pool);
    rq.pos = 0;
    rq.correct = 0;
    rq.wrong = [];
    rq.answered = false;
    rq.chosen = null;
    renderRandomQuiz();
    scrollToQuizTop();
  }

  function finishRandomQuiz() {
    var cur = { correct: rq.correct, total: rq.order.length, date: today() };
    var prev = state.best;
    if (
      !prev ||
      !prev.total ||
      pct(cur.correct, cur.total) > pct(prev.correct, prev.total) ||
      (pct(cur.correct, cur.total) === pct(prev.correct, prev.total) && cur.correct > prev.correct)
    ) {
      state.best = cur;
      saveState();
    }
  }

  function nextRandomQuestion() {
    if (rq.phase !== "playing") return;
    if (rq.pos + 1 >= rq.order.length) {
      rq.phase = "result";
      finishRandomQuiz();
      renderRandomQuiz();
      scrollToQuizTop();
      return;
    }
    rq.pos++;
    rq.answered = false;
    rq.chosen = null;
    renderRandomQuiz();
  }

  /* ---------------------------------- 이벤트 ---------------------------------- */
  function selectSubject(id) {
    if (!subjectById(id)) return;
    if (ui.subject === id) return;
    ui.subject = id;
    renderTabs();
    renderNotesArea();
  }

  function onNotesClick(e) {
    var btn = closestEl(e.target, ".ox-btn");
    if (!btn || btn.disabled) return;
    var card = closestEl(btn, ".q-card");
    if (!card) return;
    var key = card.getAttribute("data-qid");
    var info = questionMap[key];
    if (!info) return;
    if (typeof getStored(info.day.id, info.idx) === "boolean") return;
    var chosen = btn.getAttribute("data-ox") === "true";
    state.answers[key] = chosen;
    saveState();
    paintQuestion(card, info.day, info.q, info.idx);
    refreshStatsUI();
  }

  function onRandomQuizClick(e) {
    var el = byId("randomQuiz");
    var ox = closestEl(e.target, "[data-rq-ox]");
    if (ox) {
      if (rq.phase !== "playing" || rq.answered || ox.disabled) return;
      var item = rq.order[rq.pos];
      if (!item) return;
      var v = ox.getAttribute("data-rq-ox") === "true";
      rq.answered = true;
      rq.chosen = v;
      if (v === item.q.a) rq.correct++;
      else rq.wrong.push({ q: item.q, chosen: v, day: item.day, subjectName: item.subjectName });
      renderRandomQuiz();
      var nb = el ? el.querySelector('[data-rq-action="next"]') : null;
      if (nb && nb.focus) {
        try {
          nb.focus({ preventScroll: true });
        } catch (err) {
          nb.focus();
        }
      }
      return;
    }
    var actBtn = closestEl(e.target, "[data-rq-action]");
    if (!actBtn) return;
    var action = actBtn.getAttribute("data-rq-action");
    if (action === "start") startRandomQuiz();
    else if (action === "next") nextRandomQuestion();
    else if (action === "home") {
      rq.phase = "start";
      rq.order = [];
      rq.pos = 0;
      rq.answered = false;
      rq.chosen = null;
      renderRandomQuiz();
    }
  }

  function resetProgress() {
    if (!window.confirm("이 기기에 저장된 O/X 풀이 기록과 랜덤 퀴즈 최고 기록을 모두 지울까요?")) return;
    state.answers = {};
    state.best = null;
    saveState();
    renderNotesArea();
    refreshStatsUI();
    renderRandomQuiz();
  }

  function onHashChange() {
    var hash = (location.hash || "").replace(/^#/, "");
    if (hash.indexOf("day-") !== 0) return;
    var day = dayById(hash.slice(4));
    if (!day) return;
    if (day.subject !== ui.subject) {
      selectSubject(day.subject);
      var target = byId("day-" + day.id);
      if (target && target.scrollIntoView) target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  }

  function applyAdsParam() {
    try {
      var p = new URLSearchParams(location.search).get("ads");
      if (p === "1" || p === "on" || p === "true") document.body.setAttribute("data-ads", "on");
      else if (p === "0" || p === "off" || p === "false") document.body.setAttribute("data-ads", "off");
    } catch (e) {
      /* URLSearchParams 미지원 브라우저는 HTML의 기본값 사용 */
    }
  }

  function bindEvents() {
    var tabs = byId("subjectTabs");
    if (tabs) {
      tabs.addEventListener("click", function (e) {
        var btn = closestEl(e.target, ".tab");
        if (!btn) return;
        selectSubject(btn.getAttribute("data-subject"));
      });
    }
    var list = byId("notesList");
    if (list) list.addEventListener("click", onNotesClick);

    var soon = byId("comingSoon");
    if (soon) {
      soon.addEventListener("click", function (e) {
        var btn = closestEl(e.target, "[data-goto]");
        if (!btn) return;
        selectSubject(btn.getAttribute("data-goto"));
        var notes = byId("notes");
        if (notes && notes.scrollIntoView) notes.scrollIntoView({ behavior: "smooth", block: "start" });
      });
    }

    var pp = byId("progressPanel");
    if (pp) {
      pp.addEventListener("click", function (e) {
        var btn = closestEl(e.target, '[data-action="reset"]');
        if (btn) resetProgress();
      });
    }

    var rqEl = byId("randomQuiz");
    if (rqEl) rqEl.addEventListener("click", onRandomQuizClick);

    window.addEventListener("hashchange", onHashChange);
  }

  function renderAll() {
    renderStaticCopy();
    renderTabs();
    renderNotesArea();
    refreshStatsUI();
    renderRandomQuiz();
  }

  function init() {
    loadState();
    applyAdsParam();
    normalizeData();

    var initial = null;
    for (var i = 0; i < EN.subjects.length; i++) {
      if (daysOfSubject(EN.subjects[i].id).length) {
        initial = EN.subjects[i].id;
        break;
      }
    }
    if (!initial && EN.subjects.length) initial = EN.subjects[0].id;

    var hash = (location.hash || "").replace(/^#/, "");
    if (hash.indexOf("day-") === 0) {
      var day = dayById(hash.slice(4));
      if (day) initial = day.subject;
    }
    ui.subject = initial;

    bindEvents();
    renderAll();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
