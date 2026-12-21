"use client";

import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight } from "lucide-react";

interface AuthShellProps {
  children: React.ReactNode;
}

export default function AuthShell({ children }: AuthShellProps) {
  return (
    <div className="min-h-dvh w-full bg-[#f6f6f6] bg-[linear-gradient(180deg,rgba(191,118,255,0.20)_0%,rgba(246,246,246,1)_38%,rgba(108,140,255,0.14)_100%)] lg:bg-none text-[#1f2937] font-[family-name:var(--font-nunito)] antialiased relative overflow-x-hidden flex flex-col lg:flex-row lg:items-center lg:justify-center px-4 py-6 sm:px-8 sm:py-8 lg:px-12">
      {/* Mobile-Only Soft Ambient Header & Bottom Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-28 left-1/2 -translate-x-1/2 w-[520px] h-[320px] rounded-full opacity-90 lg:hidden"
        style={{
          background:
            "radial-gradient(circle, rgba(206, 111, 255, 0.24) 0%, rgba(108, 140, 255, 0.16) 46%, rgba(108, 140, 255, 0) 74%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-32 -right-24 w-[380px] h-[380px] rounded-full opacity-75 lg:hidden"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.16) 0%, rgba(206, 111, 255, 0.10) 48%, rgba(108, 140, 255, 0) 74%)",
        }}
      />

      <div className="relative z-10 w-full max-w-[1259px] mx-auto my-auto flex flex-col lg:flex-row items-center justify-center gap-6 lg:gap-16 xl:gap-[108px]">
        {/* Left Visual Showcase Card (Figma node 8:231 + HeroSection Right Showcase) */}
        <div className="hidden lg:flex relative w-full lg:w-[48%] xl:w-[609px] lg:h-[min(857px,calc(100vh-80px))] min-h-[600px] rounded-[12px] overflow-hidden shrink-0 items-center justify-center bg-gradient-to-b from-[#bf76ff] via-[#e3e3e3] via-[48.486%] to-[#5d238f] px-6">
          {/* Figma Ambient Blur Orbs (8:232 - 8:235) */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bg-[#ff3f001a] blur-[41.5px] -left-[119px] rounded-full size-[384px] -top-[188px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bg-[#4d00ff1a] blur-[25.5px] -bottom-[83px] -right-[54px] rounded-full size-[256px]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -translate-y-1/2 bg-[#ffffff0d] blur-[12px] -left-[240px] rounded-full size-[128px] top-[calc(50%+64.5px)]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute bg-[#ffffff0d] blur-[20px] bottom-[216px] -right-[303px] rounded-full size-[192px]"
          />

          {/* HeroSection Right-Side Showcase (Replaces Figma 135:858) */}
          <div className="relative z-10 flex items-center justify-center gap-3 xl:gap-5 w-full">
            {/* Card 1: Before Image (Left Tilt & Floating Animation) */}
            <div className="relative rounded-xl transform -rotate-[5deg] hero-float shrink-0">
              <div className="relative w-[190px] xl:w-[235px] h-[255px] xl:h-[320px] rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/before_image.png"
                  alt="Living room before adding curtains"
                  fill
                  priority
                  sizes="(max-width: 1280px) 190px, 235px"
                  className="w-full h-full object-cover rounded-xl shadow-xl"
                />
                <span className="absolute top-2.5 left-2.5 bg-white/90 text-gray-700 text-[11px] xl:text-xs font-semibold px-2.5 py-1 rounded-full shadow select-none">
                  Before
                </span>
              </div>
            </div>

            {/* Center Animated Arrow */}
            <div className="text-[#6C8CFF] shrink-0 hero-arrow flex items-center justify-center drop-shadow-sm">
              <ArrowRight className="w-6 h-6 xl:w-7 xl:h-7 stroke-[2.2]" />
            </div>

            {/* Card 2: After Image (Right Tilt + Reveal Wipe Animation + Brand Glow Line) */}
            <div className="relative rounded-xl transform rotate-[5deg] hero-float hero-float-alt shrink-0">
              <div className="relative w-[190px] xl:w-[235px] h-[255px] xl:h-[320px] rounded-xl overflow-hidden shadow-xl ring-3 xl:ring-4 ring-[#6C8CFF]/60">
                <Image
                  src="/before_image.png"
                  alt="Living room before adding curtains"
                  fill
                  priority
                  sizes="(max-width: 1280px) 190px, 235px"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                <Image
                  src="/hero-after.jpg"
                  alt="Living room with AI-added curtains"
                  fill
                  priority
                  sizes="(max-width: 1280px) 190px, 235px"
                  className="hero-reveal absolute inset-0 w-full h-full object-cover"
                />

                <div
                  className="hero-reveal-line"
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, rgba(108, 140, 255, 0.95), rgba(206, 111, 255, 0.95), transparent)",
                    boxShadow: "0 0 14px 3px rgba(108, 140, 255, 0.55)",
                  }}
                />

                <span className="absolute top-2.5 left-2.5 bg-gradient-to-r from-[#6C8CFF] to-[#CE6FFF] text-white text-[11px] xl:text-xs font-semibold px-2.5 py-1 rounded-full shadow flex items-center gap-1 z-10 select-none">
                  <svg
                    className="w-3 h-3 xl:w-3.5 xl:h-3.5 fill-white text-white"
                    viewBox="0 0 24 24"
                    fill="currentColor"
                  >
                    <path d="m12 3-1.9 5.8a2 2 0 0 1-1.3 1.3L3 12l5.8 1.9a2 2 0 0 1 1.3 1.3L12 21l1.9-5.8a2 2 0 0 1 1.3-1.3L21 12l-5.8-1.9a2 2 0 0 1-1.3-1.3L12 3z" />
                  </svg>
                  <span>AI Preview</span>
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Right Form Column (Figma node 8:236; Mobile Option 2 Elevated Card) */}
        <div className="w-full max-w-[543px] flex flex-col items-center shrink-0">
          {/* Mobile-Only Back to Home Pill */}
          <div className="w-full flex items-center justify-start mb-4 lg:hidden">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-white/90 border border-[#E5E8F2] text-[13px] font-medium text-[#4B5563] active:scale-95 transition-all"
            >
              <ArrowLeft className="w-3.5 h-3.5 text-[#6C8CFF]" />
              <span>Home</span>
            </Link>
          </div>

          {/* Header Project Logo Centered */}
          <Link
            href="/"
            className="inline-flex items-center justify-center mb-5 sm:mb-7 lg:mb-[37px] focus:outline-none"
            aria-label="Curtain AI home"
          >
            <Image
              src="/footer-image/Gemini_Generated_Image_d51a3f8c27ad3d79.png"
              width={220}
              height={70}
              alt="Curtains logo"
              className="h-11 sm:h-13 lg:h-[60px] w-auto object-contain shrink-0"
              priority
            />
          </Link>

          {/* Soft White Card with Light Shadow on Mobile/Tablet, Seamless Figma Surface on Desktop */}
          <div className="w-full rounded-[20px] bg-white/95 backdrop-blur-sm border border-[#EEF0F6] p-5 sm:p-8 shadow-[0_4px_14px_rgba(108,140,255,0.07)] lg:bg-transparent lg:backdrop-blur-none lg:border-0 lg:rounded-none lg:p-0 lg:shadow-none">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}
