# 실습 #6. 페이지네이션 적용하기

시작 브랜치: `6-pagination` · 작업 브랜치: `practice/6-pagination` · 실습 시간: 약 17분

## 1. 실습 목표

페이지 번호를 쿼리 키에 포함해 페이지별 데이터를 따로 관리하는 페이지네이션을 만듭니다.

| 구현 전 | 구현 후 |
| --- | --- |
| 할 일 32개가 한 화면에 모두 표시 | 한 페이지에 5개씩, 페이지 버튼 7개 표시 |

## 2. 기능 요구사항

- `fetchTodos`를 `page`를 받는 제공 코드로 교체합니다. 반환값은 `{ todos, totalPages, currentPage }` 객체입니다.
- 쿼리 키에 `currentPage`를 넣어 페이지마다 따로 캐싱합니다. 쿼리 키는 `["todos", "page", currentPage]`입니다.
- 쿼리 함수는 `fetchTodos`에 `page`를 전달하는 화살표 함수로 작성합니다.
- `data`를 `todosData`로 받아 목록과 페이지 버튼(`Pagination`)에 연결합니다.

## 3. 구현 범위

**제공되는 코드**

- 실습 #5의 풀이 코드와 완료 여부 변경 · 삭제 기능
- 페이지 버튼을 표시하는 `Pagination` 컴포넌트 (`src/components/Pagination.jsx`)
- `page`를 받는 `fetchTodos` 코드 (`src/lib/services/todos.js`에 주석으로 포함)
- 전체 목록을 받는 `fetchAllTodos` (완료 목록 · enabled 테스트 페이지에서 사용)
- 할 일 32개가 들어 있는 `db.json`

**구현하지 않는 기능**

- `placeholderData`, prefetch (도전 과제)

## 4. 동작 확인

| 확인 방법 | 예상 결과 |
| --- | --- |
| 홈 열기 | 한 페이지에 할 일이 5개씩, 페이지 버튼이 7개 표시됩니다. |
| 페이지를 이동한 뒤 개발자 도구 보기 | `["todos","page",2]` 같은 쿼리가 페이지마다 생깁니다. |
| 10초 안에 이미 본 페이지로 돌아가기 | 요청 없이 바로 표시됩니다. |
| 완료 목록 페이지 열기 | 이전과 똑같이 동작합니다. |
| 2페이지에서 할 일 추가하기 | 현재 페이지의 목록이 갱신됩니다. |

## 5. 실습 완료 체크리스트

- [ ] 한 페이지에 할 일이 5개씩 표시된다.
- [ ] 페이지 버튼이 7개 표시된다.
- [ ] 페이지 버튼을 누르면 해당 페이지의 목록으로 바뀐다.
- [ ] 개발자 도구에 페이지별 쿼리가 따로 생긴다.
- [ ] 할 일을 추가하면 현재 페이지의 목록이 갱신된다.

## 6. 구현 힌트

`queryKey`, `queryFn`, `Pagination`

`src/lib/services/todos.js` → `src/app/_components/TodoList.jsx` 순서로 진행합니다. 수정할 위치에 `TODO(수업 실습 #6)` 주석이 있습니다.

<details>
<summary>추가 구현 힌트</summary>

- 기존 `fetchTodos`를 지우고 바로 아래 주석 처리된 제공 코드의 주석을 풉니다.
- `fetchTodos`는 객체를 매개변수로 받습니다. `fetchTodos({ page: currentPage })`처럼 호출합니다.
- API 함수를 바꾼 직후에는 화면에 오류가 날 수 있습니다. 쿼리 키와 쿼리 함수까지 바꾸면 다시 표시됩니다.
- 최초 조회 중이거나 실패하면 `todosData`가 `undefined`입니다. `isPending`과 `error`를 모두 처리한 뒤에 구조 분해합니다.

</details>

## 7. 도전 과제

- `placeholderData: keepPreviousData`를 넣고, Network 속도를 낮춘 상태에서 페이지를 넘길 때 화면 전환이 어떻게 달라지는지 확인해 보세요.

## 8. 풀이 코드

실습을 마친 뒤 `7-infinite` 브랜치에서 풀이 코드를 확인할 수 있습니다.

```shell
git fetch origin
git show "origin/7-infinite:src/app/_components/TodoList.jsx"
```
