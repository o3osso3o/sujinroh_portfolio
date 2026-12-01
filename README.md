# Sujin Roh — UX/UI Portfolio

노수진의 경력과 디자인 프로젝트를 소개하는 React + TypeScript + Vite 기반 단일 페이지 포트폴리오입니다. 일반 CSS를 사용하며 콘텐츠는 `src/data`에서 관리합니다.

## 시작하기

```sh
npm ci
npm run dev
```

터미널에 표시되는 로컬 주소로 접속합니다. 종료는 `Ctrl+C`입니다. Node.js 버전 요구사항은 설치된 Vite의 `node_modules/vite/package.json` 내 `engines`를 확인하세요.

| 명령 | 용도 |
| --- | --- |
| `npm run dev` | 개발 서버 실행 |
| `npm run typecheck` | TypeScript 검사 |
| `npm run lint` | ESLint 검사 |
| `npm run build` | 타입 검사 및 `dist/` 빌드 |
| `npm run preview` | 빌드 결과 로컬 확인 |

## 구현된 기능

- **Header / Hero**: 섹션 앵커 메뉴, 마우스 위치에 따른 인물 사진 전환, 스크롤에 연동되는 Hero → About 전환.
- **About**: 소개, 학력, 경력, 자격증, 스킬 아이콘, ABOUT ME 사진 슬라이드쇼와 FAQ. FAQ는 첫 항목이 열린 상태로 시작하며 한 번에 하나만 펼쳐집니다.
- **Work**: 6개 프로젝트 카드. 앞의 5개는 영상·역할·기여도·도구·관련 링크를 제공하는 상세 모달이며, 영상미술 카드는 YouTube 외부 링크입니다.
- **Contact**: 이메일 링크와 Formspree 문의 폼. 필수 입력·이메일 검증, 전송 중 중복 제출 방지, 20초 제한, 성공·실패 안내를 제공합니다.
- **Footer**: PDF 다운로드, Storytelling Portfolio, Back to Top.
- **고정 링크**: 화면 오른쪽 아래에 Portfolio PDF → Storytelling Portfolio 순서로 세로 배치됩니다. 헤더와 함께 아래로 스크롤하면 숨겨지고 위로 스크롤하면 나타납니다.

반응형 레이아웃, 키보드 포커스, 모달 Esc 닫기·포커스 복귀, 동작 줄이기 설정을 지원합니다. 슬라이드쇼는 마우스나 키보드 포커스가 머물 때 자동 전환을 멈추며 별도 일시정지 버튼도 제공합니다.

## 파일 구조

```text
public/                    PDF 및 파비콘
src/
  assets/                  인물·슬라이드·프로젝트 이미지, 영상, 스킬 아이콘
  components/
    Header/                섹션 메뉴
    Hero/                  인트로 비주얼과 Storytelling 링크
    HeroAbout/             스크롤 전환 및 관련 테스트
    About/                 프로필, 슬라이드쇼, FAQ
    Works/                 프로젝트 카드와 상세 모달
    Contact/               문의 폼, 검증·전송 로직 및 테스트
    Footer/                하단 링크
  data/                    프로필, 소개, 슬라이드, 프로젝트 데이터
  styles/                  공통 스타일, 폰트, 디자인 토큰
  types/portfolio.ts       콘텐츠 데이터 타입
  App.tsx / App.css        페이지 조합과 고정 링크
  main.tsx                 React 진입점
index.html                 제목, 설명, 파비콘
vite.config.ts             Vite 설정
```

## 콘텐츠 수정

| 수정할 내용 | 파일 |
| --- | --- |
| 이메일, Storytelling URL | `src/data/profile.ts` |
| 소개, 학력·경력·자격증, 스킬, FAQ | `src/data/about.ts` |
| ABOUT ME 사진·설명·순서 | `src/data/about_slides.ts` |
| 프로젝트 설명·기여도·이미지·영상·링크 | `src/data/projects.ts` |
| 색상, 여백, 폰트 토큰 | `src/styles/tokens.css` |
| 페이지 제목, 검색 설명 | `index.html` |

프로젝트 데이터 편집 규칙은 [src/data/README.md](src/data/README.md)를 참고하세요. CSS 클래스와 일반 변수·함수는 snake_case, 컴포넌트와 타입은 PascalCase를 사용합니다.

영문은 Inter Latin, 한글은 Noto Sans KR 가변 웹폰트를 사용합니다. 두 폰트 모두 Fontsource 패키지에서 사이트와 함께 제공하며, Noto Sans KR은 유니코드 범위별로 나뉘어 필요한 글자에 해당하는 파일을 로드합니다.

### PDF 교체

`public/portfolio.pdf`를 새 파일로 교체하면 됩니다. PDF는 웹페이지에서 자동 생성하지 않으며, 화면의 내용 변경이 PDF에 자동 반영되지 않습니다.

고정 링크와 푸터에서 같은 파일을 다운로드합니다. 저장 파일명은 `Sujin_Roh_Portfolio.pdf`이며 링크는 각각 `src/App.tsx`, `src/components/Footer/Footer.tsx`에 있습니다. 배포본에 반영하려면 PDF를 포함해 다시 빌드·배포하세요.

### 문의 폼 설정

`.env.example`을 참고해 프로젝트 루트에 `.env.local`을 만들고 사용할 Formspree endpoint를 입력합니다.

```dotenv
VITE_FORMSPREE_ENDPOINT=https://formspree.io/f/실제폼ID
```

현재 `Contact.tsx`는 환경변수가 없거나 빈 문자열이면 코드에 지정된 기본 endpoint를 사용합니다. 비어 있지 않은 값이 올바른 Formspree URL 형식이 아니면 제출 버튼이 비활성화됩니다. 빈 값으로 제출을 끌 수는 없습니다.

환경변수 변경 후 개발 서버를 재시작하세요. 배포 환경변수는 빌드 시 반영되므로 다시 빌드해야 합니다. Formspree 폼의 수신 설정과 이메일 인증은 해당 대시보드에서 관리합니다. 실제 수신 여부는 별도 전송 확인이 필요합니다.

## 검증

```sh
npm run lint
npm run build
node --experimental-strip-types --test src/components/Contact/contact_form.test.mjs src/components/HeroAbout/scroll_timeline.test.mjs
```

테스트 실행에는 TypeScript stripping을 지원하는 Node.js가 필요합니다. 테스트는 문의 폼 로직과 스크롤 계산을 확인하며, 실제 이메일 수신이나 브라우저 화면을 검증하지는 않습니다.

화면 변경 후에는 데스크톱·모바일에서 가로 넘침, 키보드 이동, FAQ·슬라이드쇼·모달, 스크롤에 따른 고정 링크 동작과 PDF 다운로드를 확인하세요.

## 배포

`npm run build`로 생성한 `dist/`를 정적 호스팅에 배포합니다. `public/`의 PDF와 파비콘도 빌드 결과에 포함됩니다. 하위 경로에 배포할 경우 `vite.config.ts`의 `base`를 배포 경로에 맞추세요.

현재 클라이언트 렌더링 방식이며 별도 백엔드나 SSG는 없습니다. canonical URL, Open Graph 이미지, sitemap은 아직 추가하지 않았습니다. `docs/project_guidelines.md`에는 초기 단계의 계획이 남아 있으므로 현재 구현 현황은 이 README와 소스를 기준으로 확인하세요.
