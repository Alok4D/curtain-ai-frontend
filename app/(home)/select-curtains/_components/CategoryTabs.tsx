import React from "react";
import { Sparkles, Search, X } from "lucide-react";
import { TabType } from "./types";

interface CategoryTabsProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
  hasRecommendations: boolean;
  recommendationsCount?: number;
  counts: {
    curtains: number;
    sheers: number;
    rollers: number;
    all: number;
  };
  searchTerm: string;
  onSearchChange: (val: string) => void;
  description: string;
}

const STANDARD_TABS: { key: Exclude<TabType, "specialist">; label: string }[] = [
  { key: "curtains", label: "Curtains" },
  { key: "sheers", label: "Sheers" },
  { key: "rollers", label: "Rollers" },
  { key: "all", label: "All" },
];

export const CategoryTabs: React.FC<CategoryTabsProps> = ({
  activeTab,
  onTabChange,
  hasRecommendations,
  recommendationsCount = 0,
  counts,
  searchTerm,
  onSearchChange,
  description,
}) => {
  return (
    <div className="mb-4 space-y-2.5">
      <div className="rounded-lg border border-[#DCE2F2] bg-[#F8FAFF] p-2.5 flex flex-col sm:flex-row sm:items-center justify-between gap-2.5">
        {/* Category Filter Tabs */}
        <div
          className="flex flex-wrap items-center gap-1"
          role="tablist"
          aria-label="Curtain categories"
        >
          {hasRecommendations && (
            <button
              type="button"
              role="tab"
              aria-selected={activeTab === "specialist"}
              onClick={() => onTabChange("specialist")}
              className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                activeTab === "specialist"
                  ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white"
                  : "bg-white border border-[#DCE2F2] text-[#6C8CFF] hover:border-[#6C8CFF]"
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Matches ({recommendationsCount})</span>
            </button>
          )}

          {STANDARD_TABS.map((tab) => {
            const count = counts[tab.key];
            const isActive = activeTab === tab.key;
            return (
              <button
                key={tab.key}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => onTabChange(tab.key)}
                className={`px-3 py-1.5 rounded-md text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer ${
                  isActive
                    ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white"
                    : "bg-white border border-transparent text-[#4B5563] hover:text-[#2D2D2D] hover:border-[#DCE2F2]"
                }`}
              >
                {tab.label}
                <span
                  className={`ml-1 text-[11px] ${
                    isActive ? "text-white/85" : "text-[#8C93A8]"
                  }`}
                >
                  ({count})
                </span>
              </button>
            );
          })}
        </div>

        {/* Instant Search Input */}
        <div className="relative w-full sm:w-56 shrink-0">
          <Search className="w-3.5 h-3.5 text-[#8C93A8] absolute left-3 top-1/2 -translate-y-1/2 pointer-events-none" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => onSearchChange(e.target.value)}
            placeholder="Search fabric or color..."
            aria-label="Search curtains"
            className="w-full h-9 pl-8 pr-8 text-xs bg-white border border-[#DCE2F2] rounded-md text-[#2D2D2D] placeholder:text-[#8C93A8] focus:outline-none focus:border-[#6C8CFF]"
          />
          {searchTerm && (
            <button
              type="button"
              onClick={() => onSearchChange("")}
              aria-label="Clear search"
              className="absolute right-2.5 top-1/2 -translate-y-1/2 text-[#8C93A8] hover:text-[#2D2D2D] cursor-pointer"
            >
              <X className="w-3.5 h-3.5" />
            </button>
          )}
        </div>
      </div>

      <p className="text-xs sm:text-[13px] text-[#6D6D6D] px-0.5">{description}</p>
    </div>
  );
};
