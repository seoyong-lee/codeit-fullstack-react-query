import Link from "next/link";

export default function TodoItem({ todo }) {
  return (
    <div className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center gap-2">
        <span
          style={{ textDecoration: todo.completed ? "line-through" : "none" }}
        >
          {todo.title}
        </span>
      </div>
      <div className="flex items-center gap-2">
        <Link
          href={`/${todo.id}`}
          className="px-2 py-1 bg-blue-500 text-white rounded"
        >
          상세보기
        </Link>
      </div>
    </div>
  );
}
