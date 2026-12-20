"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";

export default function BeforeAfterSection() {

  const [sliderPosition, setSliderPosition] = useState<number>(50);

  return (
    <section
      id="ai-visualizer"
      aria-labelledby="compare-heading"
      className="w-full bg-transparent py-12 md:py-16 scroll-mt-20 md:scroll-mt-24 font-[family-name:var(--font-nunito)]"
    >
      <div className="max-w-[1387px] mx-auto px-4 sm:px-4 lg:px-4">
        {/* Centered Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p
            className="text-[16px] md:text-[18px] font-medium leading-[1.5] tracking-[-0.02em] bg-[linear-gradient(172.6deg,#6C8CFF_24.42%,#CE6FFF_101.02%)] bg-clip-text text-transparent inline-block"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            Curtain Visualizer
          </p>

          <h2
            id="compare-heading"
            className="text-[28px] sm:text-[34px] md:text-[40px] font-semibold text-[#2D2D2D] tracking-[-0.03em] leading-[1.3] mt-2"
          >
            Imagine your new curtains in your home
          </h2>
{/* 
          <p className="text-[#6D6D6D] text-base md:text-[17px] tracking-[-0.02em] leading-[1.55] max-w-2xl mx-auto mt-3">
            Upload a photo of your space, choose your favorite fabric, and see
            how your curtains would look.
          </p> */}
        </div>

        {/* Full-Width Interactive Before / After Slider */}
        <div
          className="relative w-full aspect-[1408/768] mt-8 md:mt-10 rounded-[20px] overflow-hidden border border-[#6C8CFF]/25 shadow-[0_12px_36px_rgba(108,140,255,0.12)] bg-white select-none"
          style={{ ["--position" as string]: `${sliderPosition}%` }}
        >
          {/* Before Badge */}
          <div className="absolute top-3 left-3 sm:top-4 sm:left-4 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-sm text-xs font-medium bg-[#334155] text-white shadow-sm">
              Before
            </span>
          </div>

          {/* After Badge */}
          <div className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 pointer-events-none">
            <span className="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-sm text-xs font-medium bg-[#6C8CFF] text-white shadow-sm">
              After
            </span>
          </div>

          {/* Base After Image */}
          <Image
            src="/images/before-after/after.webp"
            alt="The same living room with sheer curtains: soft light and a view of the outdoors"
            fill
            sizes="(max-width: 1387px) 100vw, 1387px"
            priority
            className="object-cover pointer-events-none select-none"
          />

          {/* Clipped Before Image Overlay */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{
              clipPath: `inset(0 ${100 - sliderPosition}% 0 0)`,
            }}
          >
            <Image
              src="/images/before-after/before.webp"
              alt="Living room with glass doors and a pool view, without curtains"
              fill
              sizes="(max-width: 1387px) 100vw, 1387px"
              priority
              className="object-cover pointer-events-none select-none"
            />
          </div>

          {/* Range Slider for Keyboard & Mouse & Touch */}
          <input
            type="range"
            min="0"
            max="100"
            value={sliderPosition}
            onChange={(e) => setSliderPosition(Number(e.target.value))}
            aria-label="Swipe to compare the living room before and after the curtains"
            className="slider"
          />

          {/* Divider Line */}
          <div
            className="slider-line"
            aria-hidden="true"
            style={{ left: `${sliderPosition}%` }}
          />

          {/* Divider Handle with Exact Phosphor Arrows SVG */}
          <div
            className="slider-button"
            aria-hidden="true"
            style={{ left: `${sliderPosition}%` }}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="28"
              height="28"
              fill="currentColor"
              viewBox="0 0 256 256"
            >
              <rect width="256" height="256" fill="none" />
              <line
                x1="128"
                y1="40"
                x2="128"
                y2="216"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              />
              <line
                x1="96"
                y1="128"
                x2="16"
                y2="128"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              />
              <polyline
                points="48 160 16 128 48 96"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              />
              <line
                x1="160"
                y1="128"
                x2="240"
                y2="128"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              />
              <polyline
                points="208 96 240 128 208 160"
                fill="none"
                stroke="currentColor"
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth="16"
              />
            </svg>
          </div>
        </div>

        {/* Bottom Prompt & CTA Bar */}
        <div className="mt-7 md:mt-8 flex flex-col md:flex-row items-center justify-between gap-6 text-center md:text-left">
          <div>
            <h3 className="text-[22px] sm:text-[26px] lg:text-[28px] font-semibold text-[#2D2D2D] tracking-[-0.03em] leading-[1.25]">
              And how would they look in your home?
            </h3>
            <p className="mt-2 text-[16px] md:text-[17px] font-normal leading-[1.55] tracking-[-0.02em] text-[#6D6D6D] max-w-2xl">
              Upload a photo of your window, choose your favorite curtains, and
              see how they would look in your space.
            </p>
          </div>

          <Link
            href="/#hero-heading"
            className="shrink-0 w-full md:w-auto inline-flex items-center justify-center gap-2 bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white rounded-[12px] font-semibold tracking-[-0.02em] text-[16px] leading-[1.5] min-h-[52px] px-7 py-3 shadow-[0_6px_18px_rgba(108,140,255,0.24)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_10px_26px_rgba(108,140,255,0.34),0_4px_12px_rgba(206,111,255,0.22)] active:translate-y-0 transition-all duration-200"
          >
            <span>Try it in my space</span>
            <svg
              xmlns="http://www.w3.org/2000/svg"
              width="18"
              height="18"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M5 12h14" />
              <path d="m12 5 7 7-7 7" />
            </svg>
          </Link>
        </div>
      </div>
    </section>
  );
}
