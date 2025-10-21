"use client";

import Link from "next/link";
import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { tokenUtils } from "../../lib/helpers";
import { useCartStore } from "../../store/cartStore";

export default function Navbar() {
  const [authenticated, setAuthenticated] = useState(false);
  const router = useRouter();
  const { totalItems, fetchCart } = useCartStore();

  useEffect(() => {
    const isAuthenticated = tokenUtils.exists();
    setAuthenticated(isAuthenticated);

    if (isAuthenticated) {
      fetchCart();
    }
  }, [fetchCart]);

  const performLogout = () => {
    tokenUtils.remove();
    setAuthenticated(false);
    router.push("/");
  };

  const menuCategories = [
    { name: "전체상품", href: "/products" },
    { name: "의류", href: "/products?category=clothing" },
    { name: "신발", href: "/products?category=shoes" },
    { name: "액세서리", href: "/products?category=accessories" },
  ];

  return (
    <nav className="bg-white shadow-md border-b">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          {/* 로고 영역 */}
          <div className="flex-shrink-0">
            <Link
              href="/"
              className="text-2xl font-extrabold text-gray-900 hover:text-gray-700 transition"
            >
              모두의 쇼핑몰
            </Link>
          </div>

          {/* 카테고리 메뉴 */}
          <div className="hidden md:flex items-center space-x-6">
            {menuCategories.map((category) => (
              <Link
                key={category.name}
                href={category.href}
                className="text-gray-700 hover:text-blue-600 px-2 py-1 text-sm font-medium transition-colors"
              >
                {category.name}
              </Link>
            ))}
          </div>

          {/* 액션 버튼 영역 */}
          <div className="flex items-center gap-4">
            {/* 검색 버튼 */}
            <button
              className="text-gray-700 hover:text-blue-600 transition-colors"
              aria-label="검색"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                />
              </svg>
            </button>

            {/* 장바구니 버튼 */}
            <Link
              href="/cart"
              className="text-gray-700 hover:text-blue-600 relative transition-colors"
              aria-label="장바구니"
            >
              <svg
                className="w-5 h-5"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M3 3h2l.4 2M7 13h10l4-8H5.4m0 0L7 13m0 0l-2.5 5M7 13l2.5 5m6-5v6a2 2 0 11-4 0v-6m4 0V9a2 2 0 00-2-2H9a2 2 0 00-2 2v4.01"
                />
              </svg>
              {totalItems > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            {/* 인증 관련 버튼 */}
            {authenticated ? (
              <div className="flex items-center gap-2">
                <Link
                  href="/my-page"
                  className="text-gray-700 hover:text-blue-600 px-3 py-1.5 text-sm font-medium transition-colors"
                >
                  마이페이지
                </Link>
                <button
                  onClick={performLogout}
                  className="bg-gray-700 hover:bg-gray-800 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors"
                >
                  로그아웃
                </button>
              </div>
            ) : (
              <div className="flex items-center gap-2">
                <Link
                  href="/login"
                  className="text-gray-700 hover:text-blue-600 px-3 py-1.5 text-sm font-medium transition-colors"
                >
                  로그인
                </Link>
                <Link
                  href="/signup"
                  className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-1.5 rounded-md text-sm font-medium transition-colors"
                >
                  회원가입
                </Link>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
}
