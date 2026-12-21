"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import toast from "react-hot-toast";
import { useForgotPasswordMutation } from "@/lib/feature/auth/authApi";
import AuthShell from "@/components/auth/AuthShell";

const forgotPasswordSchema = z.object({
  email: z.string().email({ message: "*Wrong email address*" }),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onSubmit",
    defaultValues: { email: "" },
  });

  const [forgotPassword, { isLoading: isForgotLoading }] =
    useForgotPasswordMutation();

  const onSubmit = async (data: ForgotPasswordValues) => {
    setErrorMessage(null);
    const toastId = toast.loading("Sending verification code...");

    try {
      const normalizedEmail = data.email.trim().toLowerCase();
      const result = await forgotPassword({ email: normalizedEmail }).unwrap();
      if (result.success) {
        toast.success(
          result.message || "6-digit verification code sent to your email!",
          { id: toastId },
        );
        router.push(
          `/verify-otp?email=${encodeURIComponent(normalizedEmail)}`,
        );
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const rawMsg = apiErr?.data?.message || apiErr?.message;
      const msg =
        rawMsg && rawMsg.toLowerCase().includes("not found")
          ? "*Wrong email address*"
          : rawMsg || "*Wrong email address*";
      setErrorMessage(msg);
      toast.error(rawMsg || "Wrong email address", { id: toastId });
    }
  };

  const isBusy = isSubmitting || isForgotLoading;
  const displayError = errors.email?.message || errorMessage;

  return (
    <AuthShell>
      <div className="w-full">
        {/* Heading + Subtitle (matches Figma 8:664) */}
        <div className="text-center mb-6 sm:mb-8 lg:mb-[46px]">
          <h1 className="text-[24px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937]">
            Forget Password
          </h1>
          <p className="text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#6d6d6d] mt-1.5 sm:mt-2">
            Enter email associated to your account
          </p>
        </div>

        <form onSubmit={handleSubmit(onSubmit)} noValidate className="w-full">
          <div>
            <label
              htmlFor="forgot-email"
              className="block text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-2"
            >
              Enter email
            </label>
            <input
              id="forgot-email"
              {...register("email", {
                onChange: () => {
                  if (errorMessage) setErrorMessage(null);
                },
              })}
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              enterKeyHint="send"
              placeholder="name@example.com"
              className={`w-full h-[48px] px-4 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] focus:bg-white lg:bg-white rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 border ${
                displayError
                  ? "border-[#ff4d4f]/70"
                  : "border-[#E6E9F2] lg:border-transparent"
              } focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all`}
            />
            {displayError && (
              <p className="text-[#ff4d4f] text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] mt-3">
                {displayError}
              </p>
            )}
          </div>

          <div className="mt-[30px]">
            <button
              type="submit"
              disabled={isBusy}
              className="w-full h-[52px] px-6 rounded-[8px] text-[16px] font-bold leading-[1.5] tracking-[-0.02em] text-[#fafafa] flex items-center justify-center gap-2 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-50 cursor-pointer shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
              style={{
                backgroundImage:
                  "linear-gradient(149.54deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
              }}
            >
              {isBusy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending OTP...</span>
                </>
              ) : (
                <span>Send OTP</span>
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
