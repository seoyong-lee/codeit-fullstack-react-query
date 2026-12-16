"use client";

import { useState } from "react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { addTodo } from "@/lib/services/todos";

export default function TodoForm() {
  const [title, setTitle] = useState("");
  const queryClient = useQueryClient();

  const { mutate: mutateAddTodo, isPending: isAdding } = useMutation({
    mutationFn: addTodo,
    onSuccess: async () => {
      setTitle("");
      // 목록을 다시 받을 때까지 기다려서 그동안 isAdding을 true로 유지합니다
      await queryClient.invalidateQueries({ queryKey: ["todos"] });
    },
    onError: (error) => {
      console.error("할 일 추가 중 오류 발생:", error);
      alert("할 일을 추가하는 데 실패했습니다.");
    },
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    mutateAddTodo(title);
  };

  return (
    <form onSubmit={handleSubmit} className="mb-4">
      <div className="flex">
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="할 일을 입력하세요"
          className="flex-grow p-2 border"
        />
        <button
          type="submit"
          disabled={isAdding}
          className="px-4 py-2 bg-blue-500 text-white disabled:bg-gray-400"
        >
          {isAdding ? "추가 중..." : "추가"}
        </button>
      </div>
    </form>
  );
}
