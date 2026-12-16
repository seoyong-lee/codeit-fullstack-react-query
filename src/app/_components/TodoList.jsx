"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import TodoItem from "@/app/_components/TodoItem";
import Pagination from "@/components/Pagination";
import {
  deleteTodo,
  fetchTodos,
  toggleTodoStatus,
  toggleTodoLike,
} from "@/lib/services/todos";

export default function TodoList() {
  const [currentPage, setCurrentPage] = useState(1);

  const {
    data: todosData,
    isPending,
    error,
  } = useQuery({
    queryKey: ["todos", "page", currentPage],
    queryFn: () => fetchTodos({ page: currentPage }),
    meta: {
      name: "todos 홈",
    },
  });

  const queryClient = useQueryClient();

  // 완료 토글 (제공 코드)
  const toggleMutation = useMutation({
    mutationFn: toggleTodoStatus,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  // 삭제 (제공 코드)
  const deleteMutation = useMutation({
    mutationFn: deleteTodo,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  // 좋아요 (제공 코드)
  // TODO(수업 실습 #8): 서버 응답을 기다리지 않고 화면을 먼저 바꾸도록
  // onMutate · onError · onSettled로 옵티미스틱 업데이트를 적용합니다
  // - 이전 캐시가 없으면 바꾸지 않고, 실패하면 이전 값으로 되돌립니다
  // - 동기화가 끝날 때까지 isPending이 유지되도록 invalidateQueries를 await합니다
  const toggleLikeMutation = useMutation({
    mutationFn: toggleTodoLike,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
  });

  const handlePageChange = (page) => {
    setCurrentPage(page);
  };

  if (isPending)
    return (
      <div className="container mx-auto px-4 py-8 text-center">로딩 중...</div>
    );

  if (error)
    return (
      <div className="container mx-auto px-4 py-8 text-center text-red-500">
        {error.message}
      </div>
    );

  const { todos, totalPages } = todosData;

  return (
    <div>
      <div className="border">
        {todos.length === 0 ? (
          <div className="p-4 text-center">할 일이 없습니다.</div>
        ) : (
          todos.map((todo) => (
            <TodoItem
              key={todo.id}
              todo={todo}
              onToggle={toggleMutation.mutate}
              onDelete={deleteMutation.mutate}
              onLikeToggle={toggleLikeMutation.mutate}
              isLikePending={toggleLikeMutation.isPending}
            />
          ))
        )}
      </div>
      <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      />
    </div>
  );
}
