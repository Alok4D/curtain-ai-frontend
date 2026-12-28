import Link from "next/link";

const VirtualTryOnHero = () => {
  return (
    <section className="w-full bg-transparent pt-4 pb-6 md:pb-12 font-[family-name:var(--font-nunito)]">
      <div className="max-w-[1387px] mx-auto px-4 sm:px-4 lg:px-4">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
          {/* Video Column (right on desktop, top on mobile) */}
          <div className="order-1 lg:order-2 lg:col-span-7 flex justify-center lg:justify-end">
            <div className="relative aspect-[3/2] w-full overflow-hidden rounded-[12px] border border-[#E3E3E3] shadow-[0_0_8px_rgba(108,140,255,0.08)]">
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

          {/* Text Content Column (left on desktop, below video on mobile) */}
          <div className="order-2 lg:order-1 lg:col-span-5 flex flex-col items-center text-center justify-center space-y-6">
            <h2 className="text-3xl sm:text-4xl lg:text-[42px] font-semibold tracking-[-0.03em] text-[#1F2937] leading-[1.3]">
              Virtual Try-On
            </h2>
            <p className="text-base sm:text-[18px] text-[#6D6D6D] tracking-[-0.02em] leading-[1.5] max-w-xl">
              See how our curtains look in your room instantly. Upload a photo, choose any fabric, and watch the AI drape it perfectly over your window in seconds.
            </p>
            <div className="pt-2">
              <Link
                href="/live-try-on"
                className="inline-flex items-center justify-center bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white rounded-[12px] font-semibold tracking-[-0.02em] text-[16px] leading-[1.5] min-h-[52px] px-6 py-3 shadow-[0_6px_18px_rgba(108,140,255,0.24)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_10px_26px_rgba(108,140,255,0.34),0_4px_12px_rgba(206,111,255,0.22)] active:translate-y-0 transition-all duration-200 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-[#6C8CFF] cursor-pointer"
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
