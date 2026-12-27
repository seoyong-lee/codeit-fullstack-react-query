# 시연 #8. 낙관적 업데이트로 좋아요 만들기

시작 브랜치: `8-optimistic` · 작업 브랜치: `practice/8-optimistic` · 시연 시간: 약 7분

수업에서는 강사가 시연합니다. 복습할 때 이 문서를 보고 직접 구현해 볼 수 있습니다.

## 1. 목표

좋아요를 누르면 서버 응답을 기다리지 않고 화면을 먼저 바꾸고, 실패하면 되돌립니다.

| 구현 전 | 구현 후 |
| --- | --- |
| 서버 응답을 받은 뒤에야 하트가 바뀜 | 누르자마자 하트가 바뀌고, 실패하면 원래대로 돌아옴 |

## 2. 기능 요구사항

수정할 파일은 `src/app/_components/TodoList.jsx`의 `toggleLikeMutation`입니다.

- 좋아요를 누르면 서버 응답이 오기 전에 캐시의 `liked`를 먼저 바꿉니다.
- 캐시를 바꾸기 전에 진행 중인 조회를 취소하고 이전 데이터를 저장해 둡니다.
- 요청이 실패하면 저장해 둔 이전 데이터로 복원합니다.
- 요청이 끝나면 쿼리를 무효화해 서버 데이터를 다시 조회합니다.
- 재조회가 끝날 때까지 좋아요 버튼을 비활성화합니다.

## 3. 구현 범위

**제공되는 코드**

- 시연 #7의 풀이 코드
- 좋아요 버튼과 API 함수 `toggleTodoLike`
- 서버 응답을 받은 뒤 목록을 다시 조회하는 방식의 `toggleLikeMutation`

**구현하지 않는 기능**

- 완료 여부 변경과 삭제의 낙관적 업데이트

## 4. 동작 확인

| 확인 방법 | 예상 결과 |
| --- | --- |
| Network 탭의 속도를 3G로 낮추고 좋아요 누르기 | 누르자마자 하트가 바뀝니다. |
| 재조회가 끝나기 전에 다시 누르기 | 버튼이 비활성화되어 눌리지 않습니다. |
| `toggleTodoLike`의 요청 주소를 잠시 잘못된 값으로 바꾸고 누르기 | 하트가 잠깐 바뀌었다가 원래대로 돌아옵니다. 확인한 뒤 되돌립니다. |

## 5. 완료 체크리스트

- [ ] 느린 네트워크에서도 좋아요를 누르자마자 하트가 바뀐다.
- [ ] 요청이 실패하면 하트가 원래대로 돌아온다.
- [ ] 요청이 끝나면 서버 데이터로 다시 조회한다.
- [ ] 재조회가 끝날 때까지 버튼이 비활성화된다.

## 6. 구현 힌트

`onMutate`, `onError`, `onSettled`, `cancelQueries`, `getQueryData`, `setQueryData`

<details>
<summary>추가 구현 힌트</summary>

- 쿼리 키는 `["todos", "page", currentPage]`입니다.
- 이 캐시의 데이터는 배열이 아니라 `{ todos, totalPages, ... }` 객체입니다. `setQueryData`에서 같은 구조로 새 값을 만듭니다.
- `onMutate`가 반환한 값은 `onError`와 `onSettled`에서 받을 수 있습니다.
- `onSettled`에서 `invalidateQueries`를 `await`하면 재조회가 끝날 때까지 `isPending`이 유지됩니다.

</details>

## 7. 풀이 코드

`9-complete` 브랜치의 코드가 이 시연의 풀이입니다.

```shell
git fetch origin
git show "origin/9-complete:src/app/_components/TodoList.jsx"
```
