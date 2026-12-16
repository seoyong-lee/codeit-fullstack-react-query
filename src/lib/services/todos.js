// Todo API 관련 함수를 모아 둔 파일
const API_URL = "http://localhost:4000/todos";

// 할 일 목록 조회 (페이지 단위)
export const fetchTodos = async ({ page = 1 } = {}) => {
  console.log("fetchTodos 호출, 페이지:", page);
  const limit = 5;
  const response = await fetch(`${API_URL}?_page=${page}&_limit=${limit}`);

  if (!response.ok) {
    throw new Error("서버에서 데이터를 가져오는 데 실패했습니다.");
  }

  // 전체 데이터 개수는 응답 헤더 X-Total-Count에 들어 있습니다
  const totalCount = response.headers.get("X-Total-Count");
  const data = await response.json();

  return {
    todos: data,
    totalCount: parseInt(totalCount || "0"),
    totalPages: Math.ceil(parseInt(totalCount || "0") / limit),
    currentPage: page,
  };
};

// 할 일 전체 목록 조회 (완료 목록 · enabled 테스트 페이지에서 사용)
export const fetchAllTodos = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("서버에서 데이터를 가져오는 데 실패했습니다.");
  }
  return await response.json();
};

// 더 불러오기 · 무한 스크롤용 할 일 목록 조회
export const fetchInfiniteTodos = async ({ pageParam = 1 }) => {
  console.log("fetchInfiniteTodos 호출, 페이지:", pageParam);
  const limit = 5;
  const response = await fetch(`${API_URL}?_page=${pageParam}&_limit=${limit}`);

  if (!response.ok) {
    throw new Error("서버에서 데이터를 가져오는 데 실패했습니다.");
  }

  const totalCount = response.headers.get("X-Total-Count");
  const data = await response.json();

  return {
    todos: data,
    totalCount: parseInt(totalCount || "0"),
    totalPages: Math.ceil(parseInt(totalCount || "0") / limit),
    currentPage: pageParam,
  };
};

// 할 일 상세 조회
export const fetchTodo = async (id) => {
  const response = await fetch(`${API_URL}/${id}`);
  if (!response.ok) {
    throw new Error("할 일을 찾을 수 없습니다.");
  }
  return await response.json();
};

// 할 일 추가
export const addTodo = async (title) => {
  const newTodo = {
    title,
    completed: false,
  };

  const response = await fetch(API_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(newTodo),
  });

  if (!response.ok) {
    throw new Error("할 일을 추가하는 데 실패했습니다.");
  }
  return await response.json();
};

// 할 일 삭제
export const deleteTodo = async (id) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "DELETE",
  });

  if (!response.ok) {
    throw new Error("할 일을 삭제하는 데 실패했습니다.");
  }
  return true;
};

// 할 일 완료 상태 토글
export const toggleTodoStatus = async ({ id, currentCompleted }) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      completed: !currentCompleted,
    }),
  });

  if (!response.ok) {
    throw new Error("할 일 상태를 변경하는 데 실패했습니다.");
  }
  return await response.json();
};

// 좋아요 상태 토글
export const toggleTodoLike = async ({ id, currentLiked }) => {
  const response = await fetch(`${API_URL}/${id}`, {
    method: "PATCH",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify({
      liked: !currentLiked,
    }),
  });

  if (!response.ok) {
    throw new Error("좋아요 상태를 변경하는 데 실패했습니다.");
  }
  return await response.json();
};
