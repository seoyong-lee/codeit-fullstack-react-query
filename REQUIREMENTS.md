# 실습 #4. 쿼리 옵션 활용하기

시작 브랜치: `4-options` · 작업 브랜치: `practice/4-options` · 실습 시간: 약 9분

## 1. 실습 목표

`select`로 필요한 데이터만 선택하고 `enabled`로 쿼리 실행을 제어합니다. 공통 오류 처리는 도전 과제입니다.

| 경로 | 구현 전 | 구현 후 |
| --- | --- | --- |
| `/completed` | 모든 할 일 표시 | 완료된 할 일만 표시 |
| `/enabled-test` | 버튼을 눌러도 조회하지 않음 (`enabled: false`) | 버튼을 눌러 활성화했을 때만 조회 |

## 2. 기능 요구사항

### select

- `src/app/completed/page.jsx`의 `useQuery`에 `select`를 넣어 `completed`가 `true`인 할 일만 남깁니다.
- 쿼리 키는 홈과 같은 `["todos"]`를 그대로 씁니다.

### enabled

- `src/app/enabled-test/page.jsx`의 `useQuery`에는 `enabled: false`가 들어 있습니다. `false` 대신 `isEnabled` 상태를 넣습니다.
- 버튼을 누를 때마다 `isEnabled`를 `true` 또는 `false`로 바꿉니다.

## 3. 구현 범위

**제공되는 코드**

- 시연 #3까지의 코드 (설정은 `src/providers/QueryProvider.jsx`로 이동)
- 완료 목록 페이지(`/completed`)와 enabled 테스트 페이지(`/enabled-test`)
- 수정할 위치를 표시한 `TODO(수업 실습 #4)` 주석
- 오류를 바로 확인하기 위한 재시도 비활성화(`retry: false`)

**구현하지 않는 기능**

- 할 일 추가 (실습 #5)

## 4. 동작 확인

| 확인 방법 | 예상 결과 |
| --- | --- |
| `/completed` 열기 | 완료된 할 일만 표시됩니다. |
| 홈 열기 | 할 일 10개가 모두 표시됩니다. |
| 개발자 도구에서 `["todos"]` 쿼리 보기 | 캐시의 데이터는 10개 그대로입니다. |
| `/enabled-test`를 열고 Network 탭 보기 | 버튼을 누르기 전에는 `/todos` 요청이 없습니다. |
| `/enabled-test`에서 버튼 누르기 | 요청이 전송되고 목록이 표시됩니다. |
| 버튼을 한 번 더 눌러 비활성화하기 | 캐시에 남은 목록은 그대로 보이고, 다시 조회하지 않습니다. |

## 5. 실습 완료 체크리스트

- [ ] 완료 목록에는 완료된 할 일만 표시된다.
- [ ] 홈에는 할 일 10개가 그대로 표시된다.
- [ ] enabled 테스트 페이지는 버튼을 누르기 전까지 요청을 보내지 않는다.
- [ ] 버튼을 누르면 목록이 표시된다.

## 6. 구현 힌트

`select`, `enabled`, `filter`

<details>
<summary>추가 구현 힌트</summary>

- `select`는 컴포넌트가 받는 `data`만 변환하고 캐시의 데이터는 바꾸지 않습니다.
- `select`에는 조회한 데이터를 받아 새 값을 반환하는 함수를 넣습니다.
- `enabled`가 `false`면 쿼리가 자동으로 실행되지 않습니다. 기본값은 `true`입니다.

</details>

## 7. 도전 과제

- `src/providers/QueryProvider.jsx`의 `QueryCache`에 `onError`를 넣어 쿼리에서 오류가 나면 alert로 알려 주세요.
- 상세 쿼리에 `meta`를 추가해 어떤 쿼리의 오류인지 alert에 함께 표시해 보세요. `/999`로 접속하면 확인할 수 있습니다.
- 개발자 도구의 Trigger Error 버튼으로는 확인할 수 없습니다. 이 버튼은 쿼리 상태만 오류로 바꾸고 쿼리 함수를 실행하지 않아서 `onError`가 호출되지 않습니다.

## 8. 풀이 코드

실습을 마친 뒤 `5-useMutation` 브랜치에서 풀이 코드를 확인할 수 있습니다.

```shell
git fetch origin
git show "origin/5-useMutation:src/app/completed/page.jsx"
git show "origin/5-useMutation:src/app/enabled-test/page.jsx"
```
