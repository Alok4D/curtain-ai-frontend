"use client";

import { useState } from "react";
import Image from "next/image";

interface FaqItem {
  id: number;
  question: string;
  answer: string;
}

const faqList: FaqItem[] = [
  {
    id: 1,
    question: "How is the AI visualizer compared to the finished curtains?",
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
    question: "Do you support motorized tracks and recessed slots?",
    answer:
      "Yes, we specialize in flush ceiling recesses, motorized smart systems, and custom architectural tracks integrated seamlessly into your space.",
  },
  {
    id: 5,
    question: "How long does measuring, tailoring, and installation take?",
    answer:
      "Once you confirm your fabric and measurements, our workshop custom-tailors your curtains and completes installation within 5 to 7 business days.",
  },
];

export default function FaqSection() {
  const [openId, setOpenId] = useState<number | null>(1);

  const toggleAccordion = (id: number) => {
    setOpenId((prev) => (prev === id ? null : id));
  };

  return (
    <section
      id="faq"
      className="w-full bg-transparent pt-16 pb-10 md:pt-20 md:pb-16 px-4 sm:px-6 lg:px-8 font-nunito antialiased text-[#1F2937] scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto flex flex-col gap-[40px]">
        {/* Header Area */}
        <div className="text-center max-w-3xl mx-auto">
          <p
            className="text-[16px] md:text-[18px] font-medium leading-[1.5] tracking-[-0.02em] bg-[linear-gradient(172.6deg,#6C8CFF_24.42%,#CE6FFF_101.02%)] bg-clip-text text-transparent inline-block"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            FAQ
          </p>
          <h2 className="text-[28px] sm:text-[34px] md:text-[40px] font-semibold text-[#2D2D2D] tracking-[-0.03em] leading-[1.3] mt-2">
            Frequently Asked Questions
          </h2>
        </div>

        {/* Two-Column Illustration + Accordion Layout */}
        <div className="flex flex-col lg:flex-row items-center lg:items-start justify-center gap-10 lg:gap-[86px] w-full">
          {/* Left Column: 3D Notebook Illustration */}
          <div className="relative shrink-0 w-[260px] h-[260px] sm:w-[360px] sm:h-[360px] lg:w-[430px] lg:h-[430px] xl:w-[500px] xl:h-[500px]">
            <Image
              src="/images/faq/faq-notebook.png"
              alt="Frequently asked questions notebook illustration"
              fill
              sizes="(max-width: 640px) 260px, (max-width: 1024px) 360px, (max-width: 1280px) 430px, 500px"
              className="object-contain pointer-events-none"
            />
          </div>

          {/* Right Column: Accordion Stack */}
          <div className="flex flex-col gap-[16px] w-full lg:flex-1 lg:max-w-[648px] lg:pt-2">
            {faqList.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div
                  key={item.id}
                  className={`w-full bg-[#EEF2FF] border border-[#E3E3E3] rounded-[12px] p-[20px] transition-shadow duration-300 ${
                    isOpen
                      ? "shadow-[0_0_15px_rgba(0,0,0,0.1)]"
                      : "shadow-[0_0_2px_rgba(192,192,192,0.1)]"
                  }`}
                >
                  <button
                    type="button"
                    onClick={() => toggleAccordion(item.id)}
                    aria-expanded={isOpen}
                    className="w-full flex items-center justify-between gap-4 text-left focus:outline-none cursor-pointer"
                  >
                    <span className="text-[18px] sm:text-[20px] font-semibold leading-[1.4] tracking-[-0.02em] text-[#1F2937]">
                      {item.question}
                    </span>
                    <span
                      className={`shrink-0 size-[24px] flex items-center justify-center transition-transform duration-300 ease-out ${
                        isOpen ? "rotate-90" : "-rotate-90"
                      }`}
                    >
                      <Image
                        src="/images/faq/faq-arrow.svg"
                        alt=""
                        width={24}
                        height={24}
                        aria-hidden="true"
                      />
                    </span>
                  </button>

                  <div
                    className={`grid transition-[grid-template-rows,opacity] duration-300 ease-out ${
                      isOpen
                        ? "grid-rows-[1fr] opacity-100"
                        : "grid-rows-[0fr] opacity-0"
                    }`}
                  >
                    <div className="overflow-hidden">
                      <p className="pt-[16px] text-[16px] font-normal leading-[1.5] tracking-[-0.02em] text-[#6D6D6D]">
                        {item.answer}
                      </p>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
