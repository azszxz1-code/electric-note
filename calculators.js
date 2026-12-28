/*!
 * 전기노트 1분 — calculators.js
 * 무료 전기 실무 계산기 4종 (순수 계산 함수 + 화면 바인딩)
 * ------------------------------------------------------------
 * 1) KEC 전압강하 계산기
 * 2) 전선 허용전류 · 차단기 용량 계산기
 * 3) 역률 개선용 콘덴서(kVAR) 계산기
 * 4) 단락전류 · 변압기 %임피던스 계산기
 *
 * · 외부 라이브러리 없음. Node(require)에서도 계산 함수만 불러 쓸 수 있음(단위 테스트용).
 * · 화면 바인딩은 DOM이 있고 #calculators 요소가 있을 때만 초기화됩니다.
 * · 기준값(2026-12 검증):
 *   - 전압강하 허용: KEC 232.3.9 표 232.3-1 (저압 수전 조명 3%·기타 5% / 고압 이상 수전 조명 6%·기타 8%,
 *     100 m 초과 배선은 m당 0.005% 가산 최대 0.5%p — 고압 이상 수전(B) 주석)
 *   - 구 내선규정 1415 (60 m 기준 · 기출 참고): 60 m 이하 간선 2%(전용변압기 3%)·분기 2%,
 *     전체 3%(전기사업자)/5%(전용변압기), 60 m 초과 120 m 이하 4/5%, 200 m 이하 5/6%, 200 m 초과 6/7%
 *   - 도체 저항률(20℃): 구리(연동선, 도전율 97% 보정) 0.0178 Ω·mm²/m, 알루미늄 0.0283 Ω·mm²/m
 *   - 허용전류: KS C IEC 60364-5-52 부속서 B(= KEC 232.5 채택) 구리·주위 공기 30℃·1회로·보정 전
 *   - 차단기 정격: KS C 8321 배선용차단기 정격전류 계열(15~5,000 A)
 *   - 정격차단용량(Icu): KS C 8321 표준 정격차단용량 계열(1~200 kA)
 */
(function (root, factory) {
  var api = factory();
  if (typeof module === "object" && module.exports) module.exports = api;
  if (root) {
    root.ElectricCalcs = api;
    if (root.document && root.document.getElementById) {
      if (root.document.readyState === "loading") {
        root.document.addEventListener("DOMContentLoaded", function () {
          api.init();
        });
      } else {
        api.init();
      }
    }
  }
})(typeof self !== "undefined" ? self : this, function () {
  "use strict";

  /* ------------------------------ 기준값 ------------------------------ */
  var SIZES = [1.5, 2.5, 4, 6, 10, 16, 25, 35, 50, 70, 95, 120, 150, 185, 240, 300];
  var RHO = { copper: 0.0178, aluminum: 0.0283 };
  var K_FACTOR = { single2: 2, three3: Math.sqrt(3), three4: 1 };
  var KEC_LIMITS = {
    utility: { light: 3, other: 5 },
    private: { light: 6, other: 8 }
  };
  var OLD_LIMITS_60 = {
    utility: { total: 3, main: 2, branch: 2 },
    private: { total: 5, main: 3, branch: 2 }
  };
  var OLD_TABLE = {
    utility: [[120, 4], [200, 5], [Infinity, 6]],
    private: [[120, 5], [200, 6], [Infinity, 7]]
  };
  var BREAKER_RATINGS = [15, 20, 30, 40, 50, 60, 75, 100, 125, 150, 175, 200, 225, 250, 300, 350, 400, 500, 600, 700, 800, 1000, 1200, 1600, 2000, 2500, 3000, 3200, 4000, 5000];
  var MARGIN = { general: 1.25, motor: 1.5, motorYd: 2.0 };
  var MARGIN_NAME = { general: "일반 부하", motor: "전동기", motorYd: "전동기 Y-Δ" };
  var AMPACITY = {
    "b1-pvc": {
      label: "B1 · PVC(IV) 70℃",
      two: [17.5, 24, 32, 41, 57, 76, 101, 125, 151, 192, 232, 269, 300, 341, 400, 458],
      three: [15.5, 21, 28, 36, 50, 68, 89, 110, 134, 171, 207, 239, 262, 296, 346, 394]
    },
    "b1-xlpe": {
      label: "B1 · XLPE(HFIX·CV) 90℃",
      two: [23, 31, 42, 54, 75, 100, 133, 164, 198, 253, 306, 354, 393, 449, 528, 603],
      three: [20, 28, 37, 48, 66, 88, 117, 144, 175, 222, 269, 312, 342, 384, 450, 514]
    },
    "c-pvc": {
      label: "C · PVC(IV) 70℃",
      two: [19.5, 27, 36, 46, 63, 85, 112, 138, 168, 213, 258, 299, 344, 392, 461, 530],
      three: [17.5, 24, 32, 41, 57, 76, 96, 119, 144, 184, 223, 259, 299, 341, 403, 464]
    }
  };
  var ICU_STD = [1, 1.5, 2.5, 5, 7.5, 10, 14, 18, 22, 25, 30, 35, 42, 50, 65, 85, 100, 125, 150, 200];

  /* ------------------------------ 유틸 ------------------------------ */
  function num(v) {
    if (typeof v === "number") return isFinite(v) ? v : NaN;
    var s = String(v == null ? "" : v).replace(/,/g, "").trim();
    if (s === "") return NaN;
    var n = Number(s);
    return isFinite(n) ? n : NaN;
  }

  function fmt(n, d) {
    if (!isFinite(n)) return "–";
    var s = Number(n).toFixed(d == null ? 2 : d);
    var parts = s.split(".");
    parts[0] = parts[0].replace(/\B(?=(\d{3})+(?!\d))/g, ",");
    return parts.join(".");
  }

  function trimZeros(n, d) {
    if (!isFinite(n)) return "–";
    var s = Number(n).toFixed(d == null ? 2 : d);
    if (s.indexOf(".") >= 0) s = s.replace(/\.?0+$/, "");
    return s === "" || s === "-0" ? "0" : s;
  }

  function firstAtLeast(list, x) {
    for (var i = 0; i < list.length; i++) if (list[i] + 1e-9 >= x) return list[i];
    return null;
  }

  /* ================================================================
   * 1) KEC 전압강하
   * ================================================================ */
  function voltageDrop(input) {
    input = input || {};
    var phase = K_FACTOR[input.phase] ? input.phase : "single2";
    var voltage = num(input.voltage);
    var current = num(input.current);
    var distance = num(input.distance);
    var size = num(input.size);
    var pf = num(input.pf == null ? 1 : input.pf);
    var material = input.material === "aluminum" ? "aluminum" : "copper";
    var standard = input.standard === "old" ? "old" : "kec";
    var supply = input.supply === "private" ? "private" : "utility";
    var load = input.load === "light" ? "light" : "other";
    var circuit = input.circuit === "main" || input.circuit === "branch" ? input.circuit : "total";
    var used = num(input.used == null || input.used === "" ? 0 : input.used);

    var errors = [];
    if (!(voltage > 0)) errors.push("사용전압은 0보다 커야 합니다.");
    if (!(current >= 0)) errors.push("부하전류는 0 이상이어야 합니다.");
    if (!(distance >= 0)) errors.push("전선 거리는 0 이상이어야 합니다.");
    if (!(size > 0)) errors.push("전선 단면적을 선택하세요.");
    if (!(pf > 0 && pf <= 1)) errors.push("역률은 0보다 크고 1 이하여야 합니다.");
    if (!(used >= 0)) errors.push("이미 사용한 전압강하는 0 이상이어야 합니다.");
    if (errors.length) return { ok: false, errors: errors };

    /* 허용 전압강하율 [%] */
    var limit, limitBase, limitAdd = 0, limitRule;
    if (standard === "kec") {
      limitBase = KEC_LIMITS[supply][load];
      /* 표 232.3-1 주석(B 고압 이상 수전): 100 m 초과 배선 부분은 m당 0.005%, 최대 0.5%p */
      if (supply === "private" && distance > 100) limitAdd = Math.min(0.5, (distance - 100) * 0.005);
      limit = limitBase + limitAdd;
      limitRule = "kec";
    } else if (distance > 60) {
      var tbl = OLD_TABLE[supply];
      limit = tbl[tbl.length - 1][1];
      for (var t = 0; t < tbl.length; t++) {
        if (distance <= tbl[t][0]) {
          limit = tbl[t][1];
          break;
        }
      }
      limitBase = limit;
      limitRule = "old-table";
    } else {
      limit = OLD_LIMITS_60[supply][circuit];
      limitBase = limit;
      limitRule = "old-60";
    }

    var Vbase = phase === "three4" ? voltage / Math.sqrt(3) : voltage;
    var k = K_FACTOR[phase];
    var rho = RHO[material];
    var R = (rho * distance) / size; /* 도체 1가닥 저항 [Ω] */
    var dropV = k * R * current * pf;
    var dropPct = (dropV / Vbase) * 100;
    var receiveV = Vbase - dropV;
    var remaining = limit - used;
    if (remaining < 0) remaining = 0;

    var status;
    if (used > limit + 1e-9) status = "over";
    else if (dropPct > remaining + 1e-9) status = "over";
    else if (dropPct > remaining * 0.9 + 1e-9) status = "warn";
    else status = "ok";

    /* 추천 최소 단면적 (남은 허용치 기준 간이 역산) */
    var minSize = null;
    var minSizeOver = false;
    if (remaining > 0) {
      var allowV = (remaining / 100) * Vbase;
      var sReq = (k * rho * distance * current * pf) / allowV;
      if (sReq <= 0) minSize = SIZES[0];
      else {
        minSize = firstAtLeast(SIZES, sReq);
        if (minSize == null) minSizeOver = true;
      }
    }

    return {
      ok: true,
      phase: phase,
      standard: standard,
      supply: supply,
      load: load,
      circuit: circuit,
      material: material,
      voltage: voltage,
      Vbase: Vbase,
      k: k,
      rho: rho,
      current: current,
      distance: distance,
      size: size,
      pf: pf,
      resistance: R,
      dropV: dropV,
      dropPct: dropPct,
      receiveV: receiveV,
      receiveLL: phase === "three4" ? receiveV * Math.sqrt(3) : receiveV,
      limitBase: limitBase,
      limitAdd: limitAdd,
      limit: limit,
      remaining: remaining,
      used: used,
      status: status,
      limitRule: limitRule,
      minSize: minSize,
      minSizeOver: minSizeOver
    };
  }

  /* ================================================================
   * 2) 전선 허용전류 · 차단기 용량
   * ================================================================ */
  function ampacityBreaker(input) {
    input = input || {};
    var phase = input.phase === "three" ? "three" : "single";
    var voltage = num(input.voltage);
    var power = num(input.power);
    var pf = num(input.pf == null ? 1 : input.pf);
    var unit = input.unit === "kva" ? "kva" : "kw";
    var marginKey = MARGIN[input.margin] ? input.margin : "general";
    var tableKey = AMPACITY[input.table] ? input.table : "b1-pvc";

    var errors = [];
    if (!(voltage > 0)) errors.push("사용전압은 0보다 커야 합니다.");
    if (!(power > 0)) errors.push("부하 전력은 0보다 커야 합니다.");
    if (unit === "kw" && !(pf > 0 && pf <= 1)) errors.push("역률은 0보다 크고 1 이하여야 합니다.");
    if (errors.length) return { ok: false, errors: errors };

    var kva = unit === "kva" ? power : power / pf;
    var current = (kva * 1000) / ((phase === "three" ? Math.sqrt(3) : 1) * voltage);
    var margin = MARGIN[marginKey];
    var required = current * margin;
    var breaker = firstAtLeast(BREAKER_RATINGS, required);

    var table = AMPACITY[tableKey];
    var amps = phase === "single" ? table.two : table.three;
    var size = null;
    var sizeAmp = null;
    if (breaker != null) {
      for (var j = 0; j < SIZES.length; j++) {
        if (amps[j] + 1e-9 >= breaker) {
          size = SIZES[j];
          sizeAmp = amps[j];
          break;
        }
      }
    }
    var selectionOk = breaker != null && size != null;

    return {
      ok: true,
      phase: phase,
      voltage: voltage,
      power: power,
      unit: unit,
      pf: unit === "kw" ? pf : null,
      kva: kva,
      current: current,
      marginKey: marginKey,
      margin: margin,
      required: required,
      breaker: breaker,
      breakerExceeds: breaker == null,
      size: size,
      sizeAmp: sizeAmp,
      sizeExceeds: breaker != null && size == null,
      tableKey: tableKey,
      tableLabel: table.label,
      loaded: phase === "single" ? 2 : 3,
      selectionOk: selectionOk
    };
  }

  /* ================================================================
   * 3) 역률 개선용 콘덴서
   * ================================================================ */
  function pfCorrection(input) {
    input = input || {};
    var p = num(input.kw);
    var pf1p = num(input.pf1);
    var pf2p = num(input.pf2);

    var errors = [];
    if (!(p > 0)) errors.push("유효전력은 0보다 커야 합니다.");
    if (!(pf1p > 0 && pf1p <= 100)) errors.push("현재 역률은 0보다 크고 100% 이하여야 합니다.");
    if (!(pf2p > 0 && pf2p <= 100)) errors.push("목표 역률은 0보다 크고 100% 이하여야 합니다.");
    if (errors.length) return { ok: false, code: "input", errors: errors };
    if (pf2p < pf1p) return { ok: false, code: "pf", errors: ["목표 역률(%)은 현재 역률(%)보다 커야 합니다."] };
    if (pf2p === pf1p) return { ok: false, code: "pf", errors: ["목표 역률이 현재 역률과 같아 개선할 용량이 없습니다."] };

    var pf1 = pf1p / 100;
    var pf2 = pf2p / 100;
    var tan1 = Math.sqrt(1 - pf1 * pf1) / pf1;
    var tan2 = Math.sqrt(1 - pf2 * pf2) / pf2;
    var q = p * (tan1 - tan2);
    var s1 = p / pf1;
    var s2 = p / pf2;
    var q1 = p * tan1;
    var q2 = p * tan2;
    var cut = (1 - pf1 / pf2) * 100;

    return {
      ok: true,
      kw: p,
      pf1: pf1p,
      pf2: pf2p,
      tan1: tan1,
      tan2: tan2,
      theta1: (Math.acos(pf1) * 180) / Math.PI,
      theta2: (Math.acos(pf2) * 180) / Math.PI,
      qKvar: q,
      s1: s1,
      s2: s2,
      q1: q1,
      q2: q2,
      currentCutPct: cut,
      overcomp: pf2p >= 100
    };
  }

  /* ================================================================
   * 4) 단락전류 · 변압기 %임피던스
   * ================================================================ */
  function shortCircuit(input) {
    input = input || {};
    var kva = num(input.kva);
    var z = num(input.z);
    var v = num(input.voltage);

    var errors = [];
    if (!(kva > 0)) errors.push("변압기 용량(kVA)은 0보다 커야 합니다.");
    if (!(z > 0)) errors.push("%임피던스(%Z)는 0보다 커야 합니다.");
    if (!(v > 0)) errors.push("2차 선간전압은 0보다 커야 합니다.");
    if (errors.length) return { ok: false, errors: errors };

    var inA = (kva * 1000) / (Math.sqrt(3) * v);
    var isA = (inA * 100) / z;
    var isKA = isA / 1000;
    var psMva = (Math.sqrt(3) * v * isA) / 1e6;
    var needKA = isKA * 1.25;
    var icuMin = firstAtLeast(ICU_STD, isKA);
    var icuRec = firstAtLeast(ICU_STD, needKA);

    return {
      ok: true,
      kva: kva,
      z: z,
      voltage: v,
      inA: inA,
      isA: isA,
      isKA: isKA,
      psMva: psMva,
      needKA: needKA,
      icuMin: icuMin,
      icuRec: icuRec,
      exceeds: icuRec == null
    };
  }

  /* ================================================================
   * 화면 바인딩 (브라우저)
   * ================================================================ */
  var initDone = false;
  var currentMode = "notes";
  var currentCalc = "vdrop";

  function $(id) {
    return document.getElementById(id);
  }

  function each(sel, fn, rootEl) {
    var list = (rootEl || document).querySelectorAll(sel);
    for (var i = 0; i < list.length; i++) fn(list[i], i);
  }

  function on(el, ev, fn) {
    if (el) el.addEventListener(ev, fn);
  }

  function setText(id, text) {
    var el = $(id);
    if (el) el.textContent = text;
  }

  function setBadge(id, text, cls) {
    var el = $(id);
    if (!el) return;
    el.textContent = text;
    el.className = "result-badge" + (cls ? " is-" + cls : "");
  }

  function showError(id, msg) {
    var el = $(id);
    if (!el) return;
    if (msg) {
      el.textContent = msg;
      el.hidden = false;
    } else {
      el.textContent = "";
      el.hidden = true;
    }
  }

  function setHash(hash) {
    try {
      if (window.history && window.history.replaceState) window.history.replaceState(null, "", hash);
    } catch (e) {
      /* file:// 등에서 막히면 주소만 두고 넘어감 */
    }
  }

  function scrollToId(id) {
    var el = $(id);
    if (!el) return;
    if (el.scrollIntoView) {
      try {
        el.scrollIntoView({ behavior: "smooth", block: "start" });
      } catch (e) {
        el.scrollIntoView();
      }
    }
  }

  function syncChips(inputId, attr) {
    var input = $(inputId);
    if (!input) return;
    var v = parseFloat(input.value);
    each("[" + attr + "]", function (c) {
      var onChip = parseFloat(c.getAttribute(attr)) === v;
      c.setAttribute("aria-pressed", onChip ? "true" : "false");
    });
  }

  /* ------------------------------ 모드 전환 ------------------------------ */
  var MODE_ORDER = ["notes", "calc", "mock"];

  function setMode(mode, opts) {
    opts = opts || {};
    if (mode !== "calc" && mode !== "mock") mode = "notes";
    currentMode = mode;
    var notesMode = $("notesMode");
    var calcSection = $("calculators");
    var mockSection = $("mock");
    if (notesMode) notesMode.hidden = mode !== "notes";
    if (calcSection) calcSection.hidden = mode !== "calc";
    if (mockSection) mockSection.hidden = mode !== "mock";
    each(".mode-tab[data-mode]", function (b) {
      var selected = b.getAttribute("data-mode") === currentMode;
      b.setAttribute("aria-selected", selected ? "true" : "false");
      b.tabIndex = selected ? 0 : -1;
    });
    if (opts.hash) setHash(opts.hash);
    if (opts.scrollTo) scrollToId(opts.scrollTo);
  }

  function activateCalc(name, opts) {
    opts = opts || {};
    var found = false;
    each(".calc-tab[data-calc]", function (t) {
      if (t.getAttribute("data-calc") === name) found = true;
    });
    if (!found) name = "vdrop";
    currentCalc = name;
    each(".calc-tab[data-calc]", function (t) {
      var selected = t.getAttribute("data-calc") === name;
      t.setAttribute("aria-selected", selected ? "true" : "false");
      t.tabIndex = selected ? 0 : -1;
    });
    each("[data-calc-panel]", function (p) {
      p.hidden = p.getAttribute("data-calc-panel") !== name;
    });
    if (opts.hash) setHash(opts.hash);
    if (opts.recalc) {
      if (name === "vdrop") updateVdrop();
      else if (name === "breaker") updateBreaker();
      else if (name === "pf") updatePf();
      else if (name === "sc") updateSc();
    }
  }

  /* ------------------------------ 1) 전압강하 UI ------------------------------ */
  function readVdrop() {
    var standard = $("vd-standard") ? $("vd-standard").value : "kec";
    var supply =
      standard === "old"
        ? ($("vd-old-supply") ? $("vd-old-supply").value : "utility")
        : ($("vd-supply") ? $("vd-supply").value : "utility");
    return {
      phase: $("vd-phase") ? $("vd-phase").value : "single2",
      voltage: $("vd-voltage") ? $("vd-voltage").value : "",
      current: $("vd-current") ? $("vd-current").value : "",
      distance: $("vd-distance") ? $("vd-distance").value : "",
      size: $("vd-size") ? $("vd-size").value : "",
      material: $("vd-material") ? $("vd-material").value : "copper",
      pf: $("vd-pf") ? $("vd-pf").value : "1",
      standard: standard,
      supply: supply,
      load: $("vd-load") ? $("vd-load").value : "other",
      circuit: $("vd-circuit") ? $("vd-circuit").value : "total",
      used: $("vd-used") ? $("vd-used").value : "0"
    };
  }

  function resetVdrop() {
    setText("vdPct", "–");
    setBadge("vdBadge", "입력 확인", "");
    setText("vdDropV", "–");
    setText("vdRecv", "–");
    setText("vdRecvSub", "");
    setText("vdLimit", "–");
    setText("vdLimitSub", "");
    setText("vdMinSize", "–");
    setText("vdMinSizeSub", "");
    setText("vdDetail", "");
    setText("vdFormula", "");
  }

  function updateVdrop() {
    if (!$("vdOut")) return;
    var inp = readVdrop();
    var kecF = $("vdKecFields");
    var oldF = $("vdOldFields");
    if (kecF) kecF.hidden = inp.standard !== "kec";
    if (oldF) oldF.hidden = inp.standard !== "old";
    syncChips("vd-voltage", "data-vd-volt");

    var hint = $("vdVoltHint");
    if (hint) {
      if (inp.phase === "single2") hint.textContent = "단상 2선식 → 사용전압(예 220V)을 입력합니다.";
      else if (inp.phase === "three3") hint.textContent = "3상 3선식 → 선간전압(예 380V)을 입력합니다.";
      else hint.textContent = "3상 4선식 → 선간전압(예 380V)을 입력합니다. 강하는 상-중성 1도체 기준으로 계산합니다.";
    }
    setText("vdDropLabel", inp.phase === "three4" ? "전압강하 (상-중성 1도체)" : "전압강하");

    var r = voltageDrop(inp);
    if (!r.ok) {
      showError("vdError", r.errors.join(" "));
      resetVdrop();
      return;
    }
    showError("vdError", "");

    var isThree4 = r.phase === "three4";
    var supplyName =
      r.standard === "old"
        ? r.supply === "private"
          ? "사용장소 내 전용 변압기"
          : "전기사업자 저압 공급"
        : r.supply === "private"
        ? "고압 이상 수전(B)"
        : "저압 수전(A)";
    var loadName = r.load === "light" ? "조명" : "기타";
    var circuitName = r.circuit === "main" ? "간선" : r.circuit === "branch" ? "분기회로" : "전체(인입~부하)";
    var kStr = r.phase === "single2" ? "2" : r.phase === "three3" ? "1.732(√3)" : "1(상-중성)";

    var statusText = r.status === "ok" ? "적합" : r.status === "warn" ? "주의" : "초과";
    var statusCls = r.status === "ok" ? "ok" : r.status === "warn" ? "warn" : "over";

    setText("vdPct", fmt(r.dropPct, 2) + " %");
    setBadge("vdBadge", statusText, statusCls);
    setText("vdDropV", fmt(r.dropV, 2) + " V");
    if (isThree4) {
      setText("vdRecv", fmt(r.receiveV, 1) + " V");
      setText("vdRecvSub", "상전압 · 선간 환산 " + fmt(r.receiveLL, 1) + " V");
    } else {
      setText("vdRecv", fmt(r.receiveV, 1) + " V");
      setText("vdRecvSub", "공급 " + trimZeros(r.voltage, 1) + " V − 강하 " + fmt(r.dropV, 2) + " V");
    }
    setText("vdLimit", trimZeros(r.limit, 3) + " %");
    setText(
      "vdLimitSub",
      r.used > 0
        ? "기존 사용 " + trimZeros(r.used, 2) + "% · 남은 허용 " + fmt(r.remaining, 2) + "%"
        : r.standard === "kec"
        ? "KEC 232.3.9 허용 상한"
        : "구 내선규정 60m 기준"
    );

    if (r.minSize != null) {
      setText("vdMinSize", trimZeros(r.minSize, 1) + " mm²");
      setText(
        "vdMinSizeSub",
        r.size >= r.minSize - 1e-9 ? "현재 " + trimZeros(r.size, 1) + " mm² → 여유" : "현재 " + trimZeros(r.size, 1) + " mm² → 확대 필요"
      );
    } else {
      setText("vdMinSize", "—");
      if (r.remaining <= 0) setText("vdMinSizeSub", "남은 허용치 없음 — 다른 구간 강하 검토");
      else setText("vdMinSizeSub", "300 mm² 초과 — 병렬 도체·설계 검토");
    }

    var detail;
    if (r.limitRule === "kec") {
      detail =
        "KEC 232.3.9 표 232.3-1 · " +
        supplyName +
        " · " +
        loadName +
        " → 허용 " +
        trimZeros(r.limitBase, 3) +
        "%" +
        (r.limitAdd > 0 ? " + 100m 초과 가산 " + r.limitAdd.toFixed(3) + "%p (최대 +0.5%p)" : " (100m 초과 가산 없음)") +
        ". ";
    } else if (r.limitRule === "old-table") {
      detail = "구 내선규정 1415 표 1415-1 · " + supplyName + " · 60m 초과(" + trimZeros(r.distance, 1) + "m) → 허용 " + trimZeros(r.limit, 1) + "%. 최원단까지 전체 거리 기준입니다. ";
    } else {
      detail = "구 내선규정 1415 (60m 이하) · " + supplyName + " · " + circuitName + " → 허용 " + trimZeros(r.limit, 1) + "%. ";
    }
    var margin = r.remaining - r.dropPct;
    detail +=
      (r.used > 0
        ? "기존 사용 " + trimZeros(r.used, 2) + "% · 이번 구간 허용 " + fmt(r.remaining, 2) + "% · "
        : "") +
      "현재 강하 " +
      fmt(r.dropPct, 2) +
      "% · " +
      (margin >= 0 ? "남은 여유 " + fmt(margin, 2) + "%p" : "허용 초과 " + fmt(-margin, 2) + "%p") +
      " — " +
      (r.status === "ok"
        ? "적합 (허용치의 90% 이하)"
        : r.status === "warn"
        ? "주의 (허용치의 90% 초과 — 여유가 적습니다)"
        : "초과 (단면적 확대 또는 거리·부하 조정 필요)") +
      ".";
    if (isThree4) detail += " 3상 4선식은 상-중성 1도체 기준 전압강하이며, 강하율은 상전압 기준과 같습니다.";
    setText("vdDetail", detail);

    setText(
      "vdFormula",
      "e = k·ρ·L·I·cosθ / S = " +
        kStr +
        " × " +
        r.rho.toFixed(4) +
        " × " +
        trimZeros(r.distance, 2) +
        " × " +
        trimZeros(r.current, 3) +
        " × " +
        r.pf.toFixed(2) +
        " / " +
        trimZeros(r.size, 1) +
        " = " +
        fmt(r.dropV, 2) +
        " V\n전압강하율 = " +
        fmt(r.dropV, 2) +
        " / " +
        fmt(r.Vbase, 1) +
        " × 100 = " +
        fmt(r.dropPct, 2) +
        " %"
    );
  }

  function bindVdrop() {
    var form = $("vdForm");
    if (!form) return;
    on(form, "input", updateVdrop);
    on(form, "change", updateVdrop);
    on($("vd-phase"), "change", function () {
      var v = $("vd-voltage");
      if (v) v.value = this.value === "single2" ? "220" : "380";
      updateVdrop();
    });
    each("[data-vd-volt]", function (b) {
      on(b, "click", function () {
        var v = $("vd-voltage");
        if (v) v.value = b.getAttribute("data-vd-volt");
        updateVdrop();
      });
    });
  }

  /* ------------------------------ 2) 차단기·허용전류 UI ------------------------------ */
  function readBreaker() {
    return {
      phase: $("cb-phase") ? $("cb-phase").value : "single",
      voltage: $("cb-voltage") ? $("cb-voltage").value : "",
      power: $("cb-power") ? $("cb-power").value : "",
      unit: $("cb-unit") ? $("cb-unit").value : "kw",
      pf: $("cb-pf") ? $("cb-pf").value : "0.9",
      margin: $("cb-margin") ? $("cb-margin").value : "general",
      table: $("cb-table") ? $("cb-table").value : "b1-pvc"
    };
  }

  function resetBreaker() {
    setText("cbCurrent", "–");
    setBadge("cbBadge", "입력 확인", "");
    setText("cbBreaker", "–");
    setText("cbBreakerSub", "");
    setText("cbSize", "–");
    setText("cbSizeSub", "");
    setText("cbKva", "–");
    setText("cbIz", "–");
    setText("cbIzSub", "");
    setText("cbDetail", "");
    setText("cbFormula", "");
  }

  function updateBreaker() {
    if (!$("cbOut")) return;
    var inp = readBreaker();
    syncChips("cb-voltage", "data-cb-volt");
    var r = ampacityBreaker(inp);
    if (!r.ok) {
      showError("cbError", r.errors.join(" "));
      resetBreaker();
      return;
    }
    showError("cbError", "");

    setText("cbCurrent", fmt(r.current, 2) + " A");
    setBadge("cbBadge", r.selectionOk ? "선정 완료" : "수동 검토", r.selectionOk ? "ok" : "warn");
    setText("cbBreaker", r.breaker != null ? fmt(r.breaker, 0) + " A" : "5,000 A 초과");
    setText(
      "cbBreakerSub",
      r.breaker != null
        ? "설계전류 × " + r.margin + " = " + fmt(r.required, 1) + " A 이상 최소 표준 정격"
        : "표준 정격 범위 초과 — 수전 설비 검토"
    );
    setText("cbSize", r.size != null ? trimZeros(r.size, 1) + " mm²" : r.breaker != null ? "300 mm² 초과" : "—");
    setText(
      "cbSizeSub",
      r.size != null
        ? "허용전류 " + trimZeros(r.sizeAmp, 1) + " A ≥ 차단기 " + fmt(r.breaker, 0) + " A"
        : r.breaker != null
        ? "병렬 도체·부스바 검토"
        : ""
    );
    setText("cbKva", fmt(r.kva, 2) + " kVA");
    setText("cbIz", r.size != null ? trimZeros(r.sizeAmp, 1) + " A" : "–");
    setText("cbIzSub", r.tableLabel + " · " + (r.loaded === 2 ? "단상 2도체" : "3상 3도체") + " · 30℃ · 1회로");

    var detail;
    if (r.selectionOk) {
      detail =
        "Ib " +
        fmt(r.current, 2) +
        " A ≤ In " +
        fmt(r.breaker, 0) +
        " A ≤ Iz " +
        trimZeros(r.sizeAmp, 1) +
        " A (" +
        trimZeros(r.size, 1) +
        " mm²) — 선정 조건 충족. 여유율 " +
        MARGIN_NAME[r.marginKey] +
        " ×" +
        r.margin +
        " 적용.";
    } else if (r.breakerExceeds) {
      detail = "차단기 표준 정격(5,000 A)을 초과합니다. 고압 수전·수전 설비 검토가 필요합니다.";
    } else {
      detail = "차단기 정격 " + fmt(r.breaker, 0) + " A를 감당하는 단면적이 표 범위(300 mm²)를 넘습니다. 병렬 도체·부스바·공사방법 변경을 검토하세요.";
    }
    if (r.unit === "kva") detail += " kVA 입력이므로 역률은 전류 계산에 쓰지 않았습니다.";
    detail += " 전압강하 조건은 계산기 1에서 함께 확인하세요.";
    setText("cbDetail", detail);

    var pf = r.pf == null ? parseFloat(inp.pf) : r.pf;
    var curFormula =
      r.unit === "kva"
        ? "Ib = S / " +
          (r.phase === "single" ? "V" : "(√3·V)") +
          " = " +
          trimZeros(r.power, 3) +
          " × 1,000 / " +
          (r.phase === "single" ? "" : "(√3 × ") +
          trimZeros(r.voltage, 1) +
          (r.phase === "single" ? "" : ")") +
          " = " +
          fmt(r.current, 2) +
          " A"
        : "Ib = P / " +
          (r.phase === "single" ? "(V·cosθ)" : "(√3·V·cosθ)") +
          " = " +
          fmt(r.power * 1000, 0) +
          " / " +
          (r.phase === "single" ? "" : "(√3 × ") +
          trimZeros(r.voltage, 1) +
          " × " +
          pf.toFixed(2) +
          (r.phase === "single" ? ")" : ")") +
          " = " +
          fmt(r.current, 2) +
          " A";
    var rest = "\nIn ≥ Ib × " + r.margin + " = " + fmt(r.required, 1) + " A";
    if (r.breaker != null) rest += " → 표준 차단기 " + fmt(r.breaker, 0) + " A";
    if (r.size != null) rest += "\nIz(" + trimZeros(r.size, 1) + " mm², " + r.tableLabel + ") = " + trimZeros(r.sizeAmp, 1) + " A ≥ In " + fmt(r.breaker, 0) + " A";
    setText("cbFormula", curFormula + rest);
  }

  function bindBreaker() {
    var form = $("cbForm");
    if (!form) return;
    on(form, "input", updateBreaker);
    on(form, "change", updateBreaker);
    on($("cb-phase"), "change", function () {
      var v = $("cb-voltage");
      if (v) v.value = this.value === "single" ? "220" : "380";
      updateBreaker();
    });
    each("[data-cb-volt]", function (b) {
      on(b, "click", function () {
        var v = $("cb-voltage");
        if (v) v.value = b.getAttribute("data-cb-volt");
        updateBreaker();
      });
    });
  }

  /* ------------------------------ 3) 역률 개선 UI ------------------------------ */
  function readPf() {
    return {
      kw: $("pf-kw") ? $("pf-kw").value : "",
      pf1: $("pf-now") ? $("pf-now").value : "",
      pf2: $("pf-target") ? $("pf-target").value : ""
    };
  }

  function resetPf() {
    setText("pfQ", "–");
    setBadge("pfBadge", "입력 확인", "");
    setText("pfS1", "–");
    setText("pfS1Sub", "");
    setText("pfS2", "–");
    setText("pfS2Sub", "");
    setText("pfCut", "–");
    setText("pfQdelta", "–");
    setText("pfQdeltaSub", "");
    setText("pfDetail", "");
    setText("pfFormula", "");
  }

  function updatePf() {
    if (!$("pfOut")) return;
    var inp = readPf();
    syncChips("pf-now", "data-pf-now");
    syncChips("pf-target", "data-pf-target");
    var r = pfCorrection(inp);
    if (!r.ok) {
      showError("pfError", r.errors.join(" "));
      resetPf();
      return;
    }
    showError("pfError", "");

    setText("pfQ", fmt(r.qKvar, 2) + " kVAR");
    if (r.overcomp) setBadge("pfBadge", "과보상 주의", "warn");
    else setBadge("pfBadge", "목표 " + trimZeros(r.pf2, 1) + "%", "ok");
    setText("pfS1", fmt(r.s1, 1) + " kVA");
    setText("pfS1Sub", "P / " + trimZeros(r.pf1, 1) + "%");
    setText("pfS2", fmt(r.s2, 1) + " kVA");
    setText("pfS2Sub", "P / " + trimZeros(r.pf2, 1) + "%");
    setText("pfCut", fmt(r.currentCutPct, 1) + " %");
    setText("pfQdelta", fmt(r.qKvar, 2) + " kVAR");
    setText("pfQdeltaSub", "Q₁ " + fmt(r.q1, 1) + " → Q₂ " + fmt(r.q2, 1) + " kVAR");

    var detail =
      "역률 " +
      trimZeros(r.pf1, 1) +
      "% → " +
      trimZeros(r.pf2, 1) +
      "%로 개선하면 피상전력 " +
      fmt(r.s1, 1) +
      " → " +
      fmt(r.s2, 1) +
      " kVA, 같은 전압에서 전류가 " +
      fmt(r.currentCutPct, 1) +
      "% 줄어듭니다. 콘덴서는 부하에 병렬로 연결합니다.";
    if (r.overcomp) detail += " 100% 목표는 과보상·용량 급증 위험이 있어 실무에서는 95~97%를 목표로 잡는 경우가 많습니다.";
    setText("pfDetail", detail);

    setText(
      "pfFormula",
      "Q = P × (tanθ₁ − tanθ₂) = " +
        trimZeros(r.kw, 3) +
        " × (" +
        fmt(r.tan1, 3) +
        " − " +
        fmt(r.tan2, 3) +
        ") = " +
        fmt(r.qKvar, 2) +
        " kVAR\nθ₁ = cos⁻¹(" +
        trimZeros(r.pf1, 1) +
        "%) = " +
        fmt(r.theta1, 1) +
        "°, θ₂ = cos⁻¹(" +
        trimZeros(r.pf2, 1) +
        "%) = " +
        fmt(r.theta2, 1) +
        "°"
    );
  }

  function bindPf() {
    var form = $("pfForm");
    if (!form) return;
    on(form, "input", updatePf);
    on(form, "change", updatePf);
    each("[data-pf-now]", function (b) {
      on(b, "click", function () {
        var v = $("pf-now");
        if (v) v.value = b.getAttribute("data-pf-now");
        updatePf();
      });
    });
    each("[data-pf-target]", function (b) {
      on(b, "click", function () {
        var v = $("pf-target");
        if (v) v.value = b.getAttribute("data-pf-target");
        updatePf();
      });
    });
  }

  /* ------------------------------ 4) 단락전류 UI ------------------------------ */
  function readSc() {
    return {
      kva: $("sc-kva") ? $("sc-kva").value : "",
      z: $("sc-z") ? $("sc-z").value : "",
      voltage: $("sc-voltage") ? $("sc-voltage").value : ""
    };
  }

  function resetSc() {
    setText("scIs", "–");
    setBadge("scBadge", "입력 확인", "");
    setText("scIn", "–");
    setText("scPs", "–");
    setText("scIcu", "–");
    setText("scIcuSub", "");
    setText("scIcuMin", "–");
    setText("scDetail", "");
    setText("scFormula", "");
  }

  function updateSc() {
    if (!$("scOut")) return;
    var inp = readSc();
    syncChips("sc-z", "data-sc-z");
    syncChips("sc-voltage", "data-sc-volt");
    var r = shortCircuit(inp);
    if (!r.ok) {
      showError("scError", r.errors.join(" "));
      resetSc();
      return;
    }
    showError("scError", "");

    setText("scIs", fmt(r.isKA, r.isKA >= 100 ? 1 : 2) + " kA");
    if (r.exceeds) setBadge("scBadge", "200 kA 초과", "warn");
    else setBadge("scBadge", "변압기 2차 즉시 단락", "");
    setText("scIn", fmt(r.inA, 1) + " A");
    setText("scPs", fmt(r.psMva, 2) + " MVA");
    setText("scIcu", r.icuRec != null ? trimZeros(r.icuRec, 1) + " kA" : "—");
    setText(
      "scIcuSub",
      r.icuRec != null
        ? "계산값 × 1.25 = " + fmt(r.needKA, 1) + " kA 이상 표준 등급"
        : "표준 범위(200 kA) 초과 — 계통 분할·리액터 검토"
    );
    setText("scIcuMin", r.icuMin != null ? trimZeros(r.icuMin, 1) + " kA" : "—");

    var detail =
      "변압기 " +
      trimZeros(r.kva, 3) +
      " kVA · " +
      trimZeros(r.z, 2) +
      "%Z · " +
      trimZeros(r.voltage, 1) +
      " V → 2차 정격전류 " +
      fmt(r.inA, 1) +
      " A, 3상 단락전류 " +
      fmt(r.isKA, 2) +
      " kA, 단락용량 " +
      fmt(r.psMva, 2) +
      " MVA. 차단기 차단용량(Icu)은 단락전류 이상이어야 하며, ×1.25 여유 기준 " +
      (r.icuRec != null ? trimZeros(r.icuRec, 1) + " kA 이상" : "200 kA 초과") +
      "을 권장합니다.";
    setText("scDetail", detail);

    setText(
      "scFormula",
      "In = S / (√3·V) = " +
        fmt(r.kva * 1000, 0) +
        " / (√3 × " +
        trimZeros(r.voltage, 1) +
        ") = " +
        fmt(r.inA, 1) +
        " A\nIs = In × 100 / %Z = " +
        fmt(r.inA, 1) +
        " × 100 / " +
        trimZeros(r.z, 2) +
        " = " +
        fmt(r.isKA, 2) +
        " kA\nPs = √3·V·Is = " +
        fmt(r.psMva, 2) +
        " MVA"
    );
  }

  function bindSc() {
    var form = $("scForm");
    if (!form) return;
    on(form, "input", updateSc);
    on(form, "change", updateSc);
    each("[data-sc-z]", function (b) {
      on(b, "click", function () {
        var v = $("sc-z");
        if (v) v.value = b.getAttribute("data-sc-z");
        updateSc();
      });
    });
    each("[data-sc-volt]", function (b) {
      on(b, "click", function () {
        var v = $("sc-voltage");
        if (v) v.value = b.getAttribute("data-sc-volt");
        updateSc();
      });
    });
  }

  /* ------------------------------ 초기화 ------------------------------ */
  function findAnchor(e) {
    var el = e.target;
    while (el && el !== document) {
      if (el.tagName === "A" && el.getAttribute) return el;
      el = el.parentNode;
    }
    return null;
  }

  function onHashChange() {
    var hash = (location.hash || "").replace(/^#/, "");
    if (!hash) return;
    if (hash === "calculators") {
      setMode("calc");
      scrollToId("modeBar");
    } else if (hash.indexOf("calc-") === 0) {
      var name = hash.slice(5);
      setMode("calc");
      activateCalc(name, { recalc: true });
      scrollToId(hash);
    } else if (hash === "mock") {
      setMode("mock");
      scrollToId("modeBar");
    } else if (hash === "notes") {
      setMode("notes");
      scrollToId("modeBar");
    } else if (hash.indexOf("day-") === 0) {
      setMode("notes");
    }
  }

  function init() {
    if (initDone) return;
    initDone = true;

    /* 모드 탭 · 계산기 탭 */
    each(".mode-tab[data-mode]", function (b) {
      on(b, "click", function () {
        var mode = b.getAttribute("data-mode");
        if (mode === "calc") {
          setMode("calc", { hash: "#calculators", scrollTo: "modeBar" });
          updateVdrop();
        } else if (mode === "mock") {
          setMode("mock", { hash: "#mock", scrollTo: "modeBar" });
          if (typeof window !== "undefined" && window.ElectricMock && typeof window.ElectricMock.refresh === "function") window.ElectricMock.refresh();
        } else {
          setMode("notes", { hash: "#notes", scrollTo: "modeBar" });
        }
      });
    });
    each(".calc-tab[data-calc]", function (t) {
      on(t, "click", function () {
        var name = t.getAttribute("data-calc");
        activateCalc(name, { recalc: true, hash: "#calc-" + name });
      });
    });

    /* 탭 목록 키보드 좌우 이동 */
    each(".mode-tabs", function (bar) {
      on(bar, "keydown", function (e) {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        e.preventDefault();
        var idx = MODE_ORDER.indexOf(currentMode);
        var step = e.key === "ArrowRight" ? 1 : MODE_ORDER.length - 1;
        var next = MODE_ORDER[(idx + step) % MODE_ORDER.length];
        var btn = bar.querySelector('.mode-tab[data-mode="' + next + '"]');
        if (btn) {
          btn.click();
          btn.focus();
        }
      });
    });
    each(".calc-tabs", function (bar) {
      on(bar, "keydown", function (e) {
        if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
        var tabs = Array.prototype.slice.call(bar.querySelectorAll(".calc-tab[data-calc]"));
        var idx = tabs.indexOf(document.activeElement);
        if (idx < 0) return;
        e.preventDefault();
        var nextTab = tabs[(idx + (e.key === "ArrowRight" ? 1 : tabs.length - 1)) % tabs.length];
        nextTab.click();
        nextTab.focus();
      });
    });

    /* 상단 내비게이션 · 히어로 버튼: 모드 전환 + 스크롤 */
    each(".site-nav a[href^='#'], .hero-actions a[href^='#']", function (a) {
      on(a, "click", function (e) {
        var id = (a.getAttribute("href") || "").slice(1);
        if (!id) return;
        e.preventDefault();
        var mode = a.getAttribute("data-nav-mode");
        if (id === "calculators" || id.indexOf("calc-") === 0) mode = "calc";
        else if (id === "mock") mode = "mock";
        else if (id === "notes" || id === "random-quiz") mode = "notes";
        if (mode) {
          setMode(mode, { hash: "#" + id, scrollTo: id === "calculators" || id === "notes" || id === "mock" ? "modeBar" : id });
          if (mode === "mock" && typeof window !== "undefined" && window.ElectricMock && typeof window.ElectricMock.refresh === "function") window.ElectricMock.refresh();
        } else {
          scrollToId(id);
          setHash("#" + id);
        }
      });
    });

    /* 계산기 4종 바인딩 */
    bindVdrop();
    bindBreaker();
    bindPf();
    bindSc();

    updateVdrop();
    updateBreaker();
    updatePf();
    updateSc();

    /* 딥링크 처리 */
    var hash = (location.hash || "").replace(/^#/, "");
    if (hash === "calculators" || hash.indexOf("calc-") === 0) {
      setMode("calc");
      if (hash.indexOf("calc-") === 0) activateCalc(hash.slice(5), { recalc: true });
      var deepTarget = hash === "calculators" ? "modeBar" : hash;
      window.setTimeout(function () {
        scrollToId(deepTarget);
      }, 60);
    } else if (hash === "mock") {
      setMode("mock");
      window.setTimeout(function () {
        scrollToId("modeBar");
      }, 60);
    }

    window.addEventListener("hashchange", onHashChange);
  }

  return {
    SIZES: SIZES,
    RHO: RHO,
    BREAKER_RATINGS: BREAKER_RATINGS,
    AMPACITY: AMPACITY,
    ICU_STD: ICU_STD,
    voltageDrop: voltageDrop,
    ampacityBreaker: ampacityBreaker,
    pfCorrection: pfCorrection,
    shortCircuit: shortCircuit,
    init: init,
    setMode: setMode,
    activateCalc: activateCalc,
    fmt: fmt
  };
});
