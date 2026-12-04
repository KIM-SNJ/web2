# Rain World Wiki (React) — 기존 프로젝트에 추가하는 방법

기존 HTML/CSS 레인월드 위키를 React 함수 컴포넌트로 옮긴 것입니다.
새 프로젝트를 만들지 않고, 이미 있는 React 프로젝트에 폴더 두 개를 넣어서 사용합니다.
수업자료(1~13장)의 문법만 사용했고, 추가로 설치할 패키지는 없습니다.

## 1. 폴더 넣기

압축을 풀면 `src`와 `public` 폴더가 나옵니다. 기존 프로젝트의 같은 이름 폴더에 합칩니다.
모든 파일이 `rainworld`라는 전용 폴더 안에 있으므로 기존 파일을 덮어쓰지 않습니다.

```
(기존 프로젝트)/
  src/
    rainworld/        ← 위키 코드 전체 (이 폴더를 넣는다)
  public/
    rainworld/        ← 위키 이미지 전체 (이 폴더를 넣는다)
```

## 2. 화면에 연결하기

위키 전체가 `RainWorldApp` 컴포넌트 하나로 되어 있습니다. 기존 프로젝트에서 이 컴포넌트를 불러와 렌더링하면 됩니다.

**방법 A. 시작 파일에서 바로 보여 주기** (`src/index.js`, Vite 프로젝트라면 `src/main.jsx`)

```js
import RainWorldApp from './rainworld/RainWorldApp';   // 추가

root.render(
    <React.StrictMode>
        <RainWorldApp />                                 {/* 기존 컴포넌트 대신 */}
    </React.StrictMode>
);
```

**방법 B. 기존 App 안에 넣기** (`src/App.js` 또는 `src/App.jsx`)

```js
import RainWorldApp from './rainworld/RainWorldApp';

function App() {
    return <RainWorldApp />;
}
```

CSS는 `RainWorldApp.jsx`가 스스로 불러오므로 따로 import 하지 않아도 됩니다.

## 3. 기존 프로젝트와 섞이지 않게 한 것

- **파일**: 코드와 이미지를 모두 `rainworld` 폴더 안에 두었습니다.
- **스타일**: `RainWorld.css`의 모든 규칙은 `.rw-app` 안에서만 적용됩니다. 기존 페이지의 모양을 바꾸지 않고,
  기존 프로젝트의 `button`, `h1`, `.card` 같은 스타일도 위키 안으로 들어오지 않게 막았습니다.
- **body**: 위키가 화면에 있는 동안에만 body 여백을 없애고 탭 제목을 "Rain World Wiki"로 바꿉니다.
  위키가 화면에서 사라지면 원래대로 돌아갑니다.
- **저장 값**: 브라우저 저장 키는 모두 `rw-`로 시작합니다.

## 폴더 구조

```
public/rainworld/       이미지 (creatures, slugcats, items, foods, achievements, ui)
src/rainworld/
  RainWorldApp.jsx      위키 전체 (페이지 전환, 북마크·최근 본 문서 상태)
  RainWorld.css         전체 스타일
  hooks/
    useLocalStorage.js  브라우저에 저장되는 state (커스텀 훅)
    useSpoiler.js       스포일러 열기/닫기 (커스텀 훅)
  data/                 화면에 보이는 모든 내용 (여기만 고치면 내용이 바뀝니다)
    creatures.js        생물 45종
    slugcats.js         슬러그캣 3종
    items.js            아이템 15종, 음식 6종, 업적 15종
    regions.js          월드 맵 구역 14곳과 출몰 목록
    specs.js            시스템 사양
    entries.js          문서 찾기 도우미
  components/           여러 페이지가 함께 쓰는 부품
  pages/                페이지
```

## 페이지

| 메뉴 | 파일 | 내용 |
|---|---|---|
| 홈 | `HomePage.jsx` | 히어로, 게임 개요, 카테고리 메뉴, 최근 본 문서 |
| 슬러그캣 | `SlugcatPage.jsx` | 특징, 난이도 |
| 생물 도감 | `CreatureListPage.jsx` | 검색, 분류 필터, 적대 안의 도마뱀 하위 탭, 스포일러 가림막 |
| 생물 도감 > 생태계 시스템 | `EcosystemPage.jsx` | 기존 위키 본문 (목차, 접기/펼치기, 스크롤 강조) |
| 아이템·음식·업적 | `CatalogPage.jsx` | 세 메뉴가 같은 컴포넌트를 props만 바꿔 사용 |
| 상세 | `DetailPage.jsx` | 모든 문서의 상세 페이지 |
| 월드 맵 | `MapPage.jsx` | 구역별 출몰 요소, 나만의 마크 추가·삭제, 확대·축소 |
| 시스템 사양 | `SpecPage.jsx` | 최소/권장 사양 탭 |
| 북마크 | `BookmarkPage.jsx` | 즐겨찾기한 문서 모아 보기 |

## 내용 채우는 법

각 문서의 본문은 `src/rainworld/data` 파일에 들어 있습니다. 항목을 비워 두면 화면에 "내용 준비 중입니다."로 표시됩니다.

생물 (`creatures.js`):

```js
creature('batfly', '박쥐파리', 'defensive', {
    en: 'Batfly',                                  // 영문명 (검색에도 쓰임)
    summary: '카드에 보이는 한 줄 설명',
    overview: ['개요 첫 문단', '개요 둘째 문단'],
    habitat: ['출몰 지역에 덧붙일 설명'],
    tips: ['대처법 문단'],
    story: ['스포일러로 가려지는 문단'],          // 있을 때만 스토리 섹션이 생김
}),
```

아이템·음식·업적 (`items.js`):

```js
entry('item', 'items', 'spear', '창', 'power', {
    summary: '한 줄 설명',
    overview: ['개요'],
    effect: ['효과'],          // 아이템·음식
    location: ['획득 위치'],   // 아이템·음식
    condition: ['달성 조건'],  // 업적
    tips: ['달성 팁'],         // 업적
    secret: true,              // 업적: 조건과 팁을 스포일러 가림막 안에 넣음
}),
```

구역별 출몰 목록은 `regions.js`의 `creatures`, `items`, `foods` 배열에 id를 적습니다.
구역 표시 위치는 `x`, `y`(지도 왼쪽·위쪽 기준 %)로 조정합니다.


## 본문 내용에 대해

생물, 아이템, 음식, 업적, 슬러그캣의 본문은 Rain World 공식 위키(rainworld.miraheze.org)의 내용을 확인해
직접 다시 쓴 것입니다. 아래 항목은 확인이 덜 된 부분이므로 한 번 살펴봐 주세요.

- `creatures.js`의 **공허 알**: 사진만으로는 어떤 존재인지 확실하지 않아 Void Spawn으로 보고 썼습니다.
- `creatures.js`의 **도마뱀 종류별 출몰 지역**(`regions.js`): 일부는 기억에 의존해 적었습니다.

## 수업 내용이 쓰인 곳 (보고서용)

| 장 | 내용 | 사용한 곳 |
|---|---|---|
| 3~4장 | JSX, 엘리먼트 렌더링 | 모든 컴포넌트 |
| 5장 | 함수 컴포넌트와 props | `EntryCard`, `PageHeader`, `FilterButtons` 등 모든 부품 |
| 6~7장 | state, `useState` | 검색어, 필터, 탭, 확대 배율, 메뉴 열림 상태 |
| 7장 | `useEffect` | 스크롤 위치에 따른 목차 강조(`WikiArticle`), 저장(`useLocalStorage`), 페이지 이동 시 맨 위로·탭 제목 변경과 정리(`RainWorldApp`) |
| 7장 | `useMemo` | 검색·필터 결과 계산(`CreatureListPage`, `CatalogPage`) |
| 7장 | `useCallback` | 페이지 이동, 문서 열기, 북마크 함수(`RainWorldApp`) |
| 7장 | `useRef` | 검색창 포커스(`SearchBar`), 지도 클릭 좌표 계산(`MapPage`) |
| 7장 | 커스텀 훅 | `useLocalStorage`, `useSpoiler` |
| 8장 | 이벤트 핸들링 | 버튼 클릭, 입력 변경, 지도 클릭(이벤트 객체의 좌표 사용) |
| 9장 | 조건부 렌더링 | 페이지 전환(`RainWorldApp`), 빈 결과 안내, 스포일러 가림막, 도마뱀 하위 탭 |
| 10장 | 리스트와 키 | 카드 목록, 목차, 지도 구역과 마크, 사양 표 |
| 11장 | 폼(제어 컴포넌트) | 검색창(`SearchBar`), 마크 등록 폼(`MarkForm`의 select·input) |
| 12장 | state 끌어올리기 | 북마크·최근 본 문서를 `RainWorldApp`에 두고 props로 전달, `MarkForm` → `MapPage` |
| 13장 | 합성 | `PageHeader`·`SpoilerBox`·`EntryCard`의 `children`, `CatalogPage`를 세 메뉴가 재사용 |

리액트 문법이 아닌 브라우저 기능은 두 가지를 사용했습니다.

- `localStorage`: 북마크, 최근 본 문서, 지도 마크를 새로고침 후에도 유지
- `getBoundingClientRect()`: 지도에서 클릭한 위치를 % 좌표로 계산

## 브라우저에 저장되는 값

| 키 | 내용 |
|---|---|
| `rw-bookmarks` | 북마크한 문서 목록 |
| `rw-recent` | 최근 본 문서 (최대 8개) |
| `rw-map-marks` | 지도에 추가한 마크 |
