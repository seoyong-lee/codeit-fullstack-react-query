# 실습 #4. 쿼리 옵션 활용하기

시작 브랜치: `4-options` · 작업 브랜치: `practice/4-options` · 실습 시간: 약 8분

## 1. 실습 목표

`select`로 필요한 데이터만 선택하고, `QueryCache`의 `onError`로 쿼리 오류를 한곳에서 처리합니다.

| 경로 | 구현 전 | 구현 후 |
| --- | --- | --- |
| `/completed` | 모든 할 일 표시 | 완료된 할 일만 표시 |
| `/999` | 화면에 오류 문구만 표시 | 오류 문구와 함께 쿼리 이름을 담은 alert 표시 |

## 2. 기능 요구사항

### select

- `src/app/completed/page.jsx`의 `useQuery`에 `select`를 넣어 `completed`가 `true`인 할 일만 남깁니다.
- 쿼리 키는 홈과 같은 `["todos"]`를 그대로 씁니다.

### 공통 오류 처리

- `src/providers/QueryProvider.jsx`의 `QueryCache`에 `onError`를 넣어 쿼리에서 오류가 나면 alert로 알려 줍니다.
- alert에는 `query.meta?.name`과 `error.message`를 함께 표시합니다. 이름이 없는 쿼리는 `알 수 없는 쿼리`로 표시합니다.
- 상세 페이지(`src/app/[id]/page.jsx`)의 `useQuery`에 `meta: { name: "todos 상세" }`를 추가합니다.

## 3. 구현 범위

**제공되는 코드**

- 시연 #3까지의 코드 (설정은 `src/providers/QueryProvider.jsx`로 이동)
- 완료 목록 페이지(`/completed`)
- 수정할 위치를 표시한 `TODO(수업 실습 #4)` 주석
- 오류를 바로 확인하기 위한 재시도 비활성화(`retry: false`)

**구현하지 않는 기능**

- enabled 테스트 페이지(`/enabled-test`)의 `TODO(미니 실습 · enabled)` (6교시 미니 실습)
- 할 일 추가 (실습 #5)

## 4. 동작 확인

| 확인 방법 | 예상 결과 |
| --- | --- |
| `/completed` 열기 | 완료된 할 일만 표시됩니다. |
| 홈 열기 | 할 일 10개가 모두 표시됩니다. |
| 개발자 도구에서 `["todos"]` 쿼리 보기 | 캐시의 데이터는 10개 그대로입니다. |
| `onError`만 넣고 `/999`로 접속 | `오류 발생: 알 수 없는 쿼리 - 할 일을 찾을 수 없습니다.` alert가 표시됩니다. |
| 상세 쿼리에 `meta`를 넣고 `/999`로 접속 | alert의 이름이 `todos 상세`로 바뀝니다. |

개발자 도구의 Trigger Error 버튼으로는 확인할 수 없습니다. 이 버튼은 쿼리 상태만 오류로 바꾸고 쿼리 함수를 실행하지 않아서 `onError`가 호출되지 않습니다.

## 5. 실습 완료 체크리스트

- [ ] 완료 목록에는 완료된 할 일만 표시된다.
- [ ] 홈에는 할 일 10개가 그대로 표시된다.
- [ ] `/999`로 접속하면 오류 내용을 담은 alert가 표시된다.
- [ ] alert에 쿼리 이름 `todos 상세`가 표시된다.

## 6. 구현 힌트

`select`, `filter`, `QueryCache`, `onError`, `meta`

<details>
<summary>추가 구현 힌트</summary>

- `select`는 컴포넌트가 받는 `data`만 변환하고 캐시의 데이터는 바꾸지 않습니다.
- `select`에는 조회한 데이터를 받아 새 값을 반환하는 함수를 넣습니다.
- `QueryCache`의 `onError`는 `(error, query)`를 받습니다. `new QueryCache({ onError })`처럼 객체로 넘깁니다.
- `meta`에 넣은 값은 `onError`에서 `query.meta`로 꺼낼 수 있습니다.

</details>

## 7. 풀이 코드

실습을 마친 뒤 `5-useMutation` 브랜치에서 풀이 코드를 확인할 수 있습니다.

```shell
git fetch origin
git show "origin/5-useMutation:src/app/completed/page.jsx"
git show "origin/5-useMutation:src/providers/QueryProvider.jsx"
git show "origin/5-useMutation:src/app/[id]/page.jsx"
```
