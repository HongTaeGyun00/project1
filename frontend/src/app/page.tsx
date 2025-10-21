import React from "react";
import {
  Sparkles,
  Truck,
  Shield,
  Zap,
  ArrowRight,
  Star,
  ShoppingBag,
  User,
  Package,
} from "lucide-react";

export default function ModernHome() {
  return (
    <main className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Hero Section */}
      <section className="relative overflow-hidden">
        {/* Animated background elements */}
        <div className="absolute inset-0 overflow-hidden">
          <div className="absolute -top-40 -right-40 w-80 h-80 bg-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse"></div>
          <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-pink-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-1000"></div>
          <div className="absolute top-40 left-1/2 w-80 h-80 bg-blue-500 rounded-full mix-blend-multiply filter blur-xl opacity-20 animate-pulse delay-500"></div>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 py-32">
          <div className="text-center">
            {/* Badge */}
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm border border-white/20 rounded-full px-4 py-2 mb-8">
              <Sparkles className="w-4 h-4 text-yellow-300" />
              <span className="text-sm text-white font-medium">
                2025 신규 오픈
              </span>
            </div>

            {/* Main heading */}
            <h1 className="text-7xl font-black mb-6 bg-gradient-to-r from-white via-purple-200 to-pink-200 bg-clip-text text-transparent">
              모두의 쇼핑몰
            </h1>

            {/* Subheading */}
            <p className="text-2xl text-gray-300 mb-4 max-w-2xl mx-auto">
              당신의 라이프스타일을 완성하는
            </p>
            <p className="text-xl text-purple-300 mb-12 max-w-2xl mx-auto font-light">
              프리미엄 쇼핑 경험이 시작됩니다
            </p>

            {/* CTA Button */}
            <a
              href="/products"
              className="group relative inline-flex items-center gap-3 bg-gradient-to-r from-purple-500 to-pink-500 text-white px-10 py-5 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-purple-500/50 transition-all duration-300 hover:scale-105"
            >
              <span>지금 쇼핑하기</span>
              <ArrowRight className="w-6 h-6 group-hover:translate-x-1 transition-transform" />
            </a>

            {/* Stats */}
            <div className="flex justify-center gap-12 mt-16 flex-wrap">
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-1">10K+</div>
                <div className="text-sm text-gray-400">상품</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-1">50K+</div>
                <div className="text-sm text-gray-400">고객</div>
              </div>
              <div className="text-center">
                <div className="text-4xl font-bold text-white mb-1">4.9★</div>
                <div className="text-sm text-gray-400">평점</div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="relative py-24 bg-white">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-slate-900 mb-4">
              왜 선택해야 할까요?
            </h2>
            <p className="text-xl text-gray-600">
              차별화된 서비스로 최고의 만족을 드립니다
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {/* Feature 1 */}
            <div className="group relative bg-gradient-to-br from-purple-50 to-pink-50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-purple-100">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Shield className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">
                100% 정품 보증
              </h3>
              <p className="text-gray-600 leading-relaxed">
                철저한 검수를 거친 정품만을 판매하며, 가품 발견 시 200%
                환불해드립니다
              </p>
            </div>

            {/* Feature 2 */}
            <div className="group relative bg-gradient-to-br from-blue-50 to-cyan-50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-blue-100">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Truck className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">
                무료 익일 배송
              </h3>
              <p className="text-gray-600 leading-relaxed">
                전 상품 무료 배송! 오후 2시 이전 주문 시 다음날 아침에
                받아보세요
              </p>
            </div>

            {/* Feature 3 */}
            <div className="group relative bg-gradient-to-br from-green-50 to-emerald-50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-green-100">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Zap className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">
                최대 70% 할인
              </h3>
              <p className="text-gray-600 leading-relaxed">
                매일 새로운 특가 상품! 최저가 보장제로 더 저렴하게 쇼핑하세요
              </p>
            </div>

            {/* Feature 4 */}
            <div className="group relative bg-gradient-to-br from-orange-50 to-red-50 rounded-3xl p-8 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border border-orange-100">
              <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity">
                <Star className="w-5 h-5 text-yellow-500 fill-yellow-500" />
              </div>
              <div className="w-16 h-16 bg-gradient-to-br from-orange-500 to-red-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Sparkles className="w-8 h-8 text-white" />
              </div>
              <h3 className="text-2xl font-bold mb-3 text-slate-900">
                VIP 멤버십
              </h3>
              <p className="text-gray-600 leading-relaxed">
                구매 금액에 따른 적립금과 등급별 혜택으로 더욱 특별하게
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Quick Links Section */}
      <section className="relative py-24 bg-gradient-to-br from-slate-100 to-purple-50">
        <div className="max-w-7xl mx-auto px-4">
          <div className="text-center mb-16">
            <h2 className="text-5xl font-black text-slate-900 mb-4">
              빠른 메뉴
            </h2>
            <p className="text-xl text-gray-600">
              원하시는 서비스로 바로 이동하세요
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {/* Products Link */}
            <a
              href="/products"
              className="group relative bg-white rounded-3xl p-10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-purple-200 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-purple-100 to-pink-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <ShoppingBag className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  상품 목록
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </h3>
                <p className="text-gray-600 text-lg">
                  다양한 카테고리의 프리미엄 상품들을 둘러보세요
                </p>
              </div>
            </a>

            {/* Login Link */}
            <a
              href="/login"
              className="group relative bg-white rounded-3xl p-10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-blue-200 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-cyan-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <User className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  로그인
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </h3>
                <p className="text-gray-600 text-lg">
                  계정에 접근하여 주문 내역을 관리하세요
                </p>
              </div>
            </a>

            {/* My Page Link */}
            <a
              href="/my-page"
              className="group relative bg-white rounded-3xl p-10 hover:shadow-2xl transition-all duration-300 hover:-translate-y-2 border-2 border-transparent hover:border-green-200 overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-32 h-32 bg-gradient-to-br from-green-100 to-emerald-100 rounded-full -mr-16 -mt-16 group-hover:scale-150 transition-transform duration-500"></div>
              <div className="relative">
                <div className="w-16 h-16 bg-gradient-to-br from-green-500 to-emerald-500 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                  <Package className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-3xl font-bold text-slate-900 mb-3 flex items-center gap-2">
                  마이페이지
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </h3>
                <p className="text-gray-600 text-lg">
                  내 프로필과 구매 정보를 확인하고 수정하세요
                </p>
              </div>
            </a>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="relative py-24 bg-gradient-to-r from-purple-600 via-pink-600 to-red-600">
        <div className="max-w-4xl mx-auto px-4 text-center">
          <h2 className="text-5xl font-black text-white mb-6">
            지금 시작하세요
          </h2>
          <p className="text-xl text-white/90 mb-10">
            가입 즉시 10% 할인 쿠폰과 무료배송 혜택을 드립니다
          </p>
          <div className="flex gap-4 justify-center flex-wrap">
            <a
              href="/products"
              className="bg-white text-purple-600 px-10 py-5 rounded-2xl font-bold text-lg hover:bg-gray-100 transition-all hover:scale-105 shadow-xl inline-block"
            >
              쇼핑 시작하기
            </a>
            <a
              href="/login"
              className="bg-transparent border-2 border-white text-white px-10 py-5 rounded-2xl font-bold text-lg hover:bg-white/10 transition-all hover:scale-105 inline-block"
            >
              로그인
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}
