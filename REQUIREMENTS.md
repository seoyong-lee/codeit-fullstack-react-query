# 실습 #2. useQuery로 할 일 조회하기

시작 브랜치: `2-useQuery` · 작업 브랜치: `practice/2-useQuery` · 실습 시간: 약 16분

## 1. 실습 목표

`QueryClientProvider`를 설정하고, `useState` · `useEffect`로 작성한 조회 코드를 `useQuery`로 바꿉니다.

| 구현 전 | 구현 후 |
| --- | --- |
| 페이지를 이동할 때마다 로딩 화면부터 다시 표시 | 다시 방문하면 캐시의 데이터를 바로 표시 |

## 2. 기능 요구사항

- 앱 전체를 `QueryClientProvider`로 감싸고 개발자 도구(`ReactQueryDevtools`)를 설정합니다.
- 홈의 할 일 목록을 `useQuery`로 조회합니다. 쿼리 키는 `["todos"]`입니다.
- 상세 페이지의 할 일을 `useQuery`로 조회합니다. 쿼리 키는 `["todos", id]`입니다.
- 로딩과 오류는 `isPending`과 `error`로 처리합니다.
- 화면에 보이는 동작은 구현 전과 같아야 합니다.

## 3. 구현 범위

**제공되는 코드**

- 시연 #1의 풀이 코드 (`useEffect` 방식)
- API 함수 `fetchTodos`, `fetchTodo`
- 로딩 · 오류 화면의 JSX
- `@tanstack/react-query`, `@tanstack/react-query-devtools` 패키지

**구현하지 않는 기능**

- 캐시 시간 설정 (시연 #3)

## 4. 동작 확인

| 확인 방법 | 예상 결과 |
| --- | --- |
| 홈과 상세 페이지 열기 | 시연 #1과 똑같이 목록과 상세가 표시됩니다. |
| 개발자 도구 열기 | `["todos"]`, `["todos","1"]` 같은 쿼리가 보입니다. |
| 상세에 갔다가 홈으로 돌아오기 | 목록이 로딩 화면 없이 바로 표시됩니다. |
| json-server를 끄고 새로고침 | 재시도 3번 뒤 오류 메시지가 표시됩니다. 확인한 뒤 다시 켭니다. |

## 5. 실습 완료 체크리스트

- [ ] 화면 구석에 개발자 도구 버튼이 보인다.
- [ ] 홈에 할 일 10개가 표시된다.
- [ ] 상세 페이지에 할 일 하나가 표시된다.
- [ ] 상세에 갔다가 홈으로 돌아오면 목록이 바로 표시된다.
- [ ] `page.jsx`에서 서버 데이터용 state 세 개와 `useEffect`가 사라졌다.

## 6. 구현 힌트

`QueryClient`, `QueryClientProvider`, `useQuery`, `queryKey`, `queryFn`

`src/app/providers.jsx` → `src/app/layout.jsx` → `src/app/page.jsx` → `src/app/[id]/page.jsx` 순서로 진행합니다.

<details>
<summary>추가 구현 힌트</summary>

- `providers.jsx` 맨 위에 `"use client"`를 선언합니다.
- `QueryClient`는 컴포넌트 안에서 `useState(() => new QueryClient())`로 한 번만 만듭니다.
- `No QueryClient set` 오류가 나면 `layout.jsx`에서 `children`을 `Providers`로 감쌌는지 확인합니다.
- 상세 페이지의 쿼리 함수는 `() => fetchTodo(id)`처럼 화살표 함수로 감쌉니다.
- import 경로는 `react-query`가 아니라 `@tanstack/react-query`입니다.

</details>

## 7. 풀이 코드

실습을 마친 뒤 `3-caching` 브랜치에서 풀이 코드를 확인할 수 있습니다.

```shell
git fetch origin
git show "origin/3-caching:src/app/providers.jsx"
git show "origin/3-caching:src/app/page.jsx"
```
