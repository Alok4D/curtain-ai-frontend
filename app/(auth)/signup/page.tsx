"use client";

import { useState, useEffect, Suspense } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { Eye, EyeOff, Loader2, AlertCircle, Check } from "lucide-react";
import toast from "react-hot-toast";
import {
  useRegisterMutation,
  useLoginMutation,
} from "@/lib/feature/auth/authApi";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { setUser } from "@/lib/feature/auth/authSlice";
import AuthShell from "@/components/auth/AuthShell";
import AuthSuccessCard from "@/components/auth/AuthSuccessCard";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";

function RegisterContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const redirectTarget = searchParams.get("redirect") || "/";
  const dispatch = useAppDispatch();
  const { isHydrated, isAuthenticated, user } = useAppSelector(
    (state) => state.auth,
  );

  const [successRedirect, setSuccessRedirect] = useState<string | null>(null);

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

  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const [registerUser, { isLoading: isRegistering }] = useRegisterMutation();
  const [loginUser, { isLoading: isLoggingIn }] = useLoginMutation();
  const isLoading = isRegistering || isLoggingIn;

  const passwordsMatch = password.length > 0 && password === confirmPassword;

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage(null);

    const fullName = `${firstName.trim()} ${lastName.trim()}`.trim();

    if (!firstName.trim()) {
      setErrorMessage("Please enter your first name.");
      return;
    }
    if (!email.trim()) {
      setErrorMessage("Please enter your email address.");
      return;
    }
    if (password.length < 6) {
      setErrorMessage("Password must be at least 6 characters long.");
      return;
    }
    if (password !== confirmPassword) {
      setErrorMessage("Passwords do not match.");
      return;
    }

    const normalizedEmail = email.trim().toLowerCase();

    try {
      await registerUser({
        name: fullName,
        email: normalizedEmail,
        password,
      }).unwrap();

      // Auto-login immediately after registration
      try {
        const loginRes = await loginUser({
          email: normalizedEmail,
          password,
        }).unwrap();

        if (loginRes?.data?.accessToken && loginRes?.data?.user) {
          setSuccessRedirect(redirectTarget);
          dispatch(
            setUser({
              user: loginRes.data.user,
              token: loginRes.data.accessToken,
            }),
          );
          toast.success("Account created! Welcome to Curtain AI.");
          return;
        }
      } catch {
        // Fallback to /login if auto-login fails
      }

      toast.success("Account created successfully! Please log in.");
      setSuccessRedirect("/login");
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const msg =
        apiErr?.data?.message ||
        apiErr?.message ||
        "Failed to create account. Please try again.";
      setErrorMessage(msg);
      toast.error(msg);
    }
  };

  if (successRedirect) {
    return (
      <AuthSuccessCard
        title="Sign Up Successful"
        subtitle="Your Curtain AI account has been created"
        actionLabel="Continue"
        onAction={() => router.push(successRedirect)}
      />
    );
  }

  return (
    <div className="w-full">
      {/* Heading */}
      <h1 className="text-[24px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937] text-center mb-6 sm:mb-8 lg:mb-10">
        Create Your Account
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

      {/* Form */}
      <form onSubmit={handleSubmit} className="w-full space-y-4">
        {/* First Name & Last Name (matches Figma 8:198; compact 2-col on mobile too) */}
        <div className="grid grid-cols-2 gap-3 sm:gap-6">
          <div>
            <label
              htmlFor="signup-first-name"
              className="block text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-1.5 sm:mb-2"
            >
              First Name
            </label>
            <input
              id="signup-first-name"
              type="text"
              autoComplete="given-name"
              enterKeyHint="next"
              required
              value={firstName}
              onChange={(e) => setFirstName(e.target.value)}
              placeholder="Jon"
              className="w-full h-[48px] px-3.5 sm:px-4 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] border border-[#E6E9F2] focus:bg-white lg:bg-white lg:border-transparent rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all"
            />
          </div>

          <div>
            <label
              htmlFor="signup-last-name"
              className="block text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-1.5 sm:mb-2"
            >
              Last Name
            </label>
            <input
              id="signup-last-name"
              type="text"
              autoComplete="family-name"
              enterKeyHint="next"
              value={lastName}
              onChange={(e) => setLastName(e.target.value)}
              placeholder="Snow"
              className="w-full h-[48px] px-3.5 sm:px-4 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] border border-[#E6E9F2] focus:bg-white lg:bg-white lg:border-transparent rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all"
            />
          </div>
        </div>

        {/* Email Address */}
        <div>
          <label
            htmlFor="signup-email"
            className="block text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-1.5 sm:mb-2"
          >
            Email address
          </label>
          <input
            id="signup-email"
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
            htmlFor="signup-password"
            className="block text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-1.5 sm:mb-2"
          >
            Password
          </label>
          <div className="relative">
            <input
              id="signup-password"
              type={showPassword ? "text" : "password"}
              autoComplete="new-password"
              enterKeyHint="next"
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

        {/* Confirm Password */}
        <div>
          <label
            htmlFor="signup-confirm-password"
            className="block text-[14px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#1f2937] mb-1.5 sm:mb-2"
          >
            Confirm Password
          </label>
          <div className="relative">
            <input
              id="signup-confirm-password"
              type={showConfirmPassword ? "text" : "password"}
              autoComplete="new-password"
              enterKeyHint="done"
              required
              value={confirmPassword}
              onChange={(e) => setConfirmPassword(e.target.value)}
              placeholder="********"
              className="w-full h-[48px] pl-4 pr-12 text-[16px] leading-[1.5] tracking-[-0.02em] bg-[#F7F8FC] border border-[#E6E9F2] focus:bg-white lg:bg-white lg:border-transparent rounded-[8px] lg:shadow-[0_0_2px_rgba(192,192,192,0.14)] text-[#1f2937] placeholder:text-[#6d6d6d]/75 focus:outline-none focus:border-[#6C8CFF]/60 focus:ring-2 focus:ring-[#6C8CFF]/20 transition-all"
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

          {confirmPassword.length > 0 && (
            <div
              className={`flex items-center gap-1.5 mt-1.5 text-xs ${
                passwordsMatch ? "text-[#2E7D32]" : "text-[#ff5e5e]"
              }`}
            >
              <Check className="w-3.5 h-3.5" />
              <span>
                {passwordsMatch
                  ? "Passwords match"
                  : "Passwords do not match"}
              </span>
            </div>
          )}
        </div>

        {/* Submit Button */}
        <div className="pt-3">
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
                <span>Signing up...</span>
              </>
            ) : (
              <span>Sign Up</span>
            )}
          </button>
        </div>
      </form>

      {/* Google Sign-Up */}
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

      {/* Already have an account link */}
      <p className="text-center mt-4 text-[15px] sm:text-[16px] tracking-[-0.02em] text-[#1f2937]">
        If you already have an account please?{" "}
        <Link href="/login" className="text-[#63a8ff] hover:underline">
          Log in!
        </Link>
      </p>
    </div>
  );
}

export default function RegisterPage() {
  return (
    <AuthShell>
      <Suspense
        fallback={
          <div className="w-full py-12 text-center text-sm text-[#6d6d6d]">
            Loading...
          </div>
        }
      >
        <RegisterContent />
      </Suspense>
    </AuthShell>
  );
}
