"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Lock, EyeOff, Eye, ArrowLeft, AlertCircle, Loader2 } from "lucide-react";
import { useState, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useResetPasswordMutation } from "@/lib/feature/auth/authApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import newPasswordImage from "@/public/auth/newPasswordImage.png";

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
        router.push("/login");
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
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden p-4 sm:p-6 lg:p-8 bg-white font-[family-name:var(--font-nunito)] text-[#2D2D2D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-40 -right-40 w-[680px] h-[680px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.25) 0%, rgba(108, 140, 255, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 w-[680px] h-[680px] rounded-full"
        style={{
          background:
            "radial-gradient(circle, rgba(206, 111, 255, 0.22) 0%, rgba(206, 111, 255, 0) 70%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1280px] flex flex-col lg:flex-row items-center justify-center lg:gap-16 gap-10">
        <div className="w-full max-w-[480px] p-7 sm:p-9 flex flex-col gap-5 rounded-[20px] border border-[#6C8CFF]/25 bg-white/85 shadow-[0_12px_36px_rgba(108,140,255,0.12)] backdrop-blur-md shrink-0">
          <Link
            href="/forgot-password"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6D6D6D] hover:text-[#2D2D2D] transition-colors self-start"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back</span>
          </Link>

          <div>
            <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent mb-1.5">
              SET PASSWORD
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2D2D2D] tracking-[-0.03em] mb-2">
              Enter new password
            </h1>
            <p className="text-[#6D6D6D] text-sm font-normal leading-relaxed">
              Please create a new password to continue to your account.
            </p>
          </div>

          {!token && (
            <div className="p-3.5 rounded-xl bg-[#FDF0EE] border border-[#F6D0CA] flex items-start gap-2.5 text-[#B44335]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-[#A43B2E]">
                Missing reset token.{" "}
                <Link
                  href="/forgot-password"
                  className="font-semibold underline"
                >
                  Request a new password reset link
                </Link>
                .
              </p>
            </div>
          )}

          {errorMessage && (
            <div className="p-3.5 rounded-xl bg-[#FDF0EE] border border-[#F6D0CA] flex items-start gap-2.5 text-[#B44335]">
              <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
              <p className="text-xs leading-relaxed text-[#A43B2E]">
                {errorMessage}
              </p>
            </div>
          )}

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 w-full">
            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-[#2D2D2D]">
                New Password
              </Label>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C93A8]"
                  size={18}
                />
                <Input
                  {...register("password")}
                  type={showPassword ? "text" : "password"}
                  className={`w-full pl-11 pr-11 h-12 bg-white border ${
                    errors.password ? "border-red-400" : "border-[#D9E0F5]"
                  } rounded-[10px] focus-visible:ring-2 focus-visible:ring-[#6C8CFF]/40 focus-visible:border-[#6C8CFF] transition-all`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C93A8] hover:text-[#2D2D2D] cursor-pointer"
                  aria-label="Toggle password visibility"
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && (
                <p className="text-red-500 text-xs font-medium">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="space-y-1.5">
              <Label className="text-xs font-semibold text-[#2D2D2D]">
                Confirm New Password
              </Label>
              <div className="relative">
                <Lock
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C93A8]"
                  size={18}
                />
                <Input
                  {...register("confirmPassword")}
                  type={showConfirmPassword ? "text" : "password"}
                  className={`w-full pl-11 pr-11 h-12 bg-white border ${
                    errors.confirmPassword
                      ? "border-red-400"
                      : "border-[#D9E0F5]"
                  } rounded-[10px] focus-visible:ring-2 focus-visible:ring-[#6C8CFF]/40 focus-visible:border-[#6C8CFF] transition-all`}
                  placeholder="••••••••"
                />
                <button
                  type="button"
                  onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                  className="absolute right-3.5 top-1/2 -translate-y-1/2 text-[#8C93A8] hover:text-[#2D2D2D] cursor-pointer"
                  aria-label="Toggle confirm password visibility"
                >
                  {showConfirmPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>
              {errors.confirmPassword && (
                <p className="text-red-500 text-xs font-medium">
                  {errors.confirmPassword.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={!token || !isValid || isBusy}
              className="w-full min-h-[48px] rounded-[12px] bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] hover:brightness-105 disabled:opacity-50 text-white font-semibold shadow-[0_6px_18px_rgba(108,140,255,0.24)] transition-all text-sm sm:text-base mt-2 flex items-center justify-center gap-2 cursor-pointer"
            >
              {isBusy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Resetting...</span>
                </>
              ) : (
                "Reset Password"
              )}
            </Button>
          </form>

          <p className="text-center mt-2 text-xs sm:text-sm text-[#6D6D6D] w-full">
            Remember your password?{" "}
            <Link
              href="/login"
              className="text-[#6C8CFF] font-semibold hover:underline"
            >
              Log In
            </Link>
          </p>
        </div>

        {/* Right Illustration */}
        <div className="hidden md:flex items-center justify-center">
          <div className="relative shrink-0 w-[340px] h-[370px] lg:w-[520px] lg:h-[560px]">
            <Image
              src={newPasswordImage}
              alt="Reset password illustration"
              fill
              className="object-contain pointer-events-none"
              priority
            />
          </div>
        </div>
      </div>
    </div>
  );
}

export default function NewPasswordPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-[#6D6D6D]">
          Loading...
        </div>
      }
    >
      <ResetPasswordForm />
    </Suspense>
  );
}
