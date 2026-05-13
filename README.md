# 해피배움 (Next.js)

개혁주의 교육 채널형 홈페이지입니다. (TypeScript · App Router · Tailwind CSS)

---

## 1. 로컬에서 실행하기 (Windows / PowerShell)

### 준비

1. [Node.js LTS](https://nodejs.org/) 설치
2. **PowerShell** 실행 (시작 메뉴에서 `PowerShell` 검색 — `PowerShellWindows` 같은 잘못된 이름 입력 금지)
3. 버전 확인:

```powershell
node -v
npm -v
```

### 프로젝트 폴더로 이동

```powershell
cd "C:\Users\godmf\Documents\커서ai"
```

### 의존성 설치 및 개발 서버

```powershell
npm install
npm run dev
```

브라우저에서 **http://localhost:3000** 을 엽니다.

- 서버를 끄려면 터미널에서 `Ctrl + C`
- 배포용 빌드 확인: `npm run build` 후 `npm run start`

### `npm`이 인식되지 않을 때

- Node.js를 다시 설치하고 터미널을 **새로** 연 뒤 `npm -v` 재시도
- 설치 시 **PATH 추가** 옵션이 있으면 켜 두기

### PowerShell에서 명령을 이을 때

`&&` 대신 **`;`** 를 쓰는 것이 안전합니다.

```powershell
npm install; npm run build
```

---

## 2. “수업 시트”처럼 콘텐츠 채우기

### 2-1. 주차·과제(전 페이지 공통)

1. 파일 열기: **`src/components/TaiwanSeminaryWeekPlan.tsx`**
2. 상단의 **`weeks`** 배열만 수정하면 모든 페이지 하단의 주차 블록이 함께 바뀝니다.
3. 각 주차에 넣을 것:
   - 학습 초점(한국어 + 繁體)
   - 제출 산출물 목록 + **파일명 규칙**

### 2-2. 찬양 샘플 카드

1. 파일 열기: **`src/app/worship/page.tsx`**
2. **`sampleSongs`** 배열의 곡명·성경 구절·학습 포인트를 실제 콘텐츠로 교체합니다.

### 2-3. 유튜브·연락처(푸터 + 문의 페이지 동시 반영)

1. 파일 열기: **`src/config/site.ts`**
2. 아래 항목에 실제 URL·이메일을 입력합니다. (비워 두면 해당 링크는 숨겨집니다.)

| 항목 | 설명 |
|------|------|
| `youtubeChannelUrl` | 채널 URL (예: `https://www.youtube.com/@...`) |
| `contactEmails` | 문의 이메일 배열 (각 주소 `mailto:` 로 연결) |
| `lineUrl` | 선택 — LINE 링크 |
| `kakaoUrl` | 선택 — 카카오 채널 등 |

3. 저장 후 `npm run dev`로 푸터·`/contact` 상단 **「채널·연락」** 블록을 확인합니다.

---

## 3. 배포해서 URL로 공개하기

이 프로젝트는 **Next.js App Router** 기준이며, [Vercel](https://vercel.com/)에 올리면 별도 서버 없이 **프로덕션 URL**을 받을 수 있습니다.  
Node 버전 힌트는 저장소 루트의 **`.nvmrc`** (`22`)와 **`package.json`** 의 **`engines.node`** 를 참고합니다.

### 3-요약. 한눈에 보는 순서 (위 **1번·2번**과 같은 체크리스트 방식)

1. 로컬에서 **`npm run build`가 성공**하는지 확인합니다. (아래 **3-0**)
2. **GitHub**에 빈 저장소를 만들고, 이 폴더를 **`git push`** 합니다. (**3-1**)
3. **Vercel**에서 해당 저장소를 Import → 기본 설정으로 **Deploy** 합니다. (**3-2**)
4. 앞으로는 **`git push`** 할 때마다 자동으로 다시 빌드·배포되는지 **Deployments** 탭에서 확인합니다. (**3-3**)

| 단계 | 어디서 | 비고 |
|------|--------|------|
| 빌드 검증 | 로컬 PowerShell | 실패하면 Vercel도 대개 실패 |
| 원격 저장소 | GitHub | `.gitignore` 덕분에 `node_modules/`, `.next/` 등은 제외 |
| 호스팅 | Vercel | Framework: Next.js, Build: `npm run build` |
| 도메인·비밀 값 | Vercel Settings | **3-5**, **3-4** 참고 |

### 3-A. GitHub/Vercel 가입 완료 후 바로 실행 (복붙용)

아래는 **계정 가입 + `git --version` 정상 확인 직후** 기준의 최소 실행 순서입니다.

```powershell
cd "C:\Users\godmf\Documents\커서ai"
git --version
npm install; npm run build
git init
git add .
git commit -m "Initial commit: 해피배움 Next.js site"
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

그다음 Vercel에서:

1. **Add New... → Project**
2. **`YOUR_USER/YOUR_REPO`** 저장소 선택 후 **Import**
3. 기본값 확인 후 **Deploy**

> 이미 `git init`을 한 적이 있거나 `origin`이 존재하면, `git init`/`git remote add ...`는 건너뛰고 `git push -u origin main`만 실행합니다.

### 3-0. 배포 전 로컬에서 최종 확인

```powershell
cd "C:\Users\godmf\Documents\커서ai"
npm install; npm run build
```

- 여기서 **`npm run build`가 성공**해야 Vercel 빌드도 통과할 가능성이 높습니다.

### 3-1. GitHub 저장소 준비

1. [GitHub](https://github.com/) 로그인 → **New repository** 로 빈 저장소 생성 (이름 예: `happy-learning-web`).
2. 로컬 프로젝트에서 Git이 없다면 초기화합니다.

```powershell
cd "C:\Users\godmf\Documents\커서ai"
git init
git add .
git commit -m "Initial commit: 해피배움 Next.js site"
```

3. GitHub 저장소 주소를 원격으로 연결합니다. (`YOUR_USER`, `YOUR_REPO` 를 본인 값으로 바꿉니다.)

```powershell
git branch -M main
git remote add origin https://github.com/YOUR_USER/YOUR_REPO.git
git push -u origin main
```

- 이미 `.gitignore`에 `node_modules/`, `.next/`, `.env*.local` 등이 들어 있어 **의존성·빌드 산출물은 올라가지 않습니다.**

### 3-2. Vercel에 프로젝트 연결

1. [Vercel](https://vercel.com/) 가입 → **Continue with GitHub** 로 저장소 접근 허용.
2. **Add New… → Project** → 방금 만든 GitHub 저장소 **Import**.
3. 설정 확인 (대부분 기본값 그대로면 됩니다).

| 항목 | 권장 값 |
|------|---------|
| **Framework Preset** | Next.js (자동) |
| **Root Directory** | `./` (이 폴더가 프로젝트 루트일 때) |
| **Build Command** | `npm run build` (기본) |
| **Output Directory** | 기본 (Next가 관리) |
| **Install Command** | `npm install` (기본) |

4. **Deploy** 클릭 → 빌드가 끝나면 **`https://프로젝트명.vercel.app`** 형태의 URL이 발급됩니다.

### 3-3. 수정 후 다시 배포

- `main` 브랜치에 **push**할 때마다 Vercel이 자동으로 새 빌드를 돌리는 설정이 기본입니다.
- 로컬에서 확인 후:

```powershell
git add .
git commit -m "Update content"
git push
```

### 3-4. 환경 변수 (나중에 필요할 때)

- 지금은 연락처·유튜브 등이 **`src/config/site.ts`** 에 들어 있어 **Vercel 환경 변수가 필수는 아닙니다.**
- 나중에 API 키·비밀 값이 필요하면: Vercel 프로젝트 → **Settings → Environment Variables** 에 추가하고, 코드에서 `process.env.변수명` 으로 읽습니다.  
  로컬 전용 값은 **`.env.local`** (Git에 올리지 않음).

### 3-5. 커스텀 도메인 연결

1. Vercel 프로젝트 → **Settings → Domains** → 도메인 입력 후 안내에 따라 **DNS 레코드**를 도메인 구입처(가비아, Cloudflare 등)에 등록합니다.
2. **SSL**은 Vercel이 자동으로 처리하는 경우가 많습니다.
3. 적용까지 수 분~수 시간 걸릴 수 있습니다.

### 3-6. 배포 후 확인 체크리스트

- [ ] 발급된 **프로덕션 URL**로 홈(`/`) 접속
- [ ] 주요 페이지: `/bible`, `/theology`, `/worship`, `/contact` 등
- [ ] 푸터 **YouTube / LINE / 이메일** 링크가 새 탭·메일 앱에서 정상인지
- [ ] 모바일에서 레이아웃이 깨지지 않는지

### 3-7. 빌드가 실패할 때

1. Vercel 대시보드 → 해당 배포 → **Building** 로그에서 에러 메시지 확인.
2. 로컬에서 동일하게 **`npm run build`** 재실행해 원인 좁히기.
3. Node 버전 이슈면 Vercel 프로젝트 **Settings → General → Node.js Version** 을 `22.x` 등으로 맞춥니다.

---

## 4. 법·저작권 (찬양·CCM)

1. **새찬송가 / CCM** — 가사·악보·음원을 웹에 게시할 때 **저작권·라이선스** 허용 범위를 확인합니다.
2. 홈페이지에 **저작권 안내 문구**(어떤 곡을 어떤 조건으로 소개하는지)를 정리해 두는 것을 권장합니다.
3. **말씀 가사 창작** — 본인 창작임을 명시하고, 인용 성경은 **역본(예: 개역개정)** 을 밝힙니다.
4. 불확실하면 **법률 전문가** 또는 해당 저작권 관리 기관에 문의합니다.

---

## 5. Cursor에서 이어 개발하기

1. 원하는 변경을 **한 가지씩** 구체적으로 요청합니다.  
   예: “`site.ts`에 인스타 URL 필드 추가하고 푸터에 넣어줘”
2. 에러가 나면 터미널 **전체 로그**를 붙여 넣습니다.
3. 배포 환경(Vercel) 로그가 필요하면 빌드 실패 메시지를 함께 전달합니다.

---

## 포함된 구성

- Next.js App Router, TypeScript, Tailwind, ESLint
- 주제별 라oute (`/bible`, `/seminary`, `/theology`, `/homiletics`, `/comparative`, `/worship`, `/contact` 등)
- 주차 과제 공통 블록: `src/components/TaiwanSeminaryWeekPlan.tsx`
- 채널·연락 설정 한 곳: `src/config/site.ts` → 푸터 `SiteFooterLinks` + `/contact` 상단
- 배포: **Vercel + GitHub** 가정, README **3번**에 순서 요약·상세 절차, **`.nvmrc`**(Node 22), **`engines`** in `package.json`
