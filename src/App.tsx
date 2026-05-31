/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect } from "react";
import {
  Sparkles,
  Info,
  Layers,
  ShoppingBag,
  UploadCloud,
  ChevronRight,
  Compass,
  CornerDownRight,
  RefreshCw,
} from "lucide-react";

import { Message, ShoppableItem } from "./types";
import { DESIGN_STYLES, PRESET_ROOMS, livingBefore } from "./data";
import CompareSlider from "./components/CompareSlider";
import StyleCarousel from "./components/StyleCarousel";
import RoomSelector from "./components/RoomSelector";
import DesignChat from "./components/DesignChat";

export default function App() {
  // Setup React local state
  const [selectedRoomId, setSelectedRoomId] = useState<string | null>("living_room");
  const [customImageBase64, setCustomImageBase64] = useState<string | null>(null);
  const [customImageName, setCustomImageName] = useState<string | null>(null);

  const [selectedStyleId, setSelectedStyleId] = useState<string>("scandi");
  const [reimaginedImageUrl, setReimaginedImageUrl] = useState<string>("");

  // Design Analysis details state
  const [analysisPoints, setAnalysisPoints] = useState<string[]>([]);
  const [descriptionText, setDescriptionText] = useState<string>("");
  const [activeShoppableItems, setActiveShoppableItems] = useState<ShoppableItem[]>([]);

  // Page loading & API states
  const [isAnalyzing, setIsAnalyzing] = useState<boolean>(false);
  const [analysisStep, setAnalysisStep] = useState<string>("Initializing modeling canvas...");

  // Chat refinement state
  const [chatMessages, setChatMessages] = useState<Message[]>([]);
  const [isChatSending, setIsChatSending] = useState<boolean>(false);

  // Get current active design style object
  const currentStyleObject = DESIGN_STYLES.find((s) => s.id === selectedStyleId) || DESIGN_STYLES[0];

  // Load preset or custom image whenever room reference or style changes
  useEffect(() => {
    if (customImageBase64) {
      // If it's a custom user uploaded image, trigger the AI reimagine process on the node server
      triggerCustomReimagine(customImageBase64, selectedStyleId);
    } else {
      // If mock preset, load instant pre-compiled assets
      const preset = PRESET_ROOMS.find((r) => r.id === selectedRoomId);
      if (preset && preset.styles[selectedStyleId]) {
        const styleData = preset.styles[selectedStyleId];
        setReimaginedImageUrl(styleData.imageUrl);
        setDescriptionText(styleData.description);
        setAnalysisPoints(styleData.analysis);
        setActiveShoppableItems(styleData.shoppableItems);

        // Instantiate a tailored initial greeting message
        const welcomeText = `Welcome to your ${currentStyleObject.name} styling deck!
Analyzing this living room layout, we can bring functional harmony of form by utilizing key components:
${currentStyleObject.characteristics.slice(0, 3).map((c) => `• ${c}`).join("\n")}

You can scroll below to inspect shoppable item matches, or type custom instructions here to refine this look (e.g., "Keep this layout but make the rug blue" or "Add a brass floor lamp in the corner"). Let me know how you wanted to proceed!`;

        setChatMessages([
          {
            id: `msg_init_${Date.now()}`,
            sender: "assistant",
            text: welcomeText,
            timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
            suggestedPrompts: [
              `Make the rug blue and list similar options`,
              `Add warm spotlight fixtures in the back`,
              `Suggest green plant accent varieties`,
            ],
          },
        ]);
      }
    }
  }, [selectedRoomId, customImageBase64, selectedStyleId]);

  // Handle uploading custom image
  const handleCustomImageUpload = (base64Data: string, fileName: string) => {
    setCustomImageName(fileName);
    setSelectedRoomId(null);
    setCustomImageBase64(base64Data);
  };

  // Trigger server-side Express API Reimagine
  const triggerCustomReimagine = async (base64Data: string, styleId: string) => {
    setIsAnalyzing(true);
    setAnalysisStep("Injecting spatial layout into AI modeling engine...");

    // Stagger loading messages for an ultra-premium studio feel
    const stepIntervals = [
      setTimeout(() => setAnalysisStep("Preserving structural boundaries and architectural sightlines..."), 1200),
      setTimeout(() => setAnalysisStep(`Applying curated ${currentStyleObject.name} palettes and veneers...`), 2600),
      setTimeout(() => setAnalysisStep("Cross-referencing global shoppable decor databases..."), 4200),
    ];

    try {
      const response = await fetch("/api/reimagine", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          image: base64Data,
          styleId: styleId,
          styleName: currentStyleObject.name,
        }),
      });

      if (!response.ok) {
        throw new Error("Makeover service returned bad status");
      }

      const data = await response.json();

      setReimaginedImageUrl(data.imageUrl);
      setDescriptionText(data.description);
      setAnalysisPoints(data.analysis);
      setActiveShoppableItems(data.shoppableItems);

      // Welcome chat for the new custom makeover
      const customWelcomeText = `Excellent! I have completed analyzing your custom space photo and compiled a "${currentStyleObject.name}" vision deck.

Key decisions implemented:
• Rebalanced the focal orientation to optimize structural daylight sweep.
• Curated styled furniture accents to replace obsolete layouts.

Ask me anything to customize this look further, like adding cobalt accessories, moving pieces, or changing colors!`;

      setChatMessages([
        {
          id: `msg_custom_init_${Date.now()}`,
          sender: "assistant",
          text: customWelcomeText,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
          suggestedPrompts: [
            `Can you list details of recommended items?`,
            `Suggest a bold color for an accent wall`,
            `Add a retro brass lamp and show items`,
          ],
        },
      ]);

    } catch (err: any) {
      console.error("[FrontEnd Error Reimagine]:", err);
    } finally {
      stepIntervals.forEach(clearTimeout);
      setIsAnalyzing(false);
    }
  };

  // Handle chat messages
  const handleSendMessage = async (text: string) => {
    const userMsg: Message = {
      id: `msg_user_${Date.now()}`,
      sender: "user",
      text,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    setChatMessages((prev) => [...prev, userMsg]);
    setIsChatSending(true);

    try {
      const activeImage = customImageBase64 || PRESET_ROOMS[0].originalImage;

      const response = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: text,
          history: chatMessages.slice(-8), // send last several messages for context
          currentStyle: currentStyleObject.name,
          image: customImageBase64 ? customImageBase64 : null, // include custom photo if available
        }),
      });

      if (!response.ok) {
        throw new Error("Chat service communication error");
      }

      const data = await response.json();

      const assistantMsg: Message = {
        id: `msg_assistant_${Date.now()}`,
        sender: "assistant",
        text: data.text,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        shoppableItems: data.shoppableItems,
        suggestedPrompts: data.suggestedPrompts,
      };

      setChatMessages((prev) => [...prev, assistantMsg]);

      // If the chat returned new items, merge them elegantly into the main list so the user is always informed!
      if (data.shoppableItems && data.shoppableItems.length > 0) {
        setActiveShoppableItems((prev) => {
          // Filter duplicates
          const existingNames = new Set(prev.map((i) => i.name));
          const fresh = data.shoppableItems.filter((i: any) => !existingNames.has(i.name));
          return [...fresh, ...prev];
        });
      }

    } catch (err: any) {
      console.error("[FrontEnd Chat Error]:", err);
    } finally {
      setIsChatSending(false);
    }
  };

  // Toggle back to presets if they click "Clear Custom Upload"
  const handleClearCustom = () => {
    setCustomImageBase64(null);
    setCustomImageName(null);
    setSelectedRoomId("living_room");
  };

  // Current active original source
  const currentOriginalImage = customImageBase64 || livingBefore;

  return (
    <div className="min-h-screen bg-slate-50 text-zinc-900 font-sans flex flex-col antialiased">
      {/* Top Professional Header Banner */}
      <header className="bg-zinc-950 border-b border-zinc-800 py-5 px-4 md:px-8 shadow-md sticky top-0 z-50">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-amber-500 flex items-center justify-center text-zinc-950 font-black tracking-tighter text-xl">
              <Compass className="w-6 h-6 rotate-12" />
            </div>
            <div>
              <h1 className="text-xl font-black text-white tracking-tight flex items-center gap-2 leading-none uppercase">
                AURA Interior
                <span className="text-amber-400 text-xs font-mono tracking-wider bg-zinc-800 px-2 py-0.5 rounded-full uppercase ml-1 font-semibold">
                  Design Lab
                </span>
              </h1>
              <span className="text-[10px] text-zinc-400 font-mono block mt-1 tracking-wider uppercase">
                Photorealistic AI Room Makeover Studio
              </span>
            </div>
          </div>

          <div className="flex items-center gap-4">
            {customImageName && (
              <button
                onClick={handleClearCustom}
                className="bg-zinc-800 text-zinc-300 hover:text-white text-xs font-bold px-3.5 py-1.5 rounded-full border border-zinc-700 hover:bg-zinc-700 transition-colors flex items-center gap-1.5 cursor-pointer"
              >
                <RefreshCw className="w-3 h-3" />
                Clear Custom Upload
              </button>
            )}
            <div className="flex items-center gap-1.5 text-xs text-zinc-300 font-semibold bg-zinc-900 px-3.5 py-1.5 rounded-full border border-zinc-800">
              <Sparkles className="w-3.5 h-3.5 text-amber-500 animate-pulse" />
              Gemini 2.5 Image Enabled
            </div>
          </div>
        </div>
      </header>

      {/* Main Studio Arena */}
      <main className="flex-1 w-full max-w-7xl mx-auto p-4 md:p-8 flex flex-col gap-8 md:gap-12">
        {/* Step 1 & 2 Inputs Module */}
        <section className="bg-white border border-zinc-200/80 rounded-2xl p-4 md:p-6 shadow-xs flex flex-col gap-6">
          <RoomSelector
            presetRooms={PRESET_ROOMS}
            selectedRoomId={selectedRoomId}
            onSelectPreset={(id) => {
              setSelectedRoomId(id);
              setCustomImageBase64(null);
              setCustomImageName(null);
            }}
            onCustomImageUpload={handleCustomImageUpload}
            customImageName={customImageName}
          />

          <hr className="border-zinc-150" />

          <StyleCarousel
            styles={DESIGN_STYLES}
            selectedStyleId={selectedStyleId}
            onStyleSelect={setSelectedStyleId}
          />
        </section>

        {/* Dynamic Studio Split Comparison Stage */}
        <section className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 items-start" id="studio-comparison-stage">
          {/* Comparison Slider viewport - 7 cols */}
          <div className="lg:col-span-7 flex flex-col gap-3">
            <div className="flex items-center justify-between px-1">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest font-mono">
                Active Visualization Workspace
              </span>
              <span className="text-xs text-amber-600 bg-amber-50/50 px-2 py-0.5 rounded-md border border-amber-200/55 font-semibold font-mono uppercase">
                {currentStyleObject.name} Model active
              </span>
            </div>

            {isAnalyzing ? (
              <div className="relative w-full h-[450px] md:h-[550px] rounded-2xl overflow-hidden bg-zinc-950 flex flex-col items-center justify-center p-8 text-center text-white border border-zinc-200/20 shadow-2xl">
                <div className="absolute inset-0 bg-gradient-to-tr from-zinc-900 to-zinc-950 opacity-90" />
                <div className="relative z-10 flex flex-col items-center gap-5 max-w-sm">
                  {/* Glowing spinner */}
                  <div className="w-14 h-14 rounded-full border-4 border-amber-500/20 border-t-amber-500 animate-spin flex items-center justify-center" />
                  <div className="mt-2">
                    <span className="text-sm font-bold tracking-tight uppercase block text-amber-500">
                      Generating Render Perspectives
                    </span>
                    <p className="text-xs text-zinc-400 mt-2 min-h-[32px] leading-relaxed italic">
                      &ldquo;{analysisStep}&rdquo;
                    </p>
                  </div>
                  <div className="w-full bg-zinc-800/80 rounded-full h-1 my-2 overflow-hidden">
                    <div className="bg-amber-500 h-full animate-progress rounded-full" style={{ width: "65%" }} />
                  </div>
                  <p className="text-[10px] text-zinc-500 mt-1 max-w-[280px]">
                    This custom image-to-image pipeline analyzes space dimensions to maintain correct sight lines.
                  </p>
                </div>
              </div>
            ) : (
              <CompareSlider
                original={currentOriginalImage}
                reimagined={reimaginedImageUrl || currentOriginalImage}
                originalLabel={customImageName ? "Original Upload" : "Before Look"}
                reimaginedLabel={`${currentStyleObject.name} Style`}
              />
            )}
          </div>

          {/* Design Actionable Highlights Checklist - 5 cols */}
          <div className="lg:col-span-5 flex flex-col gap-4">
            <div className="flex items-center gap-2">
              <span className="text-[11px] font-bold text-zinc-400 uppercase tracking-widest font-mono">
                Designer Strategy & Highlights
              </span>
            </div>

            <div className="bg-white border border-zinc-200/80 rounded-2xl p-5 md:p-6 shadow-xs flex flex-col justify-between h-full min-h-[415px]">
              <div>
                <h3 className="text-base font-bold text-zinc-900 tracking-tight leading-snug">
                  {currentStyleObject.name} Transformation Overview
                </h3>
                <p className="text-xs text-zinc-600 mt-2.5 leading-relaxed">
                  {descriptionText || "Your design summary is processing. Read detailed tactical breakdowns on how to rebalance elements below."}
                </p>

                <div className="mt-5.5 pt-5.5 border-t border-zinc-150 flex flex-col gap-4">
                  <span className="text-[10px] font-bold font-mono text-zinc-500 uppercase tracking-wider">
                    Core Design Implementations
                  </span>
                  <div className="flex flex-col gap-3.5">
                    {analysisPoints.map((point, index) => (
                      <div key={index} className="flex gap-3 items-start" id={`highlight-pt-${index}`}>
                        <div className="w-5.5 h-5.5 rounded-full bg-amber-500/10 border border-amber-500/20 text-amber-600 flex items-center justify-center text-[10px] font-bold flex-shrink-0 mt-0.5">
                          {index + 1}
                        </div>
                        <p className="text-xs text-zinc-700 leading-relaxed">
                          {point}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Tips banner footer */}
              <div className="bg-zinc-50 border border-zinc-200/50 p-4 rounded-xl flex gap-3 mt-6">
                <Info className="w-4 h-4 text-amber-500 flex-shrink-0 mt-0.5" />
                <div className="min-w-0">
                  <span className="text-[11px] font-bold text-zinc-800 block">
                    Interactive Compare Mechanism
                  </span>
                  <p className="text-[10px] text-zinc-500 mt-1 leading-relaxed">
                    Swipe the gold center trigger left or right on the preview photo to sweep and check before/after lines.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Refinement Stage Chat & Shopping Shelf */}
        <section className="flex flex-col gap-4" id="refinement-consultation-section">
          <div className="flex flex-col gap-0.5 px-1">
            <h2 className="text-base font-bold text-zinc-900 tracking-tight flex items-center gap-1.5">
              <Sparkles className="w-4.5 h-4.5 text-amber-500 animate-pulse" />
              Dynamic Refinement Studio
            </h2>
            <p className="text-xs text-zinc-500">
              Upholster couches in velvet, swap colors, adjust lighting, and match beautiful shoppable inventory items instantly
            </p>
          </div>

          <DesignChat
            messages={chatMessages}
            onSendMessage={handleSendMessage}
            isSending={isChatSending}
            shoppableItems={activeShoppableItems}
            styleName={currentStyleObject.name}
          />
        </section>
      </main>

      {/* Humble Elegant Footer */}
      <footer className="bg-zinc-950 border-t border-zinc-800/80 py-6 px-4 md:px-8 text-center text-xs text-zinc-500 font-mono mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-4">
          <span>AURA STUDIO &copy; {new Date().getFullYear()}</span>
          <span className="flex items-center gap-1.5 text-[11px] text-zinc-400">
            Powered by Gemini Multi-Modal Models • Server-Side Proxy Security
          </span>
        </div>
      </footer>
    </div>
  );
}
