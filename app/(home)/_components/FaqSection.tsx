"use client";

import { useState } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqList: FaqItem[] = [
  {
    id: 1,
    question: "How accurate is the AI visualizer compared to the finished curtains?",
    answer:
      "Our AI model accounts for ambient light, folds, and fabric weight to provide an exceptionally realistic rendering of how the texture and drape will look in your physical space.",
  },
  {
    id: 2,
    question: "Do I need special room lighting or photography equipment?",
    answer:
      "No specialized equipment is needed. A simple photo taken with your smartphone in daylight or standard interior lighting works perfectly.",
  },
  {
    id: 3,
    question: "What happens after I visualize my room?",
    answer:
      "Once you save your preferred look, our team can visit your home to take precise measurements, present physical fabric swatches, and provide an all-inclusive quote.",
  },
  {
    id: 4,
    question: "Can you accommodate motorized tracks and recessed ceiling slots?",
    answer:
      "Yes, we specialize in flush ceiling recesses, motorized smart systems, and custom architectural tracks integrated seamlessly into your space.",
  },
];

export default function AtelierFaqSection() {
  const [openId, setOpenId] = useState<number | null>(null);

  const toggleAccordion = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full bg-transparent py-20 md:py-24 px-4 font-[family-name:var(--font-nunito)] antialiased text-[#1F2937] scroll-mt-20"
    >
      <div className="max-w-[820px] mx-auto">
        
        {/* Header Area */}
        <div className="text-center mb-12 sm:mb-14">
          <span
            className="inline-block text-[15px] sm:text-[18px] font-medium tracking-[-0.02em] bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent mb-2"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            FAQ
          </span>
          <h2 className="text-3xl sm:text-4xl md:text-[36px] font-semibold leading-[1.3] text-[#1F2937] tracking-[-0.03em]">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Accordion Stack */}
        <div className="flex flex-col space-y-4">
          {faqList.map((item) => {
            const isOpen = openId === item.id;
            return (
              <div
                key={item.id}
                className={`w-full bg-[#EEF2FF] border rounded-[12px] transition-all duration-200 overflow-hidden ${
                  isOpen
                    ? "border-[#6C8CFF]/60 shadow-[0_0_15px_rgba(0,0,0,0.06)]"
                    : "border-[#E3E3E3] shadow-[0_0_2px_rgba(192,192,192,0.1)] hover:border-[#6C8CFF]/50"
                }`}
              >
                <button
                  type="button"
                  onClick={() => toggleAccordion(item.id)}
                  className="w-full py-4 sm:py-5 px-5 sm:px-6 flex items-center justify-between text-left focus:outline-none cursor-pointer"
                >
                  <span className="text-[17px] sm:text-[20px] font-semibold text-[#1F2937] tracking-[-0.02em] leading-[1.4] pr-4">
                    {item.question}
                  </span>
                  <span className="text-[#6C8CFF] shrink-0">
                    {isOpen ? (
                      <ChevronUp className="w-5 h-5 stroke-[2.2]" />
                    ) : (
                      <ChevronDown className="w-5 h-5 stroke-[2.2]" />
                    )}
                  </span>
                </button>

                {isOpen && (
                  <div className="px-5 sm:px-6 pb-5 pt-1 text-[15px] sm:text-[16px] leading-[1.5] tracking-[-0.02em] text-[#6D6D6D] border-t border-[#E3E3E3]">
                    {item.answer}
                  </div>
                )}
              </div>
            );
          })}
        </div>

      </div>
    </section>
  );
}