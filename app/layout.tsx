import type { Metadata } from "next";
import { Manrope, Montserrat, Inter, Urbanist, Nunito } from "next/font/google";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import ReduxProvider from "@/components/providers/ReduxProvider";

const urbanist = Urbanist({
  variable: "--font-urbanist",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700"],
});

const nunito = Nunito({
  variable: "--font-nunito",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700", "800"],
});

const manrope = Manrope({
  variable: "--font-manrope",
  subsets: ["latin"],
  weight: ["200", "300", "400", "500", "600", "700", "800"],
});

const montserrat = Montserrat({
  variable: "--font-montserrat",
  subsets: ["latin"],
  weight: ["100", "200", "300", "400", "500", "600", "700", "800", "900"],
});

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Curtain AI - AI-Powered Made-to-Measure Curtains",
  description: "Made-to-measure curtains, sheers and blinds in Dubai - previewed on your own windows with AI before you buy.",
  icons: {
    icon: [
      { url: "/favicon.ico" },
      { url: "/icon.png", type: "image/png" },
    ],
    apple: "/apple-icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${nunito.variable} ${urbanist.variable} ${manrope.variable} ${montserrat.variable} ${inter.variable} font-nunito antialiased`}
        style={{ "--font-title": "var(--font-nunito)" } as React.CSSProperties}
      >
        <ReduxProvider>
          <div className="min-h-screen flex flex-col">
            <main className="flex-1">{children}</main>
          </div>
          <Toaster
            position="top-right"
            toastOptions={{
              duration: 3500,
              style: {
                fontFamily: "var(--font-nunito), sans-serif",
                fontSize: "14px",
                fontWeight: 500,
                color: "#1f2937",
                background: "#ffffff",
                borderRadius: "12px",
                border: "1px solid #E5E7EB",
                boxShadow: "0 10px 28px rgba(108, 140, 255, 0.14)",
                padding: "12px 16px",
              },
              success: {
                iconTheme: {
                  primary: "#10B981",
                  secondary: "#ffffff",
                },
              },
              error: {
                iconTheme: {
                  primary: "#EF4444",
                  secondary: "#ffffff",
                },
              },
            }}
          />
        </ReduxProvider>
      </body>
    </html>
  );
}
