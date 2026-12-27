# 시연 #3. 캐시 상태와 재조회 관찰하기

시작 브랜치: `3-caching` · 작업 브랜치: `practice/3-caching` · 시연 시간: 약 8분

수업에서는 강사가 시연합니다. 복습할 때 이 문서를 보고 직접 관찰해 볼 수 있습니다.

## 1. 목표

`staleTime` 기본 옵션과 쿼리별 `gcTime`을 설정하고, 개발자 도구에서 fresh · stale · inactive가 바뀌는 것을 관찰합니다.

| 설정 전 | 설정 후 |
| --- | --- |
| 조회하자마자 stale, 홈으로 돌아올 때마다 다시 요청 | 10초 동안 fresh, 그동안은 다시 요청하지 않음 |

## 2. 기능 요구사항

- `src/app/providers.jsx`의 `new QueryClient()`에 기본 옵션을 넣어 모든 쿼리의 `staleTime`을 10초로 설정합니다.
- `src/app/[id]/page.jsx`의 `useQuery`에 `gcTime`을 10분으로 설정합니다.

## 3. 구현 범위

**제공되는 코드**

- 실습 #2의 풀이 코드

**구현하지 않는 기능**

- `select`, `enabled`, 공통 오류 처리 (실습 #4)

## 4. 동작 확인

개발자 도구와 Network 탭을 함께 열어 두고 확인합니다.

| 확인 방법 | 예상 결과 |
| --- | --- |
| 설정을 바꾸기 전에 홈 열기 | `["todos"]`가 곧바로 stale로 표시됩니다. |
| `staleTime`을 설정한 뒤 홈 새로고침 | `["todos"]`가 fresh였다가 10초 뒤 stale로 바뀝니다. |
| 10초 안에 상세에 갔다가 홈으로 돌아오기 | Network 탭에 `/todos` 요청이 다시 전송되지 않습니다. |
| 10초가 지난 뒤 홈으로 돌아오기 | `/todos` 요청이 다시 전송됩니다. |
| 상세 페이지 떠나기 | `["todos", id]` 쿼리가 inactive로 바뀌고 캐시에 남습니다. |

## 5. 완료 체크리스트

- [ ] 모든 쿼리의 `staleTime`이 10초로 설정되어 있다.
- [ ] 상세 쿼리의 `gcTime`이 10분으로 설정되어 있다.
- [ ] fresh 상태에서는 홈으로 돌아와도 요청이 전송되지 않는 것을 확인했다.
- [ ] 상세 페이지를 떠나면 쿼리가 inactive로 바뀌는 것을 확인했다.

## 6. 구현 힌트

`defaultOptions`, `staleTime`, `gcTime`

<details>
<summary>추가 구현 힌트</summary>

- 기본 옵션은 `new QueryClient({ defaultOptions: { queries: { ... } } })` 형태로 넣습니다.
- 시간의 단위는 밀리초입니다. 10초는 `10 * 1000`, 10분은 `10 * 60 * 1000`입니다.
- 캐시에서 삭제되는 것을 직접 보려면 `gcTime`을 20초로 넣고 상세 페이지를 떠나 봅니다. 확인한 뒤 10분으로 바꿉니다.
- `staleTime`이 지나도 데이터는 지워지지 않습니다. 지워지는 것은 구독이 모두 사라진 뒤 `gcTime`이 지났을 때입니다.

</details>

## 7. 풀이 코드

`4-options` 브랜치의 시작 코드가 이 시연의 풀이입니다. `staleTime` 설정은 `src/providers/QueryProvider.jsx`로 옮겨져 있습니다.

```shell
git fetch origin
git show "origin/4-options:src/providers/QueryProvider.jsx"
git show "origin/4-options:src/app/[id]/page.jsx"
```
