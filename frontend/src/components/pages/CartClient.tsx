"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Image from "next/image";
import Button from "../ui/Button";
import { formatPrice, tokenUtils } from "../../lib/helpers";
import { useCartStore } from "../../store/cartStore";

export default function CartClient() {
  const router = useRouter();
  const [authenticationError, setAuthenticationError] = useState<string | null>(
    null
  );

  const {
    items: cartItems,
    totalAmount,
    loading,
    error,
    fetchCart,
    updateQuantity,
    removeItem,
    clearError,
  } = useCartStore();

  useEffect(() => {
    if (!tokenUtils.exists()) {
      setAuthenticationError("장바구니를 보려면 먼저 로그인이 필요합니다.");
      return;
    }

    fetchCart();
  }, [fetchCart, router]);

  const changeQuantity = async (productId: number, newQty: number) => {
    if (!tokenUtils.exists()) return;

    if (newQty <= 0) {
      await deleteItem(productId);
      return;
    }

    await updateQuantity(productId, newQty);
  };

  const deleteItem = async (productId: number) => {
    if (!tokenUtils.exists()) return;

    if (confirm("해당 상품을 장바구니에서 삭제하시겠습니까?")) {
      await removeItem(productId);
    }
  };

  useEffect(() => {
    if (error) {
      alert(error);
      clearError();
    }
  }, [error, clearError]);

  // 인증 필요 상태
  if (authenticationError) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="flex items-center justify-center min-h-[400px]">
            <div className="text-center max-w-md bg-white p-8 rounded-xl shadow-md">
              <svg
                className="mx-auto h-14 w-14 text-amber-500 mb-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z"
                />
              </svg>
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                로그인 필요
              </h2>
              <p className="text-gray-600 mb-6">{authenticationError}</p>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  onClick={() => router.push("/products")}
                  variant="secondary"
                >
                  쇼핑 계속하기
                </Button>
                <Button onClick={() => router.push("/login")} variant="primary">
                  로그인하기
                </Button>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 로딩 상태
  if (loading) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <div className="text-center mt-12">
            <div className="inline-block w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
            <p className="mt-4 text-gray-600">장바구니 불러오는 중...</p>
          </div>
        </div>
      </div>
    );
  }

  // 빈 장바구니
  if (cartItems.length === 0) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="container mx-auto px-4 py-8">
          <h1 className="text-4xl font-extrabold mb-12 text-center text-gray-900">
            장바구니
          </h1>
          <div className="text-center">
            <div className="bg-white rounded-xl shadow-md p-10 max-w-md mx-auto">
              <svg
                className="mx-auto h-20 w-20 text-gray-400 mb-5"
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
              <h2 className="text-2xl font-bold text-gray-900 mb-3">
                장바구니가 비어 있습니다
              </h2>
              <p className="text-gray-600 mb-7">
                마음에 드는 상품을 담아보세요!
              </p>
              <Button
                onClick={() => router.push("/products")}
                variant="primary"
              >
                쇼핑하러 가기
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // 장바구니 아이템 표시
  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-4xl font-extrabold mb-12 text-center text-gray-900">
          장바구니
        </h1>

        <div className="bg-white rounded-xl shadow-md overflow-hidden">
          {/* 상품 목록 */}
          <div className="divide-y divide-gray-100">
            {cartItems.map((item) => (
              <div
                key={item.cart_id}
                className="p-6 flex items-center gap-5 hover:bg-gray-50 transition"
              >
                {/* 이미지 */}
                <div className="flex-shrink-0">
                  <Image
                    src={item.image_url}
                    alt={item.name}
                    width={90}
                    height={90}
                    className="w-20 h-20 object-cover rounded-lg shadow-sm"
                  />
                </div>

                {/* 상품명 및 가격 */}
                <div className="flex-1 min-w-0">
                  <h3 className="text-lg font-bold text-gray-900 truncate">
                    {item.name}
                  </h3>
                  <p className="text-gray-600 mt-1">
                    {formatPrice(item.price)}
                  </p>
                </div>

                {/* 수량 조절 */}
                <div className="flex items-center gap-3">
                  <button
                    onClick={() =>
                      changeQuantity(item.product_id, item.quantity - 1)
                    }
                    className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-semibold text-gray-700 transition"
                    disabled={loading}
                  >
                    -
                  </button>
                  <span className="w-14 text-center font-semibold text-gray-900">
                    {item.quantity}
                  </span>
                  <button
                    onClick={() =>
                      changeQuantity(item.product_id, item.quantity + 1)
                    }
                    className="w-9 h-9 rounded-lg bg-gray-100 hover:bg-gray-200 flex items-center justify-center font-semibold text-gray-700 transition"
                    disabled={loading || item.quantity >= item.stock}
                  >
                    +
                  </button>
                </div>

                {/* 합계 */}
                <div className="text-lg font-bold text-gray-900 min-w-[120px] text-right">
                  {formatPrice(item.total_price)}
                </div>

                {/* 삭제 버튼 */}
                <button
                  onClick={() => deleteItem(item.product_id)}
                  className="text-red-500 hover:text-red-700 transition p-2 rounded-lg hover:bg-red-50"
                  disabled={loading}
                  aria-label="삭제"
                >
                  <svg
                    className="w-6 h-6"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16"
                    />
                  </svg>
                </button>
              </div>
            ))}
          </div>

          {/* 주문 요약 */}
          <div className="bg-gray-50 px-6 py-5">
            <div className="flex justify-between items-center mb-5">
              <span className="text-xl font-bold text-gray-900">
                총 결제금액
              </span>
              <span className="text-3xl font-extrabold text-blue-600">
                {formatPrice(totalAmount)}
              </span>
            </div>

            <div className="flex gap-4">
              <Button
                onClick={() => router.push("/products")}
                variant="secondary"
                className="flex-1"
              >
                계속 쇼핑하기
              </Button>
              <Button
                onClick={() => router.push("/checkout")}
                variant="primary"
                className="flex-1"
              >
                주문하기
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
