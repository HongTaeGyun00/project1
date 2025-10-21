"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import Button from "../ui/Button";
import { authApi } from "../../lib/api";
import { tokenUtils, validation, getErrorMessage } from "../../lib/helpers";

interface LoginFormProps {
  onSuccess?: () => void;
}

export default function LoginForm({ onSuccess }: LoginFormProps) {
  const router = useRouter();
  const [formState, setFormState] = useState({
    email: "",
    password: "",
    error: "",
    isLoading: false,
  });

  const updateFormState = (updates: Partial<typeof formState>) => {
    setFormState((prev) => ({ ...prev, ...updates }));
  };

  const validateInputs = () => {
    if (!validation.email(formState.email)) {
      updateFormState({ error: "유효한 이메일 주소를 입력해주세요." });
      return false;
    }

    if (!validation.required(formState.password)) {
      updateFormState({ error: "비밀번호를 입력해주세요." });
      return false;
    }

    return true;
  };

  const performLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    updateFormState({ error: "", isLoading: true });

    if (!validateInputs()) {
      updateFormState({ isLoading: false });
      return;
    }

    try {
      const response = await authApi.login({
        email: formState.email,
        password: formState.password,
      });
      tokenUtils.set(response.token);

      if (onSuccess) {
        onSuccess();
      } else {
        router.push("/");
      }
    } catch (err) {
      updateFormState({ error: getErrorMessage(err) });
    } finally {
      updateFormState({ isLoading: false });
    }
  };

  return (
    <div className="w-full max-w-md mx-auto">
      <form onSubmit={performLogin} className="space-y-6">
        {formState.error && (
          <div className="p-4 bg-red-50 border border-red-300 rounded-md">
            <div className="flex items-center gap-2">
              <svg
                className="w-5 h-5 text-red-600 flex-shrink-0"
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
              <span className="text-sm text-red-700">{formState.error}</span>
            </div>
          </div>
        )}

        <div className="space-y-1">
          <label
            htmlFor="email"
            className="block text-sm font-semibold text-gray-800"
          >
            이메일 주소
          </label>
          <input
            id="email"
            type="email"
            value={formState.email}
            onChange={(e) => updateFormState({ email: e.target.value })}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            placeholder="example@email.com"
            required
          />
        </div>

        <div className="space-y-1">
          <label
            htmlFor="password"
            className="block text-sm font-semibold text-gray-800"
          >
            비밀번호
          </label>
          <input
            id="password"
            type="password"
            value={formState.password}
            onChange={(e) => updateFormState({ password: e.target.value })}
            className="w-full px-4 py-2.5 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400 focus:border-transparent transition"
            placeholder="••••••••"
            required
          />
        </div>

        <Button
          type="submit"
          fullWidth
          disabled={formState.isLoading}
          className="py-2.5"
        >
          {formState.isLoading ? (
            <span className="flex items-center justify-center gap-2">
              <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></span>
              로그인 진행 중...
            </span>
          ) : (
            "로그인"
          )}
        </Button>
      </form>
    </div>
  );
}
