# STUDIO TAMA 웹사이트

스튜디오 타마의 포트폴리오 사이트예요. Next.js + React + TypeScript + Tailwind CSS로 만들었어요.

- 공개 주소: https://noraneko91.github.io/studio-tama-site/
- `main` 브랜치에 push하면 1~2분 뒤 자동으로 배포돼요. (`.github/workflows/pages.yml`)

## 내 PC에서 보기

```bash
npm install     # 처음 한 번
npm run dev     # http://localhost:3000
```

## 어디를 고치면 되나요?

| 바꾸고 싶은 것 | 파일 |
|---|---|
| 프로젝트 추가 · 수정 | `data/projects.ts` + `public/images/projects/<slug>/` 사진 폴더 |
| 언론 보도 (About 페이지의 Press) | `data/press.ts` |
| 연락처, 소개 글, 서비스, 진행 과정 | `data/site.ts` |
| 색 · 글씨체 · 애니메이션 | `app/globals.css` |
| 페이지 구성 | `app/page.tsx`(메인), `app/projects/`, `app/about/`, `app/contact/` |

## 포트폴리오 추가하기

### 1. 사진 폴더 만들기

`public/images/projects/` 안에 영문 소문자와 `-`로 폴더를 만들고 사진을 넣어요.

```
public/images/projects/new-project/
  01.jpg   ← 대표 사진 (목록 카드에 보여요. 세로 사진 추천)
  02.jpg
  03.jpg
  ...
```

- 파일 이름 순서대로 보여요. `01.jpg, 02.jpg …`처럼 번호를 붙이면 편해요.
- 긴 쪽이 **1,800px 이하**, 장당 **500KB 이하**의 JPG를 추천해요. (사이트가 빨리 열려요)
- 사진 크기(가로·세로)는 적지 않아도 돼요. `npm run dev`나 `npm run build`를 할 때 자동으로 읽어요.

### 2. `data/projects.ts`에 항목 추가하기

`const entries = [` 아래에 아무 위치에나 추가하면 돼요. 날짜순으로 자동 정렬돼요.

가장 간단한 모양 (사진은 폴더 순서대로 모두 보여요):

```ts
  {
    slug: "new-project",            // 사진 폴더 이름 = 주소 /projects/new-project
    name: "NEW BRAND",              // 브랜드 이름
    place: "Seongsu Flagship",      // 지점 · 부제
    client: "NEW BRAND",
    category: "Retail",             // "Retail" 또는 "F&B"
    type: "Flagship Store",
    location: "Seongdong-gu, Seoul",
    date: "2026.10",                // 월을 모르면 "2026"
    area: "120㎡",
  },
```

설명과 공간별 묶음까지 넣는 모양:

```ts
  {
    slug: "new-project",
    // ...위와 같은 정보...
    concept: {
      title: "Concept title",
      lead: "One-line summary (optional)",
      body: ["First paragraph", "Second paragraph"],
      ko: {                                                   // KR 버튼용 한국어 (없어도 돼요)
        title: "콘셉트 제목",
        lead: "한 줄 요약",
        body: ["첫 번째 문단", "두 번째 문단"],
      },
    },
    sections: [
      { photos: ["02.jpg", "03.jpg"] },                       // 제목 없는 묶음
      {
        title: "1F Entrance",
        text: "Space description",
        textKo: "공간 설명",                                   // KR 버튼용 한국어 (없어도 돼요)
        photos: ["04.jpg", "05.jpg", "06.jpg"],
      },
    ],
  },
```

- 사이트 기본 글은 영문이고, 헤더의 **EN | KR** 버튼을 누르면 한국어가 보여요. `ko`, `textKo`를 비워 두면 KR에서도 영문이 그대로 나와요.
- `cover: "05.jpg"`처럼 적으면 대표 사진을 바꿀 수 있어요. (기본은 첫 사진)
- `sections`에 없는 파일 이름을 적으면 `npm run dev` 화면에 「사진을 찾을 수 없어요」라고 알려줘요.

### 3. 확인하고 올리기

```bash
npm run dev     # localhost:3000에서 확인
git add .
git commit -m "프로젝트 추가: NEW BRAND"
git push
```

### 언론 보도 추가

`data/press.ts`에 한 줄 추가해요. `project`에는 프로젝트의 `slug`를 적어요.

```ts
  { publication: "Wallpaper*", kind: "Online", project: "new-project" },
```
