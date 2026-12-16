# React Query 투두리스트 (코드잇 풀스택 수업 실습)

## 실행 방법

```shell
npm install
npm run json   # json-server (http://localhost:4000/todos)
npm run dev    # 다른 터미널에서 (http://localhost:3000)
```

- `db.json`이 데이터베이스 역할을 합니다. 실습 중에 추가 · 수정한 데이터가 이 파일에 저장됩니다.
- json-server는 0.17 버전을 씁니다. 1.x 버전은 `_limit`, `X-Total-Count` 동작이 달라 페이지네이션 실습이 동작하지 않습니다.

## 브랜치

`1`~`8` 브랜치는 각 실습의 **시작 상태**입니다. 앞 실습의 정답이 다음 브랜치에 들어 있고, 최종 코드는 `9-complete`에 있습니다.

| 브랜치 | 수업 실습 |
| --- | --- |
| `1-useEffect` | #1 useState · useEffect로 서버 상태 다루기 |
| `2-useQuery` | #2 useQuery 적용하기 |
| `3-caching` | #3 캐시 시간 설정하기 |
| `4-options` | #4 쿼리 옵션 활용하기 (select · enabled · 에러 처리) |
| `5-useMutation` | #5 할 일 추가하기 (useMutation) |
| `6-pagination` | #6 페이지네이션 적용하기 |
| `7-infinite` | #7 더 불러오기와 무한 스크롤 |
| `8-optimistic` | #8 옵티미스틱 업데이트로 좋아요 만들기 |
| `9-complete` | 모든 실습과 시연을 마친 최종 코드 |

다음 실습으로 넘어갈 때는 지금 작업을 커밋한 뒤 실습용 브랜치를 새로 만듭니다. 앞에서 한 작업은 원래 브랜치에 그대로 남습니다.

```shell
git add -A && git commit -m "내 작업"
git fetch origin
git switch -c practice/4-options origin/4-options
npm install
```

이미 만든 실습 브랜치로 돌아갈 때는 `git switch practice/4-options`를 실행합니다.
