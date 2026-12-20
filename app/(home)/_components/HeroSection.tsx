"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { ArrowRight } from "lucide-react";
import { normalizeImageToJpeg } from "@/lib/utils";

export default function HeroSection() {
  
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [mobileSliderPos, setMobileSliderPos] = useState<number>(50);

  const handleFile = async (file: File) => {
    if (!file || !file.type.startsWith("image/")) return;
    try {
      const dataUrl = await normalizeImageToJpeg(file);
      if (dataUrl) {
        sessionStorage.setItem("uploadedImageUrl", dataUrl);
        sessionStorage.setItem("roomImageId", Date.now().toString());
        router.push("/select-curtains");
      }
    } catch {
      const reader = new FileReader();
      reader.onload = (e) => {
        const dataUrl = e.target?.result as string;
        if (dataUrl) {
          sessionStorage.setItem("uploadedImageUrl", dataUrl);
          sessionStorage.setItem("roomImageId", Date.now().toString());
          router.push("/select-curtains");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleBoxClick = () => {
    fileInputRef.current?.click();
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) handleFile(file);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file) handleFile(file);
  };

  return (
    <section
      aria-labelledby="hero-heading"
      className="w-full bg-transparent font-[family-name:var(--font-nunito)] overflow-hidden"
    >
      <div className="max-w-[1387px] mx-auto px-4 sm:px-4 md:px-6 lg:px-6 xl:px-4 pt-24 pb-10 md:pt-36 md:pb-16">
        <div className="flex flex-col md:flex-row gap-8 md:gap-4 lg:gap-8 xl:gap-12 items-center">

          {/* Left Column: Content & Upload CTA */}
          <div className="w-full md:w-1/2 text-left">
            <p
              className="text-xs md:text-sm font-semibold tracking-[0.14em] bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent uppercase inline-block"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              FREE AI VISUALIZER
            </p>

            {/* H1 Heading with Figma gradient typography */}
            <h1
              id="hero-heading"
              className="text-3xl md:text-4xl lg:text-[44px] xl:text-[52px] font-semibold tracking-[-0.03em] leading-[1.25] mt-3 bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              See new curtains on{" "}
              <span className="underline decoration-[#9D7EFF]/75 decoration-4 underline-offset-4">
                your own windows
              </span>{" "}
              - before you buy
            </h1>

            {/* Subtitle */}
            <p className="text-[#6D6D6D] mt-5 text-base md:text-base lg:text-[17px] xl:text-[18px] tracking-[-0.02em] mb-8 leading-[1.5]">
              Take a photo of your room, pick a fabric, and our AI shows you
              exactly how it will look — in about 20 seconds. Free, no sign-up
              needed.
            </p>

            {/* Upload Box with Figma 78:860 Gradient Button Styling */}
            <div
              className={`flex flex-col items-center gap-4 w-full md:w-full lg:w-[92%] xl:w-4/5 transition-all ${
                isDragging ? "scale-[1.02]" : ""
              }`}
              onDragOver={handleDragOver}
              onDragLeave={handleDragLeave}
              onDrop={handleDrop}
            >
              <input
                ref={fileInputRef}
                type="file"
                accept="image/*"
                onChange={handleInputChange}
                className="hidden"
              />

              <button
                type="button"
                onClick={handleBoxClick}
                className="bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white rounded-[12px] px-6 py-4 sm:py-5 md:py-4 lg:py-5 shadow-[0_6px_18px_rgba(108,140,255,0.24)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_10px_26px_rgba(108,140,255,0.34),0_4px_12px_rgba(206,111,255,0.22)] active:translate-y-0 transition-all duration-200 cursor-pointer w-full relative overflow-hidden"
              >
                <div className="flex items-center gap-3 sm:gap-4 md:gap-3.5 lg:gap-4 justify-center">
                  <svg
                    className="w-6 h-6 sm:w-7 sm:h-7 shrink-0 text-white mb-0.5"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                    <circle cx="12" cy="13" r="3" />
                  </svg>
                  <div className="flex flex-col items-start text-left">
                    <span className="text-base sm:text-lg md:text-base lg:text-[17px] font-semibold text-white leading-[1.4] tracking-[-0.02em]">
                      Upload your room photo
                    </span>
                    <span className="text-xs sm:text-sm md:text-xs lg:text-sm text-white/85 font-normal mt-0.5 tracking-[-0.01em]">
                      Free AI preview in ~20 seconds
                    </span>
                  </div>
                </div>
              </button>

              {/* Desktop Drag & Drop Hint */}
              <div className="hidden md:flex flex-col items-center gap-1.5 text-[#6D6D6D] text-sm tracking-[-0.02em]">
                <svg
                  className="w-5 h-5 opacity-70 text-[#6C8CFF]"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                >
                  <path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4" />
                  <polyline points="7,10 12,15 17,10" />
                  <line x1="12" y1="15" x2="12" y2="3" />
                </svg>
                <p>or drag &amp; drop your image here</p>
              </div>
            </div>

            {/* Benefits List */}
            <ul className="flex flex-wrap gap-x-5 gap-y-2 mt-6 text-sm md:text-xs lg:text-sm text-[#6D6D6D] tracking-[-0.02em]">
              <li className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#6C8CFF]"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>5 free AI previews</span>
              </li>
              <li className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#6C8CFF]"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>No sign-up</span>
              </li>
              <li className="flex items-center gap-1.5">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="15"
                  height="15"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="text-[#6C8CFF]"
                  aria-hidden="true"
                >
                  <path d="M20 6 9 17l-5-5" />
                </svg>
                <span>Free home visits in Bangladesh</span>
              </li>
            </ul>

            {/* ========================================================
                Mobile-Only Interactive Comparison Slider
                (Active only on mobile screens < md)
               ======================================================== */}
            <div className="w-full block md:hidden mt-8">
              <div className="slider-section">
                <div
                  className="slider-container rounded-xl overflow-hidden shadow-md border border-[#E3E3E3]"
                  style={{ ["--position" as string]: `${mobileSliderPos}%` }}
                >
                  <div className="image-container select-none">
                    {/* Before Badge */}
                    <div className="absolute top-2 left-3 z-10 pointer-events-none">
                      <span className="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-sm text-xs font-medium bg-[#334155] text-white shadow-sm">
                        Before
                      </span>
                    </div>

                    {/* After Badge */}
                    <div className="absolute top-2 right-3 z-10 pointer-events-none">
                      <span className="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-sm text-xs font-medium bg-[#6C8CFF] text-white shadow-sm">
                        After
                      </span>
                    </div>

                    {/* Base After Image */}
                    <Image
                      src="/after_image.png"
                      alt="Room after curtain installation"
                      width={1024}
                      height={1024}
                      priority
                      className="slider-image pointer-events-none w-full h-auto block"
                    />

                    {/* Clipped Before Image Overlay */}
                    <div
                      className="absolute inset-0 pointer-events-none"
                      style={{
                        clipPath: `inset(0 ${100 - mobileSliderPos}% 0 0)`,
                      }}
                    >
                      <Image
                        src="/before_image.png"
                        alt="Room before curtain installation"
                        width={1024}
                        height={1024}
                        priority
                        className="slider-image w-full h-auto block"
                      />
                    </div>
                  </div>

                  {/* Range Slider for Touch & Drag */}
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={mobileSliderPos}
                    onChange={(e) => setMobileSliderPos(Number(e.target.value))}
                    aria-label="Percentage of before photo shown"
                    className="slider"
                  />

                  {/* Central Dividing Line & Circular Handle */}
                  <div
                    className="slider-line"
                    aria-hidden="true"
                    style={{ left: `${mobileSliderPos}%` }}
                  />
                  <div
                    className="slider-button"
                    aria-hidden="true"
                    style={{ left: `${mobileSliderPos}%` }}
                  >
                    <svg
                      xmlns="http://www.w3.org/2000/svg"
                      width="30"
                      height="30"
                      fill="currentColor"
                      viewBox="0 0 256 256"
                      className="w-5 h-5 text-neutral-800"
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
              </div>
            </div>

          </div>

          {/* ========================================================
              Right Column: Tablet, Laptop & Desktop Dynamic Tilted Showcase
              (Hidden on mobile; smartly scaled for tablet & laptop,
               100% full original size on desktop >= 1280px)
             ======================================================== */}
          <div className="w-full md:w-1/2 hidden md:flex items-center justify-center gap-2.5 md:gap-3 lg:gap-5 xl:gap-8 pt-4 md:pt-0">

            {/* Card 1: Before Image (Left Tilt & Floating Animation) */}
            <div className="relative rounded-xl transform rotate-[-3deg] lg:rotate-[-4deg] xl:rotate-[-6deg] hero-float shrink-0">
              <div className="relative w-[150px] lg:w-[210px] xl:w-72 h-[200px] lg:h-[280px] xl:h-96 rounded-xl overflow-hidden shadow-xl">
                <Image
                  src="/before_image.png"
                  alt="Living room before adding curtains"
                  fill
                  priority
                  sizes="(max-width: 1024px) 150px, (max-width: 1280px) 210px, 288px"
                  className="w-full h-full object-cover rounded-xl shadow-xl"
                />
                {/* Before Badge */}
                <span className="absolute top-2 left-2 xl:top-3 xl:left-3 bg-white/90 text-gray-700 text-[10px] xl:text-xs font-semibold px-2 xl:px-2.5 py-0.5 xl:py-1 rounded-full shadow select-none">
                  Before
                </span>
              </div>
            </div>

            {/* Center Animated Arrow */}
            <div className="text-[#6C8CFF] shrink-0 hero-arrow flex items-center justify-center">
              <ArrowRight className="w-5 h-5 lg:w-6 lg:h-6 xl:w-8 xl:h-8 stroke-[2.2]" />
            </div>

            {/* Card 2: After Image (Right Tilt + Reveal Wipe Animation + Brand Glow Line + Indigo Ring) */}
            <div className="relative rounded-xl transform rotate-[3deg] lg:rotate-[4deg] xl:rotate-[6deg] hero-float hero-float-alt shrink-0">
              <div className="relative w-[150px] lg:w-[210px] xl:w-72 h-[200px] lg:h-[280px] xl:h-96 rounded-xl overflow-hidden shadow-xl ring-2 lg:ring-3 xl:ring-4 ring-[#6C8CFF]/60">
                {/* Base Before Image */}
                <Image
                  src="/before_image.png"
                  alt="Living room before adding curtains"
                  fill
                  priority
                  sizes="(max-width: 1024px) 150px, (max-width: 1280px) 210px, 288px"
                  className="absolute inset-0 w-full h-full object-cover"
                />

                {/* Animated Reveal After Image */}
                <Image
                  src="/after_image.png"
                  alt="Living room with AI-added curtains"
                  fill
                  priority
                  sizes="(max-width: 1024px) 150px, (max-width: 1280px) 210px, 288px"
                  className="hero-reveal absolute inset-0 w-full h-full object-cover"
                />

                {/* Sweeping Reveal Glow Line */}
                <div
                  className="hero-reveal-line"
                  aria-hidden="true"
                  style={{
                    background:
                      "linear-gradient(to bottom, transparent, rgba(108, 140, 255, 0.95), rgba(206, 111, 255, 0.95), transparent)",
                    boxShadow: "0 0 14px 3px rgba(108, 140, 255, 0.55)",
                  }}
                />

                {/* AI Preview Badge with Sparkle */}
                <span className="absolute top-2 left-2 xl:top-3 xl:left-3 bg-gradient-to-r from-[#6C8CFF] to-[#CE6FFF] text-white text-[10px] xl:text-xs font-semibold px-2 xl:px-2.5 py-0.5 xl:py-1 rounded-full shadow flex items-center gap-1 xl:gap-1.5 z-10 select-none">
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
      </div>
    </section>
  );
}
