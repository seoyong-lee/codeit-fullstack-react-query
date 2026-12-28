"use client";

import { useState } from "react";
import { useQuery } from "@tanstack/react-query";
import { fetchTodos } from "@/lib/services/todos";
import TodoItem from "@/app/_components/TodoItem";

export default function EnabledTestPage() {
  const [isEnabled, setIsEnabled] = useState(false);

  const {
    data: todos,
    isPending,
    error,
    isFetching,
  } = useQuery({
    queryKey: ["todos", "enabled-test"],
    queryFn: fetchTodos,
    enabled: false, // TODO(미니 실습 · enabled): false 대신 isEnabled 상태를 넣습니다
  });

  return (
    <div className="max-w-2xl mx-auto px-4">
      <h1 className="text-2xl font-bold mb-6">enabled 옵션 테스트</h1>

      <div className="mb-6">
        <div className="flex items-center gap-4 p-4 border rounded bg-gray-50">
          <div className="font-medium">데이터 로딩 상태:</div>
          <div className="px-3 py-1 rounded-full text-sm font-medium bg-blue-100 text-blue-800">
            {isEnabled ? "활성화됨" : "비활성화됨"}
          </div>

          <button
            // TODO(미니 실습 · enabled): 클릭하면 isEnabled를 반대로 바꿉니다
            className={`px-4 py-2 rounded text-white ${
              isEnabled
                ? "bg-red-500 hover:bg-red-600"
                : "bg-green-500 hover:bg-green-600"
            }`}
          >
            {isEnabled ? "비활성화 처리" : "활성화 처리"}
          </button>
        </div>

        <div className="mt-4 p-4 border rounded bg-gray-50">
          <div className="flex items-center gap-2">
            <span className="font-medium">쿼리 상태:</span>
            {isFetching && <span className="text-blue-500">로딩 중...</span>}
            {!isEnabled && (
              <span className="text-orange-500">쿼리 비활성화됨</span>
            )}
            {isEnabled && !isFetching && (
              <span className="text-green-500">쿼리 완료</span>
            )}
          </div>
        </div>
      </div>

      <div className="border">
        {!isEnabled && !todos && (
          <div className="p-4 text-center">
            데이터 로딩을 활성화하려면 위의 버튼을 클릭하세요.
          </div>
        )}

        {!isEnabled && todos && (
          <div className="p-4 text-center text-sm text-gray-500">
            쿼리를 꺼도 캐시에 남은 데이터는 그대로 보입니다. 다시 조회하지
            않을 뿐입니다.
          </div>
        )}

        {isPending && isEnabled && (
          <div className="p-4 text-center">로딩 중...</div>
        )}

        {error && (
          <div className="p-4 text-center text-red-500">{error.message}</div>
        )}

        {todos && todos.length === 0 && (
          <div className="p-4 text-center">할 일이 없습니다.</div>
        )}

        {todos?.map((todo) => (
          <TodoItem key={todo.id} todo={todo} />
        ))}
      </div>
    </div>
  );
}
