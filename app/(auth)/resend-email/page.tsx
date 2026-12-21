"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { AlertCircle, Loader2 } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import toast from "react-hot-toast";
import { useForgotPasswordMutation } from "@/lib/feature/auth/authApi";
import AuthShell from "@/components/auth/AuthShell";

const resendEmailSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
});

type ResendEmailValues = z.infer<typeof resendEmailSchema>;

export default function ResendEmailPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [forgotPassword, { isLoading }] = useForgotPasswordMutation();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<ResendEmailValues>({
    resolver: zodResolver(resendEmailSchema),
    mode: "onChange",
    defaultValues: { email: "" },
  });

  const onSubmit = async (data: ResendEmailValues) => {
    setErrorMessage(null);
    const toastId = toast.loading("Sending reset email...");

    try {
      const normalizedEmail = data.email.trim().toLowerCase();
      const result = await forgotPassword({ email: normalizedEmail }).unwrap();
      if (result.success) {
        toast.success(result.message || "6-digit code sent!", { id: toastId });
        router.push(
          `/verify-otp?email=${encodeURIComponent(normalizedEmail)}`,
        );
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const msg =
        apiErr?.data?.message ||
        apiErr?.message ||
        "Failed to resend email. Please try again.";
      setErrorMessage(msg);
      toast.error(msg, { id: toastId });
    }
  };

  const isBusy = isSubmitting || isLoading;

  return (
    <AuthShell>
      <div className="w-full">
        {/* Heading + Subtitle */}
        <div className="text-center mb-6 sm:mb-8 lg:mb-[46px]">
          <h1 className="text-[24px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937]">
            Resend Reset Email
          </h1>
          <p className="text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#6d6d6d] mt-1.5 sm:mt-2">
            Enter email associated to your account
          </p>
        </div>

        {errorMessage && (
          <div className="mb-5 p-3.5 rounded-[8px] bg-[#FDF0EE] border border-[#F6D0CA] flex items-start gap-2.5 text-[#B44335]">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <p className="text-sm leading-relaxed text-[#A43B2E]">
              {errorMessage}
            </p>
          </div>
        )}

        <form onSubmit={handleSubmit(onSubmit)} className="w-full">
          <div>
            <label
              htmlFor="resend-email"
              className="block text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-2"
            >
              Enter email
            </label>
            <input
              id="resend-email"
              {...register("email")}
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              enterKeyHint="send"
              placeholder="name@example.com"
              className={`w-full h-[48px] px-4 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] focus:bg-white lg:bg-white rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 border ${
                errors.email
                  ? "border-[#ff5e5e]"
                  : "border-[#E6E9F2] lg:border-transparent"
              } focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all`}
            />
            {errors.email && (
              <p className="text-[#ff5e5e] text-xs font-medium mt-2">
                {errors.email.message}
              </p>
            )}
          </div>

          <div className="mt-[30px]">
            <button
              type="submit"
              disabled={!isValid || isBusy}
              className="w-full h-[52px] px-6 rounded-[8px] text-[16px] font-bold leading-[1.5] tracking-[-0.02em] text-[#fafafa] flex items-center justify-center gap-2 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
              style={{
                backgroundImage:
                  "linear-gradient(149.54deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
              }}
            >
              {isBusy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Resending...</span>
                </>
              ) : (
                <span>Resend Email</span>
              )}
            </button>
          </div>
        </form>

        <p className="text-center mt-5 text-[15px] sm:text-[16px] tracking-[-0.02em] text-[#1f2937]">
          Remember your password?{" "}
          <Link href="/login" className="text-[#63a8ff] hover:underline">
            Log in!
          </Link>
        </p>
      </div>
    </AuthShell>
  );
}
