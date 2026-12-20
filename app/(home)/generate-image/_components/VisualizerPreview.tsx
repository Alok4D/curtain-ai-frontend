"use client";

import { useState } from "react";
import Image from "next/image";
import { Sparkles, Eye, Columns2 } from "lucide-react";

interface VisualizerPreviewProps {
  roomImage: string;
  generatedImage: string | null;
  curtainName: string;
  isGenerating: boolean;
  stepIndex: number;
  progress: number;
  steps: string[];
}

type ViewMode = "after" | "before" | "split";

export function VisualizerPreview({
  roomImage,
  generatedImage,
  curtainName,
  isGenerating,
  stepIndex,
  progress,
  steps,
}: VisualizerPreviewProps) {
  const [viewMode, setViewMode] = useState<ViewMode>("after");
  const [splitPos, setSplitPos] = useState<number>(50);

  const safeGenerated =
    generatedImage && typeof generatedImage === "string" && generatedImage.trim() !== ""
      ? generatedImage.trim()
      : null;
  const safeRoom =
    roomImage && typeof roomImage === "string" && roomImage.trim() !== ""
      ? roomImage.trim()
      : null;

  const hasResult = Boolean(safeGenerated && !isGenerating);
  const activeSrc =
    viewMode === "before" && safeRoom ? safeRoom : safeGenerated || safeRoom;

  return (
    <div className="space-y-2.5">
      {/* Compact Preview Toolbar */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-1">
        <div className="flex items-center gap-2 text-xs text-[#6D6D6D]">
          <span className="inline-block w-2 h-2 rounded-full bg-[#6C8CFF]" />
          <span className="font-semibold text-[#2D2D2D]">
            {hasResult
              ? `AI Preview • ${curtainName}`
              : `Room Preview • ${curtainName}`}
          </span>
        </div>

        {hasResult && safeRoom && (
          <div
            className="inline-flex items-center rounded-md border border-[#DCE2F2] bg-[#F8FAFF] p-0.5 gap-0.5"
            role="group"
            aria-label="Preview view mode"
          >
            <button
              type="button"
              onClick={() => setViewMode("after")}
              className={`px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "after"
                  ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white"
                  : "text-[#4B5563] hover:text-[#2D2D2D]"
              }`}
            >
              AI Result
            </button>
            <button
              type="button"
              onClick={() => setViewMode("before")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "before"
                  ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white"
                  : "text-[#4B5563] hover:text-[#2D2D2D]"
              }`}
            >
              <Eye className="w-3 h-3" />
              Original
            </button>
            <button
              type="button"
              onClick={() => setViewMode("split")}
              className={`inline-flex items-center gap-1 px-2.5 py-1 rounded text-xs font-semibold transition-colors cursor-pointer ${
                viewMode === "split"
                  ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white"
                  : "text-[#4B5563] hover:text-[#2D2D2D]"
              }`}
            >
              <Columns2 className="w-3 h-3" />
              Compare
            </button>
          </div>
        )}
      </div>

      {/* Main Canvas */}
      <div
        className={`relative rounded-lg overflow-hidden border border-[#DCE2F2] bg-[#1F2937] ${
          isGenerating ? "ai-generating-frame" : ""
        }`}
      >
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden select-none flex items-center justify-center">
          {hasResult && viewMode === "split" && safeRoom && safeGenerated ? (
            <>
              <Image
                src={safeGenerated}
                alt="AI Generated Curtain Room"
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 900px"
                className="object-cover pointer-events-none"
                unoptimized={
                  safeGenerated.startsWith("data:") ||
                  safeGenerated.includes("cloudinary.com")
                }
              />
              <div
                className="absolute inset-0 pointer-events-none"
                style={{ clipPath: `inset(0 ${100 - splitPos}% 0 0)` }}
              >
                <Image
                  src={safeRoom}
                  alt="Original Room"
                  fill
                  priority
                  sizes="(max-width: 1024px) 100vw, 900px"
                  className="object-cover"
                  unoptimized={
                    safeRoom.startsWith("data:") ||
                    safeRoom.includes("cloudinary.com")
                  }
                />
              </div>

              <span className="absolute top-3 left-3 z-10 px-2.5 py-1 rounded text-[11px] font-semibold bg-[#334155] text-white pointer-events-none">
                Before
              </span>
              <span className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded text-[11px] font-semibold bg-[#6C8CFF] text-white pointer-events-none">
                After
              </span>

              <input
                type="range"
                min="0"
                max="100"
                value={splitPos}
                onChange={(e) => setSplitPos(Number(e.target.value))}
                aria-label="Compare original room and AI preview"
                className="slider"
              />
              <div
                className="slider-line"
                aria-hidden="true"
                style={{ left: `${splitPos}%` }}
              />
              <div
                className="slider-button"
                aria-hidden="true"
                style={{ left: `${splitPos}%` }}
              >
                <span className="text-xs font-bold tracking-tighter">‹ ›</span>
              </div>
            </>
          ) : activeSrc ? (
            <Image
              src={activeSrc}
              alt={
                safeGenerated && viewMode !== "before"
                  ? "AI Generated Curtain Room"
                  : "Room preview"
              }
              id="generated-image"
              fill
              priority
              sizes="(max-width: 1024px) 100vw, 900px"
              className="object-cover"
              unoptimized={
                activeSrc.startsWith("data:") ||
                activeSrc.includes("cloudinary.com")
              }
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-sm text-[#8C93A8]">
              No room image available
            </div>
          )}

          {/* AI Scanning / Processing Overlay */}
          {isGenerating && (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/45 backdrop-brightness-90 z-30">
              <div className="ai-scan-beam" />
              <div className="relative z-10 flex flex-col items-center gap-3.5 px-6 text-center max-w-md">
                <div className="ai-orb">
                  <Sparkles className="w-6 h-6 text-white" />
                </div>
                <p
                  key={stepIndex}
                  className="ai-step-text text-white text-sm md:text-base font-semibold"
                >
                  {steps[stepIndex]}
                </p>
                <div className="w-56 md:w-72 h-1.5 bg-white/25 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] rounded-full transition-all duration-300 ease-out"
                    style={{ width: `${progress}%` }}
                  />
                </div>
                <p className="text-white/80 text-xs">
                  This usually takes 15–25 seconds
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
