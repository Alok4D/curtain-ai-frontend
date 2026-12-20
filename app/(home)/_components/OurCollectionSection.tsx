"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

interface CollectionItem {
  src: string;
  alt: string;
}

interface CollectionTab {
  label: string;
  images: CollectionItem[];
}

const tabs: CollectionTab[] = [
  {
    label: "Curtains & Drapes",
    images: [
      {
        src: "/images/collection/curtains-drapes.png",
        alt: "Pale greige pinch-pleat drapes with a sheer lining",
      },
      {
        src: "/images/collection/sheer.png",
        alt: "White wave-fold sheer curtains diffusing daylight",
      },
      {
        src: "/images/collection/blackout-sheer.png",
        alt: "Double-layer blackout and sheer curtains on a twin ceiling track",
      },
    ],
  },
  {
    label: "Blinds & Shades",
    images: [
      {
        src: "/images/collection/zebra-blinds.png",
        alt: "Pale grey zebra day-and-night blinds showing open and closed bands",
      },
      {
        src: "/images/collection/wooden-blinds.png",
        alt: "Pale ash wooden venetian blinds with tilted slats",
      },
      {
        src: "/images/collection/roman-shades.png",
        alt: "Pale greige linen roman shades raised into even folds",
      },
    ],
  },
  {
    label: "Motorized Curtains",
    images: [
      {
        src: "/images/collection/motorized-curtains.png",
        alt: "Motorised wave-fold curtains opening on a ceiling track",
      },
      {
        src: "/images/collection/motorized-blinds.png",
        alt: "Cordless motorised roller blinds aligned across a wide window",
      },
       {
        src: "/images/collection/zebra-blinds.png",
        alt: "Pale grey zebra day-and-night blinds showing open and closed bands",
      },
    ],
  },
];

export default function OurCollectionSection() {
  const [activeTab, setActiveTab] = useState<number>(0);

  return (
    <section
      id="services"
      aria-labelledby="services-heading"
      className="w-full bg-transparent scroll-mt-20 md:scroll-mt-24 font-[family-name:var(--font-nunito)]"
    >
      <div className="max-w-[1387px] mx-auto px-4 sm:px-4 lg:px-4 py-12 md:py-16">
        
        {/* Section Header */}
        <div className="text-center max-w-2xl mx-auto">
          <p
            className="text-base md:text-[18px] font-medium tracking-[-0.02em] bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent inline-block"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            Our collection
          </p>
          <h2
            id="services-heading"
            className="text-2xl md:text-3xl lg:text-[36px] font-semibold text-[#1F2937] tracking-[-0.03em] mt-2 leading-[1.3]"
          >
            Curtains, blinds &amp; motorized systems made to measure
          </h2>
        </div>

        {/* Tab List */} 
        <div className="w-full mt-8">
          <div
            className="flex justify-center border-b border-[#E3E3E3] mb-6"
            role="tablist"
            aria-label="Curtain categories"
          >
            {tabs.map((tab, idx) => (
              <button
                key={tab.label}
                role="tab"
                aria-selected={activeTab === idx}
                type="button"
                onClick={() => setActiveTab(idx)}
                className={`py-2.5 px-4 md:px-6 -mb-px font-semibold text-sm md:text-base tracking-[-0.02em] focus:outline-none transition-colors duration-200 cursor-pointer ${
                  activeTab === idx
                    ? "border-b-2 border-[#6C8CFF] text-[#6C8CFF]"
                    : "text-[#6D6D6D] hover:text-[#1F2937]"
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          {/* Animated Tab Panel Grid */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.25, ease: "easeInOut" }}
              className="grid grid-cols-1 sm:grid-cols-3 gap-4 md:gap-6"
              role="tabpanel"
            >
              {tabs[activeTab].images.map((item, index) => (
                <div
                  key={item.src}
                  className="aspect-square overflow-hidden rounded-[12px] border border-[#E3E3E3] shadow-[0_0_4px_rgba(192,192,192,0.1)] bg-white relative group"
                >
                  <Image
                    src={item.src}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                    loading={index === 0 ? "eager" : "lazy"}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                </div>
              ))}
            </motion.div>
          </AnimatePresence>
        </div>

      </div>
    </section>
  );
}
