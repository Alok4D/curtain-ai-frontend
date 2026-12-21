import React from "react";
import { SearchX } from "lucide-react";
import { CurtainCard } from "./CurtainCard";
import { CurtainItem } from "./types";

interface CurtainGridProps {
  curtains: CurtainItem[];
  isLoading: boolean;
  onSelectCurtain: (curtain: CurtainItem) => void;
  onClearSearch?: () => void;
  hasSearch?: boolean;
}

export const CurtainGrid: React.FC<CurtainGridProps> = ({
  curtains,
  isLoading,
  onSelectCurtain,
  onClearSearch,
  hasSearch = false,
}) => {
  if (isLoading) {
    return (
      <div
        className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5 w-full"
        aria-busy="true"
        aria-label="Loading best curtains"
      >
        {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
          <div
            key={n}
            className="rounded-lg border border-[#DCE2F2] bg-white overflow-hidden w-full animate-pulse"
          >
            <div className="relative aspect-square bg-[#EEF2FF]" />
            <div className="p-3 space-y-1.5">
              <div className="h-4 bg-[#EEF2FF] rounded w-3/4" />
              <div className="h-3 bg-[#F3F5FC] rounded w-1/2" />
            </div>
          </div>
        ))}
      </div>
    );
  }

  if (curtains.length === 0) {
    return (
      <div className="rounded-lg border border-[#DCE2F2] bg-white p-10 text-center">
        <SearchX className="w-8 h-8 text-[#8C93A8] mx-auto mb-2.5" />
        <p className="text-sm font-semibold text-[#2D2D2D]">
          No matching fabrics found
        </p>
        <p className="text-xs text-[#6D6D6D] mt-1">
          Try a different keyword or switch fabric category.
        </p>
        {hasSearch && onClearSearch && (
          <button
            type="button"
            onClick={onClearSearch}
            className="mt-4 px-4 py-2 rounded-md border border-[#6C8CFF] text-[#6C8CFF] text-xs font-semibold hover:bg-[#EEF2FF] transition-colors cursor-pointer"
          >
            Clear search
          </button>
        )}
      </div>
    );
  }

  return (
    <div
      className="grid grid-cols-2 sm:grid-cols-3 xl:grid-cols-4 gap-3.5 w-full"
      role="tabpanel"
    >
      {curtains.map((curtain, idx) => (
        <CurtainCard
          key={curtain._id || curtain.id || `${curtain.name}-${idx}`}
          curtain={curtain}
          onSelect={() => onSelectCurtain(curtain)}
        />
      ))}
    </div>
  );
};
