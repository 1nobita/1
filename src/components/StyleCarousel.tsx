/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from "react";
import { DesignStyle } from "../types";
import { Sparkles } from "lucide-react";

interface StyleCarouselProps {
  styles: DesignStyle[];
  selectedStyleId: string;
  onStyleSelect: (styleId: string) => void;
}

export default function StyleCarousel({
  styles,
  selectedStyleId,
  onStyleSelect,
}: StyleCarouselProps) {
  return (
    <div className="w-full flex flex-col gap-4 py-2" id="style-carousel-wrapper">
      <div className="flex justify-between items-center px-1">
        <h3 className="text-sm font-semibold text-zinc-900 tracking-tight flex items-center gap-1.5 uppercase">
          <Sparkles className="w-4 h-4 text-amber-500 animate-pulse" />
          Select Interior Aesthetic
        </h3>
        <span className="text-xs text-zinc-500 font-mono">
          {styles.length} Options available
        </span>
      </div>

      <div className="flex gap-4 overflow-x-auto pb-4 snap-x no-scrollbar mask-gradient-x scroll-smooth">
        {styles.map((style) => {
          const isSelected = style.id === selectedStyleId;
          return (
            <button
              key={style.id}
              onClick={() => onStyleSelect(style.id)}
              className={`flex-none snap-start w-[240px] md:w-[280px] p-5 rounded-2xl border text-left flex flex-col gap-3 justify-between transition-all duration-300 relative overflow-hidden group select-none cursor-pointer ${
                isSelected
                  ? "bg-zinc-900 text-white border-zinc-900 shadow-xl ring-2 ring-amber-500/80 -translate-y-1"
                  : "bg-white text-zinc-800 border-zinc-200/80 hover:border-zinc-400/60 hover:-translate-y-1 shadow-sm hover:shadow"
              }`}
              id={`style-node-${style.id}`}
            >
              {/* Border shine effect for selected */}
              {isSelected && (
                <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-400 to-transparent opacity-20 blur-md rounded-full pointer-events-none" />
              )}

              <div>
                <div className="flex justify-between items-start gap-2">
                  <span
                    className={`text-base font-bold tracking-tight ${
                      isSelected ? "text-white" : "text-zinc-900"
                    }`}
                  >
                    {style.name}
                  </span>
                  {isSelected && (
                    <span className="bg-amber-500/90 text-zinc-950 font-black text-[9px] uppercase px-2 py-0.5 rounded-full tracking-wider">
                      Selected
                    </span>
                  )}
                </div>

                <p
                  className={`text-xs mt-2 line-clamp-2 md:line-clamp-3 leading-relaxed ${
                    isSelected ? "text-zinc-300" : "text-zinc-500"
                  }`}
                >
                  {style.description}
                </p>
              </div>

              <div className="flex flex-col gap-2 mt-2">
                {/* Horizontal Palette swatches */}
                <div className="flex items-center gap-1.5">
                  <span className="text-[10px] font-mono uppercase text-zinc-400">
                    Palette:
                  </span>
                  <div className="flex gap-1">
                    {style.colorPalette.slice(0, 4).map((color, idx) => (
                      <div
                        key={idx}
                        className="w-4 h-4 rounded-full border border-black/5"
                        style={{ backgroundColor: color }}
                        title={color}
                      />
                    ))}
                  </div>
                </div>

                {/* Characteristics summary tag */}
                <div className="flex gap-1 flex-wrap mt-1">
                  {style.characteristics.slice(0, 2).map((char, index) => (
                    <span
                      key={index}
                      className={`text-[9px] px-2 py-0.5 rounded-md font-medium tracking-wide border truncate max-w-full ${
                        isSelected
                          ? "bg-zinc-800/80 border-zinc-700/60 text-amber-400"
                          : "bg-zinc-50 border-zinc-200 text-zinc-600"
                      }`}
                    >
                      {char}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
