"use client";

import { useState, useEffect, Suspense } from "react";
import Image from "next/image";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import {
  ArrowLeft,
  AlertCircle,
  Eye,
  EyeOff,
  ArrowRight,
  Sparkles,
  Loader2,
} from "lucide-react";
import { toast } from "sonner";
import { useLoginMutation } from "@/lib/feature/auth/authApi";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { setUser } from "@/lib/feature/auth/authSlice";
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

  const [login, { isLoading }] = useLoginMutation();
  const redirectTarget = searchParams.get("redirect") || "/";

  useEffect(() => {
    if (isHydrated && isAuthenticated && user) {
      router.replace(user.role === "admin" ? "/dashboard" : redirectTarget);
    }
  }, [isHydrated, isAuthenticated, user, redirectTarget, router]);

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
        dispatch(
          setUser({
            user: res.data.user,
            token: res.data.accessToken,
          }),
        );

        toast.success(res.message || "Logged in successfully!");

        if (res.data.user.role === "admin") {
          router.push("/dashboard");
        } else {
          router.push(redirectTarget);
        }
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

  return (
    <div className="w-full max-w-[440px] mx-auto">
      {/* Header */}
      <div className="mb-6">
        <span className="inline-block text-xs font-semibold tracking-[0.14em] uppercase bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent mb-2">
          YOUR SPACE, REVISITED
        </span>
        <h1 className="text-3xl sm:text-4xl font-bold text-[#2D2D2D] tracking-[-0.03em] mb-2">
          Welcome back.
        </h1>
        <p className="text-xs sm:text-sm text-[#6D6D6D] leading-relaxed">
          Log in to return to your projects, favourite fabrics and room
          transformations.
        </p>
      </div>

      {/* Error Alert Box */}
      {errorMessage && (
        <div className="mb-5 p-3.5 rounded-xl bg-[#FDF0EE] border border-[#F6D0CA] flex items-start gap-2.5 text-[#B44335]">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
          <p className="text-xs leading-relaxed text-[#A43B2E]">
            {errorMessage}
          </p>
        </div>
      )}

      {/* Google Sign-In */}
      <GoogleSignInButton
        redirectTo={redirectTarget}
        disabled={isLoading}
        onError={setErrorMessage}
      />

      {/* Divider */}
      <div className="relative my-5 flex items-center">
        <div className="flex-1 border-t border-[#E3E7F5]" />
        <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-[#8C93A8]">
          or continue with email
        </span>
        <div className="flex-1 border-t border-[#E3E7F5]" />
      </div>

      {/* Login Form */}
      <form onSubmit={handleSubmit} className="space-y-4">
        {/* Email Address */}
        <div>
          <label className="block text-xs font-semibold text-[#2D2D2D] mb-1.5">
            Email address
          </label>
          <input
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="name@example.com"
            className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#D9E0F5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#6C8CFF]/40 focus:border-[#6C8CFF] text-[#2D2D2D]"
          />
        </div>

        {/* Password */}
        <div>
          <label className="block text-xs font-semibold text-[#2D2D2D] mb-1.5">
            Password
          </label>
          <div className="relative">
            <input
              type={showPassword ? "text" : "password"}
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••••••"
              className="w-full px-3.5 py-2.5 text-xs sm:text-sm bg-white border border-[#D9E0F5] rounded-[10px] focus:outline-none focus:ring-2 focus:ring-[#6C8CFF]/40 focus:border-[#6C8CFF] text-[#2D2D2D] pr-10"
            />
            <button
              type="button"
              onClick={() => setShowPassword(!showPassword)}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[#8C918D] hover:text-[#2D2D2D] cursor-pointer"
              aria-label="Toggle password visibility"
            >
              {showPassword ? (
                <EyeOff className="w-4 h-4" />
              ) : (
                <Eye className="w-4 h-4" />
              )}
            </button>
          </div>
        </div>

        {/* Remember Me & Forgot Password */}
        <div className="flex items-center justify-between text-xs pt-1">
          <label className="flex items-center gap-2 cursor-pointer text-[#6D6D6D]">
            <input
              type="checkbox"
              checked={rememberMe}
              onChange={(e) => setRememberMe(e.target.checked)}
              className="w-4 h-4 rounded border-[#C6CAC4] text-[#6C8CFF] focus:ring-[#6C8CFF] accent-[#6C8CFF]"
            />
            <span>Remember me</span>
          </label>
          <Link
            href="/forgot-password"
            className="text-xs font-medium text-[#6C8CFF] hover:underline"
          >
            Forgot password?
          </Link>
        </div>

        {/* Submit Button */}
        <div className="pt-2">
          <button
            type="submit"
            disabled={isLoading}
            className="w-full min-h-[48px] py-3 px-4 bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] hover:brightness-105 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold rounded-[12px] flex items-center justify-center gap-2 transition-all cursor-pointer shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <span>Log in</span>
                <ArrowRight className="w-4 h-4" />
              </>
            )}
          </button>
        </div>
      </form>

      {/* Bottom Footnote Links */}
      <div className="text-center mt-6 space-y-2">
        <p className="text-xs text-[#6D6D6D]">
          New to Curtain AI?{" "}
          <Link
            href="/signup"
            className="font-semibold text-[#6C8CFF] hover:underline"
          >
            Create an account
          </Link>
        </p>
        <p className="text-[11px] text-[#8C93A8]">
          Just exploring?{" "}
          <Link href="/select-curtains" className="underline hover:text-[#2D2D2D]">
            Try free AI curtain preview without signing up.
          </Link>
        </p>
      </div>
    </div>
  );
}

export default function LoginPage() {
  return (
    <div className="min-h-screen w-full flex flex-col lg:flex-row bg-white font-[family-name:var(--font-nunito)] antialiased text-[#2D2D2D]">
      {/* Left Column: Visual Showcase Banner */}
      <div className="relative w-full lg:w-1/2 min-h-[420px] lg:min-h-screen flex flex-col justify-between p-8 sm:p-12 lg:p-16 overflow-hidden">
        <Image
          src="https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?q=80&w=1600&auto=format&fit=crop"
          alt="Warm living room with soft curtains"
          fill
          priority
          className="object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/30 to-black/40 z-10" />

        {/* Top Logo */}
        <div className="relative z-20 flex items-center gap-2">
          <Link href="/" className="flex items-center gap-2.5 text-white">
            <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] shadow-[0_6px_18px_rgba(108,140,255,0.24)] p-1.5 shrink-0">
              <Image
                src="/nav-logo/Untitled-1.png"
                width={32}
                height={32}
                alt="Curtain AI Logo"
                className="w-full h-full object-contain shrink-0"
                priority
              />
            </span>
            <span className="text-xl sm:text-2xl font-bold tracking-[-0.03em]">
              Curtain AI
            </span>
          </Link>
        </div>

        {/* Bottom Banner Content */}
        <div className="relative z-20 max-w-lg text-white mt-auto pt-12">
          <span className="block text-[11px] font-semibold tracking-[0.2em] uppercase text-white/80 mb-3">
            A MORE BEAUTIFUL EVERYDAY
          </span>

          <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-bold leading-[1.2] mb-4 tracking-[-0.03em]">
            A little light. <br />
            A softer space. <br />
            A room that&apos;s yours.
          </h2>

          <p className="text-sm sm:text-base text-white/85 leading-relaxed mb-6 font-normal">
            Explore thoughtful fabrics and see the difference in your own room,
            before you decide.
          </p>

          <div className="inline-flex items-center gap-2 text-xs text-white/80">
            <Sparkles className="w-3.5 h-3.5" />
            <span>Imagined with Curtain AI Studio</span>
          </div>
        </div>
      </div>

      {/* Right Column: Login Form & Navigation */}
      <div className="relative w-full lg:w-1/2 flex flex-col justify-between p-6 sm:p-12 lg:p-16 xl:p-20 bg-gradient-to-b from-[#6C8CFF]/[0.06] via-white to-[#CE6FFF]/[0.07]">
        {/* Top Link: Back to Home */}
        <div className="mb-8 sm:mb-10">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-[#6D6D6D] hover:text-[#2D2D2D] transition-colors"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to home</span>
          </Link>
        </div>

        {/* Suspense wrapper for Next.js useSearchParams */}
        <Suspense
          fallback={
            <div className="w-full max-w-[440px] mx-auto py-12 text-center text-xs text-neutral-400">
              Loading form...
            </div>
          }
        >
          <LoginForm />
        </Suspense>

        {/* Legal Footer */}
        <div className="flex flex-col sm:flex-row items-center justify-between text-[11px] text-[#8C93A8] pt-8 mt-6 border-t border-[#E8ECF8]">
          <span>&copy; {new Date().getFullYear()} Curtain AI</span>
          <div className="flex items-center gap-4 mt-2 sm:mt-0">
            <Link href="/privacy" className="hover:underline">
              Privacy policy
            </Link>
            <Link href="/terms" className="hover:underline">
              Terms of use
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}
