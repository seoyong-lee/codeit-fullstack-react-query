"use client";

import {
  environmentManager,
  QueryCache,
  QueryClient,
  QueryClientProvider,
} from "@tanstack/react-query";
import { ReactQueryDevtools } from "@tanstack/react-query-devtools";

function makeQueryClient() {
  const queryCache = new QueryCache({
    onError: (error, query) => {
      alert(
        `오류 발생: ${query.meta?.name || "알 수 없는 쿼리"} - ${
          error.message
        }`,
      );
    },
  });

  return new QueryClient({
    queryCache,
    defaultOptions: {
      queries: {
        staleTime: 10 * 1000,
        retry: false, // 에러를 바로 확인하려고 재시도를 끕니다
      },
    },
  });
}

let browserQueryClient = undefined;

function getQueryClient() {
  if (environmentManager.isServer()) {
    // 서버에서는 요청마다 새 QueryClient를 만듭니다
    return makeQueryClient();
  }
  // 브라우저에서는 한 번 만든 QueryClient를 계속 씁니다
  if (!browserQueryClient) browserQueryClient = makeQueryClient();
  return browserQueryClient;
}

export default function QueryProvider({ children }) {
  const queryClient = getQueryClient();

  return (
    <QueryClientProvider client={queryClient}>
      <ReactQueryDevtools initialIsOpen={false} />
      {children}
    </QueryClientProvider>
  );
}
