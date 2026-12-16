import Link from "next/link";

export default function TodoItem({
  todo,
  onToggle = null,
  onDelete = null,
  onLikeToggle = null,
  isLikePending = false,
}) {
  return (
    <div className="flex items-center justify-between p-4 border-b">
      <div className="flex items-center gap-2">
        {onToggle && (
          <input
            type="checkbox"
            checked={todo.completed}
            onChange={() =>
              onToggle({ id: todo.id, currentCompleted: todo.completed })
            }
            className="w-4 h-4 cursor-pointer"
          />
        )}
        <span
          style={{ textDecoration: todo.completed ? "line-through" : "none" }}
        >
          {todo.title}
        </span>
      </div>
      <div className="flex items-center gap-2">
        {onLikeToggle && (
          <button
            onClick={() =>
              onLikeToggle({ id: todo.id, currentLiked: todo.liked })
            }
            disabled={isLikePending}
            className={`px-2 py-1 ${
              todo.liked ? "bg-red-500" : "bg-gray-300"
            } text-white rounded cursor-pointer disabled:cursor-not-allowed`}
          >
            {todo.liked ? "♥" : "♡"}
          </button>
        )}
        <Link
          href={`/${todo.id}`}
          className="px-2 py-1 bg-blue-500 text-white rounded"
        >
          상세보기
        </Link>
        {onDelete && (
          <button
            onClick={() => onDelete(todo.id)}
            className="px-2 py-1 bg-gray-500 text-white rounded cursor-pointer"
          >
            삭제
          </button>
        )}
      </div>
    </div>
  );
}
