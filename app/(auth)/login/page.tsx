"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { AlertCircle, Eye, EyeOff, Loader2, Check } from "lucide-react";
import toast from "react-hot-toast";
import { useLoginMutation } from "@/lib/feature/auth/authApi";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { setUser } from "@/lib/feature/auth/authSlice";
import AuthShell from "@/components/auth/AuthShell";
import AuthSuccessCard from "@/components/auth/AuthSuccessCard";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";

function LoginForm() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const dispatch = useAppDispatch();
  const { isHydrated, isAuthenticated, user } = useAppSelector(
    (state) => state.auth,
  );

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [successRedirect, setSuccessRedirect] = useState<string | null>(null);

  const [login, { isLoading }] = useLoginMutation();
  const redirectTarget = searchParams.get("redirect") || "/";

  useEffect(() => {
    if (!successRedirect && isHydrated && isAuthenticated && user) {
      router.replace(user.role === "admin" ? "/dashboard" : redirectTarget);
    }
  }, [successRedirect, isHydrated, isAuthenticated, user, redirectTarget, router]);

  useEffect(() => {
    if (!successRedirect) return;
    const timer = setTimeout(() => {
      router.push(successRedirect);
    }, 1200);
    return () => clearTimeout(timer);
  }, [successRedirect, router]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    if (!email.trim() || !password.trim()) {
      setErrorMessage("Please enter both email and password.");
      return;
    }

    try {
      const res = await login({ email: email.trim(), password }).unwrap();

      if (res?.data?.accessToken && res?.data?.user) {
        const destination =
          res.data.user.role === "admin" ? "/dashboard" : redirectTarget;
        setSuccessRedirect(destination);

        dispatch(
          setUser({
            user: res.data.user,
            token: res.data.accessToken,
          }),
        );

        toast.success(res.message || "Logged in successfully!");
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const msg =
        apiErr?.data?.message ||
        apiErr?.message ||
        "We couldn't sign you in. Check your email and password, then try again.";
      setErrorMessage(msg);
      toast.error(msg);
    }
  };

  if (successRedirect) {
    return (
      <AuthSuccessCard
        title="Log In Successful"
        subtitle="Welcome back to Curtain AI Studio"
        actionLabel="Continue"
        onAction={() => router.push(successRedirect)}
      />
    );
  }

  return (
    <div className="w-full">
      {/* Heading */}
      <h1 className="text-[24px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937] text-center mb-6 sm:mb-8 lg:mb-12">
        Log In to Your Account
      </h1>

      {/* Error Alert Box */}
      {errorMessage && (
        <div className="mb-5 p-3.5 rounded-[8px] bg-[#FDF0EE] border border-[#F6D0CA] flex items-start gap-2.5 text-[#B44335]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="text-sm leading-relaxed text-[#A43B2E]">
            {errorMessage}
          </p>
        </div>
      )}

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="w-full">
        <div className="space-y-4">
          {/* Email Address */}
          <div>
            <label
              htmlFor="login-email"
              className="block text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-2"
            >
              Email Address
            </label>
            <input
              id="login-email"
              type="email"
              autoComplete="email"
              autoCapitalize="none"
              autoCorrect="off"
              enterKeyHint="next"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full h-[48px] px-4 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] border border-[#E6E9F2] focus:bg-white lg:bg-white lg:border-transparent rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all"
            />
          </div>

          {/* Password */}
          <div>
            <label
              htmlFor="login-password"
              className="block text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-2"
            >
              Password
            </label>
            <div className="relative">
              <input
                id="login-password"
                type={showPassword ? "text" : "password"}
                autoComplete="current-password"
                enterKeyHint="done"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="********"
                className="w-full h-[48px] pl-4 pr-12 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] border border-[#E6E9F2] focus:bg-white lg:bg-white lg:border-transparent rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all"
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
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between px-1 mt-3.5">
          <label className="inline-flex items-center gap-2 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="sr-only"
            />
            <span
              className={`w-5 h-5 rounded-[4px] inline-flex items-center justify-center transition-colors ${
                rememberMe
                  ? "bg-[#1f2937] text-white"
                  : "bg-white border border-[#C6CAC4] text-transparent"
              }`}
            >
              <Check className="w-3.5 h-3.5 stroke-[3]" />
            </span>
            <span className="text-[15px] sm:text-[16px] text-[#6d6d6d] tracking-[-0.02em]">
              Remember Me
            </span>
          </label>

          <Link
            href="/forgot-password"
            className="text-[15px] sm:text-[16px] font-normal text-[#ff5e5e] tracking-[-0.02em] hover:underline"
          >
            Forget password?
          </Link>
        </div>

        {/* Submit Button */}
        <div className="mt-7">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-[52px] px-6 rounded-[12px] text-[16px] font-bold leading-[1.5] tracking-[-0.02em] text-[#fafafa] flex items-center justify-center gap-2 transition-all hover:brightness-105 active:scale-[0.99] disabled:opacity-60 cursor-pointer shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
            style={{
              backgroundImage:
                "linear-gradient(149.54deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
            }}
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Logging in...</span>
              </>
            ) : (
              <span>Log In</span>
            )}
          </button>
        </div>
      </form>

      {/* Google Sign-In */}
      <div className="mt-4">
        <div className="relative my-3.5 flex items-center">
          <div className="flex-1 border-t border-[#E5E5E5]" />
          <span className="px-3 text-xs font-medium uppercase tracking-wider text-[#6d6d6d]">
            or
          </span>
          <div className="flex-1 border-t border-[#E5E5E5]" />
        </div>
        <GoogleSignInButton
          redirectTo={redirectTarget}
          disabled={isLoading}
          onError={setErrorMessage}
        />
      </div>

      {/* Bottom Footnote Link */}
      <p className="text-center mt-4 text-[15px] sm:text-[16px] tracking-[-0.02em] text-[#1f2937]">
        Don&apos;t have an account?{" "}
        <Link href="/signup" className="text-[#63a8ff] hover:underline">
          Sign Up!
        </Link>
      </p>
    </div>
  );
}

export default function LoginPage() {
  return (
    <AuthShell>
      <Suspense
        fallback={
          <div className="w-full py-12 text-center text-sm text-[#6d6d6d]">
            Loading form...
          </div>
        }
      >
        <LoginForm />
      </Suspense>
    </AuthShell>
  );
}
