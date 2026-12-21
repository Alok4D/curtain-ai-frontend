"use client";

import { useState, useEffect } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { Sparkles, Eye, Columns2, Maximize2, X } from "lucide-react";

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

function CompareSliderHandleSvg() {
  return (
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
  );
}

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
  const [isFullView, setIsFullView] = useState<boolean>(false);

  const safeGenerated =
    generatedImage &&
    typeof generatedImage === "string" &&
    generatedImage.trim() !== ""
      ? generatedImage.trim()
      : null;
  const safeRoom =
    roomImage && typeof roomImage === "string" && roomImage.trim() !== ""
      ? roomImage.trim()
      : null;

  const hasResult = Boolean(safeGenerated && !isGenerating);
  const activeSrc =
    viewMode === "before" && safeRoom ? safeRoom : safeGenerated || safeRoom;

  useEffect(() => {
    if (!isFullView) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsFullView(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isFullView]);

  const renderCompareContent = () => {
    if (!safeRoom || !safeGenerated) return null;

    return (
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

        <div className="absolute top-3 left-3 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-sm text-xs font-medium bg-[#334155] text-white shadow-sm">
            Before
          </span>
        </div>
        <div className="absolute top-3 right-3 z-10 pointer-events-none">
          <span className="inline-flex items-center gap-x-1.5 py-1.5 px-3 rounded-sm text-xs font-medium bg-[#6C8CFF] text-white shadow-sm">
            After
          </span>
        </div>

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
          <CompareSliderHandleSvg />
        </div>
      </>
    );
  };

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

        <div className="flex items-center gap-2">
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

          {activeSrc && !isGenerating && (
            <button
              type="button"
              onClick={() => setIsFullView(true)}
              aria-label="Open full screen preview"
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-md border border-[#DCE2F2] bg-white hover:border-[#6C8CFF] hover:text-[#6C8CFF] text-xs font-semibold text-[#2D2D2D] transition-colors cursor-pointer"
            >
              <Maximize2 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Full View</span>
            </button>
          )}
        </div>
      </div>

      {/* Main Canvas */}
      <div
        className={`relative rounded-lg overflow-hidden border border-[#DCE2F2] bg-[#1F2937] ${
          isGenerating ? "ai-generating-frame" : ""
        }`}
      >
        <div className="relative w-full aspect-[4/3] sm:aspect-[16/10] overflow-hidden select-none flex items-center justify-center">
          {hasResult && viewMode === "split" ? (
            renderCompareContent()
          ) : activeSrc ? (
            <div
              onClick={() => !isGenerating && setIsFullView(true)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if ((e.key === "Enter" || e.key === " ") && !isGenerating) {
                  setIsFullView(true);
                }
              }}
              aria-label="Click to view full image"
              className="relative w-full h-full cursor-zoom-in group"
            >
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
            </div>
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
                <div
                  className="ai-orb shadow-[0_8px_24px_rgba(108,140,255,0.4)]"
                  style={{
                    background:
                      "linear-gradient(108.36deg, #6C8CFF 12%, #CE6FFF 92%)",
                  }}
                >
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

      {/* Full View Lightbox Modal (Portal above Navbar & all content, image + close icon only) */}
      {isFullView &&
        activeSrc &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label="Full view room preview"
            onClick={() => setIsFullView(false)}
            style={{
              position: "fixed",
              inset: 0,
              zIndex: 9999,
              backgroundColor: "rgba(10, 12, 18, 0.94)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              padding: "16px",
            }}
          >
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                setIsFullView(false);
              }}
              aria-label="Close full view"
              style={{
                position: "fixed",
                top: "20px",
                right: "20px",
                zIndex: 10000,
                width: "42px",
                height: "42px",
                borderRadius: "9999px",
                backgroundColor: "rgba(255, 255, 255, 0.16)",
                border: "1px solid rgba(255, 255, 255, 0.28)",
                color: "#ffffff",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                cursor: "pointer",
              }}
            >
              <X className="w-5 h-5" />
            </button>

            <div
              onClick={(e) => e.stopPropagation()}
              style={{
                position: "relative",
                width: "94vw",
                height: "90vh",
              }}
            >
              <Image
                src={activeSrc}
                alt={
                  safeGenerated && viewMode !== "before"
                    ? "AI Generated Curtain Room"
                    : "Room preview"
                }
                fill
                priority
                sizes="94vw"
                className="object-contain"
                unoptimized={
                  activeSrc.startsWith("data:") ||
                  activeSrc.includes("cloudinary.com")
                }
              />
            </div>
          </div>,
          document.body,
        )}
    </div>
  );
}
