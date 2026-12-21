import React from "react";
import { Check } from "lucide-react";

interface ProgressBarProps {
  hasRoomPhoto: boolean;
  onUploadClick: () => void;
}

export const ProgressBar: React.FC<ProgressBarProps> = ({
  hasRoomPhoto,
  onUploadClick,
}) => {
  return (
    <nav aria-label="Progress" className="shrink-0">
      <ol className="flex items-center gap-1.5 sm:gap-2">
        {/* Step 1: Upload room */}
        <li className="flex items-center">
          <button
            type="button"
            onClick={onUploadClick}
            className="flex items-center gap-1.5 cursor-pointer group"
          >
            <span
              className={`flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold shrink-0 transition-colors ${
                hasRoomPhoto
                  ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white"
                  : "bg-[#EEF2FF] border border-[#6C8CFF] text-[#6C8CFF]"
              }`}
            >
              {hasRoomPhoto ? <Check className="w-3.5 h-3.5 stroke-[2.5]" /> : "1"}
            </span>
            <span className="text-xs sm:text-[13px] font-medium text-[#2D2D2D] group-hover:text-[#6C8CFF] whitespace-nowrap">
              Room
            </span>
          </button>
        </li>

        <li className="flex items-center">
          <div className="w-4 sm:w-8 h-px mx-1 bg-[#DCE2F2]" />
          <span
            className="flex items-center gap-1.5"
            aria-current="step"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold shrink-0 bg-[#6C8CFF] text-white">
              2
            </span>
            <span className="text-xs sm:text-[13px] font-semibold text-[#6C8CFF] whitespace-nowrap">
              Curtain
            </span>
          </span>
        </li>

        <li className="flex items-center">
          <div className="w-4 sm:w-8 h-px mx-1 bg-[#DCE2F2]" />
          <span className="flex items-center gap-1.5">
            <span className="flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold shrink-0 bg-[#F3F5FC] border border-[#E3E7F2] text-[#8C93A8]">
              3
            </span>
            <span className="text-xs sm:text-[13px] font-medium text-[#8C93A8] whitespace-nowrap">
              Preview
            </span>
          </span>
        </li>
      </ol>
    </nav>
  );
};
