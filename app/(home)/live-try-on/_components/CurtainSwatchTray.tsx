"use client";

import { useRef } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, Check } from "lucide-react";

export interface CurtainOption {
  id: number | string;
  name: string;
  category: "curtains" | "sheers" | "rollers";
  image_url: string;
  display_image_url?: string;
  price?: string;
  fabric?: string;
}

interface CurtainSwatchTrayProps {
  curtains: CurtainOption[];
  selectedCurtain: CurtainOption | null;
  onSelectCurtain: (curtain: CurtainOption) => void;
  activeCategory: "curtains" | "sheers" | "rollers";
  onChangeCategory: (cat: "curtains" | "sheers" | "rollers") => void;
}

export default function CurtainSwatchTray({
  curtains,
  selectedCurtain,
  onSelectCurtain,
  activeCategory,
  onChangeCategory,
}: CurtainSwatchTrayProps) {
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scroll = (direction: "left" | "right") => {
    if (scrollContainerRef.current) {
      const offset = direction === "left" ? -240 : 240;
      scrollContainerRef.current.scrollBy({ left: offset, behavior: "smooth" });
    }
  };

  const categories = [
    { key: "curtains", label: "Drapes & Curtains" },
    { key: "sheers", label: "Sheers & Wave" },
    { key: "rollers", label: "Blinds & Rollers" },
  ] as const;

  const filteredCurtains = curtains.filter((c) => c.category === activeCategory);

  return (
    <div className="w-full bg-[#0B0F1A]/90 backdrop-blur-md border-t border-white/10 px-3 py-2.5 sm:px-6 sm:py-3 select-none">
      <div className="max-w-4xl mx-auto flex flex-col gap-2">
        {/* Category Filter Tabs */}
        <div className="flex items-center justify-between gap-2 overflow-x-auto [scrollbar-width:none] [&::-webkit-scrollbar]:hidden pb-1">
          <div className="flex items-center gap-1.5 sm:gap-2">
            {categories.map((cat) => {
              const isActive = activeCategory === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => onChangeCategory(cat.key)}
                  className={`px-3 py-1 rounded-full text-xs font-semibold whitespace-nowrap transition-all cursor-pointer ${
                    isActive
                      ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white shadow-[0_4px_14px_rgba(108,140,255,0.3)]"
                      : "bg-white/10 text-white/75 hover:bg-white/15 hover:text-white"
                  }`}
                >
                  {cat.label}
                </button>
              );
            })}
          </div>

          {/* Active selection info */}
          {selectedCurtain && (
            <span className="hidden sm:inline-block text-[11px] text-[#A5B8FF] font-medium truncate max-w-[180px]">
              Active: {selectedCurtain.name}
            </span>
          )}
        </div>

        {/* Horizontal Swatch Carousel */}
        <div className="relative flex items-center">
          {/* Scroll Left Button */}
          <button
            type="button"
            onClick={() => scroll("left")}
            className="hidden sm:flex absolute -left-3.5 z-10 w-7 h-7 rounded-full bg-[#0B0F1A]/85 text-white items-center justify-center border border-white/20 hover:bg-black cursor-pointer"
            aria-label="Scroll left"
          >
            <ChevronLeft className="w-4 h-4" />
          </button>

          {/* Swatch Items List */}
          <div
            ref={scrollContainerRef}
            className="flex items-center gap-2.5 sm:gap-3.5 overflow-x-auto scroll-smooth py-1 px-1 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden w-full"
          >
            {filteredCurtains.map((item) => {
              const isSelected = selectedCurtain?.id === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectCurtain(item)}
                  className={`group relative shrink-0 flex flex-col items-center gap-1 p-1 rounded-[12px] transition-all duration-150 cursor-pointer ${
                    isSelected
                      ? "bg-[#6C8CFF]/20 ring-2 ring-[#6C8CFF] scale-[1.03]"
                      : "bg-white/5 hover:bg-white/10 hover:scale-[1.01]"
                  }`}
                >
                  {/* Swatch Image Thumbnail */}
                  <div className="relative w-14 h-14 sm:w-16 sm:h-16 rounded-lg overflow-hidden border border-white/15 bg-neutral-800">
                    <Image
                      src={item.image_url || "/Soft.png"}
                      alt={item.name}
                      fill
                      sizes="64px"
                      className="object-cover group-hover:scale-105 transition-transform"
                    />

                    {/* Selected Checkmark Badge */}
                    {isSelected && (
                      <div className="absolute top-1 right-1 w-4 h-4 rounded-full bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white flex items-center justify-center shadow">
                        <Check className="w-3 h-3 stroke-[3]" />
                      </div>
                    )}
                  </div>

                  {/* Swatch Label */}
                  <span className="text-[11px] text-white/90 font-medium truncate max-w-[64px] sm:max-w-[70px]">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>

          {/* Scroll Right Button */}
          <button
            type="button"
            onClick={() => scroll("right")}
            className="hidden sm:flex absolute -right-3.5 z-10 w-7 h-7 rounded-full bg-[#0B0F1A]/85 text-white items-center justify-center border border-white/20 hover:bg-black cursor-pointer"
            aria-label="Scroll right"
          >
            <ChevronRight className="w-4 h-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
