"use client";

import { useState, useEffect, Suspense } from "react";
import { ArrowLeft, MailCheck, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { toast } from "sonner";
import { useForgotPasswordMutation } from "@/lib/feature/auth/authApi";
import { Button } from "@/components/ui/button";
import forgotPasswordImage from "@/public/auth/forgotPasswordImage.png";

function PasswordResetSuccessContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [timeLeft, setTimeLeft] = useState(60);
  const canResend = timeLeft <= 0;

  const [forgotPassword, { isLoading: isResending }] =
    useForgotPasswordMutation();

  useEffect(() => {
    if (timeLeft <= 0) return;
    const timer = setInterval(() => setTimeLeft((prev) => prev - 1), 1000);
    return () => clearInterval(timer);
  }, [timeLeft]);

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

          <div className="w-12 h-12 rounded-2xl bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white flex items-center justify-center shadow-[0_6px_18px_rgba(108,140,255,0.24)]">
            <MailCheck className="w-6 h-6" />
          </div>

          <div>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2D2D2D] tracking-[-0.03em] mb-2">
              Password reset link sent!
            </h1>
            <p className="text-[#6D6D6D] text-sm font-normal leading-relaxed">
              We emailed a secure reset link
              {email ? (
                <>
                  {" "}
                  to <span className="font-semibold text-[#2D2D2D]">{email}</span>
                </>
              ) : null}
              . Click the link in your inbox to create a new password.
            </p>
          </div>

          <div className="space-y-3 w-full pt-1">
            {!canResend && (
              <p className="text-center text-sm font-semibold text-[#6C8CFF]">
                You can resend in 0:{timeLeft < 10 ? `0${timeLeft}` : timeLeft}
              </p>
            )}

            <Button
              type="button"
              onClick={handleResend}
              disabled={!canResend || isResending}
              className="w-full min-h-[48px] rounded-[12px] bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] hover:brightness-105 disabled:opacity-50 text-white font-semibold shadow-[0_6px_18px_rgba(108,140,255,0.24)] transition-all text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              {isResending ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Resending...</span>
                </>
              ) : (
                "Resend Email"
              )}
            </Button>

            <Link
              href="/login"
              className="w-full min-h-[44px] rounded-[12px] border border-[#D9E0F5] bg-white hover:bg-[#F7F9FF] text-[#2D2D2D] font-semibold text-sm flex items-center justify-center transition-colors"
            >
              Return to Log In
            </Link>
          </div>

          <p className="text-center text-xs text-[#8C93A8] leading-relaxed">
            Didn&apos;t receive the email? Check your spam folder or{" "}
            <Link
              href="/resend-email"
              className="text-[#6C8CFF] font-medium hover:underline"
            >
              try another email address
            </Link>
            .
          </p>
        </div>

        {/* Right Illustration */}
        <div className="hidden md:flex items-center justify-center">
          <div className="relative shrink-0 w-[340px] h-[370px] lg:w-[520px] lg:h-[560px]">
            <Image
              src={forgotPasswordImage}
              alt="Password reset sent illustration"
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

export default function PasswordResetSuccessPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen flex items-center justify-center text-sm text-[#6D6D6D]">
          Loading...
        </div>
      }
    >
      <PasswordResetSuccessContent />
    </Suspense>
  );
}
