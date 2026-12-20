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
      {/* Figma Node 78:865 — Top Linear Gradient Wash (#6C8CFF 20% -> #415499 0%) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-[686px] bg-gradient-to-b from-[#6C8CFF]/20 to-[#415499]/0 z-0"
      />

      {/* Figma Desktop - 12 (78:636) Ambient Gradient Ellipses
          Ellipse 1 (78:841): #6C8CFF glow spanning right side of Hero & How It Works */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[60px] -right-[620px] md:-right-[520px] w-[1400px] h-[1400px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.44) 0%, rgba(108, 140, 255, 0.22) 38%, rgba(108, 140, 255, 0) 70%)",
        }}
      />
      {/* Ellipse 2 (78:842): #CE6FFF orchid-lavender glow on left side (How It Works bottom-left -> Collection) */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[780px] -left-[680px] md:-left-[580px] w-[1400px] h-[1400px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(206, 111, 255, 0.36) 0%, rgba(206, 111, 255, 0.16) 40%, rgba(206, 111, 255, 0) 70%)",
        }}
      />
      {/* Ellipse 3 (78:843): #6C8CFF glow on lower-right side */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-[2050px] -right-[640px] md:-right-[520px] w-[1400px] h-[1400px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.38) 0%, rgba(108, 140, 255, 0.16) 40%, rgba(108, 140, 255, 0) 70%)",
        }}
      />
      {/* Ellipse 4 (88:1257): #CE6FFF orchid-lavender glow on bottom-left leading into Footer */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[520px] -left-[640px] md:-left-[540px] w-[1350px] h-[1350px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(206, 111, 255, 0.34) 0%, rgba(206, 111, 255, 0.14) 40%, rgba(206, 111, 255, 0) 70%)",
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
