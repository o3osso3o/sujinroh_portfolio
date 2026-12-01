# 공통 콘텐츠 데이터

React와 DOM에 의존하지 않는 데이터만 보관합니다. 웹 UI에서 사용하며 다운로드 PDF는 `public/portfolio.pdf`로 별도 관리합니다.

- `profile.ts`: 개인 프로필과 외부 링크.
- `projects.ts`: WORKS의 6개 프로젝트 데이터. `order`로 순서를 지정하며, 미정 상세 정보는 각 프로젝트에서 덮어써 입력합니다.
- `../types/portfolio.ts`: 데이터 타입. 미정 정보는 `null`, 미정 목록은 빈 배열로 표현합니다.
- `about.ts`: 소개, 학력, 경력, 자격증, 스킬 아이콘과 FAQ 답변.
- `about_slides.ts`: ABOUT ME 슬라이드쇼의 사진, 제목, 대체 텍스트와 순서.

기여도는 실제 0~100 수치가 제공된 경우에만 입력합니다. `null`을 0%로 표시하지 않습니다.
72초는 `presentation: 'external'`로 구분하고 UX/UI 공통 모달을 사용하지 않습니다.
이미지와 URL이 없는 경우 클릭 가능한 임시 링크나 임의 이미지를 만들지 않습니다.

## WORKS 편집

- `name`, `subtitle`, `project_type`: 프로젝트명, 영문명, 유형.
- `summary`: 카드의 한 줄 소개. `description`: 모달의 상세 소개.
- `keywords`, `my_role`, `tools`: 키워드 3~4개, 담당 역할, 실제 사용 도구.
- `contribution`: `{ planning: null, design: null, development: null }`에서 확인된 값만 0~100 숫자로 변경합니다.
- `thumbnail`, `image`: 카드와 모달 이미지. `{ src: '/images/project.webp', alt: '이미지 설명', width: 1200, height: 900, fit: 'contain', position: 'center' }` 형태입니다. 예시 경로에 실제 파일을 넣거나 import한 이미지 경로를 사용하세요. 기본 `contain`은 전체 이미지를 보존하며 `cover`와 `position`으로 잘림을 조정할 수 있습니다. 모달 이미지를 생략하면 썸네일을 사용합니다.
- `video_url`, `video_ratio`: 모달 영상과 가로/세로 비율. 영상이 없으면 이미지를 표시합니다.
- `tool_groups`: 도구를 그룹별로 표시합니다. 없으면 `tools` 목록을 사용합니다.
- `process_url`, `live_url`, `prototype_url`: 모달의 관련 링크. `prototype_url`이 있으면 Live 대신 Prototype을 표시하며, URL이 없으면 비활성 준비 중 버튼을 표시합니다.
- `presentation: 'external'`인 72초는 `external_url`에 실제 YouTube 주소를 넣으면 외부 링크가 활성화됩니다. 모달은 열리지 않습니다.
