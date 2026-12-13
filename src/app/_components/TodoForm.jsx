"use client";

import { useState } from "react";
import { addTodo } from "@/lib/services/todos";

export default function TodoForm() {
  const [title, setTitle] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!title.trim()) return;

    try {
      await addTodo(title);
      // TODO(수업 실습 #5): 할 일을 추가한 뒤 목록을 다시 불러와야 화면에 보입니다
      setTitle("");
    } catch (err) {
      console.error("할 일 추가 중 오류 발생:", err);
    }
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
        <button type="submit" className="px-4 py-2 bg-blue-500 text-white">
          추가
        </button>
      </div>
    </form>
  );
}
