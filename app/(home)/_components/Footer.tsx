import Link from "next/link";
import Image from "next/image";

const socialLinks = [
  {
    name: "Facebook",
    href: "https://www.facebook.com",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M14 13.5h2.5l1-4H14v-2c0-1.03 0-2 2-2h1.5V2.14c-.326-.043-1.557-.14-2.857-.14C11.928 2 10 3.657 10 6.7v2.8H7v4h3V22h4v-8.5z" />
      </svg>
    ),
  },
  {
    name: "YouTube",
    href: "https://www.youtube.com",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M21.582 6.186a2.506 2.506 0 0 0-1.768-1.768C18.254 4 12 4 12 4s-6.254 0-7.814.418c-.86.23-1.538.908-1.768 1.768C2 7.746 2 12 2 12s0 4.254.418 5.814c.23.86.908 1.538 1.768 1.768C5.746 20 12 20 12 20s6.254 0 7.814-.418a2.506 2.506 0 0 0 1.768-1.768C22 16.254 22 12 22 12s0-4.254-.418-5.814zM10 15.464V8.536L16 12l-6 3.464z" />
      </svg>
    ),
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M6.94 5a2 2 0 1 1-4-.002 2 2 0 0 1 4 .002zM7 8.48H3V21h4V8.48zm6.32 0H9.34V21h3.94v-6.57c0-3.66 4.77-4 4.77 0V21H22v-7.93c0-6.17-7.06-5.94-8.72-2.91l.04-1.68z" />
      </svg>
    ),
  },
  {
    name: "GitHub",
    href: "https://github.com",
    icon: (
      <svg className="w-4 h-4 fill-current" viewBox="0 0 24 24" aria-hidden="true">
        <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12" />
      </svg>
    ),
  },
];

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <div
      className="relative w-full bg-white text-[#1F2937] selection:bg-[#6C8CFF]/20 selection:text-[#1F2937] font-[family-name:var(--font-nunito)] overflow-hidden"
      style={{
        backgroundImage:
          "linear-gradient(180deg, rgba(255, 255, 255, 1) 0%, rgba(108, 140, 255, 0.08) 55%, rgba(206, 111, 255, 0.20) 100%)",
      }}
    >
      {/* Bottom-left Figma ambient lavender-blue radial glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-[260px] -left-[220px] w-[780px] h-[780px] rounded-full opacity-90"
        style={{
          background:
            "radial-gradient(circle, rgba(206, 111, 255, 0.24) 0%, rgba(108, 140, 255, 0.16) 42%, rgba(108, 140, 255, 0) 72%)",
        }}
      />
      {/* Main Container */}
      <div className="relative z-10 w-full max-w-[1387px] mx-auto px-4 sm:px-6 md:px-8 lg:px-8 xl:px-10 flex flex-col justify-center pt-12 sm:pt-16 md:pt-20">
        {/* ==================== FOOTER SECTION ==================== */}
        <footer className="w-full">
          {/* Top Logo Row (matches Figma 113:554) */}
          <div className="mb-6">
            <Link
              href="/"
              className="inline-flex items-center gap-2 group focus:outline-none"
              aria-label="Curtain AI home"
            >
              <div className="flex items-center gap-2.5 text-[#1F2937]">
                <span className="inline-flex items-center justify-center w-8 h-8 sm:w-9 sm:h-9 rounded-[10px] bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] shadow-[0_6px_18px_rgba(108,140,255,0.24)] p-1.5 shrink-0">
                  <Image
                    src="/nav-logo/Untitled-1.png"
                    width={36}
                    height={36}
                    alt="Curtain AI logo"
                    className="w-full h-full object-contain shrink-0"
                  />
                </span>
                <span className="text-xl sm:text-2xl font-bold tracking-[-0.03em] text-[#2D2D2D]">
                  Curtain AI
                </span>
              </div>
            </Link>
          </div>

          {/* Footer Content Grid (Description + Explore, Legal & Contact) */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 sm:gap-10 lg:gap-12 pb-6 sm:pb-8">
            {/* Column 1: Brand Description & Social Links (Left) */}
            <div className="md:col-span-4 lg:col-span-4 flex flex-col items-start pr-0 md:pr-4">
              <p className="text-[#1F2937] text-[15px] sm:text-[16px] leading-[1.5] tracking-[-0.02em] font-normal max-w-sm md:max-w-[408px]">
                Made-to-measure curtains, sheers and blinds in Bangladesh - previewed
                on your own windows with AI before you buy.
              </p>

              {/* Social Links */}
              <div className="flex items-center gap-3 mt-5">
                {socialLinks.map((social) => (
                  <a
                    key={social.name}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-9 h-9 rounded-full bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white inline-flex items-center justify-center shadow-[0_4px_14px_rgba(108,140,255,0.22)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_8px_20px_rgba(108,140,255,0.34)] transition-all duration-200"
                  >
                    {social.icon}
                  </a>
                ))}
              </div>
            </div>

            {/* Columns 2, 3 & 4: Explore, Legal & Contact Grid */}
            <div className="md:col-span-8 grid grid-cols-2 sm:grid-cols-3 gap-6 sm:gap-8 md:gap-8 lg:gap-10">
              {/* Column 2: Navigation Links (EXPLORE) */}
              <div className="flex flex-col">
                <h3 className="text-[#6C8CFF] text-[15px] sm:text-[16px] font-bold tracking-[-0.02em] mb-3 sm:mb-4">
                  Explore
                </h3>
                <ul className="space-y-2.5 sm:space-y-3 text-[14px] sm:text-[15px] tracking-[-0.02em]">
                  <li>
                    <Link
                      href="/#ai-visualizer"
                      className="text-[#6D6D6D] hover:text-[#6C8CFF] transition-colors inline-block"
                    >
                      AI Curtain Visualizer
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#services"
                      className="text-[#6D6D6D] hover:text-[#6C8CFF] transition-colors inline-block"
                    >
                      Curtain Styles
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#book-visit"
                      className="text-[#6D6D6D] hover:text-[#6C8CFF] transition-colors inline-block"
                    >
                      Book a Free Home Visit
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/#faq"
                      className="text-[#6D6D6D] hover:text-[#6C8CFF] transition-colors inline-block"
                    >
                      FAQs
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 3: Legal Links (LEGAL) */}
              <div className="flex flex-col">
                <h3 className="text-[#6C8CFF] text-[15px] sm:text-[16px] font-bold tracking-[-0.02em] mb-3 sm:mb-4">
                  Legal
                </h3>
                <ul className="space-y-2.5 sm:space-y-3 text-[14px] sm:text-[15px] tracking-[-0.02em]">
                  <li>
                    <Link
                      href="/terms"
                      className="text-[#6D6D6D] hover:text-[#6C8CFF] transition-colors inline-block"
                    >
                      Terms of Service
                    </Link>
                  </li>
                  <li>
                    <Link
                      href="/privacy"
                      className="text-[#6D6D6D] hover:text-[#6C8CFF] transition-colors inline-block"
                    >
                      Privacy Policy
                    </Link>
                  </li>
                </ul>
              </div>

              {/* Column 4: Contact (GET IN TOUCH) */}
              <div className="flex flex-col items-start col-span-2 sm:col-span-1">
                <h3 className="text-[#6C8CFF] text-[15px] sm:text-[16px] font-bold tracking-[-0.02em] mb-3 sm:mb-4">
                  Get in touch
                </h3>

                {/* WhatsApp Button */}
                <a
                  href="https://wa.me/"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] text-white rounded-[12px] font-semibold tracking-[-0.02em] text-[14px] sm:text-[15px] min-h-[44px] px-5 py-2.5 shadow-[0_6px_18px_rgba(108,140,255,0.24)] hover:-translate-y-0.5 hover:brightness-105 hover:shadow-[0_10px_26px_rgba(108,140,255,0.34),0_4px_12px_rgba(206,111,255,0.22)] active:translate-y-0 transition-all duration-200 mb-3 sm:mb-4"
                >
                  {/* WhatsApp Icon */}
                  <svg
                    className="w-4 h-4 fill-current text-white shrink-0"
                    viewBox="0 0 24 24"
                  >
                    <path d="M12.04 2C6.58 2 2.13 6.45 2.13 11.91C2.13 13.66 2.59 15.36 3.45 16.86L2.05 22L7.3 20.62C8.75 21.41 10.38 21.83 12.04 21.83C17.5 21.83 21.95 17.38 21.95 11.92C21.95 9.27 20.92 6.78 19.05 4.91C17.18 3.03 14.69 2 12.04 2ZM12.05 3.67C14.25 3.67 16.31 4.53 17.87 6.09C19.42 7.65 20.28 9.72 20.28 11.92C20.28 16.46 16.59 20.15 12.04 20.15C10.56 20.15 9.11 19.76 7.85 19.01L7.55 18.83L4.43 19.65L5.26 16.61L5.06 16.29C4.24 14.99 3.8 13.47 3.8 11.91C3.81 7.37 7.5 3.67 12.05 3.67ZM8.83 7.39C8.64 7.39 8.33 7.46 8.07 7.74C7.81 8.02 7.07 8.71 7.07 10.12C7.07 11.53 8.1 12.89 8.24 13.08C8.38 13.27 10.23 16.14 13.07 17.37C15.43 18.39 15.91 18.19 16.42 18.14C16.94 18.1 18.08 17.47 18.32 16.81C18.55 16.14 18.55 15.56 18.48 15.44C18.41 15.32 18.23 15.25 17.95 15.11C17.67 14.97 16.32 14.3 16.07 14.21C15.82 14.12 15.63 14.07 15.45 14.35C15.26 14.63 14.73 15.25 14.57 15.44C14.41 15.63 14.25 15.65 13.97 15.51C13.69 15.37 12.79 15.08 11.73 14.13C10.9 13.39 10.34 12.48 10.2 12.25C10.06 12.02 10.19 11.89 10.33 11.75C10.45 11.63 10.6 11.43 10.74 11.27C10.88 11.11 10.93 10.99 11.02 10.81C11.11 10.62 11.07 10.46 11 10.32C10.93 10.18 10.37 8.81 10.14 8.25C9.91 7.71 9.68 7.78 9.51 7.78C9.35 7.77 9.17 7.77 8.98 7.77L8.83 7.39Z" />
                  </svg>
                  <span>WhatsApp us</span>
                </a>

                {/* Location text */}
                <p className="text-[#6D6D6D] text-[14px] sm:text-[15px] tracking-[-0.02em] font-normal">
                  Bangladesh, Dhaka
                </p>
              </div>
            </div>
          </div>

          {/* Horizontal Divider Line */}
          <div className="w-full h-[1px] bg-[#E3E3E3]" />

          {/* Bottom Bar: Copyright */}
          <div className="py-5 sm:py-6 md:py-7 flex flex-col items-center justify-center text-center gap-1.5 text-[13px] sm:text-[14px] tracking-[-0.02em] text-[#6D6D6D]">
            <div>© {currentYear} Curtain AI. All rights reserved.</div>
          </div>
        </footer>
      </div>
    </div>
  );
};

export default Footer;
