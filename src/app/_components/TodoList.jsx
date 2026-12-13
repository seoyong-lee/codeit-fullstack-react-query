"use client";

import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import TodoItem from "@/app/_components/TodoItem";
import Pagination from "@/components/Pagination";
import { deleteTodo, fetchTodos, toggleTodoStatus } from "@/lib/services/todos";

export default function TodoList() {
  const [currentPage, setCurrentPage] = useState(1);

  // TODO(수업 실습 #6): 쿼리 키에 currentPage를 넣고,
  // queryFn에서 fetchTodos에 page를 넘깁니다
  const {
    data: todos,
    isPending,
    error,
  } = useQuery({
    queryKey: ["todos"],
    queryFn: fetchTodos,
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

  // TODO(수업 실습 #6): fetchTodos가 객체를 돌려주면 위 data의 별칭을 todosData로 바꾸고
  // 아래 주석을 풉니다
  // const { todos, totalPages } = todosData;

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
      {/* TODO(수업 실습 #6): 주석을 풀어 페이지 버튼을 연결합니다 */}
      {/* <Pagination
        currentPage={currentPage}
        totalPages={totalPages}
        onPageChange={handlePageChange}
      /> */}
    </div>
  );
}
