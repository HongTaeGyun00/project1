"use client";

import { useEffect, useState } from "react";
import ProductCard from "../ui/ProductCard";
import { productApi, Product } from "../../lib/api";
import { getErrorMessage, tokenUtils } from "../../lib/helpers";
import { useCartStore } from "../../store/cartStore";

export default function ProductsClient() {
  const [productList, setProductList] = useState<Product[]>([]);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const { addItem, loading: cartLoading, error: cartError } = useCartStore();

  useEffect(() => {
    const loadProducts = async () => {
      try {
        const response = await productApi.getAll();
        setProductList(response.products);
      } catch (err) {
        setErrorMsg(getErrorMessage(err));
      } finally {
        setIsLoading(false);
      }
    };

    loadProducts();
  }, []);

  const handleAddToCart = async (productId: number) => {
    if (!tokenUtils.exists()) {
      alert("장바구니에 담으려면 로그인이 필요합니다.");
      return;
    }

    try {
      await addItem(productId, 1);
      alert("상품이 장바구니에 추가되었습니다!");
    } catch (err) {
      alert(cartError || "장바구니 추가 실패. 다시 시도해주세요.");
    }
  };

  if (isLoading) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="text-center mt-16">
          <div className="inline-block w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">상품을 불러오는 중...</p>
        </div>
      </div>
    );
  }

  if (errorMsg) {
    return (
      <div className="bg-gray-50 min-h-screen">
        <div className="text-center mt-16">
          <div className="bg-white p-8 rounded-xl shadow-md max-w-md mx-auto">
            <svg
              className="mx-auto h-14 w-14 text-red-500 mb-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M12 8v4m0 4h.01M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
              />
            </svg>
            <h2 className="text-xl font-bold text-gray-900 mb-2">오류 발생</h2>
            <p className="text-red-600">{errorMsg}</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-gray-50 min-h-screen">
      <div className="container mx-auto px-4 py-10">
        <h1 className="text-4xl font-extrabold mb-12 text-center text-gray-900">
          전체 상품
        </h1>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {productList.map((product) => (
            <ProductCard
              key={product.id}
              product={product}
              onAddToCart={handleAddToCart}
              isAddingToCart={cartLoading}
            />
          ))}
        </div>
      </div>
    </div>
  );
}
