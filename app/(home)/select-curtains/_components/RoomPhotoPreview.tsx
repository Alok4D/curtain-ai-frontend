"use client";

import React, { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { Camera, Sparkles, Video, CheckCircle2 } from "lucide-react";
import type { RecommendationResponseData } from "@/lib/feature/curtain/curtainApi";

interface RoomPhotoPreviewProps {
  imageUrl: string;
  onChangePhoto: () => void;
  onDropFile?: (file: File) => void;
  onGetBestCurtains: () => void;
  isLoading: boolean;
  recommendationData?: RecommendationResponseData | null;
}

const ANALYSIS_STEPS = [
  "Analyzing room lighting & wall undertones…",
  "Detecting window architecture & daylight exposure…",
  "Evaluating color harmony & aesthetics…",
  "Curating best fabric matches from catalog…",
];

function AnalysisOverlay() {
  const [stepIndex, setStepIndex] = useState(0);
  const [progress, setProgress] = useState(15);

  useEffect(() => {
    const stepInterval = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % ANALYSIS_STEPS.length);
    }, 2400);

    const progressInterval = setInterval(() => {
      setProgress((prev) => Math.min(92, prev + (92 - prev) * 0.05 + 0.3));
    }, 250);

    return () => {
      clearInterval(stepInterval);
      clearInterval(progressInterval);
    };
  }, []);

  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center bg-black/50 backdrop-brightness-90 z-30 select-none">
      <div className="ai-scan-beam" />
      <div className="relative z-10 flex flex-col items-center gap-2.5 px-4 text-center max-w-xs">
        <div className="ai-orb">
          <Sparkles className="w-5 h-5 text-white" />
        </div>
        <p key={stepIndex} className="ai-step-text text-white text-xs font-semibold">
          {ANALYSIS_STEPS[stepIndex]}
        </p>
        <div className="w-44 h-1.5 bg-white/25 rounded-full overflow-hidden">
          <div
            className="h-full bg-white rounded-full transition-all duration-300 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>
    </div>
  );
}

export const RoomPhotoPreview: React.FC<RoomPhotoPreviewProps> = ({
  imageUrl,
  onChangePhoto,
  onDropFile,
  onGetBestCurtains,
  isLoading,
  recommendationData,
}) => {
  const [isDragging, setIsDragging] = useState(false);

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && onDropFile) {
      onDropFile(file);
    }
  };

  return (
    <div className="space-y-3">
      <div
        onDragOver={(e) => {
          e.preventDefault();
          setIsDragging(true);
        }}
        onDragLeave={(e) => {
          e.preventDefault();
          setIsDragging(false);
        }}
        onDrop={handleDrop}
        className={`rounded-lg border bg-white p-4 transition-colors ${
          isDragging ? "border-[#6C8CFF] bg-[#EEF2FF]/40" : "border-[#DCE2F2]"
        }`}
      >
        {/* Top Row */}
        <div className="flex items-center justify-between mb-2.5">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[#2D2D2D]">
            <CheckCircle2 className="w-3.5 h-3.5 text-[#6C8CFF]" />
            <span>Room photo ready</span>
          </div>
          {!isLoading && (
            <button
              type="button"
              onClick={onChangePhoto}
              className="text-xs font-semibold text-[#6C8CFF] hover:underline flex items-center gap-1 cursor-pointer"
            >
              <Camera className="w-3.5 h-3.5" />
              <span>Change photo</span>
            </button>
          )}
        </div>

        {/* Room Photo */}
        <div
          className={`relative w-full aspect-[16/10] rounded-md overflow-hidden border border-[#E3E7F2] bg-[#1F2937] ${
            isLoading ? "ai-generating-frame" : ""
          }`}
        >
          <Image
            src={imageUrl}
            alt="Your uploaded room"
            fill
            className="object-cover"
            unoptimized={imageUrl.startsWith("data:")}
            priority
          />
          {isLoading && <AnalysisOverlay />}
        </div>

        {/* Quick Actions right at hand */}
        <div className="mt-3 flex flex-col gap-2">
          <button
            type="button"
            onClick={onGetBestCurtains}
            disabled={isLoading}
            className="w-full h-11 px-4 rounded-md bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] hover:brightness-105 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-70 disabled:cursor-not-allowed"
          >
            {isLoading ? (
              <>
                <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                <span>Analyzing room…</span>
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4" />
                <span>
                  {recommendationData
                    ? "Refresh AI Recommendations"
                    : "Get AI Best Matches"}
                </span>
              </>
            )}
          </button>

          <Link
            href="/live-try-on"
            className="w-full h-10 px-4 rounded-md border border-[#DCE2F2] bg-[#F8FAFF] hover:border-[#6C8CFF] text-[#2D2D2D] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
          >
            <Video className="w-3.5 h-3.5 text-[#6C8CFF]" />
            <span>Switch to Live Camera AR</span>
          </Link>
        </div>
      </div>

      {/* AI Specialist Advice Panel (compact & right below preview) */}
      {recommendationData && (
        <div className="rounded-lg border border-[#DCE2F2] bg-[#F8FAFF] p-4 space-y-2.5">
          <div className="flex items-center justify-between gap-2">
            <span className="inline-flex items-center gap-1.5 text-xs font-bold text-[#6C8CFF]">
              <Sparkles className="w-3.5 h-3.5" />
              <span>AI Room Analysis</span>
            </span>
            {recommendationData.detectedRoom && (
              <span className="text-[11px] font-semibold px-2 py-0.5 rounded bg-white border border-[#DCE2F2] text-[#2D2D2D]">
                {recommendationData.detectedRoom}
              </span>
            )}
          </div>

          {recommendationData.specialistAdvice && (
            <p className="text-xs text-[#4B5563] leading-relaxed">
              {recommendationData.specialistAdvice}
            </p>
          )}

          {recommendationData.recommendedColors?.length > 0 && (
            <div className="flex flex-wrap items-center gap-1.5 pt-1">
              <span className="text-[11px] font-semibold text-[#6D6D6D]">
                Best shades:
              </span>
              {recommendationData.recommendedColors.slice(0, 4).map((color) => (
                <span
                  key={color}
                  className="text-[11px] px-2 py-0.5 rounded bg-white border border-[#E3E7F2] text-[#2D2D2D]"
                >
                  {color}
                </span>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
};
