"use client";

import { useState, useEffect, useRef, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Loader2 } from "lucide-react";
import toast from "react-hot-toast";
import {
  useForgotPasswordMutation,
  useVerifyOtpMutation,
} from "@/lib/feature/auth/authApi";
import AuthShell from "@/components/auth/AuthShell";

const OTP_LENGTH = 6;
const RESEND_SECONDS = 90; // 01:30 matches Figma 8:749

function VerifyOtpContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const email = searchParams.get("email") || "";

  const [digits, setDigits] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  const [activeIndex, setActiveIndex] = useState<number>(0);
  const [expiresAt, setExpiresAt] = useState<number>(
    () => Date.now() + RESEND_SECONDS * 1000,
  );
  const [timeLeft, setTimeLeft] = useState<number>(RESEND_SECONDS);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const inputRefs = useRef<(HTMLInputElement | null)[]>([]);

  const [verifyOtp, { isLoading: isVerifying }] = useVerifyOtpMutation();
  const [resendOtp, { isLoading: isResending }] = useForgotPasswordMutation();

  useEffect(() => {
    inputRefs.current[0]?.focus();
  }, []);

  useEffect(() => {
    const syncTimer = () => {
      const remaining = Math.max(
        0,
        Math.ceil((expiresAt - Date.now()) / 1000),
      );
      setTimeLeft(remaining);
      return remaining;
    };

    syncTimer();
    const timer = setInterval(() => {
      if (syncTimer() <= 0) {
        clearInterval(timer);
      }
    }, 500);
    return () => clearInterval(timer);
  }, [expiresAt]);

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;
  };

  const handleDigitChange = (index: number, value: string) => {
    const cleaned = value.replace(/\D/g, "");
    setErrorMessage(null);

    if (!cleaned) {
      const next = [...digits];
      next[index] = "";
      setDigits(next);
      return;
    }

    if (cleaned.length > 1) {
      const pasted = cleaned.slice(0, OTP_LENGTH).split("");
      const next = Array(OTP_LENGTH).fill("");
      pasted.forEach((char, i) => {
        next[i] = char;
      });
      setDigits(next);
      const focusIdx = Math.min(pasted.length - 1, OTP_LENGTH - 1);
      setActiveIndex(focusIdx);
      inputRefs.current[focusIdx]?.focus();
      return;
    }

    const next = [...digits];
    next[index] = cleaned;
    setDigits(next);

    if (index < OTP_LENGTH - 1) {
      setActiveIndex(index + 1);
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handleKeyDown = (
    index: number,
    e: React.KeyboardEvent<HTMLInputElement>,
  ) => {
    if (e.key === "Backspace") {
      if (!digits[index] && index > 0) {
        const next = [...digits];
        next[index - 1] = "";
        setDigits(next);
        setActiveIndex(index - 1);
        inputRefs.current[index - 1]?.focus();
      } else {
        const next = [...digits];
        next[index] = "";
        setDigits(next);
      }
      setErrorMessage(null);
    } else if (e.key === "ArrowLeft" && index > 0) {
      setActiveIndex(index - 1);
      inputRefs.current[index - 1]?.focus();
    } else if (e.key === "ArrowRight" && index < OTP_LENGTH - 1) {
      setActiveIndex(index + 1);
      inputRefs.current[index + 1]?.focus();
    }
  };

  const handlePaste = (e: React.ClipboardEvent<HTMLInputElement>) => {
    e.preventDefault();
    const pastedText = e.clipboardData.getData("text").replace(/\D/g, "");
    if (!pastedText) return;

    setErrorMessage(null);
    const chars = pastedText.slice(0, OTP_LENGTH).split("");
    const next = Array(OTP_LENGTH).fill("");
    chars.forEach((char, idx) => {
      next[idx] = char;
    });
    setDigits(next);

    const focusIdx = Math.min(chars.length - 1, OTP_LENGTH - 1);
    setActiveIndex(focusIdx);
    inputRefs.current[focusIdx]?.focus();
  };

  const handleVerifySubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email) {
      setErrorMessage("Missing email address. Please start again.");
      return;
    }

    const otp = digits.join("");
    if (otp.length !== OTP_LENGTH) {
      setErrorMessage("*Please enter the 6-digit verification code*");
      return;
    }

    const toastId = toast.loading("Verifying code...");
    try {
      const res = await verifyOtp({ email, otp }).unwrap();
      if (res?.data?.resetToken) {
        toast.success(res.message || "Code verified!", { id: toastId });
        router.push(
          `/reset-password?token=${encodeURIComponent(res.data.resetToken)}`,
        );
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const rawMsg = apiErr?.data?.message || apiErr?.message;
      const msg =
        rawMsg && rawMsg.toLowerCase().includes("wrong")
          ? "*Wrong verification code*"
          : rawMsg || "*Wrong verification code*";
      setErrorMessage(msg);
      toast.error(rawMsg || "Wrong verification code", { id: toastId });
    }
  };

  const handleResendOtp = async () => {
    if (!email) {
      router.push("/forgot-password");
      return;
    }

    setErrorMessage(null);
    const toastId = toast.loading("Sending new OTP...");
    try {
      const res = await resendOtp({ email }).unwrap();
      if (res.success) {
        setDigits(Array(OTP_LENGTH).fill(""));
        setExpiresAt(Date.now() + RESEND_SECONDS * 1000);
        setTimeLeft(RESEND_SECONDS);
        setActiveIndex(0);
        inputRefs.current[0]?.focus();
        toast.success("New 6-digit code sent to your email!", { id: toastId });
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const msg =
        apiErr?.data?.message || apiErr?.message || "Failed to resend OTP.";
      setErrorMessage(msg);
      toast.error(msg, { id: toastId });
    }
  };

  if (!email) {
    return (
      <div className="w-full max-w-[442px] mx-auto text-center space-y-5">
        <h1 className="text-[28px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937]">
          Session Missing
        </h1>
        <p className="text-[15px] sm:text-[16px] text-[#6d6d6d]">
          Please enter your email address first to receive a 6-digit verification
          code.
        </p>
        <Link
          href="/forgot-password"
          className="w-full h-[52px] px-6 rounded-[12px] text-[16px] font-bold text-[#fafafa] flex items-center justify-center shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
          style={{
            backgroundImage:
              "linear-gradient(144.16deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
          }}
        >
          Go to Forget Password
        </Link>
      </div>
    );
  }

  return (
    <div className="w-full max-w-[442px] mx-auto">
      {/* Heading + Subtitle (matches Figma 8:747) */}
      <div className="text-center mb-6 sm:mb-8 lg:mb-[46px]">
        <h1 className="text-[24px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937]">
          Enter 6-Digit code sent <br />
          to your email
        </h1>
        <div className="text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#6d6d6d] mt-2">
          <p className="break-words">
            Enter the 6-digit verification code sent to {email}.
          </p>
          <p>This code will expire in</p>
          <p className="text-[#63a8ff] font-medium mt-0.5">
            {formatTime(timeLeft)}
          </p>
        </div>
      </div>

      {/* 6-Digit OTP Form (matches Figma 8:750 / 14:47) */}
      <form onSubmit={handleVerifySubmit} className="w-full">
        <div className="flex items-center justify-between gap-1.5 sm:gap-[14px]">
          {digits.map((digit, index) => {
            const isActive = activeIndex === index;
            return (
              <input
                key={index}
                ref={(el) => {
                  inputRefs.current[index] = el;
                }}
                type="text"
                inputMode="numeric"
                pattern="[0-9]*"
                autoComplete="one-time-code"
                maxLength={6}
                value={digit}
                aria-label={`Verification digit ${index + 1}`}
                onFocus={() => setActiveIndex(index)}
                onChange={(e) => handleDigitChange(index, e.target.value)}
                onKeyDown={(e) => handleKeyDown(index, e)}
                onPaste={handlePaste}
                className={`flex-1 min-w-0 max-w-[62px] h-13 sm:h-[65px] rounded-[12px] bg-[#F7F8FC] focus:bg-white lg:bg-white border text-center text-lg sm:text-2xl font-bold text-[#1f2937] focus:outline-none transition-all ${
                  errorMessage
                    ? "border-[#ff5e5e]"
                    : isActive || digit
                      ? "border-[#6c8cff] ring-2 ring-[#6c8cff]/15"
                      : "border-[#e3e3e3]"
                }`}
              />
            );
          })}
        </div>

        {/* Wrong Code Error Message (matches Figma 8:797) */}
        {errorMessage && (
          <p className="text-[#ff5e5e] text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] mt-3">
            {errorMessage}
          </p>
        )}

        {/* Primary Submit Button */}
        <div className="mt-[30px]">
          <button
            type="submit"
            disabled={isVerifying || isResending}
            className="w-full h-[52px] px-6 rounded-[12px] text-[16px] font-bold leading-[1.5] tracking-[-0.02em] text-[#fafafa] flex items-center justify-center gap-2 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-60 cursor-pointer shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
            style={{
              backgroundImage:
                "linear-gradient(144.16deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
            }}
          >
            {isVerifying ? (
              <>
                <Loader2 className="h-4 w-4 animate-spin" />
                <span>Verifying...</span>
              </>
            ) : (
              <span>Verify OTP</span>
            )}
          </button>
        </div>
      </form>

      {/* Resend OTP Action */}
      <div className="text-center mt-5 text-[15px] sm:text-[16px] tracking-[-0.02em] text-[#1f2937]">
        {timeLeft > 0 ? (
          <p className="text-[#6d6d6d]">
            Didn&apos;t receive the code? Resend in{" "}
            <span className="text-[#63a8ff] font-medium">
              {formatTime(timeLeft)}
            </span>
          </p>
        ) : (
          <p>
            Code expired?{" "}
            <button
              type="button"
              onClick={handleResendOtp}
              disabled={isResending}
              className="text-[#63a8ff] hover:underline font-medium cursor-pointer disabled:opacity-50"
            >
              {isResending ? "Sending..." : "Resend OTP"}
            </button>
          </p>
        )}
      </div>
    </div>
  );
}

export default function VerifyOtpPage() {
  return (
    <AuthShell>
      <Suspense
        fallback={
          <div className="w-full py-12 text-center text-sm text-[#6d6d6d]">
            Loading...
          </div>
        }
      >
        <VerifyOtpContent />
      </Suspense>
    </AuthShell>
  );
}
