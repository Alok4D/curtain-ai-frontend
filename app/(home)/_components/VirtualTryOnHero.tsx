import Link from "next/link";

const VirtualTryOnHero = () => {
  return (
    <section className="bg-transparent py-16 sm:py-24 font-[family-name:var(--font-nunito)]">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8 max-w-7xl">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          {/* Video Column (lg spans 7/12) */}
          <div className="lg:col-span-7 flex justify-center lg:justify-start">
            <div className="relative aspect-[3/2] w-full max-w-xl lg:max-w-3xl overflow-hidden rounded-[12px] border border-[#E3E3E3] shadow-[0_0_8px_rgba(108,140,255,0.08)]">
              <video
                src="/curtain-video/curtain-visuals-ouput.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="w-full h-full object-cover"
              />
            </div>
          </div>

          {/* Text Content Column (lg spans 5/12) */}
          <div className="lg:col-span-5 flex flex-col items-center text-center justify-center space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-[#1F2937] leading-[1.3]">
              Virtual Try-On
            </h2>
            <p className="text-base sm:text-[18px] text-[#6D6D6D] tracking-[-0.02em] leading-[1.5] max-w-xl">
              See how our curtains look in your room instantly. Upload a photo, choose any fabric, and watch the AI drape it perfectly over your window in seconds.
            </p>
            <div className="pt-2">
              <Link
                href="/select-curtains"
                className="inline-flex items-center justify-center landing-gradient-btn text-[16px] leading-[1.5] px-6 py-3 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6C8CFF] cursor-pointer"
              >
                Try it now!
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default VirtualTryOnHero;
