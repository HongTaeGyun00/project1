"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../ui/Button";
import { authApi } from "../../lib/api";
import { validation, getErrorMessage } from "../../lib/helpers";

interface SignupFormProps {
  onSuccess?: () => void;
}

export default function SignupForm({ onSuccess }: SignupFormProps) {
  const router = useRouter();
  const [userData, setUserData] = useState({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleFieldChange = (field: keyof typeof userData, value: string) => {
    setUserData((prev) => ({ ...prev, [field]: value }));
  };

  const validateForm = () => {
    if (!validation.required(userData.name)) {
      setErrorMsg("이름은 필수 입력 항목입니다.");
      return false;
    }

    if (!validation.email(userData.email)) {
      setErrorMsg("올바른 형식의 이메일을 입력해주세요.");
      return false;
    }

    if (!validation.password(userData.password)) {
      setErrorMsg("비밀번호는 6자 이상이어야 합니다.");
      return false;
    }

    if (userData.password !== userData.confirmPassword) {
      setErrorMsg("입력하신 비밀번호가 서로 일치하지 않습니다.");
      return false;
    }

    return true;
  };

  const submitSignup = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);

    if (!validateForm()) {
      setIsSubmitting(false);
      return;
    }

    try {
      await authApi.signup({
        name: userData.name,
        email: userData.email,
        password: userData.password,
      });

      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/login");
      }
    } catch (err) {
      setErrorMsg(getErrorMessage(err));
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={submitSignup} className="space-y-5">
        {errorMsg && (
          <div className="p-4 bg-red-50 rounded-md border border-red-200">
            <div className="flex gap-2">
              <svg
                className="w-5 h-5 text-red-600 mt-0.5"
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
              <span className="text-sm text-red-700">{errorMsg}</span>
            </div>
          </div>
        )}

        <div>
          <label
            htmlFor="name"
            className="block text-sm font-semibold text-gray-800 mb-1.5"
          >
            이름
          </label>
          <input
            id="name"
            type="text"
            value={userData.name}
            onChange={(e) => handleFieldChange("name", e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="홍길동"
            required
          />
        </div>

        <div>
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-800 mb-1.5"
          >
            이메일
          </label>
          <input
            id="email"
            type="email"
            value={userData.email}
            onChange={(e) => handleFieldChange("email", e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="example@email.com"
            required
          />
        </div>

        <div>
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-gray-800 mb-1.5"
          >
            비밀번호
          </label>
          <input
            id="password"
            type="password"
            value={userData.password}
            onChange={(e) => handleFieldChange("password", e.target.value)}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="6자 이상 입력하세요"
            required
          />
        </div>

        <div>
          <label
            htmlFor="confirmPassword"
            className="block text-sm font-semibold text-gray-800 mb-1.5"
          >
            비밀번호 재확인
          </label>
          <input
            id="confirmPassword"
            type="password"
            value={userData.confirmPassword}
            onChange={(e) =>
              handleFieldChange("confirmPassword", e.target.value)
            }
            className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 transition"
            placeholder="비밀번호를 한 번 더 입력하세요"
            required
          />
        </div>

        <Button
          type="submit"
          fullWidth
          disabled={isSubmitting}
          className="py-2.5 mt-6"
        >
          {isSubmitting ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              회원가입 처리 중...
            </span>
          ) : (
            "회원가입"
          )}
        </Button>
      </form>
    </div>
  );
}
