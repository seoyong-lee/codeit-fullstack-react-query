"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";

export default function Header() {
  const pathname = usePathname();

  const isActive = (path) => (pathname === path ? "bg-blue-700" : "");

  return (
    <header className="bg-blue-500 text-white p-4 mb-6">
      <div className="container mx-auto">
        <nav>
          <ul className="flex flex-wrap gap-2 justify-center">
            <li>
              <Link
                href="/"
                className={`px-3 py-2 rounded hover:bg-blue-600 ${isActive("/")}`}
              >
                홈
              </Link>
            </li>
            <li>
              <Link
                href="/completed"
                className={`px-3 py-2 rounded hover:bg-blue-600 ${isActive("/completed")}`}
              >
                완료 목록
              </Link>
            </li>
            <li>
              <Link
                href="/enabled-test"
                className={`px-3 py-2 rounded hover:bg-blue-600 ${isActive("/enabled-test")}`}
              >
                enabled 테스트
              </Link>
            </li>
            <li>
              <Link
                href="/load-more"
                className={`px-3 py-2 rounded hover:bg-blue-600 ${isActive("/load-more")}`}
              >
                더 불러오기
              </Link>
            </li>
            <li>
              <Link
                href="/infinite-scroll"
                className={`px-3 py-2 rounded hover:bg-blue-600 ${isActive("/infinite-scroll")}`}
              >
                무한 스크롤
              </Link>
            </li>
          </ul>
        </nav>
      </div>
    </header>
  );
}
