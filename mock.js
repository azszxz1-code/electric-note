/*!
 * 전기노트 1분 — mock.js
 * 전기기사 필기 빈출 변형 120제 (6과목 × 20문항, 4지선다) 실전 모의고사
 * ------------------------------------------------------------
 * · 과목별 20제 풀기 / 전체 랜덤 20제 모의고사
 * · 보기 선택 즉시 채점 + 해설, 결과 화면에서 점수·과락 여부·오답 다시 풀기
 * · 진행 상태와 최고 기록은 브라우저 localStorage에만 저장 (서버 전송 없음)
 * · 외부 라이브러리 없음
 */
(function () {
  "use strict";

  var DATA = window.ElectricMock120 || { meta: {}, subjects: [], questions: [] };
  var META = DATA.meta || {};
  var SUBJECTS = DATA.subjects || [];
  var QUESTIONS = DATA.questions || [];
  var STORAGE_KEY = "electrician-mock-v1";
  var CIRCLED = ["①", "②", "③", "④"];

  var QMAP = {};
  var SUBMAP = {};
  for (var i = 0; i < QUESTIONS.length; i++) QMAP[QUESTIONS[i].id] = QUESTIONS[i];
  for (var j = 0; j < SUBJECTS.length; j++) SUBMAP[SUBJECTS[j].id] = SUBJECTS[j];

  var state = { best: {}, session: null };
  var session = null;
  var screen = "start"; /* start | playing | result */
  var initDone = false;

  /* ---------------------------------- 유틸 ---------------------------------- */
  function byId(id) {
    return document.getElementById(id);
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
    for (var k = a.length - 1; k > 0; k--) {
      var r = Math.floor(Math.random() * (k + 1));
      var t = a[k];
      a[k] = a[r];
      a[r] = t;
    }
    return a;
  }

  function today() {
    var d = new Date();
    var m = d.getMonth() + 1;
    var day = d.getDate();
    return d.getFullYear() + "-" + (m < 10 ? "0" : "") + m + "-" + (day < 10 ? "0" : "") + day;
  }

  function findAction(el) {
    var cur = el;
    var root = byId("mockExam");
    while (cur && cur !== root && cur.nodeType === 1) {
      if (cur.hasAttribute && cur.hasAttribute("data-mock-action")) return cur;
      cur = cur.parentElement;
    }
    return null;
  }

  function scrollExam() {
    var el = byId("mockExam");
    if (el && el.scrollIntoView) {
      try {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (e) {
        el.scrollIntoView();
      }
    }
  }

  /* ---------------------------------- 저장 ---------------------------------- */
  function loadState() {
    try {
      var raw = window.localStorage.getItem(STORAGE_KEY);
      if (!raw) return;
      var parsed = JSON.parse(raw);
      if (parsed && typeof parsed === "object") {
        if (parsed.best && typeof parsed.best === "object") state.best = parsed.best;
        if (parsed.session && typeof parsed.session === "object") state.session = parsed.session;
      }
    } catch (e) {
      /* 저장소를 쓸 수 없으면 기록 없이 동작 */
    }
  }

  function saveState() {
    try {
      state.session = session;
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      /* 저장 실패는 조용히 무시 */
    }
  }

  function isValidSession(s) {
    if (!s || !Array.isArray(s.ids) || !s.ids.length) return false;
    if (typeof s.pos !== "number" || !Array.isArray(s.answers)) return false;
    if (s.answers.length !== s.ids.length) return false;
    for (var k = 0; k < s.ids.length; k++) {
      if (!QMAP[s.ids[k]]) return false;
    }
    return s.pos >= 0 && s.pos <= s.ids.length;
  }

  /* ---------------------------------- 세션 ---------------------------------- */
  function newSession(mode, subject, ids, retry) {
    return {
      mode: mode,
      subject: subject || null,
      ids: ids.slice(),
      pos: 0,
      answers: ids.map(function () { return null; }),
      retry: !!retry,
      finished: false,
      startedAt: Date.now()
    };
  }

  function subjectIds(sid) {
    var out = [];
    for (var k = 0; k < QUESTIONS.length; k++) {
      if (QUESTIONS[k].subject === sid) out.push(QUESTIONS[k].id);
    }
    return out;
  }

  function startSubject(sid) {
    if (!SUBMAP[sid]) return;
    session = newSession("subject", sid, subjectIds(sid), false);
    screen = "playing";
    saveState();
    render();
    scrollExam();
  }

  function startRandom() {
    var all = [];
    for (var k = 0; k < QUESTIONS.length; k++) all.push(QUESTIONS[k].id);
    session = newSession("random", null, shuffle(all).slice(0, 20), false);
    screen = "playing";
    saveState();
    render();
    scrollExam();
  }

  function resumeSession() {
    if (!isValidSession(state.session)) return;
    session = state.session;
    screen = session.finished || session.pos >= session.ids.length ? "result" : "playing";
    render();
    scrollExam();
  }

  function startRetryWrong() {
    if (!session) return;
    var wrongIds = [];
    for (var k = 0; k < session.ids.length; k++) {
      var q = QMAP[session.ids[k]];
      if (session.answers[k] !== null && session.answers[k] !== q.answer) wrongIds.push(session.ids[k]);
    }
    if (!wrongIds.length) return;
    session = newSession(session.mode, session.subject, wrongIds, true);
    screen = "playing";
    saveState();
    render();
    scrollExam();
  }

  function restartSame() {
    if (!session) return;
    if (session.mode === "subject" && session.subject) startSubject(session.subject);
    else startRandom();
  }

  function choose(idx) {
    if (!session || screen !== "playing") return;
    if (idx < 1 || idx > 4) return;
    if (session.answers[session.pos] !== null) return;
    session.answers[session.pos] = idx;
    saveState();
    render();
  }

  function nextQuestion() {
    if (!session || screen !== "playing") return;
    if (session.answers[session.pos] === null) return;
    if (session.pos + 1 >= session.ids.length) {
      finish();
      return;
    }
    session.pos += 1;
    saveState();
    render();
    scrollExam();
  }

  function finish() {
    var res = resultOf(session);
    session.finished = true;
    session.finishedAt = Date.now();
    if (res.isStandard && !session.retry) {
      var key = session.mode === "subject" ? "subject:" + session.subject : "random";
      var prev = state.best[key];
      if (!prev || res.score > prev.score || (res.score === prev.score && res.correct > prev.correct)) {
        state.best[key] = { score: res.score, correct: res.correct, total: res.total, date: today() };
      }
    }
    screen = "result";
    saveState();
    render();
    scrollExam();
  }

  function goHome() {
    screen = "start";
    render();
    scrollExam();
  }

  function quitPlaying() {
    if (!session) {
      goHome();
      return;
    }
    if (typeof window.confirm === "function" && !window.confirm("지금까지 푼 답안이 저장되지 않습니다. 모의고사를 그만둘까요?")) return;
    session = null;
    state.session = null;
    saveState();
    screen = "start";
    render();
    scrollExam();
  }

  function resetAll() {
    if (typeof window.confirm === "function" && !window.confirm("이 기기에 저장된 모의고사 최고 기록과 진행 중인 답안을 모두 지울까요?")) return;
    state = { best: {}, session: null };
    session = null;
    screen = "start";
    saveState();
    render();
  }

  /* ---------------------------------- 결과 계산 ---------------------------------- */
  function resultOf(sess) {
    var total = sess.ids.length;
    var correct = 0;
    var wrong = [];
    var perSub = {};
    var subOrder = [];
    for (var k = 0; k < total; k++) {
      var q = QMAP[sess.ids[k]];
      if (!q) continue;
      var chosen = sess.answers[k];
      if (!perSub[q.subject]) {
        perSub[q.subject] = { total: 0, correct: 0 };
        subOrder.push(q.subject);
      }
      perSub[q.subject].total += 1;
      if (chosen === q.answer) {
        correct += 1;
        perSub[q.subject].correct += 1;
      } else {
        wrong.push({ q: q, chosen: chosen });
      }
    }
    var isStandard = total === 20 && !sess.retry;
    var score = total ? Math.round((correct / total) * 100) : 0;
    var verdict = null;
    if (isStandard) {
      if (sess.mode === "subject") {
        if (score >= 60) verdict = { kind: "pass", label: "합격권" };
        else if (correct >= 8) verdict = { kind: "warn", label: "과락 없음 · 합격선 미달" };
        else verdict = { kind: "fail", label: "과락" };
      } else {
        if (score >= 60) verdict = { kind: "pass", label: "합격선 통과" };
        else verdict = { kind: "fail", label: "합격선 미달" };
      }
    }
    return {
      total: total, correct: correct, score: score, wrong: wrong,
      perSub: perSub, subOrder: subOrder, isStandard: isStandard, verdict: verdict
    };
  }

  /* ---------------------------------- 렌더: 시작 ---------------------------------- */
  function bestText(key) {
    var b = state.best[key];
    if (!b || typeof b.score !== "number") return "";
    return "최고 " + b.score + "점" + (b.date ? " · " + esc(b.date) : "");
  }

  function renderStart() {
    var html = "";
    var inProgress = isValidSession(state.session) && !state.session.finished && state.session.pos < state.session.ids.length;
    if (inProgress) {
      var s = state.session;
      var r = resultOf(s);
      html +=
        '<div class="mock-resume" role="status">' +
        '<div class="mock-resume-text"><span class="mock-resume-label">이어서 풀기</span>' +
        "<b>" + esc(sessionLabel(s)) + "</b><span>진행 " + (s.pos + 1) + " / " + s.ids.length + " · 현재 " + r.correct + "문항 정답</span></div>" +
        '<div class="mock-resume-actions">' +
        '<button type="button" class="btn btn-primary" data-mock-action="resume">이어서 풀기 →</button>' +
        '<button type="button" class="btn btn-ghost" data-mock-action="discard">새로 시작</button>' +
        "</div></div>";
    }

    html +=
      '<div class="mock-start">' +
      '<div class="mock-pills">' +
      '<span class="mock-pill">6과목 × 20문항 = 120제</span>' +
      '<span class="mock-pill">문항당 5점 · 100점 만점</span>' +
      '<span class="mock-pill">과목별 40점 미만 과락</span>' +
      '<span class="mock-pill">평균 60점 이상 합격</span>' +
      "</div>" +
      '<p class="mock-lead">과목을 고르면 그 과목 <b>20문항</b>이 출제됩니다. <b>전체 랜덤 20제</b>는 6과목 120제에서 무작위로 20문항을 뽑아 실전처럼 풀어 봅니다. 보기를 고르면 <b>바로 채점</b>되고 해설이 열려요.</p>';

    html += '<div class="mock-subjects" role="group" aria-label="과목별 20제 시작">';
    for (var k = 0; k < SUBJECTS.length; k++) {
      var sub = SUBJECTS[k];
      var best = bestText("subject:" + sub.id);
      html +=
        '<button type="button" class="mock-subj" style="--sc:' + esc(sub.color) + ';--sc-tint:' + esc(sub.tint) + '" data-mock-action="start-subject" data-subject="' + esc(sub.id) + '" aria-label="' + esc(sub.name) + ' 20제 시작' + (best ? " — " + esc(best) : "") + '">' +
        '<span class="ms-num">' + esc(sub.num) + "</span>" +
        '<span class="ms-body"><strong class="ms-name">' + esc(sub.name) + "</strong>" +
        '<span class="ms-meta">20문항 · 100점</span>' +
        (best ? '<span class="ms-best">' + best + "</span>" : '<span class="ms-best ms-best-none">기록 없음</span>') +
        "</span>" +
        '<span class="ms-go" aria-hidden="true">▶</span>' +
        "</button>";
    }
    html += "</div>";

    var rbest = bestText("random");
    html +=
      '<button type="button" class="mock-random" data-mock-action="start-random" aria-label="전체 랜덤 20제 모의고사 시작">' +
      '<span class="mock-random-icon" aria-hidden="true">🎲</span>' +
      '<span class="mock-random-body"><strong>전체 랜덤 20제 모의고사</strong>' +
      "<span>6과목 120제에서 무작위 20문항 · 문항당 5점 · 100점 만점</span></span>" +
      '<span class="mock-random-best">' + (rbest || "기록 없음") + "</span>" +
      "</button>";

    html +=
      '<p class="mock-note">기출 원문을 복제하지 않고 빈출 유형을 바탕으로 새로 출제한 변형 문제입니다. · ' + esc(META.kec || "2026~2027 현행 KEC 반영") + " · 과목별 20제는 20문항(100점 만점) 기준 합격선 60점, 과락은 40점(8문항) 미만입니다.</p>" +
      '<div class="mock-start-foot"><button type="button" class="mock-link-btn" data-mock-action="reset">모의고사 기록 초기화</button></div>' +
      "</div>";
    return html;
  }

  function sessionLabel(s) {
    if (!s) return "";
    if (s.retry) return (s.mode === "subject" ? subName(s.subject) : "전체 랜덤") + " · 오답 " + s.ids.length + "제";
    if (s.mode === "subject") return subName(s.subject) + " 20문항";
    return "전체 랜덤 20제";
  }

  function subName(sid) {
    return (SUBMAP[sid] && SUBMAP[sid].name) || sid || "";
  }

  /* ---------------------------------- 렌더: 풀이 ---------------------------------- */
  function renderPlaying() {
    var total = session.ids.length;
    var pos = session.pos;
    var q = QMAP[session.ids[pos]];
    if (!q) return '<div class="mock-start"><p class="mock-lead">문항을 불러오지 못했습니다.</p></div>';
    var chosen = session.answers[pos];
    var answered = chosen !== null;
    var res = resultOf(session);
    var correctSoFar = res.correct;
    var sub = SUBMAP[q.subject] || { name: q.subject, color: "#2456e6", tint: "#eef4ff" };

    var html = '<div class="mock-play" data-qid="' + esc(q.id) + '" style="--sc:' + esc(sub.color) + ';--sc-tint:' + esc(sub.tint) + '">';
    html +=
      '<div class="mock-top">' +
      '<span class="mock-mode-label">' + esc(sessionLabel(session)) + "</span>" +
      '<span class="mock-count">문제 <b>' + (pos + 1) + "</b> / " + total + "</span>" +
      '<span class="mock-now-score">맞힘 <b>' + correctSoFar + "</b></span>" +
      "</div>" +
      '<div class="mock-bar" role="progressbar" aria-label="모의고사 진행" aria-valuemin="0" aria-valuemax="' + total + '" aria-valuenow="' + pos + '"><span style="width:' + Math.round((pos / total) * 100) + '%"></span></div>';

    html +=
      '<div class="mock-qmeta"><span class="mock-sub-chip">' + esc(sub.name) + '</span><span class="mock-tag">' + esc(q.tag) + "</span>" +
      '<span class="mock-qno">Q' + String(pos + 1).padStart(2, "0") + "</span></div>" +
      '<p class="mock-question">' + esc(q.question) + "</p>";

    html += '<div class="mock-choices" role="group" aria-label="보기 4개 중 정답 선택">';
    for (var k = 0; k < 4; k++) {
      var idx = k + 1;
      var cls = "mock-choice";
      if (answered) {
        if (idx === q.answer) cls += " is-correct";
        else if (idx === chosen) cls += " is-wrong";
        else cls += " is-muted";
      }
      html +=
        '<button type="button" class="' + cls + '" data-mock-action="choose" data-choice="' + idx + '"' +
        (answered ? " disabled" : "") + ' aria-pressed="' + (answered && idx === chosen ? "true" : "false") + '">' +
        '<span class="mc-num" aria-hidden="true">' + CIRCLED[k] + "</span>" +
        '<span class="mc-text">' + esc(q.choices[k]) + "</span>" +
        (answered && idx === q.answer ? '<span class="mc-mark" aria-hidden="true">정답</span>' : "") +
        (answered && idx === chosen && idx !== q.answer ? '<span class="mc-mark" aria-hidden="true">내 답</span>' : "") +
        "</button>";
    }
    html += "</div>";

    if (answered) {
      var ok = chosen === q.answer;
      html +=
        '<div class="mock-feedback ' + (ok ? "ok" : "ng") + '" aria-live="polite">' +
        '<p class="mf-head">' +
        (ok ? "정답입니다! ✔" : "아쉬워요. 정답은 " + CIRCLED[q.answer - 1] + " " + esc(q.choices[q.answer - 1]) + "입니다.") +
        "</p>" +
        '<p class="mf-exp"><b class="mf-exp-tag">해설</b>' + esc(q.explanation) + "</p>" +
        "</div>" +
        '<div class="mock-next-row"><button type="button" class="btn btn-primary btn-lg" data-mock-action="next">' +
        (pos + 1 >= total ? "결과 보기 →" : "다음 문제 →") +
        "</button></div>";
    }

    html +=
      '<div class="mock-play-foot">' +
      '<button type="button" class="mock-link-btn" data-mock-action="quit">그만 풀기</button>' +
      '<span class="mock-save-note">답안은 이 기기에 자동 저장됩니다</span>' +
      "</div></div>";
    return html;
  }

  /* ---------------------------------- 렌더: 결과 ---------------------------------- */
  function renderResult() {
    var r = resultOf(session);
    var total = r.total;
    var label = sessionLabel(session);
    var html = '<div class="mock-result">';
    html += '<p class="mock-result-label">RESULT · ' + esc(label) + "</p>";
    html += '<p class="mock-score-big">' + r.score + "<small>점</small></p>";
    if (r.isStandard && r.verdict) {
      html +=
        '<p class="mock-verdict"><span class="mock-verdict-badge is-' + r.verdict.kind + '">' + esc(r.verdict.label) + "</span>" +
        "<span>" + total + "문항 중 <b>" + r.correct + "</b>문항 정답 · 정답률 <b>" + r.score + "%</b></span></p>";
    } else if (session.retry) {
      html +=
        '<p class="mock-verdict"><span class="mock-verdict-badge is-warn">오답 복습</span>' +
        "<span>" + total + "문항 중 <b>" + r.correct + "</b>문항 정답 · 정답률 <b>" + r.score + "%</b></span></p>";
    } else {
      html +=
        '<p class="mock-verdict"><span class="mock-verdict-badge is-warn">연습</span>' +
        "<span>" + total + "문항 중 <b>" + r.correct + "</b>문항 정답 · 정답률 <b>" + r.score + "%</b></span></p>";
    }

    if (r.isStandard) {
      if (session.mode === "subject") {
        html +=
          '<p class="mock-verdict-note">합격 기준: 60점 이상 · 과락은 40점(8문항) 미만. ' +
          (r.correct < 8 ? "이번에는 <b>8문항 미만으로 과락</b> 기준에 해당합니다." : "이번 결과는 <b>과락 없음</b>입니다.") +
          " (전 과목 합격은 6과목 평균 60점 이상 + 과목별 40점 이상)</p>";
      } else {
        html +=
          '<p class="mock-verdict-note">합격 기준: 평균 60점(12문항) 이상. 전체 랜덤 20제는 여러 과목이 섞여 출제되므로 과목별 과락은 <b>과목별 20제 모의고사</b>에서 확인하세요.</p>';
      }
    } else if (session.retry) {
      html += '<p class="mock-verdict-note">틀린 문항만 모아 다시 풀었습니다. 맞힌 문항은 이제 자신 있어요.</p>';
    }

    html +=
      '<div class="mock-result-stats">' +
      '<div class="mock-stat"><span>정답</span><strong>' + r.correct + " / " + total + "</strong></div>" +
      '<div class="mock-stat"><span>오답</span><strong>' + r.wrong.length + "</strong></div>" +
      '<div class="mock-stat"><span>점수</span><strong>' + r.score + "점</strong></div>" +
      '<div class="mock-stat"><span>기준</span><strong>' + (session.mode === "subject" ? "과목 20제" : "랜덤 20제") + "</strong></div>" +
      "</div>";

    if (session.mode === "random" && r.subOrder.length > 1) {
      html += '<div class="mock-breakdown"><h3>과목별 정답</h3><ul>';
      for (var s = 0; s < r.subOrder.length; s++) {
        var sid = r.subOrder[s];
        var ps = r.perSub[sid];
        var pct = Math.round((ps.correct / ps.total) * 100);
        html +=
          '<li><span class="mb-name">' + esc(subName(sid)) + "</span>" +
          '<span class="mb-bar"><span style="width:' + pct + '%"></span></span>' +
          '<span class="mb-val">' + ps.correct + " / " + ps.total + "</span></li>";
      }
      html += "</ul></div>";
    }

    if (r.wrong.length) {
      html += '<div class="mock-review"><h3>틀린 문제 ' + r.wrong.length + "개</h3><ol>";
      for (var w = 0; w < r.wrong.length; w++) {
        var item = r.wrong[w];
        var q = item.q;
        var myAns = item.chosen === null ? "미응답" : CIRCLED[item.chosen - 1] + " " + q.choices[item.chosen - 1];
        html +=
          "<li>" +
          '<p class="mr-meta"><span class="mock-sub-chip">' + esc(subName(q.subject)) + '</span><span class="mock-tag">' + esc(q.tag) + "</span></p>" +
          '<p class="mr-q">' + esc(q.question) + "</p>" +
          '<p class="mr-ans">내 답 <b class="ng">' + esc(myAns) + '</b> · 정답 <b class="ok">' + CIRCLED[q.answer - 1] + " " + esc(q.choices[q.answer - 1]) + "</b></p>" +
          '<p class="mr-exp">' + esc(q.explanation) + "</p>" +
          "</li>";
      }
      html += "</ol></div>";
    } else {
      html += '<p class="mock-perfect">전 문항 정답! 완벽합니다 🎉</p>';
    }

    html += '<div class="mock-actions">';
    if (r.wrong.length) {
      html += '<button type="button" class="btn btn-primary" data-mock-action="retry-wrong">오답 다시 풀기 (' + r.wrong.length + ")</button>";
    }
    html +=
      '<button type="button" class="btn ' + (r.wrong.length ? "btn-ghost" : "btn-primary") + '" data-mock-action="restart">' + (session.mode === "subject" ? "이 과목 다시 도전" : "랜덤 20제 다시 도전") + "</button>" +
      '<button type="button" class="btn btn-ghost" data-mock-action="home">처음으로</button>' +
      "</div></div>";
    return html;
  }

  /* ---------------------------------- 렌더 ---------------------------------- */
  function render() {
    var el = byId("mockExam");
    if (!el) return;
    if (!QUESTIONS.length) {
      el.innerHTML = '<div class="mock-start"><p class="mock-lead">모의고사 문항을 불러오지 못했습니다.</p></div>';
      return;
    }
    if (screen === "playing" && session && session.pos < session.ids.length) el.innerHTML = renderPlaying();
    else if (screen === "result" && session) el.innerHTML = renderResult();
    else el.innerHTML = renderStart();
  }

  /* ---------------------------------- 이벤트 ---------------------------------- */
  function onClick(e) {
    var btn = findAction(e.target);
    if (!btn) return;
    var action = btn.getAttribute("data-mock-action");
    if (action === "start-subject") startSubject(btn.getAttribute("data-subject"));
    else if (action === "start-random") startRandom();
    else if (action === "resume") resumeSession();
    else if (action === "discard") {
      session = null;
      state.session = null;
      saveState();
      screen = "start";
      render();
    } else if (action === "choose") choose(parseInt(btn.getAttribute("data-choice"), 10));
    else if (action === "next") nextQuestion();
    else if (action === "retry-wrong") startRetryWrong();
    else if (action === "restart") restartSame();
    else if (action === "home") goHome();
    else if (action === "quit") quitPlaying();
    else if (action === "reset") resetAll();
  }

  function init() {
    if (initDone) return;
    initDone = true;
    loadState();
    if (isValidSession(state.session)) {
      session = state.session;
      screen = session.finished || session.pos >= session.ids.length ? "result" : "start";
    } else {
      state.session = null;
      session = null;
      screen = "start";
    }
    var el = byId("mockExam");
    if (el) el.addEventListener("click", onClick);
    render();
  }

  window.ElectricMock = {
    init: init,
    refresh: render,
    getMode: function () { return screen; },
    getState: function () { return { best: state.best, session: session }; }
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();
