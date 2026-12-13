import { useInfiniteQuery } from "@tanstack/react-query";
import { fetchInfiniteTodos } from "@/lib/services/todos";

export default function useInfiniteTodos() {
  return useInfiniteQuery({
    queryKey: ["todos", "infinite"],
    queryFn: fetchInfiniteTodos,
    initialPageParam: 1,
    getNextPageParam: (lastPage, allPages, lastPageParam) => {
      const nextPage = lastPageParam + 1;
      return nextPage <= lastPage.totalPages ? nextPage : undefined;
    },
    // 여러 페이지의 todos를 배열 하나로 합칩니다
    select: (data) => data.pages.flatMap((page) => page.todos),
  });
}
