"use client";

import Link from "next/link";
import { Check } from "lucide-react";

interface AuthSuccessCardProps {
  title: string;
  subtitle: string;
  actionLabel?: string;
  actionHref?: string;
  onAction?: () => void;
}

export default function AuthSuccessCard({
  title,
  subtitle,
  actionLabel,
  actionHref,
  onAction,
}: AuthSuccessCardProps) {
  return (
    <div className="w-full max-w-[413px] mx-auto flex flex-col items-center">
      {/* 100x100 Gradient Check Circle Icon (Figma nodes 8:923, 8:956, 8:987) */}
      <div
        className="w-[100px] h-[100px] rounded-full flex items-center justify-center shadow-[0_10px_28px_rgba(108,140,255,0.28)] mb-[25px]"
        style={{
          backgroundImage:
            "linear-gradient(142.29deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
        }}
      >
        <Check className="w-12 h-12 text-white stroke-[3.5]" />
      </div>

      {/* Title & Subtitle */}
      <div className="text-center mb-[34px]">
        <h1 className="text-[28px] sm:text-[32px] font-semibold leading-[1.3] tracking-[-0.03em] text-[#1f2937]">
          {title}
        </h1>
        <p className="text-[15px] sm:text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#6d6d6d] mt-[7px]">
          {subtitle}
        </p>
      </div>

      {/* Optional Action Button */}
      {actionLabel && actionHref ? (
        <Link
          href={actionHref}
          className="w-full h-[52px] px-6 rounded-[12px] text-[16px] font-bold leading-[1.5] tracking-[-0.02em] text-[#fafafa] flex items-center justify-center transition-all hover:brightness-105 active:scale-[0.99] shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
          style={{
            backgroundImage:
              "linear-gradient(142.29deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
          }}
        >
          {actionLabel}
        </Link>
      ) : actionLabel && onAction ? (
        <button
          type="button"
          onClick={onAction}
          className="w-full h-[52px] px-6 rounded-[12px] text-[16px] font-bold leading-[1.5] tracking-[-0.02em] text-[#fafafa] flex items-center justify-center transition-all hover:brightness-105 active:scale-[0.99] cursor-pointer shadow-[0_6px_18px_rgba(108,140,255,0.24)]"
          style={{
            backgroundImage:
              "linear-gradient(142.29deg, rgb(108, 140, 255) 24.42%, rgb(206, 111, 255) 101.02%)",
          }}
        >
          {actionLabel}
        </button>
      ) : null}
    </div>
  );
}
