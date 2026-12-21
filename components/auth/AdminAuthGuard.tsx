"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { Loader2 } from "lucide-react";
import { toast } from "sonner";
import { useAppSelector } from "@/lib/hooks/redux";

export default function AdminAuthGuard({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();
  const pathname = usePathname();
  const { user, token, isAuthenticated, isHydrated } = useAppSelector(
    (state) => state.auth,
  );

  useEffect(() => {
    if (!isHydrated) return;

    if (!isAuthenticated || !token || !user) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
      return;
    }

    if (user.role !== "admin") {
      toast.error("Admin access is required for the dashboard.");
      router.replace("/");
    }
  }, [isHydrated, isAuthenticated, token, user, pathname, router]);

  if (!isHydrated || !isAuthenticated || !token || user?.role !== "admin") {
    return (
      <div className="min-h-screen w-full flex items-center justify-center bg-[#f8faf9] font-[family-name:var(--font-nunito)] text-[#2D2D2D]">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="w-7 h-7 animate-spin text-[#6C8CFF]" />
          <p className="text-sm text-[#6D6D6D]">Checking access...</p>
        </div>
      </div>
    );
  }

  return <>{children}</>;
}
