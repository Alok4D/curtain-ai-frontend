"use client";

import { useState, useEffect, useRef, useMemo } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { AlertCircle, Upload, ArrowLeft } from "lucide-react";
import { toast } from "sonner";
import { normalizeImageToJpeg } from "@/lib/utils";
import curtainData from "@/data/curtains.json";
import {
  useGetAllCurtainsQuery,
  useRecommendCurtainsMutation,
  RecommendationResponseData,
} from "@/lib/feature/curtain/curtainApi";
import {
  ProgressBar,
  RoomPhotoUploader,
  RoomPhotoPreview,
  CategoryTabs,
  CurtainGrid,
  TabType,
  CurtainItem,
} from "./_components";

export default function SelectCurtainsPage() {
  const router = useRouter();
  const fileInputRef = useRef<HTMLInputElement>(null);

  const [activeTab, setActiveTab] = useState<TabType>("curtains");
  const [searchTerm, setSearchTerm] = useState("");
  const [uploadedImageUrl, setUploadedImageUrl] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [recommendationData, setRecommendationData] =
    useState<RecommendationResponseData | null>(null);

  const { data: curtainsResponse } = useGetAllCurtainsQuery();
  const [recommendCurtains, { isLoading: isRecommending }] =
    useRecommendCurtainsMutation();

  useEffect(() => {
    const storedImg = sessionStorage.getItem("uploadedImageUrl");
    const cachedRecommendation = sessionStorage.getItem(
      "curtainSpecialistRecommendation",
    );

    const frame = requestAnimationFrame(() => {
      if (storedImg) {
        setUploadedImageUrl(storedImg);
      }
      if (cachedRecommendation) {
        try {
          const parsed = JSON.parse(
            cachedRecommendation,
          ) as RecommendationResponseData;
          if (parsed?.recommendedCurtains) {
            setRecommendationData(parsed);
            setActiveTab("specialist");
          }
        } catch {
          sessionStorage.removeItem("curtainSpecialistRecommendation");
        }
      }
    });

    return () => cancelAnimationFrame(frame);
  }, []);

  const processRoomFile = async (file: File) => {
    if (!file || !file.type.startsWith("image/")) {
      toast.error("Please select a valid image file (JPG, PNG, or WebP).");
      return;
    }

    try {
      const dataUrl = await normalizeImageToJpeg(file);
      if (dataUrl) {
        sessionStorage.setItem("uploadedImageUrl", dataUrl);
        sessionStorage.setItem("roomImageId", Date.now().toString());
        sessionStorage.removeItem("curtainSpecialistRecommendation");
        setRecommendationData(null);
        setActiveTab("curtains");
        setUploadedImageUrl(dataUrl);
        setErrorMsg(null);
        toast.success("Room photo updated! Pick any fabric to preview.");
      }
    } catch {
      const reader = new FileReader();
      reader.onload = (event) => {
        const dataUrl = event.target?.result as string;
        if (dataUrl) {
          sessionStorage.setItem("uploadedImageUrl", dataUrl);
          sessionStorage.setItem("roomImageId", Date.now().toString());
          sessionStorage.removeItem("curtainSpecialistRecommendation");
          setRecommendationData(null);
          setActiveTab("curtains");
          setUploadedImageUrl(dataUrl);
          setErrorMsg(null);
          toast.success("Room photo updated! Pick any fabric to preview.");
        }
      };
      reader.readAsDataURL(file);
    }
  };

  const handleRoomPhotoUpload = async (
    e: React.ChangeEvent<HTMLInputElement>,
  ) => {
    const file = e.target.files?.[0];
    if (file) {
      await processRoomFile(file);
    }
    e.target.value = "";
  };

  const handleRequestRecommendation = async () => {
    if (!uploadedImageUrl) {
      setErrorMsg("Please upload your room photo first.");
      return;
    }

    try {
      setErrorMsg(null);
      const res = await recommendCurtains({
        roomImage: uploadedImageUrl,
      }).unwrap();

      if (res.success && res.data) {
        setRecommendationData(res.data);
        setActiveTab("specialist");
        sessionStorage.setItem(
          "curtainSpecialistRecommendation",
          JSON.stringify(res.data),
        );
        toast.success("Best matching curtains found for your room!");
      }
    } catch (err: unknown) {
      const apiErr = err as { data?: { message?: string }; message?: string };
      const message =
        apiErr?.data?.message ||
        apiErr?.message ||
        "Could not generate AI recommendations. You can still pick fabrics from the catalog.";
      setErrorMsg(message);
      toast.error(message);
    }
  };

  const handleSelectCurtain = (curtain: CurtainItem) => {
    if (!uploadedImageUrl) {
      setErrorMsg("Upload a room photo first, then tap a fabric to preview it.");
      toast.error("Please upload your room photo first.");
      return;
    }

    const rawSrc = curtain.display_image_url || curtain.image_url || "";
    const selectedImage =
      typeof rawSrc === "string" && rawSrc.trim() !== ""
        ? rawSrc.trim()
        : "/images/collection/curtains-drapes.png";

    sessionStorage.setItem(
      "selectedCurtain",
      (curtain.id || curtain._id || "").toString(),
    );
    sessionStorage.setItem("selectedCurtainName", curtain.name || "Curtain");
    sessionStorage.setItem("selectedCurtainImageUrl", selectedImage);
    sessionStorage.removeItem("generatedImageUrl");

    router.push("/generate-image");
  };

  const fabrics = useMemo(() => {
    const allApiCurtains = (curtainsResponse?.data || []) as CurtainItem[];
    if (allApiCurtains.length > 0) {
      return {
        curtains: allApiCurtains.filter((c) => c.category === "curtains"),
        sheers: allApiCurtains.filter((c) => c.category === "sheers"),
        rollers: allApiCurtains.filter((c) => c.category === "rollers"),
        all: allApiCurtains,
      };
    }

    const fallback = curtainData as {
      curtains?: CurtainItem[];
      sheers?: CurtainItem[];
      rollers?: CurtainItem[];
    };
    const curtains = fallback.curtains || [];
    const sheers = fallback.sheers || [];
    const rollers = fallback.rollers || [];
    return {
      curtains,
      sheers,
      rollers,
      all: [...curtains, ...sheers, ...rollers],
    };
  }, [curtainsResponse]);

  const filteredList = useMemo(() => {
    let baseList: CurtainItem[] = [];
    if (activeTab === "specialist" && recommendationData) {
      baseList = (recommendationData.recommendedCurtains || []) as CurtainItem[];
    } else if (activeTab === "all") {
      baseList = fabrics.all;
    } else if (
      activeTab === "curtains" ||
      activeTab === "sheers" ||
      activeTab === "rollers"
    ) {
      baseList = fabrics[activeTab];
    } else {
      baseList = fabrics.curtains;
    }

    const query = searchTerm.trim().toLowerCase();
    if (!query) return baseList;

    return baseList.filter((item) => {
      const fields = [
        item.name,
        item.fabric,
        item.material,
        item.category,
        ...(item.colors || []),
      ]
        .filter(Boolean)
        .join(" ")
        .toLowerCase();
      return fields.includes(query);
    });
  }, [activeTab, recommendationData, fabrics, searchTerm]);

  const tabDescriptions: Record<TabType, string> = {
    specialist:
      "AI-curated fabrics matched to your room's wall tones, daylight, and layout.",
    curtains:
      "Full-length drapes in tailored linens, velvets, and blackout weaves.",
    sheers:
      "Light-filtering translucent sheers for soft daylight and daytime privacy.",
    rollers:
      "Minimalist roller blinds in textured and full-blackout finishes.",
    all: "Complete collection of Curtain AI fabrics ready for instant preview.",
  };

  return (
    <main className="relative min-h-screen w-full bg-white text-[#2D2D2D] font-[family-name:var(--font-nunito)] overflow-clip pt-24 md:pt-28 pb-16">
      {/* Subtle Ambient Theme Glows (matching landing structure) */}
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

      {/* Hidden file input */}
      <input
        ref={fileInputRef}
        type="file"
        accept="image/*"
        onChange={handleRoomPhotoUpload}
        className="hidden"
      />

      <div className="relative z-10 max-w-[1387px] mx-auto px-4 sm:px-6 lg:px-4">
        {/* Top Utility Row: Back Action + Progress Stepper */}
        <div className="flex flex-wrap items-center justify-between gap-3 mb-5">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md border border-[#DCE2F2] bg-[#F8FAFF] hover:border-[#6C8CFF] hover:text-[#6C8CFF] text-xs font-semibold text-[#2D2D2D] transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Back to Home</span>
          </Link>

          <ProgressBar
            hasRoomPhoto={Boolean(uploadedImageUrl)}
            onUploadClick={() => fileInputRef.current?.click()}
          />
        </div>

        {/* Page Title Block */}
        <div className="pb-5 mb-6 border-b border-[#E8ECF8]">
          <p className="text-xs font-semibold tracking-[0.12em] uppercase bg-[linear-gradient(105deg,#6C8CFF_15%,#CE6FFF_88%)] bg-clip-text text-transparent inline-block">
            Curtain Studio
          </p>
          <h1 className="text-2xl sm:text-3xl font-bold text-[#2D2D2D] tracking-[-0.03em] mt-1">
            Pick a fabric to preview on your room
          </h1>
          <p className="text-xs sm:text-sm text-[#6D6D6D] mt-1">
            Manage your room photo on the left and tap any curtain on the right
            to generate an instant AI preview.
          </p>
        </div>

        {/* Inline Alert Banner */}
        {errorMsg && (
          <div className="mb-5 rounded-lg border border-[#F6D0CA] bg-[#FDF0EE] px-4 py-3 flex flex-wrap items-center justify-between gap-3 text-[#A43B2E]">
            <div className="flex items-center gap-2 text-xs sm:text-sm">
              <AlertCircle className="w-4 h-4 shrink-0" />
              <span>{errorMsg}</span>
            </div>
            {!uploadedImageUrl && (
              <button
                type="button"
                onClick={() => fileInputRef.current?.click()}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-md bg-[#2D2D2D] text-white text-xs font-semibold cursor-pointer"
              >
                <Upload className="w-3.5 h-3.5" />
                <span>Upload room photo</span>
              </button>
            )}
          </div>
        )}

        {/* Two-Column Studio Workspace: Sticky Room Panel + Fabric Catalog */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
          {/* Left Sticky Workspace Panel */}
          <aside className="lg:col-span-4 lg:sticky lg:top-24">
            {uploadedImageUrl && uploadedImageUrl.trim() !== "" ? (
              <RoomPhotoPreview
                imageUrl={uploadedImageUrl}
                onChangePhoto={() => fileInputRef.current?.click()}
                onDropFile={processRoomFile}
                onGetBestCurtains={handleRequestRecommendation}
                isLoading={isRecommending}
                recommendationData={recommendationData}
              />
            ) : (
              <RoomPhotoUploader
                onUploadClick={() => fileInputRef.current?.click()}
                onDropFile={processRoomFile}
              />
            )}
          </aside>

          {/* Right Fabric Catalog Grid */}
          <section className="lg:col-span-8 min-w-0">
            <CategoryTabs
              activeTab={activeTab}
              onTabChange={setActiveTab}
              hasRecommendations={Boolean(recommendationData)}
              recommendationsCount={
                recommendationData?.recommendedCurtains?.length || 0
              }
              counts={{
                curtains: fabrics.curtains.length,
                sheers: fabrics.sheers.length,
                rollers: fabrics.rollers.length,
                all: fabrics.all.length,
              }}
              searchTerm={searchTerm}
              onSearchChange={setSearchTerm}
              description={
                isRecommending
                  ? "Analyzing your room palette & finding best matching curtains..."
                  : tabDescriptions[activeTab]
              }
            />

            <CurtainGrid
              curtains={filteredList}
              isLoading={isRecommending}
              onSelectCurtain={handleSelectCurtain}
              hasSearch={Boolean(searchTerm.trim())}
              onClearSearch={() => setSearchTerm("")}
            />
          </section>
        </div>
      </div>
    </main>
  );
}
