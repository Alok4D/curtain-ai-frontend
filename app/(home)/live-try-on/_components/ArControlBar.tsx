"use client";

import { useState } from "react";
import { Eye, EyeOff, RotateCcw, Camera, Sliders } from "lucide-react";

interface ArControlBarProps {
  onCapture: () => void;
  showPins: boolean;
  onTogglePins: () => void;
  onAutoFitWindow: () => void;
  opacity: number;
  onChangeOpacity: (val: number) => void;
}

export default function ArControlBar({
  onCapture,
  showPins,
  onTogglePins,
  onAutoFitWindow,
  opacity,
  onChangeOpacity,
}: ArControlBarProps) {
  const [showSliders, setShowSliders] = useState(false);

  return (
    <div className="w-full flex flex-col items-center gap-2 select-none pointer-events-auto">
      {/* Floating Quick Settings Panel (Expandable) */}
      {showSliders && (
        <div className="bg-[#0B0F1A]/85 backdrop-blur-md border border-white/15 px-4 py-2.5 rounded-[12px] shadow-[0_8px_24px_rgba(108,140,255,0.18)] flex items-center gap-4 text-white text-xs mb-1 animate-in fade-in slide-in-from-bottom-2 duration-150">
          <span className="font-semibold text-white/85 whitespace-nowrap">
            Fabric Opacity:
          </span>
          <input
            type="range"
            min="0.3"
            max="1"
            step="0.05"
            value={opacity}
            onChange={(e) => onChangeOpacity(parseFloat(e.target.value))}
            className="w-28 sm:w-36 accent-[#6C8CFF] cursor-pointer"
          />
          <span className="font-bold text-[#A5B8FF] w-8 text-right">
            {Math.round(opacity * 100)}%
          </span>
        </div>
      )}

      {/* Main Floating Action Bar */}
      <div className="flex items-center gap-3 sm:gap-4 bg-[#0B0F1A]/80 backdrop-blur-md border border-white/15 px-4 py-2 rounded-full shadow-[0_10px_30px_rgba(0,0,0,0.45)]">
        {/* 1. Auto-fit / Reset Window Pins Button */}
        <button
          type="button"
          onClick={onAutoFitWindow}
          className="p-2 sm:px-3 sm:py-1.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-95 text-white text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer"
          title="Auto fit window frame"
        >
          <RotateCcw className="w-4 h-4 text-[#A5B8FF]" />
          <span className="hidden sm:inline">Reset Pins</span>
        </button>

        {/* 2. Show / Hide Pin Markers Toggle */}
        <button
          type="button"
          onClick={onTogglePins}
          className={`p-2 sm:px-3 sm:py-1.5 rounded-full active:scale-95 text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
            showPins
              ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white shadow-[0_4px_14px_rgba(108,140,255,0.35)]"
              : "bg-white/10 text-white/75 hover:bg-white/20"
          }`}
          title={showPins ? "Hide pin handles" : "Show pin handles"}
        >
          {showPins ? (
            <Eye className="w-4 h-4" />
          ) : (
            <EyeOff className="w-4 h-4" />
          )}
          <span className="hidden sm:inline">
            {showPins ? "Pins Visible" : "Pins Hidden"}
          </span>
        </button>

        {/* 3. Primary Shutter Capture Button */}
        <button
          type="button"
          onClick={onCapture}
          className="relative group p-1.5 rounded-full bg-white/10 hover:bg-white/20 active:scale-90 transition-transform cursor-pointer"
          title="Capture photo of your room"
        >
          <div className="w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] p-[2.5px] shadow-[0_6px_20px_rgba(108,140,255,0.4)] flex items-center justify-center">
            <div className="w-full h-full rounded-full bg-white group-hover:bg-[#F5F7FF] flex items-center justify-center text-[#1F2937]">
              <Camera className="w-6 h-6 stroke-[2.2]" />
            </div>
          </div>
        </button>

        {/* 4. Opacity Sliders Toggle */}
        <button
          type="button"
          onClick={() => setShowSliders((prev) => !prev)}
          className={`p-2 sm:px-3 sm:py-1.5 rounded-full active:scale-95 text-xs font-medium flex items-center gap-1.5 transition-all cursor-pointer ${
            showSliders
              ? "bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white shadow-[0_4px_14px_rgba(108,140,255,0.35)]"
              : "bg-white/10 text-white/75 hover:bg-white/20"
          }`}
          title="Adjust fabric opacity"
        >
          <Sliders className="w-4 h-4" />
          <span className="hidden sm:inline">Opacity</span>
        </button>
      </div>
    </div>
  );
}
