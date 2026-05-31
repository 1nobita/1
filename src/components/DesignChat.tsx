/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useRef, useEffect } from "react";
import { Message, ShoppableItem } from "../types";
import {
  Send,
  Sparkles,
  ShoppingBag,
  ExternalLink,
  ChevronRight,
  Info,
  BadgePercent,
  Check,
} from "lucide-react";

interface DesignChatProps {
  messages: Message[];
  onSendMessage: (text: string) => void;
  isSending: boolean;
  shoppableItems: ShoppableItem[];
  styleName: string;
}

export default function DesignChat({
  messages,
  onSendMessage,
  isSending,
  shoppableItems,
  styleName,
}: DesignChatProps) {
  const [inputValue, setInputValue] = useState("");
  const chatBottomRef = useRef<HTMLDivElement>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputValue.trim() || isSending) return;
    onSendMessage(inputValue.trim());
    setInputValue("");
  };

  useEffect(() => {
    chatBottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isSending]);

  return (
    <div
      className="w-full flex flex-col md:grid md:grid-cols-12 gap-6 bg-zinc-50 border border-zinc-200/80 rounded-2xl p-4 md:p-6 shadow-sm"
      id="interior-refinement-dashboard"
    >
      {/* Shoppable Matches Panel on Left/Side for screens; folds properly on mobile */}
      <div className="md:col-span-5 flex flex-col gap-4 order-2 md:order-1 border-t md:border-t-0 md:border-r border-zinc-200 pt-5 md:pt-0 md:pr-6">
        <div className="flex items-center justify-between">
          <h3 className="text-xs font-bold font-mono uppercase text-zinc-500 tracking-wider flex items-center gap-1.5ClassName">
            <ShoppingBag className="w-4 h-4 text-amber-500" />
            Shoppable Matched Decor ({shoppableItems.length})
          </h3>
          <span className="text-[10px] text-emerald-600 bg-emerald-100/60 px-2 py-0.5 rounded-full font-semibold font-sans">
            AI-Analyzed
          </span>
        </div>

        {shoppableItems.length === 0 ? (
          <div className="flex-1 flex flex-col items-center justify-center text-center p-6 bg-white border border-dashed border-zinc-200 rounded-xl min-h-[220px]">
            <ShoppingBag className="w-8 h-8 text-zinc-300 stroke-[1.25]" />
            <span className="text-xs font-semibold text-zinc-600 mt-2 block">
              No Shoppable Products Available
            </span>
            <p className="text-[10px] text-zinc-400 mt-1.5 max-w-[200px]">
              Select a design style or upload custom imagery to activate AI shop tracking
            </p>
          </div>
        ) : (
          <div className="flex flex-col gap-3 max-h-[460px] overflow-y-auto pr-1">
            {shoppableItems.map((item) => (
              <div
                key={item.id}
                className="bg-white border border-zinc-200/60 rounded-xl p-3 flex gap-3 shadow-xs hover:shadow-sm hover:border-zinc-300 transition-all duration-300 relative group"
                id={`item-shopping-${item.id}`}
              >
                {/* Image item thumbnail */}
                <div className="w-16 h-16 rounded-lg bg-zinc-100 overflow-hidden relative flex-shrink-0 border border-zinc-100">
                  <img
                    src={item.image}
                    alt={item.name}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-300"
                    referrerPolicy="no-referrer"
                  />
                  {/* Match Match Match Badge */}
                  <span className="absolute bottom-0 right-0 bg-zinc-900/90 backdrop-blur-md text-[9px] text-amber-400 px-1 py-0.5 font-bold font-mono leading-none rounded-tl-md">
                    {item.matchScore}%
                  </span>
                </div>

                {/* Info and Purchase Links */}
                <div className="flex-1 min-w-0 flex flex-col justify-between">
                  <div>
                    <div className="flex justify-between items-start gap-1">
                      <span className="text-xs font-bold text-zinc-900 line-clamp-1">
                        {item.name}
                      </span>
                      <span className="text-xs font-bold text-emerald-600 font-mono">
                        {item.price}
                      </span>
                    </div>
                    <span className="text-[9px] font-mono text-amber-600 font-bold tracking-wide uppercase mt-0.5 block">
                      {item.category}
                    </span>
                    <p className="text-[10px] text-zinc-500 mt-1 line-clamp-2 md:line-clamp-2 leading-relaxed">
                      {item.description}
                    </p>
                  </div>

                  <div className="flex justify-end mt-2">
                    <a
                      href={item.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-[10px] font-bold text-zinc-950 bg-zinc-150 hover:bg-amber-500 hover:text-zinc-950 px-2.5 py-1 rounded-md transition-colors flex items-center justify-center gap-1 border border-zinc-200 cursor-pointer"
                    >
                      Shop Similar
                      <ExternalLink className="w-2.5 h-2.5" />
                    </a>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Conversation Thread on Right/Main Column */}
      <div className="md:col-span-7 flex flex-col h-[520px] bg-white border border-zinc-200/60 rounded-xl overflow-hidden order-1 md:order-2">
        {/* Chat Banner Info */}
        <div className="bg-zinc-900 px-4 py-3 border-b border-zinc-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <div className="w-2.5 h-2.5 rounded-full bg-emerald-500" />
            <div>
              <span className="text-xs font-bold text-white tracking-wide block leading-none">
                AI Interior Strategist
              </span>
              <span className="text-[9px] text-zinc-400 font-mono block mt-1">
                Refining Studio • Styling in {styleName}
              </span>
            </div>
          </div>
          <div className="flex items-center gap-1.5 text-[10px] text-amber-400 font-mono font-black py-0.5 px-2 bg-zinc-800 rounded-md">
            <Sparkles className="w-3 h-3 text-amber-400 animate-pulse" />
            LIVE
          </div>
        </div>

        {/* Dynamic scrollable message logs */}
        <div className="flex-1 overflow-y-auto p-4 flex flex-col gap-4 bg-zinc-50/50">
          {messages.map((msg) => (
            <div
              key={msg.id}
              className={`flex flex-col max-w-[85%] ${
                msg.sender === "user" ? "ml-auto items-end" : "mr-auto items-start"
              }`}
            >
              {/* Sender Tag */}
              <span className="text-[9px] font-mono font-bold text-zinc-400 mb-1 px-1">
                {msg.sender === "user" ? "Client Design Choice" : "Design AI Consultant"}
              </span>

              {/* Message Bubble container */}
              <div
                className={`rounded-2xl p-3.5 text-xs shadow-xs leading-relaxed ${
                  msg.sender === "user"
                    ? "bg-zinc-900 text-white rounded-tr-none"
                    : "bg-white text-zinc-800 border border-zinc-200/80 rounded-tl-none"
                }`}
              >
                <div className="whitespace-pre-wrap">{msg.text}</div>

                {/* If the message recommends specific newly loaded shoppable items inline */}
                {msg.shoppableItems && msg.shoppableItems.length > 0 && (
                  <div className="mt-3 pt-3 border-t border-zinc-100 flex flex-col gap-2">
                    <span className="text-[9px] font-mono font-bold text-amber-600 uppercase block">
                      Recommended Decor Additions:
                    </span>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {msg.shoppableItems.map((refItem) => (
                        <div
                          key={refItem.id}
                          className="bg-zinc-50 border border-zinc-150 p-2 rounded-lg flex items-center gap-2"
                        >
                          <img
                            src={refItem.image}
                            alt={refItem.name}
                            className="w-8 h-8 object-cover rounded-md flex-shrink-0"
                            referrerPolicy="no-referrer"
                          />
                          <div className="min-w-0">
                            <span className="text-[10px] font-bold text-zinc-900 block truncate leading-none">
                              {refItem.name}
                            </span>
                            <span className="text-[9px] text-emerald-600 font-bold block mt-0.5">
                              {refItem.price}
                            </span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Suggested refine prompts rendered below assistant remarks */}
              {msg.suggestedPrompts && msg.suggestedPrompts.length > 0 && (
                <div className="flex gap-1.5 flex-wrap mt-2.5">
                  {msg.suggestedPrompts.map((p, idx) => (
                    <button
                      key={idx}
                      onClick={() => onSendMessage(p)}
                      disabled={isSending}
                      className="bg-white hover:bg-zinc-100 text-zinc-700 text-[10px] font-medium px-2.5 py-1 rounded-full border border-zinc-200/80 flex items-center gap-1 transition-all duration-200 hover:border-zinc-300 disabled:opacity-50 cursor-pointer text-left"
                    >
                      <Sparkles className="w-2.5 h-2.5 text-amber-500 shrink-0" />
                      {p}
                    </button>
                  ))}
                </div>
              )}
            </div>
          ))}

          {/* Assistant Typing Loader */}
          {isSending && (
            <div className="flex flex-col items-start mr-auto max-w-[85%]">
              <span className="text-[9px] font-mono font-bold text-zinc-400 mb-1 px-1">
                Interior Strategist is thinking...
              </span>
              <div className="bg-white text-zinc-800 border border-zinc-200/80 rounded-2xl rounded-tl-none p-4 flex items-center gap-1.5 shadow-xs">
                <div className="w-1.5 h-1.5 rounded-full bg-amber-500 animate-bounce" style={{ animationDelay: "0ms" }} />
                <div className="w-1.5 h-1.5 rounded-full bg-amber-550 animate-bounce" style={{ animationDelay: "150ms" }} />
                <div className="w-1.5 h-1.5 rounded-full bg-amber-600 animate-bounce" style={{ animationDelay: "300ms" }} />
                <span className="text-[10px] font-mono text-zinc-400 ml-1.5">
                  Analyzing style and matching decor catalog...
                </span>
              </div>
            </div>
          )}

          <div ref={chatBottomRef} />
        </div>

        {/* Input Bar form in relative location */}
        <form
          onSubmit={handleSubmit}
          className="bg-zinc-50 p-3 border-t border-zinc-200/80 flex gap-2 items-center"
        >
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            disabled={isSending}
            placeholder={`Refine this ${styleName} look (e.g., "Add blue velvet cushions")...`}
            className="flex-1 bg-white border border-zinc-200 hover:border-zinc-300 focus:border-zinc-800 focus:outline-hidden text-xs px-3.5 py-2.5 rounded-xl transition-colors duration-200 disabled:opacity-60 disabled:bg-zinc-100"
          />
          <button
            type="submit"
            disabled={!inputValue.trim() || isSending}
            className="bg-zinc-900 font-bold hover:bg-amber-500 hover:text-zinc-950 text-white p-2.5 rounded-xl transition-all disabled:opacity-40 disabled:hover:bg-zinc-900 disabled:hover:text-white cursor-pointer"
            title="Refine space design"
          >
            <Send className="w-4 h-4" />
          </button>
        </form>
      </div>
    </div>
  );
}
