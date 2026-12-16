# Codyssey_all_1-1

## 1. 과제 개요

**순수 HTML, CSS, JavaScript로 구현한 반응형 개인 포트폴리오**

코디세이 올인원 과정에서 만든 정병찬의 포트폴리오입니다.

픽셀 작업실을 배경으로 자기소개, 기술 스택, 프로젝트와 연락처를 한 페이지에 구성했습니다. 

이번 과제의 핵심은 사용자의 입력과 API 응답에 따라 상태가 바뀌고, 그 결과가 DOM에 반영되는 과정을 구현하는 것입니다.

| 제출 항목 | 내용 |
| --- | --- |
| 작성자 | 정병찬 (ByeongChan) |
| GitHub 저장소 | [byeongchan/codyssey_all_1-1](https://github.com/byeongchan/codyssey_all_1-1) |
| GitHub Pages 배포 URL | https://byeongchan.github.io/codyssey_all_1-1/ |
| 실행 환경 | VS Code, Live Server, 최신 Chrome |
| 화면 캡처 | [데스크톱](images/screenshots/desktop.jpg) · [모바일](images/screenshots/mobile.jpg) · [다크 모드](images/screenshots/desktop-dark.jpg) |

## 2. 사용 기술과 실행 방법

| 기술 | 적용 내용 |
| --- | --- |
| HTML5 | 시맨틱 태그, 섹션별 앵커 링크, 이미지 대체 텍스트, 폼 레이블 |
| CSS3 | CSS 변수, Flexbox, Grid, 미디어 쿼리, 전환 효과와 애니메이션 |
| JavaScript ES6+ | DOM 선택과 변경, 이벤트 처리, 배열 메서드, 비동기 요청 |
| 브라우저 API | Fetch API, Web Storage API, Intersection Observer API |
| GitHub REST API | 공개 저장소 조회 및 프로젝트 카드 생성 |

포트폴리오 본체는 외부 프레임워크나 UI 라이브러리 없이 작성했습니다. 별도의 패키지 설치와 빌드 과정은 없습니다.

1. VS Code에서 저장소의 루트 폴더를 엽니다.
2. **Live Server** 확장을 설치하고 [index.html](index.html)에서 **Open with Live Server**를 선택합니다.
3. 최신 Chrome에서 페이지를 확인합니다. GitHub API와 Google Fonts를 불러오려면 인터넷 연결이 필요합니다.

## 3. 프로젝트 구조

| 경로 | 역할 |
| --- | --- |
| [index.html](index.html) | 페이지 구조, 내비게이션, 대표작 미리보기, 문의 폼 |
| [css/style.css](css/style.css) | 공통 스타일, 반응형 레이아웃, 라이트·다크 테마, 애니메이션 |
| [js/main.js](js/main.js) | 테마 저장, 타이핑 효과, 모바일 메뉴, 스크롤 이벤트 |
| [js/room.js](js/room.js) | 캐릭터 말풍선, 아케이드 효과, 기술 아이콘 |
| [js/projects.js](js/projects.js) | GitHub API 요청, 상태별 렌더링, 언어 필터, 더 보기 |
| [js/contact.js](js/contact.js) | 입력값 검증, 오류 표시, 이메일 주소 복사, 메일 초안 생성 |
| [images/](images/) | 배경, 캐릭터, 기술 로고, 프로젝트 이미지 |
| [images/screenshots/](images/screenshots/) | 과제 제출용 화면 캡처 |

## 4. 필수 기능 구현

### 4.1 HTML 구조

상단 메뉴는 `header`와 `nav`로 구성하고, 주요 콘텐츠는 `main` 안에서 주제별 `section`으로 나눴습니다. 각 프로젝트처럼 독립적으로 읽을 수 있는 콘텐츠에는 `article`을 사용했습니다.

| 영역 | 구현 내용 |
| --- | --- |
| Hero (`#home`) | 인사말, 프로젝트 보기 및 GitHub 링크, 플레이어 정보 |
| About (`#about`) | 자기소개, 픽셀 캐릭터 프로필 이미지, 전공과 관심사 |
| Skills (`#skills`) | 분야별 기술 목록과 아이콘 |
| Projects (`#projects`) | 대표작 미리보기와 GitHub API 기반 저장소 목록 |
| Contact (`#contact`) | 이름, 이메일, 메시지 입력 폼과 필드별 오류 안내 |
| Footer (`footer`) | 저작권 표기와 GitHub 링크 |

내비게이션 링크는 각 섹션의 `id`를 가리킵니다. 폼의 `label`은 `for`와 입력 요소의 `id`로 연결하고, 오류 안내는 `aria-describedby`로 연결했습니다.

### 4.2 CSS 레이아웃과 반응형 기준

- **Flexbox**로 로고, 메뉴, 테마 버튼을 한 행에 정렬했습니다.
- **Grid**로 프로젝트 카드를 행과 열에 배치했습니다. `auto-fit`과 `minmax()`를 사용해 가용 너비에 맞춰 열 수를 조절합니다.
- **CSS 변수**로 `:root`에 색상, 글꼴, 간격을 정의하고 `[data-theme="dark"]`에서 테마별 값을 변경합니다.
- 버튼과 카드에는 `:hover`와 `transition`을 적용하고 카드에는 `box-shadow`를 사용했습니다.

**모바일 퍼스트**로 좁은 화면에서 본문을 읽고 메뉴를 조작하기 쉽도록 기본 레이아웃을 정했습니다. 화면이 넓어지면 `min-width` 미디어 쿼리로 열 수와 간격을 늘립니다. 작업실 배경도 모바일용 WebP로 교체해 작은 화면에서 데스크톱용 배경까지 내려받는 부담을 줄였습니다.

| 주요 화면 너비 | 레이아웃 |
| --- | --- |
| 768px 미만 | 모바일 기본 스타일, 햄버거 메뉴, 세로형 작업실 배경 |
| 768px 이상 | 가로 내비게이션, 자기소개와 프로필을 2열로 배치 |
| 1024px 이상 | 기술 스택을 3열로 배치하고 데스크톱용 간격 적용 |

### 4.3 인터랙션과 기준값

| 기능 | 실행 조건 | 화면 변화 |
| --- | --- | --- |
| 햄버거 메뉴 | 모바일에서 메뉴 버튼 클릭 | `classList.toggle('active', open)`으로 메뉴를 열고 닫음 |
| 부드러운 스크롤 | 내비게이션의 앵커 링크 클릭 | 해당 섹션으로 이동 |
| 내비게이션 배경 | `scrollY >= 60` | 헤더에 `scrolled` 클래스 적용 |
| 맨 위로 이동 | `scrollY >= 300` | 상단 이동 버튼 표시, 클릭하면 첫 화면으로 이동 |
| 스크롤 애니메이션 | `IntersectionObserver`의 `threshold: 0.2` | 섹션 제목이 20% 이상 보이면 크리스탈 애니메이션 실행 |
| 다크 모드 | 테마 버튼 클릭 | 테마를 전환하고 `localStorage`의 `theme` 키에 저장 |

사용자가 시스템에서 동작 줄이기를 선택하면 타이핑과 이동 효과를 생략합니다.

### 4.4 GitHub API와 비동기 처리

```http
GET https://api.github.com/users/byeongchan/repos?type=owner&sort=updated&per_page=100&page=1
```

Projects 영역이 화면에서 400px 이내로 가까워지면 `loadProjects()`가 실행됩니다. `fetch`와 `async/await`로 공개 저장소를 최근 업데이트순으로 조회하고, 페이지당 100개씩 가져옵니다. 저장소 이름에 `codyssey`가 포함된 항목만 대소문자 구분 없이 표시합니다.

| 상태 | 처리 방식 |
| --- | --- |
| 로딩 | 요청을 시작할 때 크리스탈 애니메이션과 “프로젝트를 불러오는 중입니다.” 표시 |
| 성공 | `map()`으로 저장소를 카드로 변환하고 처음 6개 표시 |
| 빈 목록 | 조건에 맞는 저장소가 없으면 “표시할 프로젝트가 없습니다.” 표시 |
| 갱신 실패 | HTTP 403, 네트워크 오류, 요청별 12초 시간 초과 시 이전 목록과 안내 문구 표시 |
| 저장된 목록 없이 요청 실패 | 오류 안내 및 **다시 시도** 버튼 표시 |

조회에 성공하면 카드에 필요한 데이터와 저장 시각을 `localStorage`의 `byeongchan:codyssey:v1` 키에 저장합니다. 같은 브라우저에서 같은 사이트를 다시 열면 30분 동안 API 요청 없이 목록을 표시합니다. 30분이 지나면 다음 페이지 방문 시 Projects 영역에 접근할 때 갱신합니다. 브라우저가 저장을 차단해도 조회 결과는 표시됩니다.

#### 새 프로젝트 등록 방법

1. `byeongchan` 계정에 이름에 `codyssey`가 들어간 공개 저장소를 만듭니다.
2. GitHub 저장소의 **About → Description**에 `제목 | 설명` 형식으로 입력합니다.

예를 들어 `Python 데이터 분석기 | CSV 데이터를 분석하고 시각화합니다.`라고 입력하면 카드 제목은 **Python 데이터 분석기**가 되고, 그 아래에 저장소 이름과 설명이 표시됩니다. 첫 번째 `|`만 구분자로 사용합니다.

새 저장소에 구분자가 없으면 저장소 이름을 제목으로 사용하고 Description은 본문에 표시합니다. Description이 비어 있으면 본문을 생략합니다. 기존 프로젝트는 새 형식이 없을 때 `projectNotes`의 제목을 유지하고, 설명이 비어 있으면 등록된 소개글을 사용합니다.

상단의 **줍줍각**과 **AI Study Coach**는 직접 구성한 대표작입니다. 그 아래 **코디세이 저장소** 목록이 API 연동 영역입니다. `All`에서는 대표작을 중복 표시하지 않으며, 특정 언어를 선택하면 해당 언어의 대표작도 목록에 포함합니다. 필터와 더 보기는 이미 받은 데이터를 사용합니다.

> 비인증 요청 한도를 소진하면 반복해서 새로고침해도 조회되지 않을 수 있습니다. 한도가 초기화된 뒤 **다시 시도**를 선택합니다.

### 4.5 문의 폼 유효성 검사

- `input` 이벤트에서 이름, 이메일, 메시지의 공백 여부와 이메일 형식을 검사합니다.
- `submit` 이벤트에서 `event.preventDefault()`로 페이지 이동을 막고 전체 필드를 다시 검사합니다.
- 오류가 있으면 해당 필드 아래에 안내를 표시하고 첫 번째 오류 필드로 초점을 옮깁니다.
- 검증을 통과하면 안내 문구를 변경하고 `mailto:`로 기본 메일 앱에 초안을 전달합니다.

**제출 전 보완할 부분**　현재 폼은 메일 앱에서 전송을 완료하라는 안내를 표시합니다. 과제에서 요구하는 입력 검증 성공 메시지는 별도로 표시하지 않습니다. 실제 전송은 사용자가 메일 앱에서 완료합니다.

## 5. 이벤트 → 상태 변경 → 화면 업데이트

### 5.1 이벤트 연결 방식

외부 JavaScript 파일을 `defer`로 불러오고 `addEventListener`로 이벤트를 연결했습니다. HTML에 `onclick` 같은 인라인 이벤트 속성을 넣지 않아 마크업과 동작을 따로 관리할 수 있습니다. 예를 들어 메뉴를 닫는 조건이 바뀌면 [js/main.js](js/main.js)에서 관련 로직을 찾아 수정할 수 있습니다.

언어 필터에는 **이벤트 위임**을 적용했습니다. 버튼에서 발생한 클릭 이벤트가 부모인 `#filters`로 전달되면 `closest('button[data-language]')`로 선택한 버튼을 찾습니다. 필터를 다시 그려도 부모 요소는 그대로 남으므로 새 버튼마다 이벤트를 다시 연결할 필요가 없습니다.

### 5.2 프로젝트 상태와 화면 갱신

[js/projects.js](js/projects.js)의 `projectState`에 요청 상태(`phase`), 저장소 목록(`items`), 선택 언어(`language`), 표시 개수(`limit`)를 모았습니다. 화면을 다시 그릴 때 이 객체를 기준으로 필터와 카드를 함께 갱신하므로 같은 상태에서 어떤 결과가 표시될지 예측할 수 있습니다. 예를 들어 **더 보기**로 12개까지 펼친 뒤 언어를 바꾸면 표시 개수를 6개로 초기화해 새 언어에 해당하는 카드만 최대 6개 보여 줍니다.

| 사용자 행동 또는 요청 | 변경되는 상태 | DOM 업데이트 |
| --- | --- | --- |
| 테마 버튼 클릭 | 테마 선택값과 `localStorage` | `renderTheme()`가 `data-theme`와 버튼의 접근성 이름 변경 |
| 저장소 요청 시작·완료 | `projectState.phase`, `projectState.items` | `renderProjects()`가 로딩, 카드, 빈 목록, 오류 중 해당 화면 표시 |
| 언어 필터 클릭 | `projectState.language`, `projectState.limit` | `renderProjects()`가 필터 선택 표시를 갱신하고 `renderCards()`로 목록을 다시 그림 |
| 프로젝트 더 보기 클릭 | `projectState.limit`을 6만큼 증가 | `renderCards()`가 카드 목록과 더 보기 버튼의 표시 여부를 갱신 |
| 폼 입력 | 필드별 유효성 검사 결과 | `validate()`가 `aria-invalid`와 오류 문구의 `textContent` 변경 |

[프로젝트 코드](js/projects.js)에서는 구조분해 할당으로 저장소의 이름, 설명, 언어와 수정일을 꺼냅니다. 화살표 함수와 `filter()`, `map()`, `forEach()`로 목록을 선별하고 카드와 필터 버튼을 생성합니다. 고정 마크업은 템플릿 리터럴과 `innerHTML`로 구성하고 API에서 받은 제목과 설명은 `textContent`로 넣습니다.

## 6. 보너스 과제

| 항목 | 상태 | 구현 내용 |
| --- | --- | --- |
| 프로젝트 필터링 | 구현 | 저장소의 주 언어로 필터 버튼을 생성하고 `filter()` 적용 |
| 타이핑 효과 | 구현 | Hero에서 플레이어 정보가 한 글자씩 표시됨 |
| 시스템 다크 모드 감지 | 구현 | 저장된 선택이 없으면 `prefers-color-scheme` 적용 |
| 폼 실제 전송 | 미구현 | Formspree·EmailJS 연동 없이 기본 메일 앱 사용 |

## 7. 실행 화면

### 데스크톱 · 라이트 모드

![데스크톱에서 본 픽셀 작업실과 내비게이션](images/screenshots/desktop.jpg)

### 모바일 · 라이트 모드와 다크 모드

<img src="images/screenshots/mobile.jpg" width="300" alt="모바일 라이트 모드의 작업실과 햄버거 메뉴"> <img src="images/screenshots/mobile-dark.jpg" width="300" alt="모바일 다크 모드의 작업실과 햄버거 메뉴">

### 데스크톱 · 다크 모드

![데스크톱 다크 모드의 작업실과 테마 전환 버튼](images/screenshots/desktop-dark.jpg)

<details>
<summary>대표 프로젝트와 문의 폼 화면 보기</summary>

![대표 프로젝트 카드와 화면 확대 버튼](images/screenshots/projects.jpg)

![문의 폼과 이메일 주소 복사 버튼](images/screenshots/contact.jpg)

</details>

## 8. 자료 출처

- 작업실 배경은 이미지 생성 도구로 제작했고, 픽셀 캐릭터와 소품은 SVG로 그렸습니다.
- 대표작 이미지는 [줍줍각 저장소의 화면 캡처](https://github.com/byeongchan/codyssey_final/blob/main/docs/screenshots/carousel-desktop.png)와 [AI Study Coach](https://github.com/byeongchan/codyssey_a1_3)의 로컬 실행 화면을 사용했습니다.
- Google Fonts의 Noto Sans KR, Space Grotesk, JetBrains Mono, Press Start 2P를 사용했습니다. 기술 로고의 출처와 라이선스는 [아이콘 목록](images/icons/icons-credits.json)에 정리했습니다.
