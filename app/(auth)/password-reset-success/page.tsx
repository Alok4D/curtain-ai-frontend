"use client";

import { Suspense } from "react";
import AuthShell from "@/components/auth/AuthShell";
import AuthSuccessCard from "@/components/auth/AuthSuccessCard";

function PasswordResetSuccessContent() {
  return (
    <AuthSuccessCard
      title="Password Reset Successful"
      subtitle="Your password has been updated"
      actionLabel="Continue"
      actionHref="/login"
    />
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
