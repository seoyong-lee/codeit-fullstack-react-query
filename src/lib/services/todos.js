// Todo API 관련 함수를 모아 둔 파일
const API_URL = "http://localhost:4000/todos";

// 할 일 목록 조회
export const fetchTodos = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("서버에서 데이터를 가져오는 데 실패했습니다.");
  }
  return await response.json();
};

// TODO(수업 실습 #6): 위 fetchTodos를 지우고 아래 주석을 풀어 사용합니다.
// 한 페이지에 5개씩 가져오고, 목록과 페이지 정보를 객체로 돌려줍니다.
// export const fetchTodos = async ({ page = 1 } = {}) => {
//   const limit = 5;
//   const response = await fetch(`${API_URL}?_page=${page}&_limit=${limit}`);
//
//   if (!response.ok) {
//     throw new Error("서버에서 데이터를 가져오는 데 실패했습니다.");
//   }
//
//   // 전체 데이터 개수는 응답 헤더 X-Total-Count에 들어 있습니다
//   const totalCount = Number(response.headers.get("X-Total-Count") || 0);
//
//   return {
//     todos: await response.json(),
//     totalPages: Math.ceil(totalCount / limit),
//     currentPage: page,
//   };
// };

// 할 일 전체 목록 조회 (완료 목록 · enabled 테스트 페이지에서 사용)
export const fetchAllTodos = async () => {
  const response = await fetch(API_URL);
  if (!response.ok) {
    throw new Error("서버에서 데이터를 가져오는 데 실패했습니다.");
  }
  return await response.json();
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
