# 전기노트 1분 — 전기기사 필기 암기정리 웹사이트

전기기사 필기 **회로이론 Day 1~10**을 3줄 암기 카드 · 단골 함정 · 공식·비교 표 · O/X 확인 문제 20문항으로 정리한 **무료 정적 학습 사이트**입니다.
서버·빌드도구·외부 CDN 없이 순수 HTML/CSS/JS 파일만으로 동작하며, GitHub Pages 또는 Cloudflare Pages에 그대로 올려 무료로 운영할 수 있습니다.

- 브랜드: **전기노트 1분**
- 개인정보(이름·이메일·연락처·주소 등) 일체 없음
- 로그인 없음 · 분석/추적 스크립트 없음 · 광고 스크립트 없음(자리만 준비)
- 학습 기록은 브라우저 `localStorage`에만 저장(서버 전송 없음)

---

## 1. 폴더 구성

| 파일 | 설명 |
| --- | --- |
| `index.html` | 메인 페이지. CSS·JS·데이터 분리형 정식 버전. 본문이 미리 렌더링(SSR 스냅샷)되어 있어 JS 없이도 내용이 보이고 검색엔진에 바로 노출됩니다. |
| `styles.css` | 디자인(모바일 최우선, 밝은 학습 노트 스타일). 광고 자리(`.ad-slot`) 스타일 포함. |
| `data.js` | **모든 학습 콘텐츠**(과목 목록 + 회로이론 Day 1~10: 3줄 카드·함정·표·O/X 2문항). 새 Day는 이 파일만 고치면 반영됩니다. |
| `app.js` | 과목 탭 · Day 바로가기 · O/X 즉시 채점/해설 · 전체 랜덤 O/X 퀴즈 · 학습 기록 렌더링. |
| `preview-single.html` | **미리보기용 단일 파일**(CSS·데이터·JS 인라인). 폰이나 PC에서 파일 하나만 열어 바로 확인할 때 사용. 배포에는 쓰지 마세요. |
| `sitemap.xml` | 검색엔진 사이트맵(도메인 플레이스홀더 포함). |
| `robots.txt` | 수집 허용 + 사이트맵 경로. |
| `og-image.png` | Open Graph / Twitter 공유 카드 이미지(1200×630). |
| `README.md` | 이 문서. |

---

## 2. 로컬에서 미리보기

1. `preview-single.html`을 폰(또는 PC)에서 바로 열면 사이트 전체가 그대로 보입니다. (인터넷 없이도 동작)
2. 파일을 나눈 정식 버전을 확인하려면 `index.html`을 열거나, 폴더에서 간단히 로컬 서버를 띄웁니다.

   ```bash
   # 이 폴더에서 실행
   python3 -m http.server 8000
   # 브라우저에서 http://localhost:8000 접속
   ```

3. 광고 자리 미리보기: 주소 뒤에 `?ads=1`을 붙이면 상단·중간·하단 자리 표시 상자가 보입니다. (기본은 `off`로 완전히 숨김)

---

## 3. 무료 배포 — 3단계

### 방법 A. GitHub Pages

1. **저장소에 올리기** — GitHub에서 새 저장소(예: `electrician-notes`, Public)를 만들고 이 폴더의 파일 전체를 업로드(또는 `git push`)합니다.
2. **Pages 켜기** — 저장소 → **Settings → Pages → Build and deployment**에서 Source를 `Deploy from a branch`, Branch를 `main` / `/ (root)`로 선택하고 **Save**.
3. **확인** — 1~2분 뒤 `https://<내아이디>.github.io/electrician-notes/` 주소로 열립니다. 저장소 이름을 `<내아이디>.github.io`로 만들면 루트 주소가 됩니다.

### 방법 B. Cloudflare Pages

1. **Pages 프로젝트 만들기** — Cloudflare 대시보드 → **Workers & Pages → Create → Pages → Connect to Git**(GitHub 저장소 연결) 또는 **Direct Upload**(폴더 통째로 업로드)을 선택합니다.
2. **빌드 설정 비우기** — Framework preset은 `None`, Build command는 비워 두고, Build output directory는 파일이 있는 폴더(루트면 `/` 또는 `.`)로 지정합니다. 정적 파일이라 빌드는 필요 없습니다.
3. **배포 확인** — **Save and Deploy** → `https://<프로젝트명>.pages.dev` 주소로 열립니다. (커스텀 도메인은 Pages → Custom domains에서 연결)

### 배포 주소

현재 사이트는 **GitHub Pages**(저장소 `azszxz1-code/electric-note`, `main` 브랜치 루트)로 배포되어 있습니다.

- 배포 주소: `https://azszxz1-code.github.io/electric-note/`
- `index.html`의 `<link rel="canonical">`, `og:url`, `og:image`, `twitter:image`, JSON-LD `url` / `sitemap.xml`의 `<loc>` / `robots.txt`의 `Sitemap:` 모두 위 주소로 설정해 두었습니다.
- 다른 도메인으로 옮길 때는 위 값들을 새 주소로 일괄 변경하면 됩니다.

Google Search Console(또는 네이버 서치어드바이저)에 사이트를 등록하고 `sitemap.xml`을 제출하면 검색 노출에 도움이 됩니다.

---

## 4. Google AdSense 자리 활성화 (승인 후)

광고 자리 3곳(상단 `.ad-top`, 중간 `.ad-middle`, 하단 `.ad-bottom`)이 HTML 주석과 CSS로 **비활성 placeholder**로만 준비되어 있습니다. 실제 AdSense 스크립트·광고 코드는 하나도 들어 있지 않습니다.

1. 승인 전에는 지금 상태 그대로 두세요. (`<body data-ads="off">` → 광고 자리 완전히 숨김, 레이아웃 영향 없음)
2. 승인 후 `index.html`의 `<body data-ads="off">`를 `<body data-ads="on">`으로 바꿉니다. → 자리 표시 상자(점선 박스)가 나타나며 레이아웃 높이가 확보됩니다.
3. AdSense에서 받은 코드를 각 `<aside class="ad-slot ...">` 안의 주석을 지우고 그 자리에 붙여넣습니다. AdSense 로더 스크립트는 `</head>` 직전에 한 번 넣습니다.

```html
<!-- 예: 상단 광고 자리에 넣을 코드 -->
<aside class="ad-slot ad-top" data-ad-position="top" aria-label="광고 영역">
  <!-- AdSense 코드 붙여넣기 (data-ad-client / data-ad-slot 값은 AdSense에서 받은 값으로) -->
</aside>
```

> 광고 자리가 비어 있는 동안에도 `data-ads="on"`이면 빈 점선 박스가 보입니다. 광고가 송출되기 시작하면 실제 광고로 채워집니다. `?ads=1`로 미리 확인할 수 있습니다.

---

## 5. 콘텐츠 추가 — Day·과목 늘리기

### (1) 새 Day 추가 (같은 과목)

`data.js`의 `EN.days` 배열에 객체 하나만 추가하면 **과목 탭의 ‘N일차 완료’ 배지 · Day 바로가기 · 진행률 · 전체 랜덤 O/X 퀴즈**에 자동으로 반영됩니다.

```js
{
  id: "circuit-d11",          // 고유 id (다른 Day와 겹치지 않게)
  subject: "circuit",         // EN.subjects의 id
  day: 11,
  title: "교류 브리지 회로",
  topic: "한 줄 주제(선택)",
  summary: "한 줄 요약(선택)",
  cards: [                    // 정확히 3줄을 권장
    { t: "카드 제목", d: "암기 문장 (HTML <b>, <sub> 사용 가능)" },
    { t: "카드 제목", d: "..." },
    { t: "카드 제목", d: "..." }
  ],
  traps: ["단골 함정 포인트 1", "단골 함정 포인트 2"],   // 2~3개 권장
  table: {
    title: "비교 표 제목",
    head: ["구분", "A", "B"],
    rows: [["항목", "내용", "내용"], ["항목", "내용", "내용"]],
    note: "표 아래 보충 설명(선택)"
  },
  quiz: [                     // O/X 문항 2개 권장
    { q: "O/X로 판단할 문장", a: false, exp: "해설" },  // a: true = O(맞다), false = X(아니다)
    { q: "O/X로 판단할 문장", a: true,  exp: "해설" }
  ]
}
```

- 문자열 안에는 간단한 HTML(`<b>`, `<sub>`, `<sup>`)을 쓸 수 있지만, `<` `&` 같은 기호를 원문 그대로 쓰지 말고 `&lt;` `&amp;`로 적어 주세요. (제목은 `·`나 `vs`로 쓰는 것을 권장)
- Day를 추가한 뒤 `index.html`을 열면 JS가 데이터를 다시 그려 바로 보입니다. (검색엔진용 초기 HTML은 빌드 시점 스냅샷이므로, 크게 바뀌면 `index.html`의 `#notesList` 부분을 다시 스냅샷하거나 브라우저에서 동작하는 그대로 두어도 무방합니다.)

### (2) 새 과목 콘텐츠 추가

- **과목이 이미 목록에 있는 경우**(`control`, `electromagnetics`, `power`, `machines`): `subject`에 그 id를 넣은 Day 객체를 추가하면 `업데이트 예정` 탭이 자동으로 `완료`로 바뀌고 열립니다.
- **과목을 새로 만들 경우**: `EN.subjects`에 `{ id, name, blurb }`를 추가하세요.
- **파일을 나누고 싶을 때**: 예를 들어 `data-control.js`를 만들어

  ```js
  ElectricNotes.registerDays([ /* Day 객체들 */ ]);
  ```

  를 넣고, `index.html`의 `app.js` 스크립트 **앞에** `<script src="data-control.js" defer></script>` 한 줄을 추가하면 됩니다. (defer 스크립트는 적힌 순서대로 실행됩니다.)

### (3) 한눈에 보는 자동 반영 항목

| 항목 | 자동 반영 |
| --- | --- |
| 과목 탭 이름·배지(‘N일차 완료’/‘업데이트 예정’) | ✔ |
| Day 바로가기 칩 · Day별 풀이 상태 색상 | ✔ |
| 3줄 카드 · 함정 · 표 · O/X 문항 · 즉시 해설 | ✔ |
| 내 학습 기록 진행률(`n / 전체문항`) | ✔ |
| 전체 랜덤 O/X 퀴즈 출제 범위·문항 수 | ✔ |
| 히어로 숫자(일차 정리 · O/X 문항 수) | ✔ |

---

## 6. 콘텐츠 검증 메모 (회로이론 Day 1~10)

- 전기기사 필기 회로이론 표준 범위(옴의 법칙·키르히호프 → 직·병렬 → 브리지·Y-Δ → 테브난·노턴·최대전력 → 정현파 실효값·파형률 → RLC 임피던스 → 교류 전력·역률 → 공진 → 3상 → 비정현파 → 대칭좌표법) 기준으로 수식을 검증했습니다.
- 정확성을 위해 본문에 조건을 명시한 부분:
  - **Day 7 병렬 공진 Q = R√(C/L)** 는 R·L·C가 모두 병렬인 이상 병렬회로 기준입니다. (R이 코일과 직렬인 실제 공진회로는 Q = (1/R)√(L/C))
  - **Day 8 Δ결선 소비전력 = Y결선의 3배** 는 같은 선간전압 전원에 같은 상 임피던스 부하를 연결했을 때 기준입니다.
  - **Day 2 휘트스톤 평형 조건 R₁·R₄ = R₂·R₃** 은 브리지의 마주 보는 두 저항을 R₁·R₄, R₂·R₃로 번호를 매긴 경우입니다.
  - **Day 9 왜형률** 은 (고조파 합성 실효값)/(기본파 실효값) 기준이며, 정현파는 0입니다.
- O/X 20문항은 정답 O 10개 · X 10개로 균형을 맞췄고, 모든 문항에 계산·개념 해설을 달았습니다.
- 학습용 요약 노트이므로 최신 출제기준과 기출 해설은 공식 교재로 함께 확인하는 안내를 푸터에 넣었습니다.

---

## 7. 기술 메모

- **외부 요청 0건**: 웹폰트·아이콘·라이브러리·CDN을 쓰지 않아 오프라인에서도 완전히 동작합니다. (파비콘은 인라인 SVG data URI)
- **모바일 최우선**: 360px 폭까지 가로 스크롤 없이 보이고, 넓은 표만 카드 안에서 가로 스크롤됩니다. 터치 영역은 O/X 버튼 46px 이상.
- **접근성**: 시맨틱 랜드마크(`header`/`main`/`section`/`article`/`footer`), `aria-pressed`, `aria-live` 피드백, `:focus-visible`, 건너뛰기 링크, `prefers-reduced-motion` 지원.
- **SEO**: `<title>`, `meta description`, canonical, Open Graph/Twitter, JSON-LD(`WebSite`), `h1`→`h2`→`h3` 구조, 본문 SSR 스냅샷, `sitemap.xml`, `robots.txt`.
- **학습 기록**: `localStorage` 키 `electrician-notes-v1`에 O/X 답안과 랜덤 퀴즈 최고 기록을 저장합니다. ‘기록 초기화’ 버튼(진행률 옆)으로 지울 수 있습니다.
- **개인정보**: 사이트 어디에도 운영자 개인정보(이름·이메일·직장·주소·전화번호)를 넣지 않았습니다. 하단 ‘현장 엔지니어 도구’의 3개 카드는 판매 페이지(`groble.im`)로 나가는 외부 링크이며 `rel="sponsored noopener noreferrer"`가 붙어 있습니다.

---

## 8. 업데이트 이력

- 2026-12-25: 최초 초안 제작 — 회로이론 Day 1~10, O/X 20문항, 랜덤 퀴즈, 학습 기록, 과목 탭(제어공학·전기자기학·전력공학·전기기기 예정), 광고 자리 placeholder, OG 이미지, sitemap/robots, README.
