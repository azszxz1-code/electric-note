/*!
 * 전기노트 1분 — data-mock-120.js
 * 전기기사 필기 빈출 변형 120제 (6과목 × 20문항, 4지선다) — 필드테크랩
 * 기출 원문 복제 없이 빈출 유형을 바탕으로 새로 출제한 변형 문제입니다. (2026-12-28)
 */
window.ElectricMock120 = {
  "meta": {
    "title": "전기기사 필기 빈출 변형 120제",
    "brand": "필드테크랩",
    "updated": "2026-12-28",
    "total": 120,
    "perSubject": 20,
    "pointsPerQuestion": 5,
    "examPassScore": 60,
    "subjectPassScore": 40,
    "subjectPassCount": 8,
    "kec": "2026~2027 현행 KEC 반영",
    "note": "기출 원문을 복제하지 않고 빈출 유형을 바탕으로 새로 출제한 변형 4지선다 문제입니다."
  },
  "subjects": [
    {
      "id": "circuit",
      "num": "01",
      "name": "회로이론",
      "short": "회로이론",
      "en": "CIRCUIT THEORY",
      "color": "#2563eb",
      "dark": "#1d4ed8",
      "deep": "#172a63",
      "tint": "#eef4ff",
      "soft": "#cfe0ff",
      "kw": [
        "옴의 법칙 · 키르히호프",
        "테브난·노턴 · 교류 전력",
        "공진 · 3상 · 과도현상"
      ],
      "blurb": "직·병렬 회로와 회로망 정리, 정현파 교류의 실효값·전력, RLC 공진과 3상, 과도현상·4단자망까지 계산형 빈출 유형 20제입니다."
    },
    {
      "id": "control",
      "num": "02",
      "name": "제어공학",
      "short": "제어공학",
      "en": "CONTROL ENGINEERING",
      "color": "#7c3aed",
      "dark": "#6d28d9",
      "deep": "#3b1a75",
      "tint": "#f4f0ff",
      "soft": "#e0d3ff",
      "kw": [
        "블록선도 · 메이슨",
        "감쇠비 · 정착시간 · 정상편차",
        "Routh-Hurwitz · 근궤적 · 나이퀴스트"
      ],
      "blurb": "폐루프 전달함수와 메이슨 공식, 2차계 시간응답, 정상편차와 안정도 판별, 근궤적·주파수응답·보상까지 빈출 유형 20제입니다."
    },
    {
      "id": "electromagnetics",
      "num": "03",
      "name": "전기자기학",
      "short": "전기자기학",
      "en": "ELECTROMAGNETICS",
      "color": "#db2777",
      "dark": "#be185d",
      "deep": "#6b1740",
      "tint": "#fff0f7",
      "soft": "#ffd3e6",
      "kw": [
        "벡터 · 정전계 · 정전용량",
        "유전체 · 영상법",
        "자계 · 전자기 유도 · 전자파"
      ],
      "blurb": "쿨롱·가우스 법칙과 전계·전위, 평행판·동축·동심구 정전용량, 유전체 경계조건, 직선도선·솔레노이드 자계, 자기회로와 전자파까지 20제입니다."
    },
    {
      "id": "power",
      "num": "04",
      "name": "전력공학",
      "short": "전력공학",
      "en": "POWER ENGINEERING",
      "color": "#ea580c",
      "dark": "#c2410c",
      "deep": "#6b2a0c",
      "tint": "#fff4ec",
      "soft": "#ffdcc4",
      "kw": [
        "선로정수 · 송전특성",
        "이상전압 · 접지방식 · 고장계산",
        "배전 · 발전 · 안정도"
      ],
      "blurb": "표피효과·코로나·연가·페란티, 전압강하와 송전전력, 중성점 접지방식, %Z 단락전류·단락용량, 배전 부하율과 발전 출력까지 20제입니다."
    },
    {
      "id": "machines",
      "num": "05",
      "name": "전기기기",
      "short": "전기기기",
      "en": "ELECTRIC MACHINES",
      "color": "#0891b2",
      "dark": "#0e7490",
      "deep": "#12414f",
      "tint": "#ecfaff",
      "soft": "#c6eef8",
      "kw": [
        "직류기 · 변압기",
        "동기기 · 유도전동기",
        "결선 · 기동 · 특수기기"
      ],
      "blurb": "직류기 권선과 전기자 반작용, 변압기 유도기전력·효율·V결선·단권변압기, 동기기 단락비와 병렬운전, 유도전동기 슬립·토크·기동까지 20제입니다."
    },
    {
      "id": "kec",
      "num": "06",
      "name": "KEC (설비기준)",
      "short": "KEC",
      "en": "KEC · INSTALLATION STANDARDS",
      "color": "#059669",
      "dark": "#047857",
      "deep": "#084233",
      "tint": "#ecfdf5",
      "soft": "#c3f0dd",
      "kw": [
        "전압 종별 · 식별색 · 접지",
        "누전차단기 · 절연저항 · 배선공사",
        "가공 · 지중 · 피뢰 · 특수장소"
      ],
      "blurb": "현행 KEC 기준으로 전압 종별·전선 식별색, 접지극과 보호도체, 누전차단기·절연저항, 옥내배선·가공·지중·피뢰·SPD·아크차단기·IP 등급까지 20제입니다."
    }
  ],
  "questions": [
    {
      "id": "circuit-01",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "직·병렬 회로",
      "question": "24 V 전원에 12 Ω과 6 Ω 저항을 병렬로 연결했을 때, 전체 회로에 흐르는 전류는?",
      "choices": [
        "2 A",
        "4 A",
        "6 A",
        "12 A"
      ],
      "answer": 3,
      "explanation": "합성저항은 12×6/(12+6) = 4 Ω이므로 I = 24/4 = 6 A입니다."
    },
    {
      "id": "circuit-02",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "키르히호프 전류법칙",
      "question": "한 마디에 8 A가 들어오고, 이 마디에서 3 A와 2 A가 나갈 때, 나머지 한 가닥으로 나가는 전류 Ix는?",
      "choices": [
        "1 A",
        "3 A",
        "5 A",
        "13 A"
      ],
      "answer": 2,
      "explanation": "KCL(들어오는 전류의 합 = 나가는 전류의 합): 8 = 3 + 2 + Ix이므로 Ix = 3 A입니다."
    },
    {
      "id": "circuit-03",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "휘트스톤 브리지",
      "question": "브리지 회로에서 R1 = 6 Ω, R2 = 4 Ω, R4 = 8 Ω일 때, 검류계에 전류가 흐르지 않는 평형 조건을 만족하는 R3는? (R1과 R4, R2와 R3가 각각 마주 보는 변)",
      "choices": [
        "3 Ω",
        "8 Ω",
        "12 Ω",
        "18 Ω"
      ],
      "answer": 3,
      "explanation": "평형 조건 R1·R4 = R2·R3에서 R3 = 6×8/4 = 12 Ω입니다."
    },
    {
      "id": "circuit-04",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "Y-Δ 변환",
      "question": "각 변의 저항이 모두 9 Ω인 Δ결선을 등가인 Y결선으로 변환하면 한 상의 저항은?",
      "choices": [
        "1 Ω",
        "3 Ω",
        "9 Ω",
        "27 Ω"
      ],
      "answer": 2,
      "explanation": "같은 값의 Δ→Y 변환은 R_Y = R_Δ/3 = 9/3 = 3 Ω입니다."
    },
    {
      "id": "circuit-05",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "테브난 등가회로",
      "question": "36 V 전원에 4 Ω과 12 Ω 저항이 직렬로 연결되어 있고 12 Ω 양단에 부하를 연결한다. 부하를 뗀 상태에서 본 테브난 등가회로 (Vth, Rth)는?",
      "choices": [
        "18 V, 3 Ω",
        "24 V, 4 Ω",
        "27 V, 12 Ω",
        "27 V, 3 Ω"
      ],
      "answer": 4,
      "explanation": "Vth = 36×12/(4+12) = 27 V, Rth = 4∥12 = 4×12/16 = 3 Ω입니다."
    },
    {
      "id": "circuit-06",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "최대전력전달",
      "question": "테브난 등가전압이 30 V, 등가저항이 5 Ω인 회로에서 부하저항 RL에 전달되는 최대전력은?",
      "choices": [
        "22.5 W",
        "45 W",
        "90 W",
        "180 W"
      ],
      "answer": 2,
      "explanation": "최대전력은 RL = Rth = 5 Ω일 때이며, Pmax = Vth²/(4Rth) = 900/20 = 45 W입니다."
    },
    {
      "id": "circuit-07",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "노턴 등가회로",
      "question": "노턴 등가전류 IN = 12 A, 노턴 등가저항 RN = 5 Ω인 회로를 테브난 등가회로로 바꾸면 등가전압 Vth는?",
      "choices": [
        "2.4 V",
        "12 V",
        "17 V",
        "60 V"
      ],
      "answer": 4,
      "explanation": "Vth = IN × RN = 12 × 5 = 60 V입니다."
    },
    {
      "id": "circuit-08",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "정현파 실효값",
      "question": "순시전압 v(t) = 141.4 sin(377t) [V]로 표시되는 정현파 교류의 실효값은?",
      "choices": [
        "70.7 V",
        "90.0 V",
        "100 V",
        "141.4 V"
      ],
      "answer": 3,
      "explanation": "실효값 V = Vm/√2 = 141.4/1.414 ≈ 100 V입니다. (각주파수 377 rad/s는 약 60 Hz)"
    },
    {
      "id": "circuit-09",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "파형률·파고율",
      "question": "정현파 교류의 파형률과 파고율을 바르게 짝지은 것은?",
      "choices": [
        "파형률 1.111 · 파고율 1.414",
        "파형률 1.414 · 파고율 1.111",
        "파형률 0.637 · 파고율 0.707",
        "파형률 1.571 · 파고율 1.414"
      ],
      "answer": 1,
      "explanation": "파형률 = 실효값/평균값 = π/(2√2) ≈ 1.111, 파고율 = 최댓값/실효값 = √2 ≈ 1.414입니다."
    },
    {
      "id": "circuit-10",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "RLC 직렬 임피던스",
      "question": "R = 6 Ω, XL = 14 Ω, XC = 6 Ω이 직렬로 연결된 회로의 임피던스 크기 |Z|는?",
      "choices": [
        "6 Ω",
        "10 Ω",
        "14 Ω",
        "26 Ω"
      ],
      "answer": 2,
      "explanation": "|Z| = √(R² + (XL − XC)²) = √(6² + 8²) = 10 Ω입니다."
    },
    {
      "id": "circuit-11",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "교류 전력·역률",
      "question": "유효전력이 60 kW, 역률이 0.8인 3상 부하의 피상전력은?",
      "choices": [
        "48 kVA",
        "60 kVA",
        "75 kVA",
        "100 kVA"
      ],
      "answer": 3,
      "explanation": "피상전력 S = P/cosθ = 60/0.8 = 75 kVA입니다. (무효전력 Q = √(S² − P²) = 45 kvar)"
    },
    {
      "id": "circuit-12",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "역률 개선 콘덴서",
      "question": "부하 200 kW, 역률 0.8(지상)을 0.95(지상)로 개선하는 데 필요한 콘덴서 용량은? (tan 36.87° = 0.75, tan 18.19° = 0.3287)",
      "choices": [
        "42.1 kvar",
        "65.8 kvar",
        "84.3 kvar",
        "150 kvar"
      ],
      "answer": 3,
      "explanation": "Q = P(tanθ1 − tanθ2) = 200 × (0.75 − 0.3287) ≈ 84.3 kvar입니다."
    },
    {
      "id": "circuit-13",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "직렬 공진주파수",
      "question": "L = 20 mH, C = 2 μF인 RLC 직렬회로의 공진주파수 f0는 약?",
      "choices": [
        "398 Hz",
        "796 Hz",
        "1,592 Hz",
        "3,183 Hz"
      ],
      "answer": 2,
      "explanation": "f0 = 1/(2π√(LC)) = 1/(2π√(20×10^-3 × 2×10^-6)) ≈ 795.8 Hz입니다."
    },
    {
      "id": "circuit-14",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "선택도 Q",
      "question": "R = 5 Ω, L = 10 mH, C = 1 μF인 RLC 직렬회로의 공진 각주파수에서 선택도 Q는?",
      "choices": [
        "5",
        "10",
        "40",
        "20"
      ],
      "answer": 4,
      "explanation": "ω0 = 1/√(LC) = 1/√(10^-8) = 10,000 rad/s이므로 Q = ω0L/R = 10000×0.01/5 = 20입니다."
    },
    {
      "id": "circuit-15",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "3상 Δ결선",
      "question": "3상 Δ결선 부하에서 한 상에 흐르는 전류(상전류)가 20 A일 때 선전류는 약?",
      "choices": [
        "10 A",
        "11.5 A",
        "20 A",
        "34.6 A"
      ],
      "answer": 4,
      "explanation": "Δ결선은 선전류 = √3 × 상전류 = 1.732 × 20 ≈ 34.6 A입니다."
    },
    {
      "id": "circuit-16",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "3상 전력",
      "question": "선간전압 380 V, 선전류 10 A, 역률 0.85인 평형 3상 부하의 유효전력은 약?",
      "choices": [
        "5.59 kW",
        "3.23 kW",
        "6.58 kW",
        "9.69 kW"
      ],
      "answer": 1,
      "explanation": "P = √3·VL·IL·cosθ = 1.732 × 380 × 10 × 0.85 ≈ 5,594 W ≈ 5.59 kW입니다."
    },
    {
      "id": "circuit-17",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "RL 과도현상",
      "question": "R = 5 Ω, L = 3 H인 RL 직렬회로에 직류전원을 연결할 때 전류의 시정수 τ는?",
      "choices": [
        "0.6 s",
        "0.15 s",
        "1.67 s",
        "15 s"
      ],
      "answer": 1,
      "explanation": "τ = L/R = 3/5 = 0.6 s입니다. (t = τ에서 전류는 최종값의 약 63.2%)"
    },
    {
      "id": "circuit-18",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "라플라스 최종값",
      "question": "F(s) = 100/[s(s+10)]의 시간함수 f(t)에 대한 최종값은? (최종값 정리 이용)",
      "choices": [
        "10",
        "0",
        "100",
        "∞"
      ],
      "answer": 1,
      "explanation": "최종값 = lim(s→0) s·F(s) = 100/(0+10) = 10입니다."
    },
    {
      "id": "circuit-19",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "4단자망 영상임피던스",
      "question": "대칭 4단자망에서 영상임피던스 Z0를 4단자정수 A·B·C·D로 바르게 나타낸 것은?",
      "choices": [
        "√(B/C)",
        "√(A/D)",
        "√(BC)",
        "√(B/D)"
      ],
      "answer": 1,
      "explanation": "4단자정수에 대해 영상임피던스 Z01 = Z02 = √(B/C)이고, 대칭이면 AD − BC = 1, A = D입니다."
    },
    {
      "id": "circuit-20",
      "subject": "circuit",
      "subjectName": "회로이론",
      "tag": "분포정수회로",
      "question": "무손실 선로의 단위 길이당 인덕턴스 L = 1.6 mH/km, 정전용량 C = 0.01 μF/km일 때 특성임피던스는?",
      "choices": [
        "200 Ω",
        "4,000 Ω",
        "800 Ω",
        "400 Ω"
      ],
      "answer": 4,
      "explanation": "무손실 선로의 특성임피던스 Z0 = √(L/C) = √(1.6×10^-3 / 1×10^-8) = √160,000 = 400 Ω입니다."
    },
    {
      "id": "control-01",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "폐루프 전달함수",
      "question": "전향전달함수 G(s) = 10/[s(s+2)], 피드백 H(s) = 1인 단위 부궤환계의 폐루프 전달함수 T(s)는?",
      "choices": [
        "10/(s²+2s)",
        "10/(s²+2s+10)",
        "10/(s²+20s+10)",
        "1/(s²+2s+10)"
      ],
      "answer": 2,
      "explanation": "T(s) = G/(1+GH) = 10/[s(s+2)+10] = 10/(s²+2s+10)입니다."
    },
    {
      "id": "control-02",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "메이슨 이득공식",
      "question": "신호흐름선도에서 전향경로 이득 P1 = 20, 하나의 폐로 이득 L1 = −0.8이고 다른 폐로가 없을 때 총 전달함수 T = P1/Δ는?",
      "choices": [
        "11.11",
        "20",
        "25",
        "−11.11"
      ],
      "answer": 1,
      "explanation": "Δ = 1 − L1 = 1 − (−0.8) = 1.8이므로 T = 20/1.8 ≈ 11.11입니다."
    },
    {
      "id": "control-03",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "2차계 감쇠비",
      "question": "특성방정식이 s² + 6s + 25 = 0인 2차 시스템의 감쇠비 ζ는?",
      "choices": [
        "0.4",
        "0.6",
        "0.8",
        "1.2"
      ],
      "answer": 2,
      "explanation": "s² + 2ζωn·s + ωn²에서 ωn = 5, 2ζωn = 6이므로 ζ = 6/10 = 0.6입니다."
    },
    {
      "id": "control-04",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "오버슈트",
      "question": "감쇠비 ζ = 0.5인 2차계의 단위 계단응답에서 백분율 오버슈트 Mp는 약?",
      "choices": [
        "4.3%",
        "9.5%",
        "16.3%",
        "25.0%"
      ],
      "answer": 3,
      "explanation": "Mp = exp(−πζ/√(1−ζ²)) × 100 = exp(−1.8138) × 100 ≈ 16.3%입니다."
    },
    {
      "id": "control-05",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "정착시간",
      "question": "고유주파수 ωn = 8 rad/s, 감쇠비 ζ = 0.5인 2차계의 ±2% 정착시간 ts는 약?",
      "choices": [
        "0.5 s",
        "1.0 s",
        "2.0 s",
        "4.0 s"
      ],
      "answer": 2,
      "explanation": "±2% 기준 ts ≈ 4/(ζωn) = 4/(0.5×8) = 1.0 s입니다."
    },
    {
      "id": "control-06",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "정상편차",
      "question": "G(s) = 50/[s(s+5)], H(s) = 1인 단위 부궤환계에 단위 램프 입력을 가할 때 정상편차 ess는?",
      "choices": [
        "0",
        "0.1",
        "0.5",
        "∞"
      ],
      "answer": 2,
      "explanation": "Type 1이므로 Kv = lim(s→0) sG(s) = 50/5 = 10, ess = 1/Kv = 0.1입니다."
    },
    {
      "id": "control-07",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "Routh-Hurwitz",
      "question": "특성방정식 s³ + 4s² + 6s + K = 0이 안정하기 위한 K의 범위는?",
      "choices": [
        "0 < K < 6",
        "0 < K < 24",
        "0 < K < 12",
        "K > 24"
      ],
      "answer": 2,
      "explanation": "Routh 표에서 s¹행 (4×6 − K)/4 > 0 → K < 24, s⁰행 K > 0이므로 0 < K < 24입니다."
    },
    {
      "id": "control-08",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "근궤적 점근선",
      "question": "G(s)H(s) = K(s+2)/[s(s+1)(s+4)]인 계의 근궤적 점근선이 실수축과 만나는 점(무게중심)은?",
      "choices": [
        "−1.5",
        "−2.0",
        "−2.5",
        "−1.0"
      ],
      "answer": 1,
      "explanation": "σa = (Σ극점 − Σ영점)/(n − m) = [(0−1−4) − (−2)]/2 = −1.5입니다."
    },
    {
      "id": "control-09",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "위상여유",
      "question": "이득교차주파수에서 개루프 전달함수의 위상이 −135°일 때 위상여유(PM)는?",
      "choices": [
        "45°",
        "90°",
        "135°",
        "−45°"
      ],
      "answer": 1,
      "explanation": "PM = 180° + ∠G(jωco) = 180° − 135° = 45°입니다."
    },
    {
      "id": "control-10",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "나이퀴스트 판별",
      "question": "개루프 극점 수 P = 0인 계에서 나이퀴스트 곡선이 점 (−1, 0)을 시계방향으로 1회 둘러쌀 때, 폐루프 불안정 극점 수 Z는? (Z = N + P)",
      "choices": [
        "0",
        "−1",
        "2",
        "1"
      ],
      "answer": 4,
      "explanation": "시계방향 1회이므로 N = 1, P = 0 → Z = N + P = 1(불안정)입니다."
    },
    {
      "id": "control-11",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "PID 제어",
      "question": "비례 제어만으로 남는 정상편차(오프셋)를 제거하는 데 필요한 제어 요소는?",
      "choices": [
        "미분(D) 요소",
        "비례미분(PD) 요소",
        "비례(P) 요소",
        "적분(I) 요소"
      ],
      "answer": 4,
      "explanation": "적분(I) 제어는 오차를 적분해 계속 더하므로 정상편차를 0으로 만듭니다. (대신 위상지연으로 안정도는 나빠질 수 있음)"
    },
    {
      "id": "control-12",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "진상보상",
      "question": "위상여유를 늘리고 응답속도를 개선하기 위해 위상이 앞서는 보상신호를 더하는 보상기는?",
      "choices": [
        "지상보상",
        "비례보상",
        "지상-진상보상",
        "진상보상"
      ],
      "answer": 4,
      "explanation": "진상보상(lead)은 위상여유를 증가시켜 과도응답을 개선합니다. (지상보상은 정상편차 개선)"
    },
    {
      "id": "control-13",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "1차 지연 요소",
      "question": "G(s) = 1/(1 + 0.1s)인 1차 지연 요소에 ω = 10 rad/s의 정현파를 가할 때 이득 |G(jω)|는?",
      "choices": [
        "0.5",
        "1.414",
        "1.0",
        "0.707"
      ],
      "answer": 4,
      "explanation": "|G(j10)| = 1/√(1 + (0.1×10)²) = 1/√2 ≈ 0.707이고 위상은 −45°입니다."
    },
    {
      "id": "control-14",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "상태방정식",
      "question": "선형 시불변 시스템 dx/dt = Ax + Bu의 상태천이행렬 Φ(t)는?",
      "choices": [
        "e^(At)",
        "A·e^(t)",
        "e^(A^-1·t)",
        "A^-1·e^(At)"
      ],
      "answer": 1,
      "explanation": "상태천이행렬은 Φ(t) = e^(At) = L⁻¹[(sI − A)⁻¹]입니다."
    },
    {
      "id": "control-15",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "z변환",
      "question": "샘플링 시점 n ≥ 0에서 수열 2^n의 z변환 Z{2^n}은?",
      "choices": [
        "z/(z−1)",
        "2z/(z−1)",
        "z/(z+2)",
        "z/(z−2)"
      ],
      "answer": 4,
      "explanation": "Z{a^n} = z/(z−a)이므로 a = 2를 대입하면 z/(z−2)입니다."
    },
    {
      "id": "control-16",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "논리회로",
      "question": "드모르간의 정리에 따라 ¬(A + B)와 같은 논리식은?",
      "choices": [
        "A′·B′",
        "A′ + B′",
        "A·B",
        "A + B′"
      ],
      "answer": 1,
      "explanation": "¬(A + B) = A′·B′, ¬(A·B) = A′ + B′입니다. (드모르간의 정리)"
    },
    {
      "id": "control-17",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "감쇠비와 응답",
      "question": "2차계의 감쇠비 ζ = 0일 때 단위 계단응답의 특징은?",
      "choices": [
        "과감쇠로 천천히 접근한다",
        "오버슈트 없이 임계감쇠한다",
        "진폭이 줄지 않는 지속 진동을 한다",
        "시간에 따라 발산한다"
      ],
      "answer": 3,
      "explanation": "ζ = 0이면 감쇠가 없어 일정 진폭의 미감쇠 진동(사인파)을 계속합니다."
    },
    {
      "id": "control-18",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "안정도 조건",
      "question": "선형 시불변 시스템이 절대안정할 조건으로 옳은 것은?",
      "choices": [
        "특성방정식의 근이 모두 허수축 위에 있다",
        "특성방정식의 모든 근의 실수부가 양수이다",
        "특성방정식의 모든 근의 실수부가 음수이다",
        "한 근의 실수부만 0이고 나머지는 음수이다"
      ],
      "answer": 3,
      "explanation": "모든 극점(특성방정식의 근)의 실수부가 0보다 작아야 시간응답이 0으로 수렴합니다."
    },
    {
      "id": "control-19",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "요소별 전달함수",
      "question": "단위 계단 입력을 가하면 출력이 시간에 비례해 계속 증가하는(램프 응답) 요소는?",
      "choices": [
        "비례 요소",
        "미분 요소",
        "적분 요소",
        "1차 지연 요소"
      ],
      "answer": 3,
      "explanation": "적분 요소 G(s) = 1/s는 단위 계단 입력(1/s)에 대해 1/s²의 램프 출력을 냅니다."
    },
    {
      "id": "control-20",
      "subject": "control",
      "subjectName": "제어공학",
      "tag": "형(Type)과 정상편차",
      "question": "Type 2 시스템에 단위 램프 입력을 가할 때 정상편차는?",
      "choices": [
        "1/Ka",
        "1/Kv",
        "0",
        "∞"
      ],
      "answer": 3,
      "explanation": "Type 2는 램프 입력에 대해 Kv = ∞이므로 정상편차가 0이고, 포물선 입력에서 1/Ka의 유한 편차를 갖습니다."
    },
    {
      "id": "electromagnetics-01",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "벡터의 발산",
      "question": "직각좌표계에서 벡터 A = x a_x + y a_y + z a_z의 발산 ∇·A는?",
      "choices": [
        "0",
        "1",
        "3",
        "x + y + z"
      ],
      "answer": 3,
      "explanation": "∇·A = ∂x/∂x + ∂y/∂y + ∂z/∂z = 1 + 1 + 1 = 3입니다."
    },
    {
      "id": "electromagnetics-02",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "쿨롱의 법칙",
      "question": "진공 중에서 2 μC과 3 μC의 두 점전하가 0.1 m 떨어져 있을 때 작용하는 힘의 크기는? (1/(4πε0) = 9×10^9 N·m²/C²)",
      "choices": [
        "0.54 N",
        "5.4 N",
        "54 N",
        "0.09 N"
      ],
      "answer": 2,
      "explanation": "F = 9×10^9 × (2×10^-6 × 3×10^-6)/0.1² = 5.4 N입니다."
    },
    {
      "id": "electromagnetics-03",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "점전하의 전계",
      "question": "진공 중 4 μC의 점전하로부터 2 m 떨어진 점의 전계의 세기는?",
      "choices": [
        "900 V/m",
        "4.5 kV/m",
        "9 kV/m",
        "18 kV/m"
      ],
      "answer": 3,
      "explanation": "E = 9×10^9 × 4×10^-6/2² = 9,000 V/m = 9 kV/m입니다."
    },
    {
      "id": "electromagnetics-04",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "무한 평면 전계",
      "question": "진공 중 무한히 넓은 도체 평면에 면전하밀도 σ = 2 μC/m²가 균일하게 분포할 때 평면 근처의 전계의 세기는? (ε0 = 8.854×10^-12 F/m)",
      "choices": [
        "56.5 kV/m",
        "113 kV/m",
        "226 kV/m",
        "9 kV/m"
      ],
      "answer": 2,
      "explanation": "E = σ/(2ε0) = 2×10^-6/(2×8.854×10^-12) ≈ 1.13×10^5 V/m = 113 kV/m입니다."
    },
    {
      "id": "electromagnetics-05",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "전위",
      "question": "진공 중 2 μC의 점전하로부터 3 m 떨어진 점의 전위는?",
      "choices": [
        "2 kV",
        "6 kV",
        "18 kV",
        "54 kV"
      ],
      "answer": 2,
      "explanation": "V = 9×10^9 × 2×10^-6/3 = 6,000 V = 6 kV입니다."
    },
    {
      "id": "electromagnetics-06",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "전기쌍극자",
      "question": "전기쌍극자에 의한 전계의 세기는 쌍극자 축 방향이 적도 방향(중심에서 같은 거리)에 비해 몇 배인가?",
      "choices": [
        "0.5배",
        "1배",
        "2배",
        "4배"
      ],
      "answer": 3,
      "explanation": "축 방향 E = 2p/(4πε0 r³), 적도 방향 E = p/(4πε0 r³)이므로 축 방향이 2배입니다."
    },
    {
      "id": "electromagnetics-07",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "평행판 콘덴서",
      "question": "극판 면적 S = 0.01 m², 극판 간격 d = 1 mm, 비유전율 εr = 2인 평행판 콘덴서의 정전용량은? (ε0 = 8.854×10^-12 F/m)",
      "choices": [
        "88.5 pF",
        "177 pF",
        "354 pF",
        "17.7 pF"
      ],
      "answer": 2,
      "explanation": "C = ε0·εr·S/d = 8.854×10^-12 × 2 × 0.01/0.001 ≈ 1.77×10^-10 F = 177 pF입니다."
    },
    {
      "id": "electromagnetics-08",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "동축 케이블 정전용량",
      "question": "내경 a, 외경 b인 진공 동축 케이블에서 b/a = e(≈2.718)일 때 단위 길이당 정전용량은? (ε0 = 8.854×10^-12 F/m)",
      "choices": [
        "27.8 pF/m",
        "55.6 pF/m",
        "111 pF/m",
        "5.56 pF/m"
      ],
      "answer": 2,
      "explanation": "C = 2πε0/ln(b/a) = 2π×8.854×10^-12/1 ≈ 55.6 pF/m입니다."
    },
    {
      "id": "electromagnetics-09",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "동심구 정전용량",
      "question": "내구 반지름 a = 0.1 m, 외구 반지름 b = 0.2 m인 진공 동심구의 정전용량은? (ε0 = 8.854×10^-12 F/m)",
      "choices": [
        "22.2 pF",
        "11.1 pF",
        "44.5 pF",
        "8.85 pF"
      ],
      "answer": 1,
      "explanation": "C = 4πε0·ab/(b−a) = 4π×8.854×10^-12 × (0.1×0.2)/0.1 ≈ 22.2 pF입니다."
    },
    {
      "id": "electromagnetics-10",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "유전체 경계조건",
      "question": "두 유전체의 경계면에 전계가 수직으로 입사할 때(전계의 접선성분 0), 전속밀도 D의 법선성분은?",
      "choices": [
        "연속(변하지 않음)",
        "유전율에 반비례해 불연속",
        "유전율에 비례해 불연속",
        "0이 된다"
      ],
      "answer": 1,
      "explanation": "경계면에서 D의 법선성분은 연속(D1n = D2n)이고 E의 접선성분이 연속입니다. 따라서 E1n/E2n = ε2/ε1입니다."
    },
    {
      "id": "electromagnetics-11",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "전기영상법",
      "question": "접지된 무한 도체 평면 위 거리 d에 점전하 Q가 있을 때, 영상전하는?",
      "choices": [
        "평면 위 d에 +Q",
        "평면 위 2d에 −Q",
        "평면 아래 d에 +Q",
        "평면 아래 d에 −Q"
      ],
      "answer": 4,
      "explanation": "접지 무한 평면의 영상전하는 평면 아래 같은 거리 d에 크기 −Q로 놓습니다."
    },
    {
      "id": "electromagnetics-12",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "직선 도선의 자계",
      "question": "무한히 긴 직선 도선에 10 A의 전류가 흐를 때, 도선에서 0.2 m 떨어진 점의 자계의 세기 H는? (π ≒ 3.14)",
      "choices": [
        "4 A/m",
        "25 A/m",
        "15.9 A/m",
        "7.96 A/m"
      ],
      "answer": 4,
      "explanation": "H = I/(2πr) = 10/(2π×0.2) ≈ 7.96 A/m입니다."
    },
    {
      "id": "electromagnetics-13",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "원형 코일 중심 자계",
      "question": "반지름 0.1 m, 권수 100회인 원형 코일에 2 A의 전류가 흐를 때 코일 중심의 자계의 세기는?",
      "choices": [
        "100 A/m",
        "500 A/m",
        "1,000 A/m",
        "2,000 A/m"
      ],
      "answer": 3,
      "explanation": "H = NI/(2r) = 100×2/(2×0.1) = 1,000 A/m입니다."
    },
    {
      "id": "electromagnetics-14",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "솔레노이드 자속밀도",
      "question": "단위 길이당 권수 2,000회/m인 무한 솔레노이드에 5 A의 전류가 흐를 때 내부 자속밀도 B는? (μ0 = 4π×10^-7 H/m)",
      "choices": [
        "6.3 mT",
        "1.26 mT",
        "25.1 mT",
        "12.6 mT"
      ],
      "answer": 4,
      "explanation": "H = nI = 2,000×5 = 10,000 A/m, B = μ0H = 4π×10^-7×10,000 ≈ 12.6 mT입니다."
    },
    {
      "id": "electromagnetics-15",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "평행 도선 전자력",
      "question": "같은 방향으로 100 A씩 흐르는 두 무한 평행 도선이 1 m 떨어져 있을 때, 단위 길이당 작용하는 힘은?",
      "choices": [
        "2×10^-3 N/m (흡인력)",
        "2×10^-3 N/m (척력)",
        "2×10^-7 N/m (흡인력)",
        "4×10^-3 N/m (척력)"
      ],
      "answer": 1,
      "explanation": "F/l = μ0·I1·I2/(2πd) = 4π×10^-7×100×100/(2π×1) = 2×10^-3 N/m이며, 같은 방향이면 흡인력입니다."
    },
    {
      "id": "electromagnetics-16",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "히스테리시스",
      "question": "히스테리시스 곡선에서 자계의 세기 H = 0일 때 남아 있는 자속밀도를 무엇이라 하는가?",
      "choices": [
        "보자력",
        "포화자속밀도",
        "초기투자율",
        "잔류자속밀도"
      ],
      "answer": 4,
      "explanation": "H = 0일 때 남는 자속밀도가 잔류자속밀도(Br), B = 0이 되게 하는 역자계의 세기가 보자력(Hc)입니다."
    },
    {
      "id": "electromagnetics-17",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "자기저항",
      "question": "단면적 S, 길이 l, 투자율 μ인 자성체의 자기저항 Rm을 바르게 나타낸 것은?",
      "choices": [
        "l/(μS)",
        "μS/l",
        "l·μ/S",
        "1/(μSl)"
      ],
      "answer": 1,
      "explanation": "자기저항 Rm = l/(μS) [AT/Wb]이며, 자기회로의 옴의 법칙 F = Rm·Φ로 씁니다."
    },
    {
      "id": "electromagnetics-18",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "솔레노이드 인덕턴스",
      "question": "권수 1,000회, 길이 0.5 m, 단면적 4×10^-4 m²인 공심 솔레노이드의 인덕턴스는? (μ0 = 4π×10^-7 H/m)",
      "choices": [
        "0.5 mH",
        "4.0 mH",
        "2.0 mH",
        "1.0 mH"
      ],
      "answer": 4,
      "explanation": "L = μ0·N²·S/l = 4π×10^-7 × 10^6 × 4×10^-4/0.5 ≈ 1.0×10^-3 H = 1.0 mH입니다."
    },
    {
      "id": "electromagnetics-19",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "변위전류",
      "question": "평행판 콘덴서 유전체 사이에 전도전류가 흐르지 않을 때, 유전체 내부에서 전계의 시간변화로 생기는 전류는?",
      "choices": [
        "전도전류",
        "대류전류",
        "변위전류",
        "표면전류"
      ],
      "answer": 3,
      "explanation": "변위전류 밀도 Jd = ∂D/∂t = ε∂E/∂t로, 콘덴서 회로의 전류 연속성을 이어 줍니다."
    },
    {
      "id": "electromagnetics-20",
      "subject": "electromagnetics",
      "subjectName": "전기자기학",
      "tag": "포인팅 벡터",
      "question": "전자파의 전력 흐름을 나타내는 포인팅 벡터 S의 방향은?",
      "choices": [
        "E × H 방향",
        "H × E 방향",
        "E · H 방향",
        "전계 E 방향"
      ],
      "answer": 1,
      "explanation": "포인팅 벡터 S = E × H [W/m²]이며, 전파가 진행하는 방향을 가리킵니다."
    },
    {
      "id": "power-01",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "표피효과",
      "question": "교류 송전선에서 표피효과를 줄이는 방법으로 가장 적절한 것은?",
      "choices": [
        "전선을 굵은 단선으로 바꾼다",
        "연선 또는 복도체를 사용한다",
        "주파수를 높인다",
        "전선의 도전율을 낮춘다"
      ],
      "answer": 2,
      "explanation": "표피효과는 도체 단면적이 클수록, 주파수가 높을수록 심해지므로 연선·복도체로 표면적을 넓혀 완화합니다."
    },
    {
      "id": "power-02",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "코로나 현상",
      "question": "코로나 현상을 방지하기 위한 대책으로 옳지 않은 것은?",
      "choices": [
        "복도체를 사용한다",
        "전선의 바깥지름을 크게 한다",
        "선간거리를 크게 한다",
        "전선 표면을 거칠게 한다"
      ],
      "answer": 4,
      "explanation": "전선 표면이 거칠면 국부 전계가 집중되어 코로나가 쉽게 발생합니다. 매끈한 전선·복도체·굵은 전선·선간거리 확대가 방지 대책입니다."
    },
    {
      "id": "power-03",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "연가",
      "question": "송전선로에서 각 상의 위치를 바꾸는 연가의 주된 목적으로 옳은 것은?",
      "choices": [
        "각 상의 인덕턴스·정전용량을 평형시켜 전압강하와 유도장해를 줄인다",
        "전선의 총 길이를 줄여 저항을 낮춘다",
        "애자의 수를 줄여 절연을 강화한다",
        "송전전압을 높여 절연을 쉽게 한다"
      ],
      "answer": 1,
      "explanation": "연가로 각 상의 선로정수를 같게 하면 전압강하·정전용량이 평형해지고 인접 통신선의 유도장해가 줄어듭니다."
    },
    {
      "id": "power-04",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "페란티 현상",
      "question": "장거리 송전선로에서 선로의 정전용량(충전전류) 때문에 무부하 또는 가벼운 부하 시 수전단 전압이 송전단 전압보다 높아지는 현상은?",
      "choices": [
        "표피효과",
        "코로나 현상",
        "페란티 현상",
        "전압강하 현상"
      ],
      "answer": 3,
      "explanation": "장거리 선로의 충전전류가 앞선 무효전력을 만들어 수전단 전압을 높이는 현상이 페란티 현상이며, 분로리액터로 억제합니다."
    },
    {
      "id": "power-05",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "전압변동률",
      "question": "송전선로의 무부하 수전단 전압이 66 kV, 정격 부하 시 수전단 전압이 63 kV일 때 전압변동률은?",
      "choices": [
        "4.55%",
        "4.76%",
        "4.94%",
        "3.00%"
      ],
      "answer": 2,
      "explanation": "전압변동률 = (무부하 전압 − 정격 부하 전압)/정격 부하 전압 × 100 = (66 − 63)/63 × 100 ≈ 4.76%입니다."
    },
    {
      "id": "power-06",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "선로 전압강하",
      "question": "3상 3선식 송전선로에서 1선당 R = 0.2 Ω/km, X = 0.4 Ω/km이고, 선로 길이 10 km, 부하전류 100 A, 역률 0.8(지상)일 때 전압강하 근사값은?",
      "choices": [
        "346 V",
        "600 V",
        "693 V",
        "1,200 V"
      ],
      "answer": 3,
      "explanation": "ΔV = √3·I·l(R cosθ + X sinθ) = √3 × 100 × 10 × (0.2×0.8 + 0.4×0.6) = √3 × 1,000 × 0.4 ≈ 693 V입니다."
    },
    {
      "id": "power-07",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "송전전력",
      "question": "송전단 전압과 수전단 전압이 100 kV로 같고 선로 리액턴스가 100 Ω인 3상 송전선로에서 위상차 δ = 30°일 때 송전전력은? (sin 30° = 0.5)",
      "choices": [
        "25 MW",
        "50 MW",
        "86.6 MW",
        "100 MW"
      ],
      "answer": 2,
      "explanation": "3상 송전전력 P = (Vs·Vr/X)·sinδ (V는 선간전압) = (100×10^3)²/100 × 0.5 = 50 MW입니다."
    },
    {
      "id": "power-08",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "정태안정도",
      "question": "선로 리액턴스가 일정하고 송·수전단 전압이 일정할 때, 송전전력 P = (Vs·Vr/X)·sinδ의 최대값이 되는 위상차 δ는?",
      "choices": [
        "0°",
        "45°",
        "60°",
        "90°"
      ],
      "answer": 4,
      "explanation": "sinδ가 최대(1)가 되는 δ = 90°에서 정태안정도 한계 전력 Pmax = Vs·Vr/X가 됩니다."
    },
    {
      "id": "power-09",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "피뢰기",
      "question": "피뢰기에 관한 설명으로 옳지 않은 것은?",
      "choices": [
        "제한전압은 피뢰기의 절연레벨보다 낮아야 한다",
        "속류를 차단하는 능력이 있어야 한다",
        "뇌서지나 개폐서지를 방전할 능력이 있어야 한다",
        "방전개시전압은 피뢰기의 제한전압보다 항상 높아야 한다"
      ],
      "answer": 4,
      "explanation": "피뢰기는 방전개시전압보다 제한전압이 다소 높게 나타나며, 제한전압이 보호 대상 기기의 절연레벨보다 낮아야 합니다."
    },
    {
      "id": "power-10",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "소호리액터 접지",
      "question": "1선 지락 시 지락전류를 상쇄하기 위해 중성점과 대지 사이에 리액턴스를 연결하는 중성점 접지방식은?",
      "choices": [
        "비접지식",
        "직접접지식",
        "저항접지식",
        "소호리액터 접지식"
      ],
      "answer": 4,
      "explanation": "소호리액터 접지식은 지락 시 선로의 정전용량과 리액턴스를 공진시켜 지락전류를 작게 만듭니다."
    },
    {
      "id": "power-11",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "비접지식 계통",
      "question": "비접지식 3상 3선식 배전계통에서 1선 지락이 일어나면 건전상의 대지전압은 상전압의 몇 배가 되는가?",
      "choices": [
        "1배",
        "√3배",
        "3배",
        "1/√3배"
      ],
      "answer": 2,
      "explanation": "1선 지락으로 중성점이 지락상 전압만큼 이동해 건전상 대지전압은 상전압의 √3배(선간전압)가 됩니다."
    },
    {
      "id": "power-12",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "%Z 단락전류",
      "question": "정격용량 1,500 kVA, %Z = 6%, 2차 선간전압 3,300 V인 3상 변압기의 2차 3상 단락전류는 약? (√3 ≒ 1.732)",
      "choices": [
        "2.19 kA",
        "3.03 kA",
        "4.37 kA",
        "7.58 kA"
      ],
      "answer": 3,
      "explanation": "정격전류 In = 1,500×10^3/(√3×3,300) ≈ 262.4 A, 단락전류 Is = In × 100/6 ≈ 4.37 kA입니다."
    },
    {
      "id": "power-13",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "단락용량",
      "question": "정격용량 3,000 kVA, %Z = 4%인 변압기의 3상 단락용량은?",
      "choices": [
        "12 MVA",
        "75 MVA",
        "750 MVA",
        "3,000 MVA"
      ],
      "answer": 2,
      "explanation": "단락용량 Ps = 정격용량 × 100/%Z = 3,000 × 100/4 = 75,000 kVA = 75 MVA입니다."
    },
    {
      "id": "power-14",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "보호계전기",
      "question": "송전선로에서 전압과 전류의 비(임피던스)를 검출해 고장 거리에 따라 동작하는 보호계전기는?",
      "choices": [
        "과전류계전기",
        "부족전압계전기",
        "임피던스(거리)계전기",
        "차동계전기"
      ],
      "answer": 3,
      "explanation": "임피던스계전기는 계전기 설치점에서 본 임피던스로 고장 구간을 판별하는 거리계전기입니다."
    },
    {
      "id": "power-15",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "부하율",
      "question": "어느 배전선로의 하루 총 전력량이 48,000 kWh이고 최대부하가 2,500 kW일 때 부하율은?",
      "choices": [
        "60%",
        "75%",
        "80%",
        "90%"
      ],
      "answer": 3,
      "explanation": "평균부하 = 48,000/24 = 2,000 kW이므로 부하율 = 평균부하/최대부하 × 100 = 2,000/2,500 × 100 = 80%입니다."
    },
    {
      "id": "power-16",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "부등률",
      "question": "부등률에 관한 설명으로 옳은 것은?",
      "choices": [
        "각 수용가 최대수요전력의 합을 합성 최대수요전력으로 나눈 값(≥1)",
        "합성 최대수요전력을 각 수용가 최대수요의 합으로 나눈 값(≤1)",
        "평균전력을 최대전력으로 나눈 값",
        "최대전력을 설비용량으로 나눈 값"
      ],
      "answer": 1,
      "explanation": "부등률 = Σ(각 수용가 최대수요)/합성 최대수요 ≥ 1이며, 항상 1 이상입니다. (수용률 = 최대수요/설비용량)"
    },
    {
      "id": "power-17",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "펄스법 고장점 측정",
      "question": "지중 케이블에서 펄스가 고장점에 반사되어 돌아오는 시간이 10 μs일 때, 고장점까지의 거리는? (전파속도 1.6×10^8 m/s)",
      "choices": [
        "800 m",
        "400 m",
        "1,600 m",
        "3,200 m"
      ],
      "answer": 1,
      "explanation": "l = v·t/2 = 1.6×10^8 × 10×10^-6 / 2 = 800 m입니다."
    },
    {
      "id": "power-18",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "HVDC 송전",
      "question": "직류 송전(HVDC)의 장점으로 옳지 않은 것은?",
      "choices": [
        "표피효과가 커서 도체 단면적을 크게 해야 한다",
        "교류 계통 사이의 비동기 연계에 유리하다",
        "지중·해저 케이블의 충전전류 문제가 없다",
        "선로의 무효전력이 없어 장거리 송전에 유리하다"
      ],
      "answer": 1,
      "explanation": "직류에는 표피효과가 없고 도체 이용률이 높습니다. 표피효과가 크다는 설명은 직류 송전의 장점이 아닙니다."
    },
    {
      "id": "power-19",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "수력발전 출력",
      "question": "유량 50 m³/s, 유효낙차 40 m, 수차 효율 0.85인 수력발전소의 출력은? (P = 9.8 Q H η [kW])",
      "choices": [
        "16.66 MW",
        "8.33 MW",
        "19.6 MW",
        "32.0 MW"
      ],
      "answer": 1,
      "explanation": "P = 9.8 × 50 × 40 × 0.85 = 16,660 kW ≈ 16.66 MW입니다."
    },
    {
      "id": "power-20",
      "subject": "power",
      "subjectName": "전력공학",
      "tag": "동기조상기",
      "question": "동기조상기를 부족여자로 운전할 때의 동작은?",
      "choices": [
        "콘덴서처럼 무효전력을 공급한다",
        "역률을 1로 만든다",
        "유효전력만 공급한다",
        "리액터처럼 무효전력을 흡수한다"
      ],
      "answer": 4,
      "explanation": "동기조상기는 과여자 시 콘덴서(무효전력 공급), 부족여자 시 리액터(무효전력 흡수)로 동작합니다."
    },
    {
      "id": "machines-01",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "직류기 권선법",
      "question": "극수 4인 직류기의 단중 중권에서 병렬회로수 a는?",
      "choices": [
        "1",
        "2",
        "4",
        "8"
      ],
      "answer": 3,
      "explanation": "중권은 병렬회로수 a = 극수 p이므로 a = 4입니다. (단중 파권은 a = 2)"
    },
    {
      "id": "machines-02",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "전기자 반작용",
      "question": "직류발전기에서 전기자 반작용의 결과로 옳지 않은 것은?",
      "choices": [
        "중성축이 회전방향으로 이동한다",
        "주자속이 감소한다",
        "발전기 유도기전력이 감소한다",
        "주자속이 증가해 전압이 상승한다"
      ],
      "answer": 4,
      "explanation": "전기자 반작용은 교차자화로 주자속을 왜곡·감소시켜 중성축을 이동시키고 기전력을 감소시킵니다."
    },
    {
      "id": "machines-03",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "직류 전동기 기전력",
      "question": "단자전압 220 V, 전기자 저항 0.2 Ω, 전기자 전류 50 A인 직류 분권전동기의 역기전력 E는?",
      "choices": [
        "200 V",
        "210 V",
        "220 V",
        "230 V"
      ],
      "answer": 2,
      "explanation": "E = V − Ia·Ra = 220 − 50×0.2 = 210 V입니다."
    },
    {
      "id": "machines-04",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "직류기 손실",
      "question": "직류기의 무부하손(무부하 전류로 생기는 손실)에 속하지 않는 것은?",
      "choices": [
        "히스테리시스손",
        "와류손",
        "마찰손",
        "전기자 동손"
      ],
      "answer": 4,
      "explanation": "전기자 동손(Ia²Ra)은 부하전류에 의한 손실로 무부하손(철손·기계손)에 포함되지 않습니다."
    },
    {
      "id": "machines-05",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "변압기 유도기전력",
      "question": "주파수 60 Hz, 1차 권수 500회, 철심의 최대자속 0.01 Wb인 변압기의 1차 유도기전력은? (E = 4.44 f N Φmax)",
      "choices": [
        "666 V",
        "1,000 V",
        "1,332 V",
        "2,664 V"
      ],
      "answer": 3,
      "explanation": "E = 4.44 × 60 × 500 × 0.01 = 1,332 V입니다."
    },
    {
      "id": "machines-06",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "변압기 최대효율",
      "question": "철손 200 W, 전부하 동손 500 W인 단상 변압기의 최대효율이 되는 부하율 m은?",
      "choices": [
        "40.0%",
        "63.2%",
        "100%",
        "126.5%"
      ],
      "answer": 2,
      "explanation": "최대효율은 철손 = 동손일 때이므로 m = √(Pi/Pc) = √(200/500) ≈ 0.632 → 63.2%입니다."
    },
    {
      "id": "machines-07",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "변압기 효율",
      "question": "출력 50 kW, 철손 0.5 kW, 동손 1.0 kW인 변압기의 효율은 약?",
      "choices": [
        "96.2%",
        "97.1%",
        "98.0%",
        "99.0%"
      ],
      "answer": 2,
      "explanation": "η = 출력/(출력 + 철손 + 동손) × 100 = 50/(50+1.5) × 100 ≈ 97.1%입니다."
    },
    {
      "id": "machines-08",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "V결선",
      "question": "같은 용량의 단상 변압기 2대로 V결선한 3상 출력은, 같은 변압기 3대로 Δ결선한 경우의 약 몇 %인가?",
      "choices": [
        "50.0%",
        "57.7%",
        "66.7%",
        "86.6%"
      ],
      "answer": 2,
      "explanation": "V결선 출력 = √3·S(1대), Δ결선 출력 = 3·S(1대)이므로 √3/3 × 100 ≈ 57.7%입니다."
    },
    {
      "id": "machines-09",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "스코트 결선",
      "question": "단상 변압기 2대를 이용해 3상 전력을 2상 전력으로 변환하는 결선은?",
      "choices": [
        "V결선",
        "스코트 결선",
        "우드브리지 결선",
        "포크 결선"
      ],
      "answer": 2,
      "explanation": "스코트 결선은 T좌 변압기와 주 변압기(권수비 √3/2)로 3상 ↔ 2상 변환을 하는 결선입니다."
    },
    {
      "id": "machines-10",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "변압기 병렬운전",
      "question": "변압기 병렬운전의 조건으로 옳지 않은 것은?",
      "choices": [
        "극성이 같을 것",
        "권수비가 같을 것",
        "%임피던스가 같을 것",
        "정격용량과 손실이 서로 같을 것"
      ],
      "answer": 4,
      "explanation": "병렬운전 조건은 극성·권수비·%임피던스·위상(결선)이 같은 것이며, 용량이나 손실이 같을 필요는 없습니다."
    },
    {
      "id": "machines-11",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "단권변압기 자기용량",
      "question": "부하용량 100 kVA, 3,300/2,200 V인 단권변압기의 자기용량은?",
      "choices": [
        "33.3 kVA",
        "66.7 kVA",
        "100 kVA",
        "150 kVA"
      ],
      "answer": 1,
      "explanation": "자기용량 = 부하용량 × (VH − VL)/VH = 100 × (3,300 − 2,200)/3,300 ≈ 33.3 kVA입니다."
    },
    {
      "id": "machines-12",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "계기용 변류기",
      "question": "계기용 변류기(CT)의 2차 정격전류는 일반적으로?",
      "choices": [
        "5 A",
        "1 A",
        "10 A",
        "110 V"
      ],
      "answer": 1,
      "explanation": "CT 2차 정격전류는 5 A, PT 2차 정격전압은 110 V가 표준입니다. CT 2차측은 개방하면 안 됩니다."
    },
    {
      "id": "machines-13",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "부흐홀츠 계전기",
      "question": "변압기 내부 고장 시 발생하는 가스와 기름의 흐름으로 동작하는 보호계전기는?",
      "choices": [
        "부흐홀츠 계전기",
        "차동계전기",
        "비율차동계전기",
        "과전류계전기"
      ],
      "answer": 1,
      "explanation": "부흐홀츠 계전기는 변압기 내부 고장의 아크로 생기는 가스·유류(油流)를 검출해 경보·차단합니다."
    },
    {
      "id": "machines-14",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "동기기 권선계수",
      "question": "동기발전기의 유기기전력 E = 4.44 f·kw·N·Φ에서 kw에 해당하는 것은?",
      "choices": [
        "권선계수(단절권 계수 × 분포권 계수)",
        "파형률",
        "회전수 계수",
        "부하역률"
      ],
      "answer": 1,
      "explanation": "kw = kp·kd(단절권 계수 × 분포권 계수)로, 코일 간격과 분포에 의한 기전력 감소를 보정합니다."
    },
    {
      "id": "machines-15",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "동기기 단락비",
      "question": "단락비가 큰 동기발전기의 특성으로 옳은 것은?",
      "choices": [
        "동기임피던스가 작고 전압변동률이 작다",
        "동기임피던스가 크고 전압변동률이 크다",
        "공극이 작고 동기임피던스가 크다",
        "안정도가 나쁘고 공극이 작다"
      ],
      "answer": 1,
      "explanation": "단락비가 크면 동기리액턴스가 작고 전압변동률이 작으며 안정도가 좋습니다. 공극도 커집니다."
    },
    {
      "id": "machines-16",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "동기발전기 병렬운전",
      "question": "동기발전기 병렬운전의 조건으로 옳지 않은 것은?",
      "choices": [
        "기전력의 크기가 같을 것",
        "기전력의 위상이 같을 것",
        "기전력의 주파수가 같을 것",
        "발전기의 정격용량이 같을 것"
      ],
      "answer": 4,
      "explanation": "병렬운전 조건은 기전력 크기·위상·주파수·파형과 상회전 방향이 같은 것이며, 정격용량이 같을 필요는 없습니다."
    },
    {
      "id": "machines-17",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "유도전동기 회전수",
      "question": "4극, 60 Hz, 슬립 3%인 3상 유도전동기의 회전수는?",
      "choices": [
        "1,710 rpm",
        "1,782 rpm",
        "1,746 rpm",
        "1,800 rpm"
      ],
      "answer": 3,
      "explanation": "동기속도 Ns = 120f/p = 120×60/4 = 1,800 rpm, 회전수 N = (1−s)Ns = 0.97×1,800 = 1,746 rpm입니다."
    },
    {
      "id": "machines-18",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "유도전동기 최대토크",
      "question": "2차 저항 R2 = 0.2 Ω, 정지 시 2차 리액턴스 X2 = 0.4 Ω인 유도전동기에서 최대토크가 발생하는 슬립은?",
      "choices": [
        "20%",
        "40%",
        "50%",
        "100%"
      ],
      "answer": 3,
      "explanation": "최대토크는 s = R2/X2에서 발생하므로 s = 0.2/0.4 = 0.5(50%)입니다."
    },
    {
      "id": "machines-19",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "Y-Δ 기동",
      "question": "3상 유도전동기를 Y-Δ 기동할 때, 기동전류는 Δ직입 기동에 비해 약?",
      "choices": [
        "1/2",
        "1/√3",
        "1/3",
        "1/9"
      ],
      "answer": 3,
      "explanation": "Y결선 기동 시 상전압이 1/√3로 줄어 기동전류·기동토크 모두 Δ직입의 1/3이 됩니다."
    },
    {
      "id": "machines-20",
      "subject": "machines",
      "subjectName": "전기기기",
      "tag": "단상 유도전동기",
      "question": "단상 유도전동기에서 기동권선에 콘덴서를 직렬로 연결해 기동토크와 역률을 개선한 형식은?",
      "choices": [
        "분상 기동형",
        "반발 기동형",
        "셰이딩 코일형",
        "콘덴서 기동형"
      ],
      "answer": 4,
      "explanation": "콘덴서 기동형은 기동권선에 콘덴서를 넣어 전류 위상을 앞세워 2상 회전자계를 만들어 큰 기동토크를 얻습니다."
    },
    {
      "id": "kec-01",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "전압의 종별",
      "question": "현행 KEC(한국전기설비규정)에서 '저압'의 범위로 옳은 것은?",
      "choices": [
        "교류 600 V 이하, 직류 750 V 이하",
        "교류 1 kV 이하, 직류 1.5 kV 이하",
        "교류 1 kV 이하, 직류 1 kV 이하",
        "교류 7 kV 이하, 직류 7 kV 이하"
      ],
      "answer": 2,
      "explanation": "KEC 111.1: 저압은 교류 1 kV 이하·직류 1.5 kV 이하, 고압은 교류 1 kV 초과 7 kV 이하, 특고압은 7 kV 초과입니다."
    },
    {
      "id": "kec-02",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "전선 식별색",
      "question": "3상 4선식에서 L3상 전선의 식별색은? (KEC 121.2)",
      "choices": [
        "갈색",
        "흑색",
        "회색",
        "청색"
      ],
      "answer": 3,
      "explanation": "L1 갈색, L2 흑색, L3 회색, N 청색, PE 녹색-노란색입니다."
    },
    {
      "id": "kec-03",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "접지극 매설",
      "question": "접지극은 지표면 아래 최소 몇 m 이상의 깊이에 매설해야 하는가?",
      "choices": [
        "0.3 m",
        "0.6 m",
        "0.75 m",
        "1.0 m"
      ],
      "answer": 3,
      "explanation": "KEC 142.2: 접지극은 지표면 아래 0.75 m 이상의 깊이에 매설합니다."
    },
    {
      "id": "kec-04",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "접지도체 단면적",
      "question": "고압 이상 전로의 접지도체로 사용하는 구리의 최소 단면적은?",
      "choices": [
        "2.5 mm²",
        "6 mm²",
        "16 mm²",
        "50 mm²"
      ],
      "answer": 3,
      "explanation": "KEC 142.3.1: 접지도체 최소 단면적은 구리 저압 6 mm²·고압 이상 16 mm², 철 50 mm²이며 알루미늄은 사용할 수 없습니다."
    },
    {
      "id": "kec-05",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "보호도체 최소 단면적",
      "question": "상 도체의 단면적 S = 25 mm²일 때 보호도체(PE)의 최소 단면적은?",
      "choices": [
        "12.5 mm²",
        "16 mm²",
        "25 mm²",
        "4 mm²"
      ],
      "answer": 2,
      "explanation": "KEC 142.3.2: S ≤ 16이면 S, 16 < S ≤ 35이면 16 mm², S > 35이면 S/2입니다. 따라서 16 mm²입니다."
    },
    {
      "id": "kec-06",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "누전차단기 감도전류",
      "question": "욕실·화장실 등 물기 있는 장소의 콘센트에 설치하는 누전차단기의 정격감도전류 기준은?",
      "choices": [
        "15 mA 이하",
        "30 mA 이하",
        "100 mA 이하",
        "300 mA 이하"
      ],
      "answer": 1,
      "explanation": "인체감전보호용은 30 mA 이하·0.03 s 이내, 욕실 등 물기 있는 장소 콘센트는 15 mA 이하·0.03 s 이내입니다."
    },
    {
      "id": "kec-07",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "저압 절연저항",
      "question": "사용전압 500 V를 초과하는 저압 전로의 절연저항 측정 시험전압과 최소 절연저항은?",
      "choices": [
        "DC 250 V · 0.5 MΩ",
        "DC 500 V · 1.0 MΩ",
        "DC 1,000 V · 1.0 MΩ",
        "DC 1,000 V · 0.1 MΩ"
      ],
      "answer": 3,
      "explanation": "저압 전로(500 V 초과)는 DC 1,000 V로 측정해 1.0 MΩ 이상이어야 합니다. SELV·PELV는 DC 250 V·0.5 MΩ입니다."
    },
    {
      "id": "kec-08",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "절연내력 시험",
      "question": "최대사용전압이 7 kV 이하인 고압·특고압 전로의 절연내력 시험전압은 최대사용전압의 몇 배인가?",
      "choices": [
        "1.1배",
        "1.25배",
        "1.5배",
        "2배"
      ],
      "answer": 3,
      "explanation": "KEC 132 표 132-1: 7 kV 이하 전로는 최대사용전압의 1.5배(500 V 미만이면 500 V)로 10분간 시험합니다."
    },
    {
      "id": "kec-09",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "합성수지관 공사",
      "question": "합성수지관 공사에서 전선관의 지지점 간 최대 거리는?",
      "choices": [
        "1 m 이하",
        "1.5 m 이하",
        "2 m 이하",
        "4 m 이하"
      ],
      "answer": 2,
      "explanation": "KEC 232.11: 합성수지관은 지지점 간 거리를 1.5 m 이하로 시설합니다."
    },
    {
      "id": "kec-10",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "금속관 접지 생략",
      "question": "금속관 공사에서 접지를 생략할 수 있는 조건으로 옳은 것은?",
      "choices": [
        "사용전압 400 V 미만, 길이 4 m 이하, 건조한 곳",
        "사용전압 400 V 이하, 길이 2 m 이하, 건조한 곳",
        "사용전압 220 V 미만, 길이 4 m 이하, 습한 곳",
        "사용전압 400 V 미만, 길이 4 m 이하, 습한 곳"
      ],
      "answer": 1,
      "explanation": "KEC 232.12: 사용전압 400 V 미만이고 길이 4 m 이하인 금속관을 건조한 곳에 시설하는 경우 접지를 생략할 수 있습니다."
    },
    {
      "id": "kec-11",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "금속덕트 점유율",
      "question": "금속덕트에 전력선을 시설할 때 전선의 피복을 포함한 단면적 합계는 덕트 내부 단면적의 최대 몇 % 이하인가?",
      "choices": [
        "20%",
        "30%",
        "40%",
        "50%"
      ],
      "answer": 1,
      "explanation": "KEC 232.31: 금속덕트 내 전선 단면적 합계는 내부 단면적의 20% 이하(제어회로 등만 50% 이하)입니다."
    },
    {
      "id": "kec-12",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "케이블 트레이",
      "question": "케이블 트레이를 여러 층으로 시설할 때 트레이 상호 간의 수직거리 기준은?",
      "choices": [
        "100 mm 이상",
        "150 mm 이상",
        "200 mm 이상",
        "300 mm 이상"
      ],
      "answer": 4,
      "explanation": "KEC 232.41: 케이블 트레이 상호 간 수직거리는 300 mm 이상으로 하며, 벽면과는 20 mm 이상 띄웁니다."
    },
    {
      "id": "kec-13",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "가공전선 도로 횡단",
      "question": "저압 가공전선이 도로를 횡단할 때 노면상 최소 높이는?",
      "choices": [
        "5 m",
        "5.5 m",
        "6.5 m",
        "6 m"
      ],
      "answer": 4,
      "explanation": "KEC 222.7: 도로 횡단 시 노면상 6 m 이상(일반 5 m, 철도·궤도 6.5 m)입니다."
    },
    {
      "id": "kec-14",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "가공전선 철도 횡단",
      "question": "가공전선이 철도 또는 궤도를 횡단할 때 레일면상 최소 높이는?",
      "choices": [
        "5 m",
        "6 m",
        "8 m",
        "6.5 m"
      ],
      "answer": 4,
      "explanation": "KEC 222.7·332.5: 철도·궤도 횡단 시 레일면상 6.5 m 이상입니다."
    },
    {
      "id": "kec-15",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "건조물 접근 이격",
      "question": "저압 가공전선과 건조물의 상부 조영재 사이의 최소 이격거리는? (접촉 우려가 없는 경우)",
      "choices": [
        "1.2 m",
        "1.5 m",
        "3 m",
        "2 m"
      ],
      "answer": 4,
      "explanation": "KEC 332.11: 상부 조영재 위쪽 2 m 이상(고압 절연전선·케이블 등 1 m), 옆·아래쪽 1.2 m(접촉 우려 없으면 0.8 m)입니다."
    },
    {
      "id": "kec-16",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "지중 직접매설",
      "question": "차량 그 밖의 중량물 압력을 받을 우려가 있는 장소에서 지중전선로를 직접매설식으로 시설할 때 매설 깊이는 최소?",
      "choices": [
        "0.6 m",
        "0.75 m",
        "1.2 m",
        "1.0 m"
      ],
      "answer": 4,
      "explanation": "KEC 334.1: 직접매설식은 중량물 압력 우려 장소 1.0 m 이상, 기타 장소 0.6 m 이상입니다."
    },
    {
      "id": "kec-17",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "피뢰 접지저항",
      "question": "피뢰시스템의 접지저항이 기준 이하이면 접지극의 최소 길이를 줄일 수 있다. 이 기준 접지저항은?",
      "choices": [
        "5 Ω 이하",
        "10 Ω 이하",
        "20 Ω 이하",
        "100 Ω 이하"
      ],
      "answer": 2,
      "explanation": "KEC 142.6: 피뢰시스템 접지저항이 10 Ω 이하이면 접지극 최소 길이 이하로 할 수 있습니다. (A형 접지극은 최소 2개)"
    },
    {
      "id": "kec-18",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "통합접지·SPD",
      "question": "통합접지방식을 채용한 건축물에 반드시 설치해야 하는 것은?",
      "choices": [
        "누전차단기",
        "서지보호장치(SPD)",
        "피뢰기",
        "과전압계전기"
      ],
      "answer": 2,
      "explanation": "KEC 153.1.4: 통합접지를 하는 경우 서지보호장치(SPD)를 설치해야 합니다."
    },
    {
      "id": "kec-19",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "아크차단기",
      "question": "아크차단기(AFCI)는 화재 위험이 높은 분기회로에 우선 설치하도록 권장한다. 그 기준 전류는?",
      "choices": [
        "20 A 이하",
        "15 A 이하",
        "30 A 이하",
        "50 A 이하"
      ],
      "answer": 1,
      "explanation": "KEC 214.2: 아크차단기는 KS C IEC 62606 적합품으로 20 A 이하 분기회로에 설치를 권장합니다."
    },
    {
      "id": "kec-20",
      "subject": "kec",
      "subjectName": "KEC (설비기준)",
      "tag": "IP 보호등급",
      "question": "IP67에서 두 번째 숫자 '7'이 의미하는 것은?",
      "choices": [
        "1 m 깊이의 물에 30분간 침수되어도 보호",
        "먼지가 들어가지 않는 내진 구조",
        "강력한 물줄기에도 보호",
        "물속에 연속 침수되어도 보호"
      ],
      "answer": 1,
      "explanation": "IP 첫째 자리 6은 방진(먼지 유입 없음), 둘째 자리 7은 1 m 깊이 물에 30분 침수 보호입니다. (8은 연속 침수)"
    }
  ],
  "distribution": {
    "circuit": {
      "1": 5,
      "2": 5,
      "3": 5,
      "4": 5
    },
    "control": {
      "1": 5,
      "2": 5,
      "3": 5,
      "4": 5
    },
    "electromagnetics": {
      "1": 5,
      "2": 5,
      "3": 5,
      "4": 5
    },
    "power": {
      "1": 5,
      "2": 5,
      "3": 5,
      "4": 5
    },
    "machines": {
      "1": 5,
      "2": 5,
      "3": 5,
      "4": 5
    },
    "kec": {
      "1": 5,
      "2": 5,
      "3": 5,
      "4": 5
    }
  },
  "calc_checks": [
    {
      "id": "circuit-01",
      "formula": "I = 24 / (12·6/(12+6))",
      "expect": [
        6
      ],
      "correct_choice": "6 A",
      "ok": true,
      "detail": "expect 6 ±0.050 in [6.0] → OK"
    },
    {
      "id": "circuit-02",
      "formula": "Ix = 8 − 3 − 2",
      "expect": [
        3
      ],
      "correct_choice": "3 A",
      "ok": true,
      "detail": "expect 3 ±0.050 in [3.0] → OK"
    },
    {
      "id": "circuit-03",
      "formula": "R3 = R1·R4/R2 = 6×8/4",
      "expect": [
        12
      ],
      "correct_choice": "12 Ω",
      "ok": true,
      "detail": "expect 12 ±0.060 in [12.0] → OK"
    },
    {
      "id": "circuit-04",
      "formula": "R_Y = 9/3",
      "expect": [
        3
      ],
      "correct_choice": "3 Ω",
      "ok": true,
      "detail": "expect 3 ±0.050 in [3.0] → OK"
    },
    {
      "id": "circuit-05",
      "formula": "Vth = 36×12/16, Rth = 4∥12",
      "expect": [
        27,
        3
      ],
      "correct_choice": "27 V, 3 Ω",
      "ok": true,
      "detail": "expect 27 ±0.135 in [27.0, 3.0] → OK; expect 3 ±0.050 in [27.0, 3.0] → OK"
    },
    {
      "id": "circuit-06",
      "formula": "Pmax = 30²/(4×5)",
      "expect": [
        45
      ],
      "correct_choice": "45 W",
      "ok": true,
      "detail": "expect 45 ±0.225 in [45.0] → OK"
    },
    {
      "id": "circuit-07",
      "formula": "Vth = IN·RN = 12×5",
      "expect": [
        60
      ],
      "correct_choice": "60 V",
      "ok": true,
      "detail": "expect 60 ±0.300 in [60.0] → OK"
    },
    {
      "id": "circuit-08",
      "formula": "V = 141.4/√2",
      "expect": [
        100
      ],
      "correct_choice": "100 V",
      "ok": true,
      "detail": "expect 100 ±0.500 in [100.0] → OK"
    },
    {
      "id": "circuit-10",
      "formula": "|Z| = √(6² + (14−6)²)",
      "expect": [
        10
      ],
      "correct_choice": "10 Ω",
      "ok": true,
      "detail": "expect 10 ±0.050 in [10.0] → OK"
    },
    {
      "id": "circuit-11",
      "formula": "S = 60/0.8",
      "expect": [
        75
      ],
      "correct_choice": "75 kVA",
      "ok": true,
      "detail": "expect 75 ±0.375 in [75.0] → OK"
    },
    {
      "id": "circuit-12",
      "formula": "Q = 200×(0.75 − tan(cos⁻¹0.95))",
      "expect": [
        84.3
      ],
      "correct_choice": "84.3 kvar",
      "ok": true,
      "detail": "expect 84.3 ±0.421 in [84.3] → OK"
    },
    {
      "id": "circuit-13",
      "formula": "f0 = 1/(2π√(LC))",
      "expect": [
        795.8
      ],
      "correct_choice": "796 Hz",
      "ok": true,
      "detail": "expect 795.8 ±3.979 in [796.0] → OK"
    },
    {
      "id": "circuit-14",
      "formula": "Q = (1/√(LC))·L/R",
      "expect": [
        20
      ],
      "correct_choice": "20",
      "ok": true,
      "detail": "expect 20 ±0.100 in [20.0] → OK"
    },
    {
      "id": "circuit-15",
      "formula": "IL = √3×20",
      "expect": [
        34.6
      ],
      "correct_choice": "34.6 A",
      "ok": true,
      "detail": "expect 34.6 ±0.173 in [34.6] → OK"
    },
    {
      "id": "circuit-16",
      "formula": "P = √3×380×10×0.85",
      "expect": [
        5.59
      ],
      "correct_choice": "5.59 kW",
      "ok": true,
      "detail": "expect 5.59 ±0.050 in [5.59] → OK"
    },
    {
      "id": "circuit-17",
      "formula": "τ = L/R = 3/5",
      "expect": [
        0.6
      ],
      "correct_choice": "0.6 s",
      "ok": true,
      "detail": "expect 0.6 ±0.050 in [0.6] → OK"
    },
    {
      "id": "circuit-18",
      "formula": "lim s→0 s·100/[s(s+10)] = 100/10",
      "expect": [
        10
      ],
      "correct_choice": "10",
      "ok": true,
      "detail": "expect 10 ±0.050 in [10.0] → OK"
    },
    {
      "id": "circuit-20",
      "formula": "Z0 = √(1.6×10^-3 / 1×10^-8)",
      "expect": [
        400
      ],
      "correct_choice": "400 Ω",
      "ok": true,
      "detail": "expect 400 ±2.000 in [400.0] → OK"
    },
    {
      "id": "control-02",
      "formula": "T = 20/(1 − (−0.8))",
      "expect": [
        11.11
      ],
      "correct_choice": "11.11",
      "ok": true,
      "detail": "expect 11.11 ±0.056 in [11.11] → OK"
    },
    {
      "id": "control-03",
      "formula": "ζ = 6/(2×5)",
      "expect": [
        0.6
      ],
      "correct_choice": "0.6",
      "ok": true,
      "detail": "expect 0.6 ±0.050 in [0.6] → OK"
    },
    {
      "id": "control-04",
      "formula": "Mp = exp(−π·0.5/√0.75)×100",
      "expect": [
        16.3
      ],
      "correct_choice": "16.3%",
      "ok": true,
      "detail": "expect 16.3 ±0.082 in [16.3] → OK"
    },
    {
      "id": "control-05",
      "formula": "ts = 4/(ζωn) = 4/4",
      "expect": [
        1.0
      ],
      "correct_choice": "1.0 s",
      "ok": true,
      "detail": "expect 1.0 ±0.050 in [1.0] → OK"
    },
    {
      "id": "control-06",
      "formula": "ess = 1/(50/5)",
      "expect": [
        0.1
      ],
      "correct_choice": "0.1",
      "ok": true,
      "detail": "expect 0.1 ±0.050 in [0.1] → OK"
    },
    {
      "id": "control-08",
      "formula": "σa = ((0−1−4)−(−2))/(3−1)",
      "expect": [
        1.5
      ],
      "correct_choice": "−1.5",
      "ok": true,
      "detail": "str('−1.5')=OK; expect 1.5 ±0.050 in [1.5] → OK"
    },
    {
      "id": "control-09",
      "formula": "PM = 180 − 135",
      "expect": [
        45
      ],
      "correct_choice": "45°",
      "ok": true,
      "detail": "expect 45 ±0.225 in [45.0] → OK"
    },
    {
      "id": "control-13",
      "formula": "|G| = 1/√(1+1²)",
      "expect": [
        0.707
      ],
      "correct_choice": "0.707",
      "ok": true,
      "detail": "expect 0.707 ±0.050 in [0.707] → OK"
    },
    {
      "id": "electromagnetics-02",
      "formula": "F = 9e9×2e-6×3e-6/0.1²",
      "expect": [
        5.4
      ],
      "correct_choice": "5.4 N",
      "ok": true,
      "detail": "expect 5.4 ±0.050 in [5.4] → OK"
    },
    {
      "id": "electromagnetics-03",
      "formula": "E = 9e9×4e-6/2² = 9000 V/m",
      "expect": [
        9
      ],
      "correct_choice": "9 kV/m",
      "ok": true,
      "detail": "str('9 kV/m')=OK; expect 9 ±0.050 in [9.0] → OK"
    },
    {
      "id": "electromagnetics-04",
      "formula": "E = σ/(2ε0) = 112943 V/m",
      "expect": [
        113
      ],
      "correct_choice": "113 kV/m",
      "ok": true,
      "detail": "str('113 kV/m')=OK; expect 113 ±0.565 in [113.0] → OK"
    },
    {
      "id": "electromagnetics-05",
      "formula": "V = 9e9×2e-6/3 = 6000 V",
      "expect": [
        6
      ],
      "correct_choice": "6 kV",
      "ok": true,
      "detail": "str('6 kV')=OK; expect 6 ±0.050 in [6.0] → OK"
    },
    {
      "id": "electromagnetics-07",
      "formula": "C = ε0·εr·S/d",
      "expect": [
        177
      ],
      "correct_choice": "177 pF",
      "ok": true,
      "detail": "expect 177 ±0.885 in [177.0] → OK"
    },
    {
      "id": "electromagnetics-08",
      "formula": "C = 2πε0/ln(e)",
      "expect": [
        55.6
      ],
      "correct_choice": "55.6 pF/m",
      "ok": true,
      "detail": "expect 55.6 ±0.278 in [55.6] → OK"
    },
    {
      "id": "electromagnetics-09",
      "formula": "C = 4πε0·ab/(b−a)",
      "expect": [
        22.25
      ],
      "correct_choice": "22.2 pF",
      "ok": true,
      "detail": "expect 22.25 ±0.111 in [22.2] → OK"
    },
    {
      "id": "electromagnetics-12",
      "formula": "H = 10/(2π×0.2)",
      "expect": [
        7.96
      ],
      "correct_choice": "7.96 A/m",
      "ok": true,
      "detail": "expect 7.96 ±0.050 in [7.96] → OK"
    },
    {
      "id": "electromagnetics-13",
      "formula": "H = 100×2/(2×0.1)",
      "expect": [
        1000
      ],
      "correct_choice": "1,000 A/m",
      "ok": true,
      "detail": "expect 1000 ±5.000 in [1000.0] → OK"
    },
    {
      "id": "electromagnetics-14",
      "formula": "B = 4π×10^-7×2000×5",
      "expect": [
        12.57
      ],
      "correct_choice": "12.6 mT",
      "ok": true,
      "detail": "expect 12.57 ±0.063 in [12.6] → OK"
    },
    {
      "id": "electromagnetics-15",
      "formula": "F/l = μ0·100·100/(2π·1)",
      "expect": "2×10^-3",
      "correct_choice": "2×10^-3 N/m (흡인력)",
      "ok": true,
      "detail": "str('2×10^-3')=OK"
    },
    {
      "id": "electromagnetics-18",
      "formula": "L = μ0N²S/l ≈ 1.005 mH",
      "expect": [
        1.0
      ],
      "correct_choice": "1.0 mH",
      "ok": true,
      "detail": "expect 1.0 ±0.050 in [1.0] → OK"
    },
    {
      "id": "power-05",
      "formula": "(66−63)/63×100",
      "expect": [
        4.76
      ],
      "correct_choice": "4.76%",
      "ok": true,
      "detail": "expect 4.76 ±0.050 in [4.76] → OK"
    },
    {
      "id": "power-06",
      "formula": "ΔV = √3·100·10·(0.16+0.24)",
      "expect": [
        692.8
      ],
      "correct_choice": "693 V",
      "ok": true,
      "detail": "expect 692.8 ±3.464 in [693.0] → OK"
    },
    {
      "id": "power-07",
      "formula": "P = (1e5)²/100×0.5",
      "expect": [
        50
      ],
      "correct_choice": "50 MW",
      "ok": true,
      "detail": "expect 50 ±0.250 in [50.0] → OK"
    },
    {
      "id": "power-12",
      "formula": "Is = 1500e3/(√3·3300)×100/6 / 1000 [kA]",
      "expect": [
        4.374
      ],
      "correct_choice": "4.37 kA",
      "ok": true,
      "detail": "expect 4.374 ±0.050 in [4.37] → OK"
    },
    {
      "id": "power-13",
      "formula": "Ps = 3000×100/4 [kVA] = 75 MVA",
      "expect": [
        75
      ],
      "correct_choice": "75 MVA",
      "ok": true,
      "detail": "expect 75 ±0.375 in [75.0] → OK"
    },
    {
      "id": "power-15",
      "formula": "(48000/24)/2500×100",
      "expect": [
        80
      ],
      "correct_choice": "80%",
      "ok": true,
      "detail": "expect 80 ±0.400 in [80.0] → OK"
    },
    {
      "id": "power-17",
      "formula": "l = 1.6e8×10e-6/2",
      "expect": [
        800
      ],
      "correct_choice": "800 m",
      "ok": true,
      "detail": "expect 800 ±4.000 in [800.0] → OK"
    },
    {
      "id": "power-19",
      "formula": "P = 9.8×50×40×0.85 [kW] = 16.66 MW",
      "expect": [
        16.66
      ],
      "correct_choice": "16.66 MW",
      "ok": true,
      "detail": "expect 16.66 ±0.083 in [16.66] → OK"
    },
    {
      "id": "machines-03",
      "formula": "E = 220 − 50×0.2",
      "expect": [
        210
      ],
      "correct_choice": "210 V",
      "ok": true,
      "detail": "expect 210 ±1.050 in [210.0] → OK"
    },
    {
      "id": "machines-05",
      "formula": "E = 4.44×60×500×0.01",
      "expect": [
        1332
      ],
      "correct_choice": "1,332 V",
      "ok": true,
      "detail": "expect 1332 ±6.660 in [1332.0] → OK"
    },
    {
      "id": "machines-06",
      "formula": "m = √(200/500)×100",
      "expect": [
        63.25
      ],
      "correct_choice": "63.2%",
      "ok": true,
      "detail": "expect 63.25 ±0.316 in [63.2] → OK"
    },
    {
      "id": "machines-07",
      "formula": "50/(50+0.5+1.0)×100",
      "expect": [
        97.09
      ],
      "correct_choice": "97.1%",
      "ok": true,
      "detail": "expect 97.09 ±0.485 in [97.1] → OK"
    },
    {
      "id": "machines-08",
      "formula": "√3/3×100",
      "expect": [
        57.735
      ],
      "correct_choice": "57.7%",
      "ok": true,
      "detail": "expect 57.735 ±0.289 in [57.7] → OK"
    },
    {
      "id": "machines-11",
      "formula": "100×(3300−2200)/3300",
      "expect": [
        33.33
      ],
      "correct_choice": "33.3 kVA",
      "ok": true,
      "detail": "expect 33.33 ±0.167 in [33.3] → OK"
    },
    {
      "id": "machines-17",
      "formula": "N = (1−0.03)×120×60/4",
      "expect": [
        1746
      ],
      "correct_choice": "1,746 rpm",
      "ok": true,
      "detail": "expect 1746 ±8.730 in [1746.0] → OK"
    },
    {
      "id": "machines-18",
      "formula": "s = 0.2/0.4×100",
      "expect": [
        50
      ],
      "correct_choice": "50%",
      "ok": true,
      "detail": "expect 50 ±0.250 in [50.0] → OK"
    }
  ],
  "calc_fail": 0,
  "balance_swaps": [
    {
      "id": "circuit-16",
      "old": 2,
      "new": 1,
      "correct": "5.59 kW"
    },
    {
      "id": "circuit-17",
      "old": 2,
      "new": 1,
      "correct": "0.6 s"
    },
    {
      "id": "circuit-18",
      "old": 2,
      "new": 1,
      "correct": "10"
    },
    {
      "id": "circuit-20",
      "old": 2,
      "new": 4,
      "correct": "400 Ω"
    },
    {
      "id": "circuit-14",
      "old": 3,
      "new": 4,
      "correct": "20"
    },
    {
      "id": "control-17",
      "old": 1,
      "new": 3,
      "correct": "진폭이 줄지 않는 지속 진동을 한다"
    },
    {
      "id": "control-18",
      "old": 1,
      "new": 3,
      "correct": "특성방정식의 모든 근의 실수부가 음수이다"
    },
    {
      "id": "control-20",
      "old": 1,
      "new": 3,
      "correct": "0"
    },
    {
      "id": "control-10",
      "old": 2,
      "new": 4,
      "correct": "1"
    },
    {
      "id": "control-11",
      "old": 2,
      "new": 4,
      "correct": "적분(I) 요소"
    },
    {
      "id": "control-12",
      "old": 2,
      "new": 4,
      "correct": "진상보상"
    },
    {
      "id": "control-13",
      "old": 2,
      "new": 4,
      "correct": "0.707"
    },
    {
      "id": "control-15",
      "old": 2,
      "new": 4,
      "correct": "z/(z−2)"
    },
    {
      "id": "electromagnetics-09",
      "old": 2,
      "new": 1,
      "correct": "22.2 pF"
    },
    {
      "id": "electromagnetics-10",
      "old": 2,
      "new": 1,
      "correct": "연속(변하지 않음)"
    },
    {
      "id": "electromagnetics-11",
      "old": 2,
      "new": 4,
      "correct": "평면 아래 d에 −Q"
    },
    {
      "id": "electromagnetics-12",
      "old": 2,
      "new": 4,
      "correct": "7.96 A/m"
    },
    {
      "id": "electromagnetics-14",
      "old": 2,
      "new": 4,
      "correct": "12.6 mT"
    },
    {
      "id": "electromagnetics-16",
      "old": 2,
      "new": 4,
      "correct": "잔류자속밀도"
    },
    {
      "id": "electromagnetics-18",
      "old": 2,
      "new": 4,
      "correct": "1.0 mH"
    },
    {
      "id": "power-17",
      "old": 2,
      "new": 1,
      "correct": "800 m"
    },
    {
      "id": "power-18",
      "old": 2,
      "new": 1,
      "correct": "표피효과가 커서 도체 단면적을 크게 해야 한다"
    },
    {
      "id": "power-19",
      "old": 2,
      "new": 1,
      "correct": "16.66 MW"
    },
    {
      "id": "power-20",
      "old": 2,
      "new": 4,
      "correct": "리액터처럼 무효전력을 흡수한다"
    },
    {
      "id": "machines-12",
      "old": 2,
      "new": 1,
      "correct": "5 A"
    },
    {
      "id": "machines-13",
      "old": 2,
      "new": 1,
      "correct": "부흐홀츠 계전기"
    },
    {
      "id": "machines-17",
      "old": 2,
      "new": 3,
      "correct": "1,746 rpm"
    },
    {
      "id": "machines-19",
      "old": 2,
      "new": 3,
      "correct": "1/3"
    },
    {
      "id": "machines-20",
      "old": 2,
      "new": 4,
      "correct": "콘덴서 기동형"
    },
    {
      "id": "kec-19",
      "old": 2,
      "new": 1,
      "correct": "20 A 이하"
    },
    {
      "id": "kec-20",
      "old": 2,
      "new": 1,
      "correct": "1 m 깊이의 물에 30분간 침수되어도 보호"
    },
    {
      "id": "kec-13",
      "old": 3,
      "new": 4,
      "correct": "6 m"
    },
    {
      "id": "kec-14",
      "old": 3,
      "new": 4,
      "correct": "6.5 m"
    },
    {
      "id": "kec-15",
      "old": 3,
      "new": 4,
      "correct": "2 m"
    },
    {
      "id": "kec-16",
      "old": 3,
      "new": 4,
      "correct": "1.0 m"
    }
  ],
  "errors": [],
  "pii_hits": []
};
