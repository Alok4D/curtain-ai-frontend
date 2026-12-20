const RealSupportSection = () => {
  return (
    <section
      id="book-visit"
      aria-labelledby="real-support-heading"
      className="w-full bg-transparent py-12 md:py-16 font-nunito scroll-mt-20"
    >
      <div className="max-w-[1240px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-white border border-[#6C8CFF]/25 rounded-[20px] shadow-[0_12px_36px_rgba(108,140,255,0.10)] overflow-hidden">
          <div className="grid grid-cols-1 md:grid-cols-12 items-stretch">
            {/* Left Column: Support Video Visual */}
            <div className="md:col-span-6 relative min-h-[260px] sm:min-h-[320px] md:min-h-[360px] bg-[#EEF2FF]">
              <video
                src="/curtain-video/real-support.mp4"
                poster="/curtain-video/real-support-poster.webp"
                autoPlay
                loop
                muted
                playsInline
                aria-label="What a guidance video call with our team is like"
                className="w-full h-full object-cover md:absolute md:inset-0"
              />
            </div>

            {/* Right Column: Support Copy & CTA */}
            <div className="md:col-span-6 p-7 sm:p-10 lg:p-12 xl:p-14 flex flex-col justify-center items-start text-left">
              <h2
                id="real-support-heading"
                className="text-[28px] sm:text-[32px] lg:text-[38px] font-semibold tracking-[-0.03em] leading-[1.22] text-[#2D2D2D]"
              >
                Real support: we&apos;re here to help you.
              </h2>

              <p className="mt-4 text-[16px] md:text-[17px] font-normal leading-[1.55] tracking-[-0.02em] text-[#6D6D6D] max-w-lg">
                Schedule a free 15-minute video call with our team. We&apos;ll
                guide you on fabrics, measurements, configuration, and
                installation, before or after your purchase.
              </p>

              <div className="mt-7">
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white rounded-[12px] min-h-[50px] px-7 py-3 text-[16px] font-semibold leading-[1.5] tracking-[-0.02em] shadow-[0_6px_18px_rgba(108,140,255,0.24)] cursor-pointer"
                >
                  Schedule a free video call
                </a>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default RealSupportSection;
