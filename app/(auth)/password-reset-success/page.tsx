"use client";

import { useState, useEffect, Suspense } from "react";
import { Check, Loader2 } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import toast from "react-hot-toast";
import { useForgotPasswordMutation } from "@/lib/feature/auth/authApi";
import AuthShell from "@/components/auth/AuthShell";

function PasswordResetSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [timeLeft, setTimeLeft] = useState(60);
  const canResend = timeLeft <= 0;

  const [forgotPassword, { isLoading: isResending }] =
    useForgotPasswordMutation();

  useEffect(() => {
    if (!email || timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [email, timeLeft]);

  const handleResend = async () => {
    if (!email) {
      router.push("/resend-email");
      return;
    }

    const toastId = toast.loading("Resending reset link...");
    try {
      const result = await forgotPassword({ email }).unwrap();
      if (result.success) {
        toast.success(result.message || "Reset link resent!", { id: toastId });
        setTimeLeft(60);
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      toast.error(
        apiErr?.data?.message ||
          apiErr?.message ||
          "Failed to resend reset link",
        { id: toastId },
      );
    }
  };

  return (
    <div className="w-full max-w-[413px] mx-auto flex flex-col items-center">
      {/* Gradient Check Circle Icon (matches Figma 8:923) */}
      <div
        className="w-[100px] h-[100px] rounded-full flex items-center justify-center shadow-[0_10px_28px_rgba(108,140,255,0.28)] mb-[25px]"
        style={{
          backgroundImage:
            "linear-gradient(142.29deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
        }}
      >
        <Check className="w-12 h-12 text-white stroke-[3.5]" />
      </div>

      {/* Heading + Subtitle (matches Figma 8:924) */}
      <div className="text-center mb-[34px]">
        <h1 className="text-[28px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937]">
          {email ? "Reset Link Sent!" : "Password Reset Successful"}
        </h1>
        <p className="text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#6d6d6d] mt-[7px]">
          {email ? (
            <>
              We sent a password reset link to{" "}
              <span className="font-semibold text-[#1f2937]">{email}</span>
            </>
          ) : (
            "Your password has been updated"
          )}
        </p>
      </div>

      {/* Actions */}
      <div className="w-full space-y-3">
        <Link
          href="/login"
          className="w-full h-[52px] px-6 rounded-[12px] text-[16px] font-bold leading-[1.5] tracking-[-0.02em] text-[#fafafa] flex items-center justify-center transition-all hover:brightness-105 active:scale-[0.99] shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
          style={{
            backgroundImage:
              "linear-gradient(142.29deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
          }}
        >
          Continue
        </Link>

        {email && (
          <div className="pt-2 text-center space-y-2">
            {!canResend && (
              <p className="text-sm font-medium text-[#6C8CFF]">
                Resend available in 0:
                {timeLeft < 10 ? `0${timeLeft}` : timeLeft}
              </p>
            )}
            <button
              type="button"
              onClick={handleResend}
              disabled={!canResend || isResending}
              className="w-full h-[46px] px-5 rounded-[12px] bg-white text-[#1f2937] text-[15px] font-semibold tracking-[-0.02em] shadow-[0_0_2px_rgba(192,192,192,0.18)] hover:bg-white/90 disabled:opacity-50 flex items-center justify-center gap-2 cursor-pointer transition-all"
            >
              {isResending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Resending...</span>
                </>
              ) : (
                <span>Resend Email</span>
              )}
            </button>
          </div>
        )}
      </div>
    </div>
  );
}

export default function PasswordResetSuccessPage() {
  return (
    <AuthShell>
      <Suspense
        fallback={
          <div className="w-full py-12 text-center text-sm text-[#6d6d6d]">
            Loading...
          </div>
        }
      >
        <PasswordResetSuccessContent />
      </Suspense>
    </AuthShell>
  );
}
