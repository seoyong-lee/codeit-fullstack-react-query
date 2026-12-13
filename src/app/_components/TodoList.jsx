"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import TodoItem from "@/app/_components/TodoItem";
import Pagination from "@/components/Pagination";
import { deleteTodo, fetchTodos, toggleTodoStatus } from "@/lib/services/todos";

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
