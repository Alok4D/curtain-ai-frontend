"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { Download, RotateCcw, AlertCircle, Sparkles } from "lucide-react";
import toast from "react-hot-toast";
import { normalizeImageToJpeg } from "@/lib/utils";
import { useGenerateCurtainPreviewMutation } from "@/lib/feature/visualizer/visualizerApi";
import {
  ConfettiCanvas,
  ConfettiCanvasHandle,
  VisualizerStepper,
  VisualizerPreview,
  RoomAndCurtainThumbnails,
  FittingPreferences,
  ConsultationCard,
} from "./_components";

const STEPS = [
  "Locating window geometry & room perspective…",
  "Analyzing your room & identifying windows…",
  "Matching your catalog fabric & texture…",
  "Synthesizing weave & realistic fabric drop…",
  "Harmonizing ambient light & shadows…",
  "Locking room furniture & finishing touches…",
];

export default function GenerateImagePage() {
  
  const confettiRef = useRef<ConfettiCanvasHandle>(null);
  const roomFileInputRef = useRef<HTMLInputElement>(null);

  const [roomImage, setRoomImage] = useState<string>("/before_image.png");
  const [curtainName, setCurtainName] = useState<string>("Wave Fold Curtains");
  const [curtainImage, setCurtainImage] = useState<string>(
    "/images/collection/curtains-drapes.png",
  );
  const [generatedImage, setGeneratedImage] = useState<string | null>(null);

  // Styling & Fitting preferences
  const [showPreferences, setShowPreferences] = useState<boolean>(true);
  const [drapeLength, setDrapeLength] = useState<string>("Floor-skimming");
  const [drapePosition, setDrapePosition] = useState<string>("Framing Sides");
  const [curtainRod, setCurtainRod] = useState<string>("Matte Black");
  const [headerStyle, setHeaderStyle] = useState<string>("Wave Header");
  const [fabricOpacity, setFabricOpacity] = useState<string>("Auto");
  const [pleatDensity, setPleatDensity] = useState<string>("Medium");

  const [isGenerating, setIsGenerating] = useState(false);
  const [progress, setProgress] = useState(0);
  const [stepIndex, setStepIndex] = useState(0);
  const [remainingImages, setRemainingImages] = useState<number>(5);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const stepIntervalRef = useRef<NodeJS.Timeout | null>(null);
  const progressIntervalRef = useRef<NodeJS.Timeout | null>(null);

  const [generateCurtainPreview] = useGenerateCurtainPreviewMutation();

  useEffect(() => {
    const storedRoom = sessionStorage.getItem("uploadedImageUrl");
    const storedCurtainName = sessionStorage.getItem("selectedCurtainName");
    const storedCurtainImg = sessionStorage.getItem("selectedCurtainImageUrl");
    const storedGenerated = sessionStorage.getItem("generatedImageUrl");

    const frame = requestAnimationFrame(() => {
      if (storedRoom) setRoomImage(storedRoom);
      if (storedCurtainName) setCurtainName(storedCurtainName);
      if (storedCurtainImg) setCurtainImage(storedCurtainImg);
      if (storedGenerated) setGeneratedImage(storedGenerated);
    });

    return () => {
      cancelAnimationFrame(frame);
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
      if (progressIntervalRef.current)
        clearInterval(progressIntervalRef.current);
    };
  }, []);

  const handleRoomPhotoChange = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (!file || !file.type.startsWith("image/")) {
      e.target.value = "";
      return;
    }

    try {
      const dataUrl = await normalizeImageToJpeg(file);
      if (dataUrl) {
        sessionStorage.setItem("uploadedImageUrl", dataUrl);
        sessionStorage.setItem("roomImageId", Date.now().toString());
        sessionStorage.removeItem("generatedImageUrl");
        sessionStorage.removeItem("curtainSpecialistRecommendation");
        setRoomImage(dataUrl);
        setGeneratedImage(null);
        setErrorMessage(null);
        toast.success("Room photo updated!");
      }
    } catch {
      const reader = new FileReader();
      reader.onload = (ev) => {
        const dataUrl = ev.target?.result as string;
        if (dataUrl) {
          sessionStorage.setItem("uploadedImageUrl", dataUrl);
          sessionStorage.setItem("roomImageId", Date.now().toString());
          sessionStorage.removeItem("generatedImageUrl");
          sessionStorage.removeItem("curtainSpecialistRecommendation");
          setRoomImage(dataUrl);
          setGeneratedImage(null);
          setErrorMessage(null);
          toast.success("Room photo updated!");
        }
      };
      reader.readAsDataURL(file);
    } finally {
      e.target.value = "";
    }
  };

  const handleGenerate = async () => {
    if (isGenerating) return;

    setIsGenerating(true);
    setProgress(0);
    setStepIndex(0);
    setErrorMessage(null);

    stepIntervalRef.current = setInterval(() => {
      setStepIndex((prev) => (prev + 1) % STEPS.length);
    }, 2800);

    progressIntervalRef.current = setInterval(() => {
      setProgress((prev) => Math.min(92, prev + (92 - prev) * 0.045 + 0.2));
    }, 250);

    try {
      let processedRoom = roomImage;
      if (roomImage.startsWith("data:image/")) {
        processedRoom = await normalizeImageToJpeg(roomImage);
      }

      const result = await generateCurtainPreview({
        roomImage: processedRoom,
        curtainImage,
        curtainName,
        drapeLength,
        drapePosition,
        curtainRod,
        headerStyle,
        fabricOpacity,
        pleatDensity,
      }).unwrap();

      if (!result?.data?.imageUrl) {
        throw new Error(
          result?.message ||
            "Failed to generate curtain preview. Please check your image inputs.",
        );
      }

      const finalImageUrl = result.data.imageUrl;

      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
      if (progressIntervalRef.current)
        clearInterval(progressIntervalRef.current);

      setProgress(100);
      setGeneratedImage(finalImageUrl);
      sessionStorage.setItem("generatedImageUrl", finalImageUrl);
      setRemainingImages((prev) => Math.max(0, prev - 1));
      setIsGenerating(false);

      confettiRef.current?.triggerConfetti();
    } catch (err: unknown) {
      if (stepIntervalRef.current) clearInterval(stepIntervalRef.current);
      if (progressIntervalRef.current)
        clearInterval(progressIntervalRef.current);
      setProgress(0);
      setIsGenerating(false);
      const apiErr = err as { data?: { message?: string }; message?: string };
      setErrorMessage(
        apiErr?.data?.message ||
          apiErr?.message ||
          "An unexpected error occurred during image generation.",
      );
    }
  };

  const handleDownload = async () => {
    if (!generatedImage) return;
    try {
      const response = await fetch(generatedImage);
      const blob = await response.blob();
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      const timestamp = new Date()
        .toISOString()
        .replace(/[:.]/g, "-")
        .slice(0, 19);
      link.download = `curtain-ai-image-${timestamp}.png`;
      link.style.display = "none";
      document.body.appendChild(link);
      link.click();
      document.body.removeChild(link);
      URL.revokeObjectURL(url);
    } catch {
      const link = document.createElement("a");
      link.href = generatedImage;
      link.download = "curtain-room-preview.png";
      link.click();
    }
  };

  return (
    <main className="relative min-h-screen w-full bg-white text-[#2D2D2D] font-[family-name:var(--font-nunito)] overflow-clip pt-24 md:pt-28 pb-16">
      <ConfettiCanvas ref={confettiRef} />

      <input
        ref={roomFileInputRef}
        type="file"
        accept="image/*"
        onChange={handleRoomPhotoChange}
        className="hidden"
      />

      {/* Subtle Ambient Theme Glows */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 -right-48 w-[820px] h-[820px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(108, 140, 255, 0.16) 0%, rgba(108, 140, 255, 0) 70%)",
        }}
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute bottom-0 -left-56 w-[760px] h-[760px] rounded-full z-0"
        style={{
          background:
            "radial-gradient(circle, rgba(206, 111, 255, 0.14) 0%, rgba(206, 111, 255, 0) 70%)",
        }}
      />

      <div className="relative z-10 max-w-[1387px] mx-auto px-4 sm:px-6 lg:px-4">
        {/* Compact Header Row: Title + Stepper */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 pb-5 mb-6 border-b border-[#E8ECF8]">
          <div>
            <h1
              className="text-2xl sm:text-3xl font-bold tracking-[-0.03em] bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent inline-block"
              style={{ WebkitTextFillColor: "transparent" }}
            >
              See your room transformed
            </h1>
            <p className="text-xs sm:text-sm text-[#6D6D6D] mt-1">
              {generatedImage && !isGenerating
                ? "Compare before & after, download your preview, or fine-tune custom styling on the right."
                : "Adjust optional fit & style on the right, then click Generate AI Image."}
            </p>
          </div>

          <VisualizerStepper />
        </div>

        {/* Error / Notice Alert */}
        {errorMessage && (
          <div className="mb-5 p-3.5 bg-[#FDF0EE] border border-[#F6D0CA] text-[#A43B2E] rounded-lg text-xs md:text-sm flex items-start gap-2.5">
            <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
            <div className="flex-1">
              <p className="font-semibold">Generation Notice</p>
              <p className="mt-0.5 leading-relaxed">{errorMessage}</p>
            </div>
          </div>
        )}

        {/* Two-Column Studio Workspace */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Column: Preview Canvas & Before/After Compare */}
          <div className="lg:col-span-8 min-w-0">
            <VisualizerPreview
              roomImage={roomImage}
              generatedImage={generatedImage}
              curtainName={curtainName}
              isGenerating={isGenerating}
              stepIndex={stepIndex}
              progress={progress}
              steps={STEPS}
            />
          </div>

          {/* Right Sticky Controls Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24 rounded-lg border border-[#DCE2F2] bg-white p-4 space-y-4">
            <RoomAndCurtainThumbnails
              roomImage={roomImage}
              curtainImage={curtainImage}
              curtainName={curtainName}
              onChangeRoomPhoto={() => roomFileInputRef.current?.click()}
              isGenerating={isGenerating}
            />

            {/* Primary Generate CTA */}
            <div>
              <button
                type="button"
                onClick={handleGenerate}
                disabled={isGenerating}
                className="w-full h-11 px-4 rounded-md bg-[linear-gradient(108.36deg,#6C8CFF_12%,#CE6FFF_92%)] hover:brightness-105 text-white font-semibold text-sm flex items-center justify-center gap-2 transition-all cursor-pointer disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {isGenerating ? (
                  <>
                    <span className="w-4 h-4 border-2 border-white/40 border-t-white rounded-full animate-spin" />
                    <span>Generating with AI…</span>
                  </>
                ) : generatedImage ? (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Regenerate AI Image</span>
                  </>
                ) : (
                  <>
                    <Sparkles className="w-4 h-4" />
                    <span>Generate AI Image</span>
                  </>
                )}
              </button>

              <p className="text-[11px] text-[#8C93A8] text-center mt-2">
                {remainingImages < 5
                  ? `${remainingImages} of 5 free previews remaining`
                  : "Up to 5 free AI previews — no sign-up needed"}
              </p>
            </div>

            {/* Secondary Actions when preview is ready */}
            {generatedImage && !isGenerating && (
              <div className="grid grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={handleDownload}
                  className="h-10 flex items-center justify-center gap-1.5 border border-[#DCE2F2] bg-[#F8FAFF] hover:border-[#6C8CFF] text-[#2D2D2D] px-3 rounded-md text-xs font-semibold cursor-pointer transition-colors"
                >
                  <Download className="w-3.5 h-3.5 text-[#6C8CFF]" />
                  <span>Download</span>
                </button>
                <Link
                  href="/select-curtains"
                  className="h-10 flex items-center justify-center gap-1.5 border border-[#DCE2F2] bg-[#F8FAFF] hover:border-[#6C8CFF] text-[#2D2D2D] px-3 rounded-md text-xs font-semibold transition-colors"
                >
                  <RotateCcw className="w-3.5 h-3.5 text-[#6C8CFF]" />
                  <span>Try Another</span>
                </Link>
              </div>
            )}

            <FittingPreferences
              showPreferences={showPreferences}
              setShowPreferences={setShowPreferences}
              drapeLength={drapeLength}
              setDrapeLength={setDrapeLength}
              drapePosition={drapePosition}
              setDrapePosition={setDrapePosition}
              curtainRod={curtainRod}
              setCurtainRod={setCurtainRod}
              headerStyle={headerStyle}
              setHeaderStyle={setHeaderStyle}
              fabricOpacity={fabricOpacity}
              setFabricOpacity={setFabricOpacity}
              pleatDensity={pleatDensity}
              setPleatDensity={setPleatDensity}
              isGenerating={isGenerating}
            />

            <ConsultationCard
              isGenerated={Boolean(generatedImage && !isGenerating)}
            />
          </aside>
        </div>
      </div>
    </main>
  );
}
