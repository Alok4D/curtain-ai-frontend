"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { Menu, X, ChevronRight, LogOut, LayoutDashboard } from "lucide-react";
import Image from "next/image";
import { toast } from "sonner";
import { signOut } from "firebase/auth";
import { auth } from "@/lib/firebase";
import { useAppDispatch, useAppSelector } from "@/lib/hooks/redux";
import { logOut } from "@/lib/feature/auth/authSlice";
import { useLogoutServerMutation } from "@/lib/feature/auth/authApi";
import { baseApi } from "@/lib/api/baseApi";

const navLinks = [
  { name: "About Us", href: "/#about-us" },
  { name: "How it works", href: "/#how-it-works" },
  { name: "AI Visualizer", href: "/#ai-visualizer" },
  { name: "Services", href: "/#services" },
];

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const pathname = usePathname();
  const router = useRouter();
  const dispatch = useAppDispatch();
  const { user, isAuthenticated } = useAppSelector((state) => state.auth);
  const [logoutServer] = useLogoutServerMutation();
  const isLanding = pathname === "/";

  const handleLogout = async () => {
    setIsOpen(false);
    try {
      await Promise.allSettled([logoutServer().unwrap(), signOut(auth)]);
    } catch {
      // Ignore network/logout errors and clear client state
    }
    dispatch(logOut());
    dispatch(baseApi.util.resetApiState());
    toast.success("Logged out successfully");
    router.push("/");
  };

  const getInitials = (name?: string) => {
    if (!name) return "U";
    const parts = name.trim().split(/\s+/);
    if (parts.length >= 2) {
      return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase();
    }
    return name.slice(0, 2).toUpperCase();
  };

  useEffect(() => {
    const onScroll = () => {
      const scrollTop =
        window.scrollY ||
        document.documentElement.scrollTop ||
        document.body.scrollTop ||
        0;
      setIsScrolled(scrollTop > 8);
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    document.addEventListener("scroll", onScroll, {
      passive: true,
      capture: true,
    });
    window.addEventListener("hashchange", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      document.removeEventListener("scroll", onScroll, true);
      window.removeEventListener("hashchange", onScroll);
    };
  }, [pathname]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string,
  ) => {
    setIsOpen(false);
    if (href.startsWith("/#") || href.startsWith("#")) {
      const targetId = href.replace(/^\/?#/, "");
      const elem = document.getElementById(targetId);
      if (elem) {
        e.preventDefault();
        elem.scrollIntoView({ behavior: "smooth" });
        window.history.pushState(null, "", `#${targetId}`);
      }
    }
  };

  return (
    <header
      className={`fixed inset-x-0 top-0 z-50 w-full font-[family-name:var(--font-nunito)] transition-colors duration-200 ${
        isLanding && !isScrolled && !isOpen
          ? "bg-transparent border-b border-transparent"
          : "bg-white/95 backdrop-blur-md border-b border-[#E3E3E3] shadow-[0_4px_20px_rgba(108,140,255,0.10)]"
      }`}
    >
      <div className="max-w-[1387px] mx-auto w-full px-4 sm:px-6 lg:px-4">
        <div className="flex items-center justify-between h-16 md:h-20">
          {/* 1. Left: Logo */}
          <div className="flex items-center justify-start shrink-0">
            <Link
              className="inline-flex items-center gap-2 py-1 focus:outline-none group"
              href="/"
              aria-label="Curtain AI home"
              onClick={() => setIsOpen(false)}
            >
              <div className="flex items-center gap-2.5 text-[#1F2937]">
                <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] shadow-[0_6px_18px_rgba(108,140,255,0.24)] p-1.5 shrink-0">
                  <Image
                    src="/nav-logo/Untitled-1.png"
                    width={36}
                    height={36}
                    alt="Curtain AI logo"
                    className="w-full h-full object-contain shrink-0"
                    priority
                  />
                </span>
                <span className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#2D2D2D]">
                  Curtain AI
                </span>
              </div>
            </Link>
          </div>

          {/* 2. Center: Navigation Links (Desktop) */}
          <nav className="hidden md:flex items-center justify-center gap-x-8 lg:gap-x-10 flex-1 px-4">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="text-base lg:text-[17px] text-[#1F2937] font-medium tracking-[-0.02em] hover:underline underline-offset-8 decoration-2 decoration-[#6C8CFF]/70 cursor-pointer"
              >
                {link.name}
              </Link>
            ))}
          </nav>

          {/* 3. Right: Action Buttons & Mobile Toggle */}
          <div className="flex items-center justify-end gap-x-3 shrink-0">
            {/* Desktop CTAs */}
            <Link
              className="hidden md:inline-flex items-center justify-center bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] h-[52px] px-6 py-2.5 rounded-[8px] text-[16px] font-medium leading-[1.5] tracking-[-0.02em] text-white whitespace-nowrap"
              href="/select-curtains"
              onClick={(e) => handleNavClick(e, "/select-curtains")}
            >
              Try your room
            </Link>

            {isAuthenticated && user ? (
              <div className="hidden md:flex items-center gap-2.5">
                {user.role === "admin" && (
                  <Link
                    href="/dashboard"
                    className="inline-flex items-center gap-1.5 min-h-[52px] px-4 py-2.5 rounded-[8px] bg-white/80 border border-[#6C8CFF]/40 text-[#1F2937] text-[15px] font-medium tracking-[-0.02em] whitespace-nowrap"
                  >
                    <LayoutDashboard className="w-4 h-4 text-[#6C8CFF]" />
                    <span>Dashboard</span>
                  </Link>
                )}

                <div className="inline-flex items-center gap-2.5 h-[52px] pl-2 pr-3.5 rounded-[8px] bg-white/80 border border-[#6C8CFF]/35">
                  {user.avatarUrl ? (
                    <Image
                      src={user.avatarUrl}
                      alt={user.name}
                      width={32}
                      height={32}
                      unoptimized
                      referrerPolicy="no-referrer"
                      className="w-8 h-8 rounded-full object-cover border border-[#6C8CFF]/30"
                    />
                  ) : (
                    <span className="w-8 h-8 rounded-full bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white text-xs font-bold inline-flex items-center justify-center">
                      {getInitials(user.name)}
                    </span>
                  )}
                  <span className="text-[15px] font-semibold text-[#1F2937] tracking-[-0.02em] max-w-[110px] truncate">
                    {user.name.split(" ")[0]}
                  </span>
                  <button
                    type="button"
                    onClick={handleLogout}
                    aria-label="Log out"
                    title="Log out"
                    className="ml-1 p-1.5 rounded-md text-[#6D6D6D] hover:text-[#B44335] hover:bg-red-50 transition-colors cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ) : (
              <Link
                className="hidden md:inline-flex items-center justify-center min-h-[52px] min-w-[111px] px-5 py-2.5 rounded-[8px] bg-white/10 border border-[#6C8CFF] text-[#6C8CFF] text-[16px] font-medium leading-[1.5] tracking-[-0.02em] whitespace-nowrap"
                href="/login"
                onClick={() => setIsOpen(false)}
              >
                Log In
              </Link>
            )}

            {/* Mobile Mini CTA */}
            <Link
              className="md:hidden inline-flex items-center justify-center bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] h-10 px-4 py-2 rounded-[12px] text-[14px] font-medium leading-[1.5] tracking-[-0.02em] text-white whitespace-nowrap"
              href="/select-curtains"
              onClick={(e) => handleNavClick(e, "/select-curtains")}
            >
              Try your room
            </Link>

            {/* Mobile Toggle Button */}
            <button
              type="button"
              onClick={() => setIsOpen(!isOpen)}
              className="md:hidden w-9 h-9 flex items-center justify-center rounded-[10px] bg-white border border-[#6C8CFF]/40 text-[#6C8CFF] cursor-pointer"
              aria-label="Toggle navigation menu"
              aria-expanded={isOpen}
            >
              {isOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Menu Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white/95 backdrop-blur-md border-t border-[#E3E3E3] shadow-xl transition-all duration-300">
          <div className="px-5 pt-3 pb-6 flex flex-col space-y-1">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={(e) => handleNavClick(e, link.href)}
                className="flex items-center justify-between py-3 px-3 rounded-xl text-base font-semibold text-[#1F2937] hover:bg-[#EEF2FF] transition-colors tracking-[-0.02em]"
              >
                <span>{link.name}</span>
                <ChevronRight className="w-4 h-4 text-[#6C8CFF]/60" />
              </Link>
            ))}

            <div className="pt-3 mt-1 border-t border-[#E3E3E3] flex flex-col gap-2.5">
              <Link
                href="/select-curtains"
                onClick={(e) => handleNavClick(e, "/select-curtains")}
                className="flex items-center justify-center w-full min-h-[52px] py-3 px-6 rounded-[12px] bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white text-[16px] font-bold tracking-[-0.02em]"
              >
                Try your room
              </Link>
              {isAuthenticated && user ? (
                <>
                  {user.role === "admin" && (
                    <Link
                      href="/dashboard"
                      onClick={() => setIsOpen(false)}
                      className="flex items-center justify-center gap-2 w-full min-h-[52px] py-2.5 px-5 rounded-[12px] bg-[#EEF2FF] border border-[#6C8CFF]/40 text-[#1F2937] text-[16px] font-bold tracking-[-0.02em]"
                    >
                      <LayoutDashboard className="w-4 h-4 text-[#6C8CFF]" />
                      <span>Dashboard</span>
                    </Link>
                  )}
                  <button
                    type="button"
                    onClick={handleLogout}
                    className="flex items-center justify-center gap-2 w-full min-h-[52px] py-2.5 px-5 rounded-[12px] bg-white border border-[#E3E3E3] text-[#B44335] text-[16px] font-bold tracking-[-0.02em] cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log out ({user.name.split(" ")[0]})</span>
                  </button>
                </>
              ) : (
                <Link
                  href="/login"
                  onClick={() => setIsOpen(false)}
                  className="flex items-center justify-center w-full min-h-[52px] py-2.5 px-5 rounded-[12px] bg-white/10 border border-[#6C8CFF] text-[#6C8CFF] text-[16px] font-bold tracking-[-0.02em]"
                >
                  Log In
                </Link>
              )}
            </div>
          </div>
        </div>
      )}
    </header>
  );
}
