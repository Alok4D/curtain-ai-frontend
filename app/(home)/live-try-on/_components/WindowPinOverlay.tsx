"use client";

import React, { useRef, useState, useCallback } from "react";
import { QuadCorners, Point2D } from "@/lib/ar-perspective";

interface WindowPinOverlayProps {
  corners: QuadCorners;
  onChangeCorners: (corners: QuadCorners) => void;
  showPins: boolean;
}

type ActiveHandle = keyof QuadCorners | null;

export default function WindowPinOverlay({
  corners,
  onChangeCorners,
  showPins,
}: WindowPinOverlayProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [activeHandle, setActiveHandle] = useState<ActiveHandle>(null);

  const getContainerCoords = useCallback(
    (clientX: number, clientY: number): Point2D | null => {
      if (!containerRef.current) return null;
      const rect = containerRef.current.getBoundingClientRect();
      const x = Math.max(0, Math.min(rect.width, clientX - rect.left));
      const y = Math.max(0, Math.min(rect.height, clientY - rect.top));
      return { x, y };
    },
    []
  );

  const handlePointerDown =
    (handle: ActiveHandle) => (e: React.PointerEvent) => {
      e.preventDefault();
      e.stopPropagation();
      (e.target as HTMLElement).setPointerCapture(e.pointerId);
      setActiveHandle(handle);
    };

  const handlePointerMove = useCallback(
    (e: React.PointerEvent) => {
      if (!activeHandle) return;
      e.preventDefault();
      const coords = getContainerCoords(e.clientX, e.clientY);
      if (!coords) return;

      onChangeCorners({
        ...corners,
        [activeHandle]: coords,
      });
    },
    [activeHandle, corners, getContainerCoords, onChangeCorners]
  );

  const handlePointerUp = useCallback(
    (e: React.PointerEvent) => {
      if (activeHandle) {
        try {
          (e.target as HTMLElement).releasePointerCapture(e.pointerId);
        } catch {
          // Ignore if pointer capture was already released
        }
        setActiveHandle(null);
      }
    },
    [activeHandle]
  );

  const { topLeft: tl, topRight: tr, bottomRight: br, bottomLeft: bl } = corners;

  const polygonPoints = `${tl.x},${tl.y} ${tr.x},${tr.y} ${br.x},${br.y} ${bl.x},${bl.y}`;

  return (
    <div
      ref={containerRef}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={handlePointerUp}
      className="absolute inset-0 w-full h-full pointer-events-auto touch-none select-none z-10"
    >
      {/* Window Boundary Outline */}
      <svg className="absolute inset-0 w-full h-full pointer-events-none">
        <defs>
          <linearGradient id="windowPinGlow" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#6C8CFF" />
            <stop offset="50%" stopColor="#CE6FFF" />
            <stop offset="100%" stopColor="#6C8CFF" />
          </linearGradient>
        </defs>

        <polygon
          points={polygonPoints}
          fill="none"
          stroke={showPins ? "url(#windowPinGlow)" : "none"}
          strokeWidth="2.5"
          strokeDasharray={showPins ? "6 3" : "none"}
          className="transition-all duration-75"
        />

        {showPins && (
          <polygon
            points={polygonPoints}
            fill="#6C8CFF"
            fillOpacity="0.08"
            className="pointer-events-none"
          />
        )}
      </svg>

      {/* 4 Interactive Drag Pins */}
      {showPins && (
        <>
          <PinHandle
            label="Top Left"
            point={tl}
            isActive={activeHandle === "topLeft"}
            onPointerDown={handlePointerDown("topLeft")}
          />
          <PinHandle
            label="Top Right"
            point={tr}
            isActive={activeHandle === "topRight"}
            onPointerDown={handlePointerDown("topRight")}
          />
          <PinHandle
            label="Bottom Right"
            point={br}
            isActive={activeHandle === "bottomRight"}
            onPointerDown={handlePointerDown("bottomRight")}
          />
          <PinHandle
            label="Bottom Left"
            point={bl}
            isActive={activeHandle === "bottomLeft"}
            onPointerDown={handlePointerDown("bottomLeft")}
          />
        </>
      )}
    </div>
  );
}

interface PinHandleProps {
  label: string;
  point: Point2D;
  isActive: boolean;
  onPointerDown: (e: React.PointerEvent) => void;
}

function PinHandle({ label, point, isActive, onPointerDown }: PinHandleProps) {
  return (
    <div
      onPointerDown={onPointerDown}
      style={{
        transform: `translate3d(${point.x}px, ${point.y}px, 0) translate(-50%, -50%)`,
      }}
      className={`absolute w-12 h-12 flex items-center justify-center cursor-grab active:cursor-grabbing touch-none z-20 ${
        isActive ? "scale-125" : "hover:scale-110"
      } transition-transform duration-75`}
      aria-label={label}
    >
      {/* Outer Halo */}
      <div
        className={`w-9 h-9 rounded-full ${
          isActive
            ? "bg-[#CE6FFF]/35 ring-4 ring-[#CE6FFF]"
            : "bg-[#6C8CFF]/30 ring-2 ring-[#6C8CFF]"
        } flex items-center justify-center animate-pulse`}
      >
        {/* Inner Solid Pin Point */}
        <div
          className={`w-4 h-4 rounded-full ${
            isActive ? "bg-[#CE6FFF]" : "bg-white"
          } shadow-lg border-2 border-[#1F2937]`}
        />
      </div>

      {/* Corner Indicator Mark */}
      <span className="absolute -bottom-5 text-[9px] font-bold tracking-wider uppercase text-white bg-[#0B0F1A]/80 border border-white/10 px-1.5 py-0.5 rounded shadow pointer-events-none whitespace-nowrap">
        {label}
      </span>
    </div>
  );
}
