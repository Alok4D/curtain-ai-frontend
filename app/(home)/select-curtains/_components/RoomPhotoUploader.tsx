import React from "react";
import Link from "next/link";
import { Upload, Camera, Sparkles } from "lucide-react";

interface RoomPhotoUploaderProps {
  onUploadClick: () => void;
  onDropFile?: (file: File) => void;
}

export const RoomPhotoUploader: React.FC<RoomPhotoUploaderProps> = ({
  onUploadClick,
  onDropFile,
}) => {
  const [isDragging, setIsDragging] = React.useState(false);

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(true);
  };

  const handleDragLeave = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    setIsDragging(false);
    const file = e.dataTransfer.files?.[0];
    if (file && onDropFile) {
      onDropFile(file);
    }
  };

  return (
    <div
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
      className={`rounded-lg border bg-white p-4 transition-colors ${
        isDragging
          ? "border-[#6C8CFF] bg-[#EEF2FF]/50"
          : "border-[#DCE2F2]"
      }`}
    >
      <div className="flex items-center justify-between mb-3">
        <span className="text-xs font-semibold uppercase tracking-wider text-[#6C8CFF]">
          Step 1 • Your Room
        </span>
        <span className="text-[11px] text-[#8C93A8]">JPG / PNG</span>
      </div>

      <button
        type="button"
        onClick={onUploadClick}
        className="w-full aspect-[16/10] rounded-md border border-dashed border-[#B7C6FF] bg-[#F8FAFF] hover:bg-[#EEF2FF]/70 transition-colors flex flex-col items-center justify-center p-4 text-center cursor-pointer group"
      >
        <div className="w-10 h-10 rounded-md bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white flex items-center justify-center mb-2.5">
          <Upload className="w-5 h-5" />
        </div>
        <span className="text-sm font-semibold text-[#2D2D2D]">
          Upload room photo
        </span>
        <span className="text-xs text-[#6D6D6D] mt-1">
          Click to browse or drag &amp; drop here
        </span>
      </button>

      <div className="mt-3 pt-3 border-t border-[#E8ECF8] flex flex-col gap-2">
        <div className="flex items-center gap-1.5 text-[11px] text-[#6D6D6D]">
          <Sparkles className="w-3.5 h-3.5 text-[#6C8CFF] shrink-0" />
          <span>Upload first, then tap any fabric on the right to preview.</span>
        </div>

        <Link
          href="/live-try-on"
          className="w-full h-10 rounded-md border border-[#DCE2F2] bg-white hover:border-[#6C8CFF] text-[#2D2D2D] text-xs font-semibold flex items-center justify-center gap-2 transition-colors"
        >
          <Camera className="w-3.5 h-3.5 text-[#6C8CFF]" />
          <span>Or open Live Camera AR</span>
        </Link>
      </div>
    </div>
  );
};
