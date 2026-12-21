import Image from "next/image";
import Link from "next/link";
import { Camera, RefreshCw } from "lucide-react";

interface RoomAndCurtainThumbnailsProps {
  roomImage: string;
  curtainImage: string;
  curtainName: string;
  onChangeRoomPhoto: () => void;
  isGenerating?: boolean;
}

export function RoomAndCurtainThumbnails({
  roomImage,
  curtainImage,
  curtainName,
  onChangeRoomPhoto,
  isGenerating = false,
}: RoomAndCurtainThumbnailsProps) {
  const safeRoom =
    roomImage && typeof roomImage === "string" && roomImage.trim() !== ""
      ? roomImage.trim()
      : null;
  const safeCurtain =
    curtainImage &&
    typeof curtainImage === "string" &&
    curtainImage.trim() !== ""
      ? curtainImage.trim()
      : "/images/collection/curtains-drapes.png";

  return (
    <div className="grid grid-cols-2 gap-3">
      {/* Your Room Thumbnail with quick Change */}
      <div>
        <button
          type="button"
          onClick={onChangeRoomPhoto}
          disabled={isGenerating}
          className="group relative w-full h-22 sm:h-24 rounded-md overflow-hidden border border-[#DCE2F2] hover:border-[#6C8CFF] bg-[#F3F5FC] transition-colors cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed block"
        >
          {safeRoom ? (
            <Image
              src={safeRoom}
              alt="Uploaded Room"
              fill
              className="object-cover"
              unoptimized={safeRoom.startsWith("data:")}
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-[11px] text-[#8C93A8]">
              No Room
            </div>
          )}
          <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/50 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
            <Camera className="w-3.5 h-3.5" />
            <span>Change</span>
          </div>
        </button>
        <p className="text-[11px] font-medium text-[#6D6D6D] mt-1.5 text-center">
          Your Room
        </p>
      </div>

      {/* Selected Curtain Thumbnail with quick Switch */}
      <div>
        <Link
          href="/select-curtains"
          className="group relative block w-full h-22 sm:h-24 rounded-md overflow-hidden border border-[#DCE2F2] hover:border-[#6C8CFF] bg-[#F3F5FC] transition-colors"
        >
          <Image
            src={safeCurtain}
            alt="Selected Curtain"
            fill
            className="object-cover"
            unoptimized={
              safeCurtain.startsWith("data:") ||
              safeCurtain.includes("cloudinary.com")
            }
          />
          <div className="absolute inset-0 flex items-center justify-center gap-1 bg-black/50 text-white text-[11px] font-semibold opacity-0 group-hover:opacity-100 transition-opacity">
            <RefreshCw className="w-3 h-3" />
            <span>Switch</span>
          </div>
        </Link>
        <p className="text-[11px] font-semibold text-[#2D2D2D] mt-1.5 text-center truncate">
          {curtainName || "Curtain"}
        </p>
      </div>
    </div>
  );
}
