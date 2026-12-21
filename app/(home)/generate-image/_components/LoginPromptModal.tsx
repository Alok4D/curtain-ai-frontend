"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Link from "next/link";
import { X, Lock, Eye, EyeOff, Loader2, AlertCircle, Sparkles } from "lucide-react";
import { toast } from "sonner";
import { useLoginMutation } from "@/lib/feature/auth/authApi";
import { useAppDispatch } from "@/lib/hooks/redux";
import { setUser } from "@/lib/feature/auth/authSlice";
import GoogleSignInButton from "@/components/auth/GoogleSignInButton";

interface LoginPromptModalProps {
  isOpen: boolean;
  onClose: () => void;
  onAuthenticated: () => void;
  onPersistState?: () => void;
}

export function LoginPromptModal({
  isOpen,
  onClose,
  onAuthenticated,
  onPersistState,
}: LoginPromptModalProps) {
  const dispatch = useAppDispatch();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [login, { isLoading }] = useLoginMutation();

  useEffect(() => {
    if (!isOpen) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen || typeof document === "undefined") return null;

  const handleEmailLogin = async (e: React.FormEvent) => {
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
        toast.success("Signed in! Starting your AI preview...");
        onAuthenticated();
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const msg =
        apiErr?.data?.message ||
        apiErr?.message ||
        "Invalid email or password.";
      setErrorMessage(msg);
    }
  };

  return createPortal(
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Sign in to generate AI preview"
      onClick={onClose}
      style={{
        position: "fixed",
        inset: 0,
        zIndex: 9999,
        backgroundColor: "rgba(15, 23, 42, 0.65)",
        backdropFilter: "blur(4px)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: "16px",
      }}
    >
      <div
        onClick={(e) => e.stopPropagation()}
        className="relative w-full max-w-[440px] rounded-xl border border-[#DCE2F2] bg-white p-6 sm:p-7 font-[family-name:var(--font-nunito)] text-[#2D2D2D]"
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close login modal"
          className="absolute top-4 right-4 w-8 h-8 rounded-md border border-[#E8ECF8] text-[#6D6D6D] hover:text-[#2D2D2D] hover:border-[#6C8CFF] flex items-center justify-center transition-colors cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        <div className="mb-5">
          <div className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-md bg-[#EEF2FF] text-[#6C8CFF] text-xs font-semibold mb-3">
            <Lock className="w-3.5 h-3.5" />
            <span>Sign in required</span>
          </div>
          <h2 className="text-xl sm:text-2xl font-bold text-[#2D2D2D] tracking-[-0.02em]">
            Sign in to generate your AI room
          </h2>
          <p className="text-xs sm:text-sm text-[#6D6D6D] mt-1 leading-relaxed">
            Your room photo &amp; selected curtain stay right here. Get 5 free
            AI room previews with your account.
          </p>
        </div>

        {errorMessage && (
          <div className="mb-4 p-3 rounded-lg bg-[#FDF0EE] border border-[#F6D0CA] flex items-start gap-2 text-[#A43B2E] text-xs">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <span>{errorMessage}</span>
          </div>
        )}

        <GoogleSignInButton
          disabled={isLoading}
          onError={setErrorMessage}
          onSuccess={() => {
            toast.success("Signed in! Generating your AI preview...");
            onAuthenticated();
          }}
        />

        <div className="relative my-4 flex items-center">
          <div className="flex-1 border-t border-[#E8ECF8]" />
          <span className="px-3 text-[11px] font-medium uppercase tracking-wider text-[#8C93A8]">
            or sign in with email
          </span>
          <div className="flex-1 border-t border-[#E8ECF8]" />
        </div>

        <form onSubmit={handleEmailLogin} className="space-y-3">
          <div>
            <label className="block text-xs font-semibold text-[#2D2D2D] mb-1">
              Email address
            </label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full px-3 py-2 text-xs sm:text-sm bg-white border border-[#DCE2F2] rounded-md focus:outline-none focus:border-[#6C8CFF]"
            />
          </div>

          <div>
            <div className="flex items-center justify-between mb-1">
              <label className="block text-xs font-semibold text-[#2D2D2D]">
                Password
              </label>
              <Link
                href="/forgot-password"
                onClick={onPersistState}
                className="text-[11px] font-semibold text-[#6C8CFF] hover:underline"
              >
                Forgot?
              </Link>
            </div>
            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-3 py-2 pr-9 text-xs sm:text-sm bg-white border border-[#DCE2F2] rounded-md focus:outline-none focus:border-[#6C8CFF]"
              />
              <button
                type="button"
                onClick={() => setShowPassword((prev) => !prev)}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C93A8] hover:text-[#2D2D2D] cursor-pointer"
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

          <button
            type="submit"
            disabled={isLoading}
            className="w-full h-10 rounded-md bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] hover:brightness-105 disabled:opacity-60 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 transition-all cursor-pointer"
          >
            {isLoading ? (
              <>
                <Loader2 className="w-4 h-4 animate-spin" />
                <span>Signing in...</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>Sign in &amp; Generate</span>
              </>
            )}
          </button>
        </form>

        <p className="text-center text-xs text-[#6D6D6D] mt-4">
          New to Curtain AI?{" "}
          <Link
            href="/signup?redirect=/generate-image"
            onClick={onPersistState}
            className="font-semibold text-[#6C8CFF] hover:underline"
          >
            Create a free account
          </Link>
        </p>
      </div>
    </div>,
    document.body,
  );
}
