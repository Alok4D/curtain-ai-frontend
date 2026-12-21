"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { signInWithPopup } from "firebase/auth";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { auth, googleProvider } from "@/lib/firebase";
import { useGoogleLoginMutation } from "@/lib/feature/auth/authApi";
import { useAppDispatch } from "@/lib/hooks/redux";
import { setUser } from "@/lib/feature/auth/authSlice";

interface GoogleSignInButtonProps {
  redirectTo?: string;
  disabled?: boolean;
  label?: string;
  onError?: (message: string | null) => void;
  onSuccess?: () => void;
}

export default function GoogleSignInButton({
  redirectTo = "/",
  disabled = false,
  label = "Continue with Google",
  onError,
  onSuccess,
}: GoogleSignInButtonProps) {
  const router = useRouter();
  const dispatch = useAppDispatch();
  const [isFirebaseLoading, setIsFirebaseLoading] = useState(false);
  const [googleLogin, { isLoading: isBackendLoading }] = useGoogleLoginMutation();

  const isBusy = isFirebaseLoading || isBackendLoading || disabled;

  const handleGoogleSignIn = async () => {
    onError?.(null);
    setIsFirebaseLoading(true);

    try {
      const result = await signInWithPopup(auth, googleProvider);
      const idToken = await result.user.getIdToken();

      const res = await googleLogin({ idToken }).unwrap();

      if (res?.data?.accessToken && res?.data?.user) {
        dispatch(
          setUser({
            user: res.data.user,
            token: res.data.accessToken,
          }),
        );

        toast.success(res.message || "Signed in with Google!");

        if (onSuccess) {
          onSuccess();
          return;
        }

        if (res.data.user.role === "admin") {
          router.push("/dashboard");
        } else {
          router.push(redirectTo || "/");
        }
      }
    } catch (err: unknown) {
      const firebaseErr = err as {
        code?: string;
        message?: string;
        data?: { message?: string };
      };

      let message = "Failed to sign in with Google. Please try again.";

      if (
        firebaseErr?.code === "auth/popup-closed-by-user" ||
        firebaseErr?.code === "auth/cancelled-popup-request"
      ) {
        message = "Google sign-in was cancelled.";
      } else if (firebaseErr?.code === "auth/popup-blocked") {
        message =
          "Pop-up was blocked by your browser. Please allow pop-ups and try again.";
      } else if (firebaseErr?.code === "auth/unauthorized-domain") {
        message =
          "This domain is not authorized in Firebase Authentication settings.";
      } else if (firebaseErr?.data?.message) {
        message = firebaseErr.data.message;
      } else if (firebaseErr?.message) {
        message = firebaseErr.message;
      }

      onError?.(message);
      toast.error(message);
    } finally {
      setIsFirebaseLoading(false);
    }
  };

  return (
    <button
      type="button"
      onClick={handleGoogleSignIn}
      disabled={isBusy}
      className="w-full min-h-[46px] py-2.5 px-4 bg-white border border-[#D9E0F5] hover:border-[#6C8CFF]/60 hover:bg-[#F7F9FF] disabled:opacity-60 text-[#2D2D2D] text-xs sm:text-sm font-semibold rounded-[12px] flex items-center justify-center gap-2.5 transition-all cursor-pointer shadow-[0_2px_10px_rgba(108,140,255,0.08)]"
    >
      {isFirebaseLoading || isBackendLoading ? (
        <>
          <Loader2 className="w-4 h-4 animate-spin text-[#6C8CFF]" />
          <span>Connecting with Google...</span>
        </>
      ) : (
        <>
          <svg className="w-4 h-4 shrink-0" viewBox="0 0 24 24" aria-hidden="true">
            <path
              fill="#4285F4"
              d="M23.745 12.27c0-.7-.06-1.4-.19-2.07H12v4.51h6.6c-.29 1.52-1.14 2.82-2.4 3.68v3.05h3.88c2.27-2.09 3.665-5.17 3.665-9.17Z"
            />
            <path
              fill="#34A853"
              d="M12 24c3.24 0 5.95-1.08 7.93-2.91l-3.88-3.05c-1.08.72-2.45 1.16-4.05 1.16-3.12 0-5.77-2.11-6.72-4.96H1.29v3.14C3.26 21.3 7.31 24 12 24Z"
            />
            <path
              fill="#FBBC05"
              d="M5.28 14.24c-.24-.72-.38-1.49-.38-2.24s.14-1.52.38-2.24V6.62H1.29C.47 8.24 0 10.06 0 12s.47 3.76 1.29 5.38l3.99-3.14Z"
            />
            <path
              fill="#EA4335"
              d="M12 4.75c1.77 0 3.35.61 4.6 1.8l3.42-3.42C17.95 1.19 15.24 0 12 0 7.31 0 3.26 2.7 1.29 6.62l3.99 3.14c.95-2.85 3.6-4.96 6.72-4.96Z"
            />
          </svg>
          <span>{label}</span>
        </>
      )}
    </button>
  );
}
