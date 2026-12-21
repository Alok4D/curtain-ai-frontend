import Image from "next/image";

interface StepItem {
  step: number;
  title: string;
  description: string;
  image: string;
  alt: string;
}

const steps: StepItem[] = [
  {
    step: 1,
    title: "Snap your room",
    description:
      "Take a photo of the room with your phone, or upload one you already have.",
    image: "/images/how-it-works/step-1-upload.png",
    alt: "Photographing a bare window with a smartphone to start an AI curtain preview",
  },
  {
    step: 2,
    title: "Pick a style",
    description:
      "Browse real fabrics curtains, sheers and rollers from our Dubai collection.",
    image: "/images/how-it-works/step-2-choose-fabric.png",
    alt: "Browsing curtain, sheer and blind fabrics on Curtain AI visualizer",
  },
  {
    step: 3,
    title: "See it on your windows",
    description:
      "Our AI drapes the fabric onto your photo in seconds. Love it? We measure, sew and install.",
    image: "/images/how-it-works/step-3-preview.png",
    alt: "The same window shown dressed with wave-fold curtains in the AI preview",
  },
];

export default function HowItWorksSection() {
  return (
    <section
      id="how-it-works"
      aria-labelledby="how-heading"
      className="relative bg-transparent font-nunito scroll-mt-16 md:scroll-mt-20"
    >
      <div className="relative z-10 w-full max-w-[1387px] mx-auto px-4 pt-12 pb-12 md:pt-16 md:pb-16">
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto">
          <p
            className="text-[16px] md:text-[18px] font-medium leading-[1.5] tracking-[-0.02em] bg-[linear-gradient(172.6deg,#6C8CFF_24.42%,#CE6FFF_101.02%)] bg-clip-text text-transparent inline-block"
            style={{ WebkitTextFillColor: "transparent" }}
          >
            How It Works
          </p>
          <h2
            id="how-heading"
            className="text-[28px] sm:text-[34px] md:text-[40px] font-semibold text-[#2D2D2D] tracking-[-0.03em] leading-[1.3] mt-2"
          >
            Three steps to your perfect curtains
          </h2>
        </div>

        {/* 3 Steps Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mt-10">
          {steps.map((item) => (
            <div
              key={item.step}
              className="p-[1px] rounded-[12px] bg-[linear-gradient(135deg,#6C8CFF_24%,#CE6FFF_100%)] shadow-[0_0_4px_rgba(192,192,192,0.15)]"
            >
              <div className="bg-[#EEF2FF] rounded-[11px] p-6 h-full text-center flex flex-col items-center">
                {/* Number Circle Badge */}
                <div className="w-12 h-12 mx-auto rounded-full bg-[#6C8CFF]/15 border border-[#6C8CFF]/30 flex items-center justify-center text-[#6C8CFF] font-bold text-lg">
                  {item.step}
                </div>

                {/* Step Image */}
                <div className="w-full aspect-[4/3] overflow-hidden rounded-xl mt-4 relative">
                  <Image
                    src={item.image}
                    alt={item.alt}
                    fill
                    sizes="(max-width: 768px) 100vw, 33vw"
                    className="w-full h-full object-cover"
                  />
                </div>

                {/* Step Title */}
                <h3 className="text-[20px] md:text-[24px] font-semibold text-[#1F2937] tracking-[-0.02em] leading-[1.4] mt-5">
                  {item.title}
                </h3>

                {/* Step Description */}
                <p className="text-[#6D6D6D] text-[16px] md:text-[18px] font-normal tracking-[-0.02em] mt-2 leading-[1.5]">
                  {item.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
