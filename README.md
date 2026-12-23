# vue-weather

Vue 2 초기 버전부터 Vue 3(Vite), Nuxt 4까지 이어져 온 **OpenWeatherMap 기반 날씨 웹 애플리케이션 모노리포**입니다.  
각 기존 저장소의 Git 커밋 히스토리를 그대로 유지한 채 하나의 저장소로 통합했습니다.

---

## 프로젝트 구성 (Evolution)

| 디렉토리 | 기존 저장소 | 주요 기술 스택 | 패키지 매니저 |
| :--- | :--- | :--- | :---: |
| [`v1/`](./v1) | `vue-weather` | Vue 2.5, Vuetify 1, Vuex 3, Vue Router 3, Webpack 3, Express | `npm` |
| [`v2/`](./v2) | `vue-weather-v2` | Vue 2.6, Vue CLI 3, Vuex 3, Vue Router 3, ApexCharts, Sass | `npm` |
| [`v3/`](./v3) | `vue-weather-v3` | Vue 3.2, TypeScript, Vite 4, Pinia, TanStack Vue Query, ApexCharts | `npm` |
| [`nuxt4-v1/`](./nuxt4-v1) | `nuxt4-weather` | Nuxt 4.2, Vue 3.5, Tailwind CSS 4, ApexCharts, Playwright | `pnpm` |

---

## 디렉토리 구조

```text
vue-weather/
├── README.md
├── v1/          # Vue 2 + Webpack 3
├── v2/          # Vue 2 + Vue CLI 3
├── v3/          # Vue 3 + Vite + TypeScript
└── nuxt4-v1/    # Nuxt 4 + Tailwind CSS 4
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

### `v1` (Vue 2 + Webpack 3)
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

## Vercel 모노리포 배포 설정

하나의 `vue-weather` 저장소에 여러 Vercel 프로젝트를 연결해 버전별로 독립 배포할 수 있습니다.

1. 각 Vercel 프로젝트의 **Settings → Git**에서 `vue-weather` 저장소 연결
2. **Settings → Build and Deployment → Root Directory**를 해당 앱 디렉토리(`v1`, `v2`, `v3`, `nuxt4-v1`)로 지정
3. **Settings → Environment Variables**에 각 버전에 맞는 OpenWeatherMap API 키 등록
4. **Settings → Git → Ignored Build Step**을 `Automatic`으로 유지해 변경된 디렉토리만 재배포되도록 관리
