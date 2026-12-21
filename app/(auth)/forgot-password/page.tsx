"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import * as z from "zod";
import { Mail, ArrowLeft, AlertCircle, Loader2 } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { toast } from "sonner";
import { useForgotPasswordMutation } from "@/lib/feature/auth/authApi";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import rightSideImage from "@/public/auth/forgotPasswordImage.png";

const forgotPasswordSchema = z.object({
  email: z.string().email({ message: "Please enter a valid email address" }),
});

type ForgotPasswordValues = z.infer<typeof forgotPasswordSchema>;

export default function ForgotPasswordPage() {
  const router = useRouter();
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting, isValid },
  } = useForm<ForgotPasswordValues>({
    resolver: zodResolver(forgotPasswordSchema),
    mode: "onChange",
    defaultValues: { email: "" },
  });

  const [forgotPassword, { isLoading: isForgotLoading }] =
    useForgotPasswordMutation();

  const onSubmit = async (data: ForgotPasswordValues) => {
    setErrorMessage(null);
    const toastId = toast.loading("Sending reset link...");

    try {
      const normalizedEmail = data.email.trim().toLowerCase();
      const result = await forgotPassword({ email: normalizedEmail }).unwrap();
      if (result.success) {
        toast.success(result.message || "Reset link sent to your email!", {
          id: toastId,
        });
        router.push(
          `/password-reset-success?email=${encodeURIComponent(normalizedEmail)}`,
        );
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const msg =
        apiErr?.data?.message ||
        apiErr?.message ||
        "Failed to send reset link";
      setErrorMessage(msg);
      toast.error(msg, { id: toastId });
    }
  };

  const isBusy = isSubmitting || isForgotLoading;

  return (
    <div className="min-h-screen w-full flex items-center justify-center relative overflow-hidden p-4 sm:p-6 lg:p-8 bg-white font-[family-name:var(--font-nunito)] text-[#2D2D2D]">
      {/* Ambient Theme Gradients */}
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
        {/* Left Card */}
        <div className="w-full max-w-[480px] p-7 sm:p-9 flex flex-col gap-5 rounded-[20px] border border-[#6C8CFF]/25 bg-white/85 shadow-[0_12px_36px_rgba(108,140,255,0.12)] backdrop-blur-md shrink-0">
          <Link
            href="/login"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6D6D6D] hover:text-[#2D2D2D] transition-colors self-start"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to login</span>
          </Link>

          <div>
            <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent mb-1.5">
              ACCOUNT RECOVERY
            </span>
            <h1 className="text-2xl sm:text-3xl font-bold text-[#2D2D2D] tracking-[-0.03em] mb-2">
              Forgot your password?
            </h1>
            <p className="text-[#6D6D6D] text-sm font-normal leading-relaxed">
              Enter your email address and we&apos;ll send you a secure link to
              reset your password.
            </p>
          </div>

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
                Email address
              </Label>
              <div className="relative">
                <Mail
                  className="absolute left-3.5 top-1/2 -translate-y-1/2 text-[#8C93A8]"
                  size={18}
                />
                <Input
                  {...register("email")}
                  type="email"
                  className={`w-full pl-11 pr-4 h-12 bg-white border ${
                    errors.email ? "border-red-400" : "border-[#D9E0F5]"
                  } rounded-[10px] focus-visible:ring-2 focus-visible:ring-[#6C8CFF]/40 focus-visible:border-[#6C8CFF] transition-all`}
                  placeholder="name@example.com"
                />
              </div>
              {errors.email && (
                <p className="text-red-500 text-xs font-medium">
                  {errors.email.message}
                </p>
              )}
            </div>

            <Button
              type="submit"
              disabled={!isValid || isBusy}
              className="w-full min-h-[48px] rounded-[12px] bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] hover:brightness-105 disabled:opacity-50 text-white font-semibold shadow-[0_6px_18px_rgba(108,140,255,0.24)] transition-all text-sm sm:text-base flex items-center justify-center gap-2 cursor-pointer"
            >
              {isBusy ? (
                <>
                  <Loader2 className="h-4 w-4 animate-spin" />
                  <span>Sending link...</span>
                </>
              ) : (
                "Send Reset Link"
              )}
            </Button>
          </form>
        </div>

        {/* Right Illustration */}
        <div className="hidden md:flex items-center justify-center">
          <div className="relative shrink-0 w-[340px] h-[370px] lg:w-[520px] lg:h-[560px]">
            <Image
              src={rightSideImage}
              alt="Password recovery illustration"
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
