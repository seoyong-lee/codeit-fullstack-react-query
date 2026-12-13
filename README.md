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

브랜치는 각 실습의 **시작 상태**입니다. 앞 실습의 정답이 다음 브랜치에 들어 있습니다.

| 브랜치 | 수업 실습 |
| --- | --- |
| `1-useEffect` | #1 useState · useEffect로 서버 상태 다루기 |
| `2-useQuery` | #2 useQuery 적용하기 |
| `3-caching` | #3 캐시 시간 설정하기 |
| `4-options` | #4 옵션 써 보기 (select · enabled · 에러 처리) |
| `5-useMutation` | #5 useMutation 적용하기 |
| `6-pagination` | #6 페이지네이션 적용하기 |
| `7-infinite` | #7 더 불러오기와 무한 스크롤 |
| `8-optimistic` | #8 옵티미스틱 업데이트로 좋아요 만들기 |

다른 브랜치로 옮길 때는 아래처럼 합니다. 작업 중인 변경 사항은 사라집니다.

```shell
git checkout -b 3-caching
git reset --hard origin/3-caching
npm install
```
