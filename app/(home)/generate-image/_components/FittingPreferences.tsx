import React from "react";
import { SlidersHorizontal, ChevronDown, ShieldCheck } from "lucide-react";

interface FittingPreferencesProps {
  showPreferences: boolean;
  setShowPreferences: React.Dispatch<React.SetStateAction<boolean>>;
  drapeLength: string;
  setDrapeLength: (value: string) => void;
  drapePosition: string;
  setDrapePosition: (value: string) => void;
  curtainRod: string;
  setCurtainRod: (value: string) => void;
  headerStyle: string;
  setHeaderStyle: (value: string) => void;
  fabricOpacity: string;
  setFabricOpacity: (value: string) => void;
  pleatDensity: string;
  setPleatDensity: (value: string) => void;
  isGenerating: boolean;
}

const SELECT_CLASS =
  "w-full bg-[#F8FAFF] hover:bg-white border border-[#DCE2F2] rounded-md px-2.5 py-2 text-[#2D2D2D] text-xs focus:ring-1 focus:ring-[#6C8CFF] focus:border-[#6C8CFF] outline-none transition-colors";

export function FittingPreferences({
  showPreferences,
  setShowPreferences,
  drapeLength,
  setDrapeLength,
  drapePosition,
  setDrapePosition,
  curtainRod,
  setCurtainRod,
  headerStyle,
  setHeaderStyle,
  fabricOpacity,
  setFabricOpacity,
  pleatDensity,
  setPleatDensity,
  isGenerating,
}: FittingPreferencesProps) {
  return (
    <div className="border border-[#DCE2F2] rounded-lg overflow-hidden bg-[#F8FAFF]">
      <button
        type="button"
        onClick={() => setShowPreferences((prev) => !prev)}
        className="w-full flex items-center justify-between px-3.5 py-2.5 text-xs font-semibold text-[#2D2D2D] hover:bg-[#EEF2FF]/60 transition-colors cursor-pointer"
      >
        <span className="flex items-center gap-2">
          <span className="p-1 rounded bg-[#6C8CFF]/15 text-[#6C8CFF]">
            <SlidersHorizontal className="w-3.5 h-3.5" />
          </span>
          <span className="text-[13px] font-semibold text-[#2D2D2D]">
            Custom Fit &amp; Style{" "}
            <span className="font-normal text-[#8C93A8]">(Optional)</span>
          </span>
        </span>
        <ChevronDown
          className={`w-4 h-4 text-[#6D6D6D] transition-transform duration-200 ${
            showPreferences ? "rotate-180" : ""
          }`}
        />
      </button>

      {showPreferences && (
        <div className="p-3.5 border-t border-[#DCE2F2] space-y-3 bg-white">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 text-xs">
            <div>
              <label className="block text-[#2D2D2D] font-semibold mb-1 text-[11px]">
                1. Curtain Length
              </label>
              <select
                value={drapeLength}
                onChange={(e) => setDrapeLength(e.target.value)}
                disabled={isGenerating}
                className={SELECT_CLASS}
              >
                <option value="Floor-skimming">Floor-skimming (Precise touch)</option>
                <option value="Floor-length">Floor-length (Modern puddle)</option>
                <option value="Sill-length">Sill-length (Touches sill)</option>
                <option value="Apron-length">Apron-length (3-4″ below sill)</option>
              </select>
            </div>

            <div>
              <label className="block text-[#2D2D2D] font-semibold mb-1 text-[11px]">
                2. Drape Position
              </label>
              <select
                value={drapePosition}
                onChange={(e) => setDrapePosition(e.target.value)}
                disabled={isGenerating}
                className={SELECT_CLASS}
              >
                <option value="Framing Sides">Framing Sides (Open &amp; bright)</option>
                <option value="Fully Open">Fully Open (Pulled wide)</option>
                <option value="Half Open">Half Open (Soft daylight)</option>
                <option value="Fully Closed">Fully Closed (Full coverage)</option>
              </select>
            </div>

            <div>
              <label className="block text-[#2D2D2D] font-semibold mb-1 text-[11px]">
                3. Mounting Hardware
              </label>
              <select
                value={curtainRod}
                onChange={(e) => setCurtainRod(e.target.value)}
                disabled={isGenerating}
                className={SELECT_CLASS}
              >
                <option value="Matte Black">Matte Black Rod</option>
                <option value="Gold Brass">Gold Brass Rod</option>
                <option value="Silver">Brushed Nickel Rod</option>
                <option value="Ceiling Track">Ceiling Track (Flush mount)</option>
                <option value="Hidden Track">Hidden Recessed Track</option>
              </select>
            </div>

            <div>
              <label className="block text-[#2D2D2D] font-semibold mb-1 text-[11px]">
                4. Header Style
              </label>
              <select
                value={headerStyle}
                onChange={(e) => setHeaderStyle(e.target.value)}
                disabled={isGenerating}
                className={SELECT_CLASS}
              >
                <option value="Wave Header">Wave Header (S-Fold)</option>
                <option value="Pinch Pleat">Pinch Pleat (Classic fold)</option>
                <option value="Eyelet">Eyelet (Metal rings)</option>
                <option value="Pencil Pleat">Pencil Pleat</option>
                <option value="Tab Top">Tab Top</option>
              </select>
            </div>

            <div>
              <label className="block text-[#2D2D2D] font-semibold mb-1 text-[11px]">
                5. Fabric Opacity
              </label>
              <select
                value={fabricOpacity}
                onChange={(e) => setFabricOpacity(e.target.value)}
                disabled={isGenerating}
                className={SELECT_CLASS}
              >
                <option value="Auto">Auto (Fabric default)</option>
                <option value="Sheer">Sheer (Airy daylight)</option>
                <option value="Semi-Sheer">Semi-Sheer (Soft glow)</option>
                <option value="Light Filtering">Light Filtering</option>
                <option value="Blackout">Blackout (Room darkening)</option>
              </select>
            </div>

            <div>
              <label className="block text-[#2D2D2D] font-semibold mb-1 text-[11px]">
                6. Pleat Density
              </label>
              <select
                value={pleatDensity}
                onChange={(e) => setPleatDensity(e.target.value)}
                disabled={isGenerating}
                className={SELECT_CLASS}
              >
                <option value="Medium">Medium (2.0x fullness)</option>
                <option value="Standard">Standard (1.5x clean)</option>
                <option value="Full">Full (2.5x–3.0x luxury)</option>
              </select>
            </div>
          </div>

          <div className="p-2.5 bg-[#EEF2FF] border border-[#DCE2F2] rounded-md flex items-start gap-2 text-[#2D2D2D] text-[11px] leading-relaxed">
            <ShieldCheck className="w-4 h-4 text-[#6C8CFF] shrink-0 mt-0.5" />
            <div>
              <span className="font-semibold">Room Preservation Lock:</span>{" "}
              Walls, furniture, ceiling, and flooring stay untouched.
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
