/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Eye, Image as ImageIcon, RotateCcw } from "lucide-react";

interface CompareSliderProps {
  original: string;
  reimagined: string;
  originalLabel?: string;
  reimaginedLabel?: string;
}

export default function CompareSlider({
  original,
  reimagined,
  originalLabel = "Before",
  reimaginedLabel = "Reimagined",
}: CompareSliderProps) {
  const [sliderPosition, setSliderPosition] = useState(50);
  const [isSliding, setIsSliding] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  const handleMove = (clientX: number) => {
    if (!containerRef.current) return;
    const rect = containerRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    let position = (x / rect.width) * 100;
    if (position < 0) position = 0;
    if (position > 100) position = 100;
    setSliderPosition(position);
  };

  const handleTouchMove = (e: TouchEvent) => {
    if (!isSliding) return;
    if (e.touches.length > 0) {
      handleMove(e.touches[0].clientX);
    }
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isSliding) return;
    handleMove(e.clientX);
  };

  const handleMouseUp = () => {
    setIsSliding(false);
  };

  useEffect(() => {
    if (isSliding) {
      window.addEventListener("mousemove", handleMouseMove);
      window.addEventListener("mouseup", handleMouseUp);
      window.addEventListener("touchmove", handleTouchMove, { passive: true });
      window.addEventListener("touchend", handleMouseUp);
    }

    return () => {
      window.removeEventListener("mousemove", handleMouseMove);
      window.removeEventListener("mouseup", handleMouseUp);
      window.removeEventListener("touchmove", handleTouchMove);
      window.removeEventListener("touchend", handleMouseUp);
    };
  }, [isSliding]);

  const startSliding = (e: React.MouseEvent | React.TouchEvent) => {
    e.preventDefault();
    setIsSliding(true);
  };

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[450px] md:h-[550px] select-none rounded-2xl overflow-hidden shadow-2xl bg-zinc-950 border border-zinc-200/20 group"
      id="makeover-compare-slider"
    >
      {/* Reimagined Background (Fully Styled) */}
      <img
        src={reimagined}
        alt={reimaginedLabel}
        className="absolute inset-0 w-full h-full object-cover"
        referrerPolicy="no-referrer"
      />

      {/* Styled label right side */}
      <div className="absolute right-4 top-4 bg-zinc-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 z-10 text-xs font-semibold text-white tracking-wide">
        <Eye className="w-3.5 h-3.5 text-emerald-400" />
        {reimaginedLabel}
      </div>

      {/* Original Image (Clipped overlay) */}
      <div
        className="absolute top-0 bottom-0 left-0 right-0 overflow-hidden border-r-2 border-amber-500/85 z-2"
        style={{ width: `${sliderPosition}%` }}
      >
        <img
          src={original}
          alt={originalLabel}
          className="absolute top-0 left-0 w-full h-full object-cover star-img-fixed"
          style={{ width: containerRef.current?.getBoundingClientRect().width }}
          referrerPolicy="no-referrer"
        />
      </div>

      {/* Labels Left side */}
      <div className="absolute left-4 top-4 bg-zinc-900/80 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 z-10 text-xs font-semibold text-white tracking-wide">
        <ImageIcon className="w-3.5 h-3.5 text-amber-500" />
        {originalLabel}
      </div>

      {/* The Draggable Handle Divider Line and Handle Button */}
      <div
        className="absolute top-0 bottom-0 z-30 cursor-ew-resize flex flex-col items-center justify-center pointer-events-none"
        style={{ left: `${sliderPosition}%` }}
      >
        <div
          onMouseDown={startSliding}
          onTouchStart={startSliding}
          className="pointer-events-auto w-12 h-12 rounded-full bg-zinc-900 border-2 border-amber-500 shadow-xl flex items-center justify-center text-white hover:bg-amber-600 active:scale-95 transition-transform duration-100 cursor-ew-resize select-none"
          title="Drag to compare"
        >
          <div className="flex gap-[3px] items-center text-amber-400">
            <span className="text-xs font-black">◀</span>
            <span className="text-xs font-black">▶</span>
          </div>
        </div>
      </div>

      {/* Keyboard instructions on focus/hover */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-zinc-900/90 backdrop-blur-md px-4 py-2 rounded-full border border-white/10 text-[11px] text-zinc-300 pointer-events-none opacity-0 group-hover:opacity-100 transition-opacity duration-300 text-center">
        Drag the honey-brass divider node to sweep styles in real time
      </div>

      {/* Reset button */}
      {sliderPosition !== 50 && (
        <button
          onClick={() => setSliderPosition(50)}
          className="absolute bottom-4 right-4 bg-zinc-900/80 hover:bg-amber-500/20 hover:border-amber-500/50 backdrop-blur-md px-3 py-1.5 rounded-full border border-white/10 flex items-center gap-1.5 z-20 text-[10px] font-bold text-white uppercase tracking-widest transition-all duration-300 cursor-pointer shadow-md"
          title="Reset slider to 50%"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          Reset
        </button>
      )}
    </div>
  );
}
