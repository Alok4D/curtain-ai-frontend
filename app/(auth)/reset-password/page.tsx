"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { EyeOff, Eye, AlertCircle, Loader2 } from "lucide-react";
import { useState, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { useResetPasswordMutation } from "@/lib/feature/auth/authApi";
import AuthShell from "@/components/auth/AuthShell";

const newPasswordSchema = z
  .object({
    password: z
      .string()
      .min(6, { message: "Password must be at least 6 characters" }),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords don't match",
    path: ["confirmPassword"],
  });

type ResetPasswordValues = z.infer<typeof newPasswordSchema>;

function ResetPasswordForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const token = searchParams.get("token");

  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [resetPassword, { isLoading: isResetting }] =
    useResetPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<ResetPasswordValues>({
    resolver: zodResolver(newPasswordSchema),
    mode: "onChange",
  });

  const onSubmit = async (data: ResetPasswordValues) => {
    setErrorMessage(null);
    if (!token) {
      const msg = "Invalid or missing reset token. Please request a new link.";
      setErrorMessage(msg);
      toast.error(msg);
      return;
    }

    const toastId = toast.loading("Resetting your password...");
    try {
      const result = await resetPassword({
        token,
        password: data.password,
      }).unwrap();

      if (result.success) {
        toast.success(result.message || "Password reset successfully!", {
          id: toastId,
        });
        router.push("/password-reset-success");
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const msg =
        apiErr?.data?.message ||
        apiErr?.message ||
        "Failed to reset password";
      setErrorMessage(msg);
      toast.error(msg, { id: toastId });
    }
  };

  const isBusy = isSubmitting || isResetting;

  return (
    <div className="w-full">
      {/* Heading + Subtitle (matches Figma 8:826) */}
      <div className="text-center mb-6 sm:mb-8 lg:mb-[46px]">
        <h1 className="text-[24px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937]">
          Reset Password
        </h1>
        <p className="text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#6d6d6d] mt-1.5 sm:mt-2">
          Set a strong password
        </p>
      </div>

      {!token && (
        <div className="mb-5 p-3.5 rounded-[8px] bg-[#FDF0EE] border border-[#F6D0CA] flex items-start gap-2.5 text-[#B44335]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed text-[#A43B2E]">
            Missing reset token.{" "}
            <Link href="/forgot-password" className="font-semibold underline">
              Request a new password reset link
            </Link>
            .
          </p>
        </div>
      )}

      {errorMessage && (
        <div className="mb-5 p-3.5 rounded-[8px] bg-[#FDF0EE] border border-[#F6D0CA] flex items-start gap-2.5 text-[#B44335]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed text-[#A43B2E]">
            {errorMessage}
          </p>
        </div>
      )}

      <form onSubmit={handleSubmit(onSubmit)} className="w-full">
        <div className="space-y-4">
          {/* Password */}
          <div>
            <label
              htmlFor="reset-password"
              className="block text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-2"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="reset-password"
                {...register("password")}
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                enterKeyHint="next"
                placeholder="********"
                className={`w-full h-[48px] pl-4 pr-12 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] focus:bg-white lg:bg-white rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 border ${
                  errors.password
                    ? "border-[#ff5e5e]"
                    : "border-[#E6E9F2] lg:border-transparent"
                } focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all`}
              />
              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6d6d6d] hover:text-[#1f2937] cursor-pointer p-1"
                aria-label="Toggle password visibility"
              >
                {showPassword ? (
                  <Eye className="w-5 h-5" />
                ) : (
                  <EyeOff className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.password && (
              <p className="text-[#ff5e5e] text-xs font-medium mt-1.5">
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Confirm Password */}
          <div>
            <label
              htmlFor="reset-confirm-password"
              className="block text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-2"
            >
              Confirm Password
            </label>
            <div className="relative">
              <input
                id="reset-confirm-password"
                {...register("confirmPassword")}
                type={showConfirmPassword ? "text" : "password"}
                autoComplete="new-password"
                enterKeyHint="done"
                placeholder="********"
                className={`w-full h-[48px] pl-4 pr-12 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] focus:bg-white lg:bg-white rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 border ${
                  errors.confirmPassword
                    ? "border-[#ff5e5e]"
                    : "border-[#E6E9F2] lg:border-transparent"
                } focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all`}
              />
              <button
                type="button"
                onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#6d6d6d] hover:text-[#1f2937] cursor-pointer p-1"
                aria-label="Toggle confirm password visibility"
              >
                {showConfirmPassword ? (
                  <Eye className="w-5 h-5" />
                ) : (
                  <EyeOff className="w-5 h-5" />
                )}
              </button>
            </div>
            {errors.confirmPassword && (
              <p className="text-[#ff5e5e] text-xs font-medium mt-1.5">
                {errors.confirmPassword.message}
              </p>
            )}
          </div>
        </div>

        <div className="mt-[30px]">
          <button
            type="submit"
            disabled={!token || !isValid || isBusy}
            className="w-full h-[52px] px-6 rounded-[8px] text-[16px] font-bold leading-[1.5] tracking-[-0.02em] text-[#fafafa] flex items-center justify-center gap-2 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
            style={{
              backgroundImage:
                "linear-gradient(149.54deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
            }}
          >
            {isBusy ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Resetting...</span>
              </>
            ) : (
              <span>Reset Password</span>
            )}
          </button>
        </div>
      </form>

      <p className="text-center mt-5 text-[15px] sm:text-[16px] tracking-[-0.02em] text-[#1f2937]">
        Remember your password?{" "}
        <Link href="/login" className="text-[#63a8ff] hover:underline">
          Log In
        </Link>
      </p>
    </div>
  );
}

export default function NewPasswordPage() {
  return (
    <AuthShell>
      <Suspense
        fallback={
          <div className="w-full py-12 text-center text-sm text-[#6d6d6d]">
            Loading...
          </div>
        }
      >
        <ResetPasswordForm />
      </Suspense>
    </AuthShell>
  );
}
