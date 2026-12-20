import FaqSection from "./_components/FaqSection";
import TestimonialsSection from "./_components/TestimonialsSection";
import WhyCurtainzSection from "./_components/WhyCurtainzSection";
import OurCollectionSection from "./_components/OurCollectionSection";
import BeforeAfterSection from "./_components/BeforeAfterSection";
import HowItWorksSection from "./_components/HowItWorksSection";
import HeroSection from "./_components/HeroSection";
import FinishingTouchSection from "./_components/FinishingTouchSection";
import VirtualTryOnHero from "./_components/VirtualTryOnHero";

export default function page() {
  return (
    <div className="landing-theme relative w-full bg-white text-[#1F2937] overflow-hidden">
      {/* Figma Node 78:865 — Top Linear Gradient Wash (1440x686: #6C8CFF 20% -> #415499 0%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[686px] bg-gradient-to-b from-[#6C8CFF]/20 to-[#415499]/0 z-0"
      />

      {/* Figma Desktop - 12 (78:636) Ambient Radial Gradient Ellipses */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-[220px] -right-[420px] md:-right-[260px] w-[1100px] h-[1100px] rounded-full opacity-90 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.34) 0%, rgba(108, 140, 255, 0.14) 38%, rgba(108, 140, 255, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[1150px] -left-[520px] md:-left-[420px] w-[1150px] h-[1150px] rounded-full opacity-85 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.28) 0%, rgba(108, 140, 255, 0.11) 40%, rgba(108, 140, 255, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[2150px] -right-[480px] md:-right-[360px] w-[1150px] h-[1150px] rounded-full opacity-85 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.28) 0%, rgba(108, 140, 255, 0.11) 40%, rgba(108, 140, 255, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[420px] -left-[500px] md:-left-[380px] w-[1100px] h-[1100px] rounded-full opacity-80 z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.24) 0%, rgba(108, 140, 255, 0.09) 40%, rgba(108, 140, 255, 0) 70%)",
        }}
      />

      <div className="relative z-10">
        <HeroSection />
        <HowItWorksSection />
        <BeforeAfterSection />
        <OurCollectionSection />

        {/* <FinishingTouchSection />  */}
        <VirtualTryOnHero />
        <FaqSection />
        {/* <WhyCurtainzSection /> */}
        {/* <TestimonialsSection /> */}
      </div>
    </div>
  );
}
