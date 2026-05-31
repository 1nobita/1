/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef } from "react";
import { Upload, Image as ImageIcon, CheckCircle } from "lucide-react";
import { PresetRoom } from "../types";

interface RoomSelectorProps {
  presetRooms: PresetRoom[];
  selectedRoomId: string | null;
  onSelectPreset: (roomId: string) => void;
  onCustomImageUpload: (base64Data: string, fileName: string) => void;
  customImageName: string | null;
}

export default function RoomSelector({
  presetRooms,
  selectedRoomId,
  onSelectPreset,
  onCustomImageUpload,
  customImageName,
}: RoomSelectorProps) {
  const [isDragActive, setIsDragActive] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const processFile = (file: File) => {
    if (!file.type.startsWith("image/")) {
      alert("Invalid format. Please supply a JPG, PNG or WEBP image.");
      return;
    }

    const reader = new FileReader();
    reader.onload = () => {
      if (typeof reader.result === "string") {
        onCustomImageUpload(reader.result, file.name);
      }
    };
    reader.readAsDataURL(file);
  };

  const handleDrag = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    if (e.type === "dragenter" || e.type === "dragover") {
      setIsDragActive(true);
    } else if (e.type === "dragleave") {
      setIsDragActive(false);
    }
  };

  const handleDrop = (e: React.DragEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setIsDragActive(false);

    if (e.dataTransfer.files && e.dataTransfer.files[0]) {
      processFile(e.dataTransfer.files[0]);
    }
  };

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    if (e.target.files && e.target.files[0]) {
      processFile(e.target.files[0]);
    }
  };

  const triggerUploadClick = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className="w-full flex flex-col gap-5" id="room-selector-panel">
      {/* Selector Heading with clear instructional hierarchy */}
      <div className="flex flex-col gap-0.5" id="room-select-heading">
        <h2 className="text-lg font-bold text-zinc-900 tracking-tight">
          Step 1: Feed Your Space Source
        </h2>
        <p className="text-xs text-zinc-500">
          Upload a high-fidelity room capture, or practice immediately with our styled presets
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-5" id="selector-main-grid">
        {/* Presets Column */}
        <div className="lg:col-span-5 flex flex-col gap-3">
          <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
            Demo Sample Rooms
          </span>
          <div className="flex flex-col gap-2.5">
            {presetRooms.map((room) => {
              const isSelected = selectedRoomId === room.id && !customImageName;
              return (
                <button
                  key={room.id}
                  onClick={() => onSelectPreset(room.id)}
                  className={`w-full flex items-center gap-4 p-3.5 rounded-xl border text-left transition-all duration-300 relative group cursor-pointer ${
                    isSelected
                      ? "bg-amber-500/10 border-amber-500/50 shadow-md"
                      : "bg-white border-zinc-200/80 hover:border-zinc-300 hover:bg-zinc-50/60"
                  }`}
                  id={`preset-room-node-${room.id}`}
                >
                  <div className="w-16 h-16 rounded-lg overflow-hidden flex-shrink-0 relative border border-black/5">
                    <img
                      src={room.originalImage}
                      alt={room.name}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-1.5">
                      <span className="text-sm font-semibold text-zinc-900 truncate">
                        {room.name}
                      </span>
                      {isSelected && (
                        <CheckCircle className="w-4 h-4 text-amber-500 flex-shrink-0" />
                      )}
                    </div>
                    <p className="text-xs text-zinc-500 line-clamp-2 mt-1 leading-relaxed">
                      {room.description}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* Divider with labels */}
        <div className="hidden lg:flex lg:col-span-1 items-center justify-center relative">
          <div className="w-px h-full bg-zinc-200/80 absolute" />
          <span className="bg-white px-2 py-3 text-[10px] font-mono font-bold text-zinc-400 absolute rotate-0 z-10">
            OR
          </span>
        </div>

        {/* Custom Upload Column */}
        <div className="lg:col-span-6 flex flex-col gap-3">
          <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-wider font-mono">
            Own Space Photo Upload
          </span>

          <div
            onDragEnter={handleDrag}
            onDragOver={handleDrag}
            onDragLeave={handleDrag}
            onDrop={handleDrop}
            onClick={triggerUploadClick}
            className={`flex-1 min-h-[140px] flex flex-col items-center justify-center border-2 border-dashed rounded-xl px-6 py-5 text-center cursor-pointer transition-all duration-300 ${
              isDragActive
                ? "border-amber-500 bg-amber-500/5 shadow-inner"
                : customImageName
                ? "border-emerald-500 bg-emerald-500/5 shadow-sm"
                : "border-zinc-300 hover:border-amber-500 hover:bg-zinc-50"
            }`}
            id="drag-and-drop-hotspot"
          >
            <input
              type="file"
              ref={fileInputRef}
              onChange={handleFileChange}
              accept="image/*"
              className="hidden"
            />

            {customImageName ? (
              <div className="flex flex-col items-center gap-2">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center text-emerald-600 animate-bounce">
                  <CheckCircle className="w-5.5 h-5.5" />
                </div>
                <div className="mt-1">
                  <span className="text-xs font-bold text-emerald-800 tracking-tight block">
                    Upload Activated Successfully
                  </span>
                  <span className="text-[11px] text-zinc-500 p-1 bg-white border border-zinc-100 rounded-md block mt-1.5 max-w-[280px] truncate mx-auto font-mono">
                    {customImageName}
                  </span>
                </div>
                <p className="text-[10px] text-zinc-400 mt-2">
                  Click anywhere in the dotted box to replace this file
                </p>
              </div>
            ) : (
              <div className="flex flex-col items-center gap-2">
                <div className="w-11 h-11 rounded-full bg-zinc-100 flex items-center justify-center text-zinc-500">
                  <Upload className="w-5 h-5" />
                </div>
                <div className="mt-1">
                  <span className="text-xs font-semibold text-zinc-800">
                    Drag and Drop your room image
                  </span>
                  <p className="text-[11px] text-zinc-500 mt-1">
                    Supports high-resolution PNG, JPG, or WEBP captures
                  </p>
                </div>
                <button
                  type="button"
                  className="mt-3.5 bg-zinc-900 text-white text-[11px] font-bold px-3.5 py-1.5 rounded-full hover:bg-amber-500 hover:text-zinc-950 transition-colors duration-200"
                >
                  Locate manually
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
