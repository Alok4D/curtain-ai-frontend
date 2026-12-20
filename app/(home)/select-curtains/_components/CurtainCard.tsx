import React from "react";
import Image from "next/image";
import { ArrowRight, Sparkles } from "lucide-react";
import { CurtainItem } from "./types";

interface CurtainCardProps {
  curtain: CurtainItem;
  onSelect: () => void;
}

export const CurtainCard: React.FC<CurtainCardProps> = ({
  curtain,
  onSelect,
}) => {
  const rawSrc = curtain.display_image_url || curtain.image_url || "";
  const imageUrl =
    typeof rawSrc === "string" && rawSrc.trim() !== ""
      ? rawSrc.trim()
      : "/images/collection/curtains-drapes.png";

  const sublabel =
    curtain.fabric || curtain.material || curtain.category || "Made to measure";

  return (
    <button
      type="button"
      onClick={onSelect}
      className="group cursor-pointer rounded-lg border border-[#DCE2F2] bg-white p-2 w-full transition-colors duration-150 hover:border-[#6C8CFF] text-left flex flex-col"
      aria-label={`Preview ${curtain.name || "curtain"} on your room`}
    >
      <div className="relative aspect-square w-full bg-[#F3F5FC] rounded-md overflow-hidden mb-2">
        <Image
          src={imageUrl}
          alt={curtain.name || "Curtain preview"}
          fill
          sizes="(max-width: 640px) 50vw, (max-width: 1280px) 33vw, 25vw"
          className="object-cover group-hover:scale-[1.03] transition-transform duration-200"
          unoptimized={
            imageUrl.startsWith("data:") || imageUrl.includes("cloudinary.com")
          }
        />

        {typeof curtain.matchPercentage === "number" && (
          <span className="absolute top-2 left-2 inline-flex items-center gap-1 px-2 py-0.5 rounded bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white text-[11px] font-semibold">
            <Sparkles className="w-3 h-3" />
            {curtain.matchPercentage}% match
          </span>
        )}
      </div>

      <div className="px-1 pb-0.5 flex-1 flex flex-col justify-between">
        <div>
          <span className="block font-semibold text-sm text-[#2D2D2D] truncate">
            {curtain.name}
          </span>
          <span className="block text-[11px] text-[#6D6D6D] capitalize truncate mt-0.5">
            {sublabel}
          </span>
        </div>

        <div className="mt-2 pt-1.5 border-t border-[#F0F2FA] flex items-center justify-between text-xs font-semibold text-[#6C8CFF]">
          <span>Preview on room</span>
          <ArrowRight className="w-3.5 h-3.5 transition-transform duration-150 group-hover:translate-x-0.5" />
        </div>
      </div>
    </button>
  );
};
