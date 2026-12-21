import Link from "next/link";
import { Check } from "lucide-react";

export function VisualizerStepper() {
  return (
    <nav aria-label="Progress" className="shrink-0">
      <ol className="flex items-center gap-1.5 sm:gap-2">
        {/* Step 1: Upload room */}
        <li className="flex items-center">
          <Link
            href="/select-curtains"
            className="flex items-center gap-1.5 cursor-pointer group"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold shrink-0 bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white">
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
            <span className="text-xs sm:text-[13px] font-medium text-[#2D2D2D] group-hover:text-[#6C8CFF] whitespace-nowrap">
              Room
            </span>
          </Link>
        </li>

        {/* Step 2: Pick curtain */}
        <li className="flex items-center">
          <div className="w-4 sm:w-8 h-px mx-1 bg-[#DCE2F2]" />
          <Link
            href="/select-curtains"
            className="flex items-center gap-1.5 cursor-pointer group"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold shrink-0 bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white">
              <Check className="w-3.5 h-3.5 stroke-[2.5]" />
            </span>
            <span className="text-xs sm:text-[13px] font-medium text-[#2D2D2D] group-hover:text-[#6C8CFF] whitespace-nowrap">
              Curtain
            </span>
          </Link>
        </li>

        {/* Step 3: AI Preview (Active) */}
        <li className="flex items-center">
          <div className="w-4 sm:w-8 h-px mx-1 bg-[#6C8CFF]" />
          <span
            className="flex items-center gap-1.5"
            aria-current="step"
          >
            <span className="flex items-center justify-center w-6 h-6 rounded-md text-xs font-bold shrink-0 bg-[#6C8CFF] text-white">
              3
            </span>
            <span className="text-xs sm:text-[13px] font-semibold text-[#6C8CFF] whitespace-nowrap">
              Preview
            </span>
          </span>
        </li>
      </ol>
    </nav>
  );
}
