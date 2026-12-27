# 시연 #1. useState · useEffect로 서버 상태 다루기

시작 브랜치: `1-useEffect` · 작업 브랜치: `practice/1-useEffect` · 시연 시간: 약 12분

수업에서는 강사가 시연합니다. 복습할 때 이 문서를 보고 직접 구현해 볼 수 있습니다.

## 1. 목표

React Query 없이 `useState`와 `useEffect`만으로 서버 데이터를 조회하고, 로딩과 오류를 직접 관리합니다.

| 구현 전 | 구현 후 |
| --- | --- |
| 코드에 직접 적어 둔 할 일 3개만 표시 | json-server(`db.json`)의 할 일 10개를 표시 |

## 2. 기능 요구사항

수정할 파일은 `src/app/page.jsx`입니다.

- `initialTodos`를 지우고 `todos`의 초깃값을 빈 배열로 바꿉니다.
- `useEffect`에서 `fetchTodos`를 호출하고 받은 데이터를 `todos`에 저장합니다.
- `isLoading` 상태(초깃값 `true`)를 만들고, 조회하는 동안 `로딩 중...`을 표시합니다.
- `error` 상태(초깃값 `null`)를 만들고, 오류가 발생하면 오류 메시지를 표시합니다.
- `try...catch...finally`로 오류 처리와 로딩 종료를 함께 처리합니다.

## 3. 구현 범위

**제공되는 코드**

- API 함수 `fetchTodos` (`src/lib/services/todos.js`)
- 할 일 목록을 표시하는 `TodoList` 컴포넌트

**구현하지 않는 기능**

- React Query 적용 (실습 #2)
- 할 일 추가 (실습 #5)

## 4. 동작 확인

| 확인 방법 | 예상 결과 |
| --- | --- |
| 홈 열기 | `db.json`의 할 일 10개가 표시됩니다. |
| Network 탭의 속도를 Slow 4G로 낮추고 새로고침 | `로딩 중...`이 잠깐 표시됩니다. |
| `fetchTodos`의 요청 주소를 잘못된 값으로 바꾸기 | 빨간 오류 메시지가 표시됩니다. 확인한 뒤 원래대로 되돌립니다. |
| 상세 페이지에 갔다가 홈으로 돌아오기 | 돌아올 때마다 `로딩 중...`부터 다시 표시됩니다. |

## 5. 완료 체크리스트

- [ ] 홈에 서버에서 조회한 할 일 10개가 표시된다.
- [ ] 조회하는 동안 `로딩 중...`이 표시된다.
- [ ] 조회에 실패하면 오류 메시지가 표시된다.
- [ ] 데이터 · 로딩 · 오류를 각각 state로 관리한다.

## 6. 구현 힌트

`useState`, `useEffect`, `try...catch...finally`

<details>
<summary>추가 구현 힌트</summary>

- 수정할 위치에 `TODO(수업 실습 #1)` 주석이 있습니다.
- 조회 함수 `loadTodos`는 `useEffect`의 콜백 함수 안에서 만들고 바로 호출합니다.
- 처음 한 번만 조회하도록 `useEffect`의 의존성 배열은 빈 배열로 둡니다.
- 로딩 종료는 성공과 실패 모두에서 실행되어야 하므로 `finally`에 씁니다.

</details>

## 7. 풀이 코드

`2-useQuery` 브랜치의 시작 코드가 이 시연의 풀이입니다.

```shell
git fetch origin
git show "origin/2-useQuery:src/app/page.jsx"
```
