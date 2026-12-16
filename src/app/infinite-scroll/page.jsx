"use client";

import { useEffect } from "react";
import { useInView } from "react-intersection-observer";
import useInfiniteTodos from "@/hooks/useInfiniteTodos";
import TodoItem from "@/app/_components/TodoItem";
import TodoForm from "@/app/_components/TodoForm";

export default function InfiniteScrollPage() {
  const { ref: loadMoreRef, inView } = useInView({
    threshold: 0.1,
  });

  const {
    data: allTodos = [],
    fetchNextPage,
    hasNextPage,
    isFetching,
    isFetchingNextPage,
    status,
    error,
  } = useInfiniteTodos();

  // inView가 바뀔 때마다 실행됩니다
  useEffect(() => {
    // TODO(수업 실습 #7): 관찰 대상이 화면에 보이고(inView), 다음 페이지가 있고,
    // 진행 중인 요청이 없을 때만(isFetching) 다음 페이지를 불러옵니다
  }, [inView, fetchNextPage, hasNextPage, isFetching]);

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-center mb-8">무한 스크롤</h1>
      <div className="max-w-md mx-auto mt-8">
        <TodoForm />
        <h2 className="text-2xl font-bold mb-4">할 일 목록</h2>

        {status === "pending" && (
          <div className="text-center p-4">로딩 중...</div>
        )}

        {status === "error" && (
          <div className="text-center p-4 text-red-500">
            에러 발생: {error.message}
          </div>
        )}

        <div className="border">
          {allTodos.length === 0 ? (
            <div className="p-4 text-center">할 일이 없습니다.</div>
          ) : (
            allTodos.map((todo) => <TodoItem key={todo.id} todo={todo} />)
          )}

          {/* react-intersection-observer가 관찰하는 요소 */}
          {hasNextPage && (
            <div ref={loadMoreRef} className="p-4 text-center">
              {isFetchingNextPage ? "로딩 중..." : "스크롤하여 더 불러오기"}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
