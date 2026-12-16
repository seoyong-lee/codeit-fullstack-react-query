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

  // 좋아요: 서버 응답을 기다리지 않고 화면을 먼저 바꿉니다 (옵티미스틱 업데이트)
  const toggleLikeMutation = useMutation({
    mutationFn: toggleTodoLike,
    onMutate: async ({ id }) => {
      const queryKey = ["todos", "page", currentPage];
      // 진행 중인 refetch가 바꿔 둔 캐시를 덮어쓰지 않게 취소합니다
      await queryClient.cancelQueries({ queryKey });
      // 실패했을 때 되돌릴 값을 저장합니다
      const previousTodos = queryClient.getQueryData(queryKey);
      queryClient.setQueryData(queryKey, (old) => {
        if (!old) return old;
        return {
          ...old,
          todos: old.todos.map((todo) =>
            todo.id === id ? { ...todo, liked: !todo.liked } : todo,
          ),
        };
      });
      return { previousTodos, queryKey };
    },
    onError: (err, variables, onMutateResult) => {
      if (!onMutateResult?.previousTodos) return;
      queryClient.setQueryData(
        onMutateResult.queryKey,
        onMutateResult.previousTodos,
      );
    },
    onSettled: async (data, err, variables, onMutateResult) => {
      if (!onMutateResult) return;
      // 갱신이 끝날 때까지 기다려서 그동안 isPending을 true로 유지합니다
      await queryClient.invalidateQueries({
        queryKey: onMutateResult.queryKey,
      });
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
