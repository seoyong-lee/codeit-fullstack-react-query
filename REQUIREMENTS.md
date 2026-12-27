# 시연 #7. 더 불러오기와 무한 스크롤

시작 브랜치: `7-infinite` · 작업 브랜치: `practice/7-infinite` · 시연 시간: 약 7분

수업에서는 강사가 1단계를 시연합니다. 2단계와 3단계는 복습할 때 직접 구현합니다.

## 1. 목표

`useInfiniteQuery`로 데이터를 이어 붙여 보여 주는 더 불러오기와 무한 스크롤을 만듭니다.

| 경로 | 구현 전 | 구현 후 |
| --- | --- | --- |
| `/load-more` | 오류 화면 표시 | `더 보기`를 누를 때마다 5개씩 추가 |
| `/infinite-scroll` | 할 일이 표시되지 않음 | 스크롤을 내리면 이어서 불러옴 |

## 2. 기능 요구사항

### 1단계. 더 불러오기 (`src/app/load-more/page.jsx`)

- 시작 코드의 오류 두 곳을 찾아 고칩니다.
- 여러 페이지의 할 일을 하나의 목록으로 표시합니다.
- 다음 페이지가 없으면 `더 보기` 버튼을 표시하지 않습니다.
- 조회하는 동안에는 `더 보기` 버튼을 비활성화합니다.

### 2단계. 커스텀 훅으로 정리하기 (복습)

- `useInfiniteQuery` 부분을 `src/hooks/useInfiniteTodos.js`로 옮깁니다.
- 더 불러오기 페이지에서 이 훅을 사용합니다.

### 3단계. 무한 스크롤 (복습)

- `src/app/infinite-scroll/page.jsx`의 `useEffect` 안에 다음 페이지를 불러오는 코드를 작성합니다.
- 관찰 대상이 화면에 보이고, 다음 페이지가 있고, 조회 중이 아닐 때만 불러옵니다.

## 3. 구현 범위

**제공되는 코드**

- 실습 #6의 풀이 코드
- 더 불러오기 페이지와 무한 스크롤 페이지의 화면
- API 함수 `fetchInfiniteTodos`
- 비어 있는 커스텀 훅 파일 `src/hooks/useInfiniteTodos.js`
- `react-intersection-observer` 패키지

**구현하지 않는 기능**

- 좋아요 (시연 #8)

## 4. 동작 확인

| 확인 방법 | 예상 결과 |
| --- | --- |
| `/load-more`에서 `더 보기` 누르기 | 할 일이 5개씩 늘어납니다. |
| 32개를 모두 불러오기 | `더 보기` 버튼이 사라집니다. |
| `/infinite-scroll`에서 스크롤 내리기 | 32개까지 이어서 불러옵니다. |
| 개발자 도구 보기 | `["todos","infinite"]` 쿼리 하나에 페이지가 쌓입니다. |

## 5. 완료 체크리스트

- [ ] 더 불러오기 페이지에 처음 5개가 표시된다.
- [ ] `더 보기`를 누를 때마다 5개씩 늘어난다.
- [ ] 모두 불러오면 `더 보기` 버튼이 사라진다.
- [ ] (복습) 더 불러오기 페이지가 `useInfiniteTodos` 훅을 사용한다.
- [ ] (복습) 무한 스크롤 페이지가 스크롤에 맞춰 다음 페이지를 불러온다.

## 6. 구현 힌트

`useInfiniteQuery`, `pages`, `getNextPageParam`, `fetchNextPage`, `hasNextPage`, `isFetching`

<details>
<summary>추가 구현 힌트</summary>

- `data`는 배열이 아니라 `pages`와 `pageParams`를 가진 객체입니다. 콘솔에 찍힌 값을 먼저 확인합니다.
- `getNextPageParam`은 다음 페이지 번호나 `undefined`를 반환해야 합니다.
- 더 불러오기와 무한 스크롤은 같은 `useInfiniteQuery()`를 쓰고, `fetchNextPage()`를 호출하는 조건만 다릅니다.
- 커스텀 훅에서는 `select` 옵션으로 여러 페이지의 `todos`를 배열 하나로 합칠 수 있습니다.

</details>

## 7. 풀이 코드

`8-optimistic` 브랜치의 시작 코드가 이 시연의 풀이입니다.

```shell
git fetch origin
git show "origin/8-optimistic:src/hooks/useInfiniteTodos.js"
git show "origin/8-optimistic:src/app/infinite-scroll/page.jsx"
```
