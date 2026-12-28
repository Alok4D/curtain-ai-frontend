"use client";

import { Download, X, Calendar, RefreshCw } from "lucide-react";

interface CaptureModalProps {
  imageUrl: string;
  onClose: () => void;
  curtainName?: string;
}

export default function CaptureModal({
  imageUrl,
  onClose,
  curtainName,
}: CaptureModalProps) {
  const handleDownload = () => {
    const a = document.createElement("a");
    a.href = imageUrl;
    a.download = `curtain-ai-room-preview-${Date.now()}.jpg`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/85 backdrop-blur-md flex items-center justify-center p-4 sm:p-6 animate-in fade-in duration-200 font-[family-name:var(--font-nunito)]">
      <div className="relative w-full max-w-2xl bg-[#0F1422] border border-[#6C8CFF]/25 rounded-[20px] overflow-hidden shadow-[0_20px_50px_rgba(0,0,0,0.6),0_0_24px_rgba(108,140,255,0.18)] flex flex-col max-h-[92vh]">
        {/* Top Header */}
        <div className="flex items-center justify-between px-5 py-4 border-b border-white/10 bg-[#0B0F1A]/90">
          <div>
            <h3 className="text-base sm:text-lg font-semibold text-white leading-tight tracking-[-0.02em]">
              Room Snapshot Saved!
            </h3>
            {curtainName && (
              <p className="text-xs text-[#A5B8FF] mt-0.5">
                Previewing: {curtainName}
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            className="w-8 h-8 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center cursor-pointer transition-colors"
            aria-label="Close modal"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Snapshot Image Preview */}
        <div className="relative w-full aspect-[4/3] sm:aspect-video bg-black overflow-hidden flex items-center justify-center p-2">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={imageUrl}
            alt="Captured room try-on"
            className="w-full h-full object-contain rounded-[12px]"
          />
        </div>

        {/* Action Buttons */}
        <div className="p-4 sm:p-5 bg-[#0B0F1A] border-t border-white/10 flex flex-col sm:flex-row items-center gap-3 justify-between">
          <button
            type="button"
            onClick={onClose}
            className="w-full sm:w-auto px-4 py-2.5 rounded-[12px] bg-white/10 hover:bg-white/15 text-white text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-colors"
          >
            <RefreshCw className="w-4 h-4" />
            <span>Try Another Look</span>
          </button>

          <div className="flex items-center gap-2.5 w-full sm:w-auto">
            {/* Download Button */}
            <button
              type="button"
              onClick={handleDownload}
              className="flex-1 sm:flex-initial px-5 py-2.5 rounded-[12px] bg-white text-[#1F2937] hover:bg-[#F5F7FF] text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all shadow-md active:scale-95"
            >
              <Download className="w-4 h-4" />
              <span>Download Image</span>
            </button>

            {/* Book Visit Button */}
            <a
              href="https://wa.me/?text=Hi%20Curtain%20AI!%20I%20just%20previewed%20a%20curtain%20on%20my%20window%20and%20would%20like%20to%20book%20a%20free%20home%20visit."
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-initial px-5 py-2.5 rounded-[12px] bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white hover:brightness-105 text-xs sm:text-sm font-semibold flex items-center justify-center gap-2 cursor-pointer transition-all shadow-[0_6px_18px_rgba(108,140,255,0.28)] active:scale-95"
            >
              <Calendar className="w-4 h-4" />
              <span>Book Free Visit</span>
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
