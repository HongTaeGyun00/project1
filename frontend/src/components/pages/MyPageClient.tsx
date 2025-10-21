"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../ui/Button";
import { authApi, User, UpdateUserRequest } from "../../lib/api";
import { tokenUtils, getErrorMessage, validation } from "../../lib/helpers";

export default function MyPageClient() {
  const [userInfo, setUserInfo] = useState<User | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [editMode, setEditMode] = useState(false);
  const [isSaving, setIsSaving] = useState(false);

  const [editForm, setEditForm] = useState<UpdateUserRequest>({
    name: "",
    email: "",
    phone: "",
    address: "",
  });
  const [validationErrors, setValidationErrors] = useState<
    Partial<UpdateUserRequest>
  >({});

  const router = useRouter();

  useEffect(() => {
    const loadUserData = async () => {
      if (!tokenUtils.exists()) {
        setErrorMessage("로그인 후 이용 가능합니다.");
        setIsLoading(false);
        return;
      }

      try {
        const userData = await authApi.getProfile();
        setUserInfo(userData);
        setEditForm({
          name: userData.name || "",
          email: userData.email || "",
          phone: userData.phone || "",
          address: userData.address || "",
        });
      } catch (err) {
        const errMsg = getErrorMessage(err);
        setErrorMessage(errMsg);

        if (errMsg.includes("로그인이 필요합니다")) {
          tokenUtils.remove();
        }
      } finally {
        setIsLoading(false);
      }
    };

    loadUserData();
  }, [router]);

  const checkFormValidation = (): boolean => {
    const errors: Partial<UpdateUserRequest> = {};

    if (!validation.required(editForm.name)) {
      errors.name = "이름은 필수 입력 항목입니다.";
    }

    if (editForm.email && !validation.email(editForm.email)) {
      errors.email = "유효한 이메일 형식이 아닙니다.";
    }

    if (editForm.phone && !validation.phone(editForm.phone)) {
      errors.phone = "전화번호 형식이 올바르지 않습니다. (예: 010-1234-5678)";
    }

    setValidationErrors(errors);
    return Object.keys(errors).length === 0;
  };

  const updateFormField = (field: keyof UpdateUserRequest, value: string) => {
    setEditForm((prev) => ({ ...prev, [field]: value }));
    if (validationErrors[field]) {
      setValidationErrors((prev) => ({ ...prev, [field]: undefined }));
    }
  };

  const saveProfileChanges = async () => {
    if (!checkFormValidation()) return;

    setIsSaving(true);
    setErrorMessage(null);

    try {
      const result = await authApi.updateProfile(editForm);
      if (result.data) {
        setUserInfo(result.data);
        setEditMode(false);
        alert("프로필이 성공적으로 업데이트되었습니다!");
      }
    } catch (err) {
      setErrorMessage(getErrorMessage(err));
    } finally {
      setIsSaving(false);
    }
  };

  const cancelEditing = () => {
    if (userInfo) {
      setEditForm({
        name: userInfo.name || "",
        email: userInfo.email || "",
        phone: userInfo.phone || "",
        address: userInfo.address || "",
      });
    }
    setValidationErrors({});
    setEditMode(false);
  };

  const performLogout = () => {
    tokenUtils.remove();
    router.push("/login");
  };

  if (isLoading) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center">
          <div className="inline-block w-10 h-10 border-4 border-gray-300 border-t-blue-600 rounded-full animate-spin"></div>
          <p className="mt-4 text-gray-600">사용자 정보 로딩 중...</p>
        </div>
      </div>
    );
  }

  if (errorMessage) {
    return (
      <div className="flex items-center justify-center min-h-screen bg-gray-50">
        <div className="text-center max-w-md bg-white p-8 rounded-xl shadow-md">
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
              d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-2.5L13.732 4c-.77-.833-1.732-.833-2.5 0L4.268 16.5c-.77.833.192 2.5 1.732 2.5z"
            />
          </svg>
          <h2 className="text-2xl font-bold text-gray-900 mb-3">오류 발생</h2>
          <p className="text-red-600 mb-6">{errorMessage}</p>
          <div className="flex flex-col sm:flex-row gap-3">
            <Button
              onClick={() => window.location.reload()}
              variant="secondary"
            >
              새로고침
            </Button>
            <Button onClick={() => router.push("/login")} variant="primary">
              로그인 페이지
            </Button>
          </div>
        </div>
      </div>
    );
  }

  if (!userInfo) return null;

  return (
    <div className="bg-gray-50 min-h-screen py-10">
      <div className="container mx-auto px-4 max-w-3xl">
        <div className="bg-white rounded-xl shadow-md p-8">
          <div className="flex justify-between items-center mb-8">
            <h1 className="text-3xl font-extrabold text-gray-900">
              마이페이지
            </h1>
            {!editMode && (
              <Button onClick={() => setEditMode(true)} variant="primary">
                프로필 수정
              </Button>
            )}
          </div>

          {errorMessage && (
            <div className="mb-6 p-4 bg-red-50 border border-red-300 rounded-lg">
              <p className="text-red-700">{errorMessage}</p>
            </div>
          )}

          <div className="space-y-8">
            {/* 기본 정보 섹션 */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-5">
                기본 정보
              </h2>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    이름
                  </label>
                  {editMode ? (
                    <input
                      type="text"
                      value={editForm.name || ""}
                      onChange={(e) => updateFormField("name", e.target.value)}
                      className={`block w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                        validationErrors.name
                          ? "border-red-400"
                          : "border-gray-300"
                      }`}
                      placeholder="이름"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 font-medium">
                      {userInfo.name}
                    </p>
                  )}
                  {validationErrors.name && (
                    <p className="mt-1 text-sm text-red-600">
                      {validationErrors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    이메일
                  </label>
                  {editMode ? (
                    <input
                      type="email"
                      value={editForm.email || ""}
                      onChange={(e) => updateFormField("email", e.target.value)}
                      className={`block w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                        validationErrors.email
                          ? "border-red-400"
                          : "border-gray-300"
                      }`}
                      placeholder="이메일"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 font-medium">
                      {userInfo.email || "미등록"}
                    </p>
                  )}
                  {validationErrors.email && (
                    <p className="mt-1 text-sm text-red-600">
                      {validationErrors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    전화번호
                  </label>
                  {editMode ? (
                    <input
                      type="tel"
                      value={editForm.phone || ""}
                      onChange={(e) => updateFormField("phone", e.target.value)}
                      className={`block w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                        validationErrors.phone
                          ? "border-red-400"
                          : "border-gray-300"
                      }`}
                      placeholder="010-1234-5678"
                    />
                  ) : (
                    <p className="text-gray-900 py-2 font-medium">
                      {userInfo.phone || "미등록"}
                    </p>
                  )}
                  {validationErrors.phone && (
                    <p className="mt-1 text-sm text-red-600">
                      {validationErrors.phone}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    로그인 방식
                  </label>
                  <p className="text-gray-900 py-2 font-medium capitalize">
                    {userInfo.provider}
                  </p>
                </div>
              </div>

              <div className="mt-5">
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  주소
                </label>
                {editMode ? (
                  <input
                    type="text"
                    value={editForm.address || ""}
                    onChange={(e) => updateFormField("address", e.target.value)}
                    className={`block w-full rounded-lg border px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-400 ${
                      validationErrors.address
                        ? "border-red-400"
                        : "border-gray-300"
                    }`}
                    placeholder="주소"
                  />
                ) : (
                  <p className="text-gray-900 py-2 font-medium">
                    {userInfo.address || "미등록"}
                  </p>
                )}
                {validationErrors.address && (
                  <p className="mt-1 text-sm text-red-600">
                    {validationErrors.address}
                  </p>
                )}
              </div>
            </div>

            {/* 계정 정보 섹션 */}
            <div className="border-b pb-6">
              <h2 className="text-xl font-bold text-gray-900 mb-5">
                계정 정보
              </h2>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    가입일
                  </label>
                  <p className="text-gray-900 py-2 font-medium">
                    {userInfo.created_at
                      ? new Date(userInfo.created_at).toLocaleDateString(
                          "ko-KR"
                        )
                      : "정보 없음"}
                  </p>
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    최근 수정일
                  </label>
                  <p className="text-gray-900 py-2 font-medium">
                    {userInfo.updated_at
                      ? new Date(userInfo.updated_at).toLocaleDateString(
                          "ko-KR"
                        )
                      : "정보 없음"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* 액션 버튼 */}
          <div className="mt-8 flex flex-col sm:flex-row gap-4">
            {editMode ? (
              <>
                <Button
                  onClick={saveProfileChanges}
                  variant="primary"
                  className="flex-1"
                  disabled={isSaving}
                >
                  {isSaving ? "저장 중..." : "변경사항 저장"}
                </Button>
                <Button
                  onClick={cancelEditing}
                  variant="secondary"
                  className="flex-1"
                  disabled={isSaving}
                >
                  취소
                </Button>
              </>
            ) : (
              <>
                <Button
                  onClick={() => router.push("/products")}
                  variant="secondary"
                  className="flex-1"
                >
                  쇼핑 계속하기
                </Button>
                <Button
                  onClick={performLogout}
                  variant="danger"
                  className="flex-1"
                >
                  로그아웃
                </Button>
              </>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
