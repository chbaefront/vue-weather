# vue-weather

Vue 2 초기 버전부터 Vue 3(Vite), Nuxt 4까지 이어져 온 **OpenWeatherMap 기반 날씨 웹 애플리케이션 모노리포**입니다.  
각 기존 저장소의 Git 커밋 히스토리를 그대로 유지한 채 하나의 저장소로 통합했습니다.

---

## 프로젝트 구성 (Evolution)

| 디렉토리 | 프레임워크 / 빌드 | 상태 관리 / 데이터 | UI / 차트 / 기타 | 패키지 | 배포 |
| :--- | :--- | :--- | :--- | :---: | :---: |
| [`v1/`](./v1) | Vue 2.5, Vue CLI 2 (Webpack 3) | Vuex 3, Vue Router 3, Axios | Vuetify 1, Moment.js, vue-icon | `npm` | 아카이브 |
| [`v2/`](./v2) | Vue 2.6, Vue CLI 3 (Webpack 4) | Vuex 3, Vue Router 3, Axios | SCSS, ApexCharts, Moment.js, FontAwesome | `npm` | 아카이브 |
| [`v3/`](./v3) | Vue 3.2, Vite 4, TypeScript | Pinia, Vue Router 4, TanStack Vue Query, Axios | SCSS, ApexCharts, Day.js | `npm` | 아카이브 |
| [`nuxt4-v1/`](./nuxt4-v1) | Nuxt 4.2 (Vue 3.5), Vite 7, TypeScript | Nuxt Composables, Nitro Server API | Tailwind CSS 4, ApexCharts, Day.js, Playwright | `pnpm` | [Vercel](https://nuxt4-v1.vercel.app/) |

---

## 버전별 학습 및 구조 개선

* **`v1`** — Vue 2 입문 단계로, 단일 컴포넌트(`Weather.vue`)와 `store.js`에 UI·상태·Axios 호출을 함께 작성하며 Vue CLI 2, Vuex, Vue Router, Vuetify의 기본 동작을 학습했습니다.
* **`v2`** — `containers/`와 `components/`(Functional Component 포함)로 역할을 분리하고, Vuex 모듈화·`mixins/`·`filters/`·`plugins/` 패턴을 적용하며 5일 예보와 ApexCharts 시각화를 도입했습니다.
* **`v3`** — Vue 3 Composition API(`<script setup>`)·TypeScript·Vite로 전환하고, `apis/`(Repository)·`hooks/`·Pinia·TanStack Vue Query를 도입해 서버 상태와 UI 로직을 명확히 분리했습니다.
* **`nuxt4-v1`** — Nuxt 4 풀스택 구조(`app/`·`server/api/`·`shared/`)로 확장해 API 호출을 서버 라우트로 프록시했습니다. 시시각각 바뀌지 않는 날씨 데이터 특성을 고려해 Nitro `cachedEventHandler`(5분 TTL, SWR) 기반 서버 캐싱을 적용해 외부 OpenWeather API 요청 횟수를 절감했고, Tailwind CSS 4·Playwright(POM) E2E 테스트·GitHub Actions CI/CD 자동 배포까지 구축했습니다.

---

## 스크린샷 (v1 → nuxt4-v1)

### 1. `v1` — Vue 2.5 + Vue CLI 2 (Webpack 3) + Vuetify 1
> 현재 날씨 조회, 도시 선택, GPS 내 위치 날씨 조회

![v1 screenshot](./docs/screenshots/v1.png)

### 2. `v2` — Vue 2.6 + Vue CLI 3 + Vuex + ApexCharts
> 5일/3시간 예보 카드 및 ApexCharts 시각화 도입

![v2 screenshot](./docs/screenshots/v2.png)

### 3. `v3` — Vue 3 + TypeScript + Vite + Pinia + TanStack Vue Query
> Composition API, Pinia, TanStack Vue Query 및 다크모드/테마 적용

![v3 screenshot](./docs/screenshots/v3.png)

### 4. `nuxt4-v1` — Nuxt 4 + Vue 3.5 + Tailwind CSS 4 + Playwright
> Nuxt 4 SSR/API 라우트, Tailwind CSS 4, 5일 예보 및 풍속 차트

![nuxt4-v1 screenshot](./docs/screenshots/nuxt4-v1.png)

---

## 디렉토리 구조

```text
vue-weather/
├── README.md
├── docs/
│   └── screenshots/   # 버전별 실행 스크린샷
├── v1/                # Vue 2.5 + Vue CLI 2 (Webpack 3)
├── v2/                # Vue 2.6 + Vue CLI 3 (Webpack 4)
├── v3/                # Vue 3.2 + Vite 4 + TypeScript
└── nuxt4-v1/          # Nuxt 4.2 + Vite 7 + Tailwind CSS 4
```

---

## 환경 변수 설정

OpenWeatherMap API 호출을 위해 각 앱 폴더에 `.env` 파일을 구성해야 합니다.

### `v2/.env`
```env
VUE_APP_API_KEY=your_openweather_api_key
```

### `v3/.env`
```env
VITE_BASE_URL=https://api.openweathermap.org/data/2.5
VITE_API_KEY=your_openweather_api_key
VITE_OPEN_WEATHER_ICONS_BASE_URL=https://openweathermap.org/img/wn
```

### `nuxt4-v1/.env`
```env
OPEN_WEATHER_API_URL=https://api.openweathermap.org/data/2.5
OPEN_WEATHER_API_KEY=your_openweather_api_key
```

---

## 로컬 실행 및 빌드 (Node 22 기준)

### `v1` (Vue 2.5 + Vue CLI 2 / Webpack 3)
```bash
cd v1
npm install --legacy-peer-deps --ignore-scripts

# Node 17+ 환경에서는 OpenSSL 레거시 옵션 필요
# PowerShell: $env:NODE_OPTIONS="--openssl-legacy-provider"
# macOS/Linux: export NODE_OPTIONS=--openssl-legacy-provider
npm run dev
npm run build
```

### `v2` (Vue 2 + Vue CLI 3)
```bash
cd v2
npm install --legacy-peer-deps

# Node 17+ 환경에서는 OpenSSL 레거시 옵션 필요
# PowerShell: $env:NODE_OPTIONS="--openssl-legacy-provider"
# macOS/Linux: export NODE_OPTIONS=--openssl-legacy-provider
npm run serve
npm run build
```

### `v3` (Vue 3 + Vite)
```bash
cd v3
npm install
npm run dev
npm run build
```

### `nuxt4-v1` (Nuxt 4)
```bash
cd nuxt4-v1
pnpm install
pnpm dev
pnpm build
```

---

## Vercel 배포 설정 (`nuxt4-v1`)

현재 프로덕션 배포는 `nuxt4-v1`만 유지합니다 ([https://nuxt4-v1.vercel.app/](https://nuxt4-v1.vercel.app/)).

1. Vercel 프로젝트의 **Settings → Git**에서 `vue-weather` 저장소 연결
2. **Settings → Build and Deployment → Root Directory**를 `nuxt4-v1`로 지정
3. **Settings → Environment Variables**에 `OPEN_WEATHER_API_KEY`, `OPEN_WEATHER_API_URL` 등록
4. **Settings → Git → Ignored Build Step**을 `Automatic`으로 유지해 `nuxt4-v1` 변경 시에만 재배포되도록 관리

> **참고:** 저장소 통합(모노리포 전환) 이후 `nuxt4-v1/.github/workflows/`에 있던 기존 GitHub Actions 워크플로우는 동작하지 않습니다.

---

## 변경 이력 (Changelog)

### 2026-12-23
* **모노리포 통합:** 기존 개별 저장소(`vue-weather`, `vue-weather-v2`, `vue-weather-v3`, `nuxt4-weather`)를 `git subtree`로 커밋 히스토리를 유지한 채 단일 `vue-weather` 저장소(`v1/`, `v2/`, `v3/`, `nuxt4-v1/`)로 통합
* **로컬 실행 및 Node 22 빌드 호환성 수정:**
  * `v2`: Node 22 / Python 3 환경에서 빌드 실패하던 `node-sass`를 Dart Sass(`sass@^1.32.13`)로 교체하고 누락된 `regenerator-runtime` 추가
  * `v3`: `apexcharts` 버전 충돌(`apexcharts/ssr` import 에러) 해결을 위해 `vue3-apexcharts` 버전을 `1.4.4`로 고정
  * 4개 프로젝트(`v1`, `v2`, `v3`, `nuxt4-v1`) 모두 로컬 개발 서버 기동 및 프로덕션 빌드 정상 동작 검증
* **개인정보 및 문서 정리:**
  * `v1` 내 구 프로필 정보(`Intro.vue`) 및 문구 삭제
  * 구버전(`v1`, `v2`, `v3`)의 기존 배포 링크(Heroku, 구 Vercel) 정리 및 프로덕션 배포 대상을 `nuxt4-v1` 단일로 통합
  * 루트 `README.md` 및 `.gitignore` 작성
  * 저장소 통합에 따라 `nuxt4-v1`의 기존 GitHub Actions 워크플로우 미동작 안내 추가

