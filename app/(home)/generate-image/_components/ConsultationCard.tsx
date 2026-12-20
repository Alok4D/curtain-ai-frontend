import { MessageSquare } from "lucide-react";

interface ConsultationCardProps {
  isGenerated: boolean;
}

export function ConsultationCard({ isGenerated }: ConsultationCardProps) {
  return (
    <div className="border-t border-[#E8ECF8] pt-3.5">
      <p className="text-xs font-semibold text-[#2D2D2D] mb-2 text-center">
        {isGenerated
          ? "Love the look? Let's make it real"
          : "Need help deciding?"}
      </p>
      <a
        href="https://wa.me/"
        target="_blank"
        rel="noopener noreferrer"
        className="w-full h-10 flex items-center justify-center gap-2 border border-[#DCE2F2] bg-[#F8FAFF] hover:border-[#6C8CFF] text-[#2D2D2D] px-4 rounded-md font-semibold text-xs transition-colors"
      >
        <MessageSquare className="w-3.5 h-3.5 text-[#6C8CFF]" />
        <span>Contact us on WhatsApp</span>
      </a>
      <p className="text-[11px] text-[#8C93A8] text-center mt-2">
        Free home consultation — we bring physical samples to you.
      </p>
    </div>
  );
}
