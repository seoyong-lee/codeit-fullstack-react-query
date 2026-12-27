# 실습 #5. useMutation으로 할 일 추가하기

시작 브랜치: `5-useMutation` · 작업 브랜치: `practice/5-useMutation` · 실습 시간: 약 16분

## 1. 실습 목표

할 일 추가를 `useMutation`으로 바꾸고, 추가에 성공하면 관련 쿼리를 무효화해 목록을 갱신합니다.

| 구현 전 | 구현 후 |
| --- | --- |
| 추가해도 목록이 그대로 (새로고침해야 보임) | 새로고침 없이 추가한 할 일이 바로 보임 |

## 2. 기능 요구사항

- 할 일 목록을 조회하는 코드를 `page.jsx`에서 `TodoList` 컴포넌트 안으로 옮깁니다. `TodoList`는 props 없이 직접 데이터를 조회합니다.
- 홈에서 주석 처리된 `TodoForm`을 다시 표시합니다.
- `TodoForm`에서 `useMutation`으로 할 일을 추가합니다. 뮤테이션 함수는 `addTodo`입니다.
- 추가에 성공하면 입력창을 비우고 `["todos"]` 쿼리를 무효화합니다.
- 추가에 실패하면 `할 일을 추가하는 데 실패했습니다.`를 alert로 표시합니다.
- 추가하는 동안 버튼을 비활성화하고 `추가 중...`을 표시합니다.

## 3. 구현 범위

**제공되는 코드**

- 실습 #4의 풀이 코드
- API 함수 `addTodo` (할 일의 제목을 받아 `POST /todos` 요청)
- `TodoForm`의 화면(JSX)

**구현하지 않는 기능**

- 완료 여부 변경과 삭제 (다음 브랜치에 포함)

## 4. 동작 확인

| 확인 방법 | 예상 결과 |
| --- | --- |
| 할 일을 입력하고 추가 | 새로고침 없이 목록에 바로 표시됩니다. |
| Network 탭 보기 | `POST` 요청이 성공한 뒤 `GET /todos` 요청이 발생합니다. |
| 속도를 Slow 4G로 낮추고 추가 | 버튼에 `추가 중...`이 잠깐 표시됩니다. |
| json-server를 끄고 추가 | 실패 alert가 표시되고 입력한 내용은 그대로 남습니다. 확인한 뒤 다시 켭니다. |
| 빈 입력으로 추가 | 요청이 전송되지 않습니다. |

## 5. 실습 완료 체크리스트

- [ ] `TodoList`가 props 없이 직접 목록을 조회한다.
- [ ] 홈에 입력창과 추가 버튼이 보인다.
- [ ] 할 일을 추가하면 새로고침 없이 목록에 표시된다.
- [ ] 추가에 성공하면 입력창이 비워진다.
- [ ] 추가하는 동안 버튼이 비활성화되고 `추가 중...`이 표시된다.
- [ ] 추가에 실패하면 alert가 표시된다.

## 6. 구현 힌트

`useMutation`, `useQueryClient`, `invalidateQueries`, `onSuccess`, `onError`, `isPending`

`src/app/_components/TodoList.jsx` → `src/app/page.jsx` → `src/app/_components/TodoForm.jsx` 순서로 진행합니다.

<details>
<summary>추가 구현 힌트</summary>

- `useQueryClient()`로 쿼리 클라이언트를 가져와야 `invalidateQueries()`를 쓸 수 있습니다. 컴포넌트 안에서 호출합니다.
- `invalidateQueries`에는 `{ queryKey: ["todos"] }`처럼 객체를 넘깁니다.
- `mutate`는 `mutateAddTodo`, `isPending`은 `isAdding`이라는 이름으로 받으면 뮤테이션이 늘어나도 이름이 겹치지 않습니다.
- `mutateAddTodo`에는 이벤트 객체가 아니라 `title`을 넘깁니다.

</details>

## 7. 풀이 코드

실습을 마친 뒤 `6-pagination` 브랜치에서 풀이 코드를 확인할 수 있습니다.

```shell
git fetch origin
git show "origin/6-pagination:src/app/_components/TodoForm.jsx"
```
