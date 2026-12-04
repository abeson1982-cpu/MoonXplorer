import React, { useEffect, useRef } from "react";
import {
  Mic,
  MicOff,
  RotateCcw,
  Send,
  Square,
  Volume2,
  VolumeX,
} from "lucide-react";
import { SUGGESTED_ASSISTANT_QUESTIONS } from "../data/lunarData";
import type { LunaAssistantController } from "../hooks/useLunaAssistant";
import { LunaOrbStage } from "./LunaOrbStage";

interface AssistantViewProps {
  luna: LunaAssistantController;
}

export const AssistantView: React.FC<AssistantViewProps> = ({ luna }) => {
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [luna.messages, luna.isLoading]);

  return (
    <div className="relative z-10">
      {/* Dark Planetarium Acoustic Studio Header */}
      <section className="planetarium-night border-b border-sky-200/15 py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            <div className="lg:col-span-6 space-y-4">
              <div className="text-xs font-mono-tabular uppercase tracking-widest text-cyan-300">
                Personal AI Lunar Companion · Voice &amp; Text
              </div>
              <h1 className="font-display text-3xl sm:text-5xl font-bold lunar-text-gradient [text-wrap:balance]">
                Meet LUNA, Your Observatory Guide
              </h1>
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-xl">
                Converse naturally by microphone or keyboard. LUNA explains lunar
                origins, Apollo landings, craters, eclipses, and polar water ice with
                synchronized spoken narration and crystal-clear transcripts.
              </p>

              {/* Voice Playback Controls Bar */}
              <div className="pt-2 flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={luna.handleToggleMute}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-xl border border-sky-200/20 bg-white/[0.06] text-slate-100 hover:bg-sky-400/20 transition-colors cursor-pointer whitespace-nowrap"
                >
                  {luna.isMuted ? (
                    <>
                      <VolumeX className="w-4 h-4 text-slate-400" />
                      Unmute Speech
                    </>
                  ) : (
                    <>
                      <Volume2 className="w-4 h-4 text-sky-300" />
                      Voice Active
                    </>
                  )}
                </button>

                <button
                  type="button"
                  disabled={
                    !luna.lastLunaMessage || luna.isMuted || !luna.ttsSupported
                  }
                  onClick={() => {
                    if (luna.lastLunaMessage) {
                      luna.speakText(
                        luna.lastLunaMessage.text,
                        luna.lastLunaMessage.id
                      );
                    }
                  }}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-xl border border-sky-200/20 bg-white/[0.06] text-slate-100 hover:bg-sky-400/20 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <RotateCcw className="w-4 h-4 text-sky-300" />
                  Repeat Last
                </button>

                <button
                  type="button"
                  disabled={!luna.isSpeaking}
                  onClick={luna.stopSpeech}
                  className="inline-flex items-center gap-2 px-3.5 py-2 text-xs font-medium rounded-xl border border-rose-300/30 bg-rose-950/35 text-rose-100 hover:bg-rose-900/50 disabled:opacity-40 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
                >
                  <Square className="w-3.5 h-3.5 text-rose-300" />
                  Stop Speech
                </button>

                <div className="flex items-center gap-1 pl-2 border-l border-sky-200/15 text-xs">
                  <span className="text-slate-400 mr-1">Speed</span>
                  {[0.9, 1.0, 1.15].map((rate) => (
                    <button
                      key={rate}
                      type="button"
                      onClick={() => luna.setSpeechRate(rate)}
                      className={`px-2 py-1 rounded-md font-mono-tabular cursor-pointer transition-colors ${
                        luna.speechRate === rate
                          ? "bg-sky-300 text-slate-950 font-bold"
                          : "text-slate-300 hover:text-white"
                      }`}
                    >
                      {rate}x
                    </button>
                  ))}
                </div>
              </div>

              {!luna.ttsSupported && (
                <p className="text-xs text-amber-300 leading-relaxed">
                  Text-to-speech playback is not supported in this browser; written
                  transcripts remain fully available.
                </p>
              )}
            </div>

            {/* Central Luminous Lunar Orb + Live Waveform */}
            <div className="lg:col-span-6 flex justify-center">
              <div className="lunar-panel-elevated rounded-3xl px-8 py-8 w-full max-w-md flex flex-col items-center">
                <LunaOrbStage
                  isListening={luna.isListening}
                  isLoading={luna.isLoading}
                  isSpeaking={luna.isSpeaking}
                  isMuted={luna.isMuted}
                  onToggleMicrophone={luna.toggleMicrophone}
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Light Pearl-Moonlight Dialogue & Suggested Questions Workspace */}
      <section className="lunar-daylight py-10 sm:py-14">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-7 items-start">
            {/* Suggested Questions Rail */}
            <aside className="lg:col-span-4 museum-plate-ice rounded-3xl p-6 space-y-4">
              <div className="space-y-1">
                <div className="text-xs font-mono-tabular uppercase tracking-wider text-sky-700 font-semibold">
                  Conversation Starters
                </div>
                <h2 className="font-display text-xl font-bold text-slate-900">
                  Suggested Questions
                </h2>
                <p className="text-xs text-slate-600">
                  Select any prompt to hear LUNA respond aloud and read along.
                </p>
              </div>
              <div className="flex flex-col gap-2">
                {SUGGESTED_ASSISTANT_QUESTIONS.map((q) => (
                  <button
                    key={q}
                    type="button"
                    disabled={luna.isLoading}
                    onClick={() => void luna.sendQuestion(q)}
                    className="w-full text-left px-4 py-3 text-xs sm:text-sm font-medium rounded-xl border border-slate-200 bg-white/85 text-slate-800 hover:border-sky-600 hover:bg-sky-50 hover:text-slate-950 transition-colors cursor-pointer disabled:opacity-50"
                  >
                    {q}
                  </button>
                ))}
              </div>
            </aside>

            {/* High-Contrast Light Transcript Stage */}
            <div className="lg:col-span-8 museum-plate-light rounded-3xl flex flex-col h-[580px] overflow-hidden">
              <div className="px-6 py-4 border-b border-slate-200 flex items-center justify-between gap-4 bg-white/80">
                <div className="flex items-center gap-3">
                  <span className="font-display text-base font-bold text-slate-900">
                    LUNA Dialogue &amp; Spoken Transcript
                  </span>
                  {luna.isSpeaking && (
                    <span className="text-xs font-mono-tabular text-sky-700 font-semibold">
                      Speaking Aloud
                    </span>
                  )}
                </div>
                <button
                  type="button"
                  onClick={luna.clearMessages}
                  className="text-xs font-medium text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
                >
                  Clear Chat
                </button>
              </div>

              <div
                className="flex-1 overflow-y-auto p-6 space-y-4 bg-gradient-to-b from-slate-50/60 to-white/70"
                aria-live="polite"
              >
                {luna.messages.map((msg) => {
                  const isUser = msg.role === "user";
                  const isCurrentlySpoken = luna.activeSpokenId === msg.id;

                  return (
                    <div
                      key={msg.id}
                      className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                    >
                      <span className="text-[11px] font-mono-tabular text-slate-500 mb-1">
                        {isUser ? "Explorer (You)" : "LUNA"}
                        {isCurrentlySpoken ? " · Speaking Now" : ""}
                      </span>
                      <div
                        className={`max-w-[85%] rounded-2xl px-5 py-3.5 text-sm sm:text-base leading-relaxed ${
                          isUser
                            ? "bg-slate-900 text-white font-medium shadow-sm"
                            : isCurrentlySpoken
                              ? "bg-sky-50 border-2 border-sky-500 text-slate-900 shadow-[0_8px_24px_rgba(14,165,233,0.16)]"
                              : "bg-white border border-slate-200 text-slate-800 shadow-sm"
                        }`}
                      >
                        {msg.text}
                      </div>
                    </div>
                  );
                })}

                {luna.isLoading && (
                  <div className="flex flex-col items-start">
                    <span className="text-[11px] font-mono-tabular text-slate-500 mb-1">
                      LUNA
                    </span>
                    <div className="bg-sky-50 border border-sky-200 rounded-2xl px-5 py-3.5 text-sm text-sky-900">
                      Consulting MoonXplorer planetary archive...
                    </div>
                  </div>
                )}

                <div ref={chatEndRef} />
              </div>

              {(luna.voiceFeedback || luna.errorMsg || luna.isListening) && (
                <div className="px-6 py-2.5 border-t border-slate-200 bg-slate-50 text-xs">
                  {luna.isListening && (
                    <div className="text-rose-700 font-semibold">
                      Listening via microphone — speak your lunar question, or tap Stop.
                    </div>
                  )}
                  {luna.voiceFeedback && !luna.isListening && (
                    <div className="text-amber-700 font-medium">
                      {luna.voiceFeedback}
                    </div>
                  )}
                  {luna.errorMsg && (
                    <div className="text-rose-700 font-medium">{luna.errorMsg}</div>
                  )}
                </div>
              )}

              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  void luna.sendQuestion(luna.inputValue);
                }}
                className="p-4 border-t border-slate-200 bg-white flex items-center gap-2.5"
              >
                <button
                  type="button"
                  onClick={luna.toggleMicrophone}
                  aria-label={
                    luna.isListening ? "Stop microphone" : "Ask by voice"
                  }
                  className={`p-3 rounded-xl border transition-colors cursor-pointer shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center ${
                    luna.isListening
                      ? "bg-rose-600 border-rose-600 text-white"
                      : "border-slate-300 bg-slate-100 text-slate-800 hover:border-sky-600 hover:text-sky-700"
                  }`}
                >
                  {luna.isListening ? (
                    <MicOff className="w-4 h-4" />
                  ) : (
                    <Mic className="w-4 h-4" />
                  )}
                </button>

                <input
                  type="text"
                  value={luna.inputValue}
                  onChange={(e) => luna.setInputValue(e.target.value)}
                  placeholder="Ask LUNA a question about the Moon..."
                  aria-label="Type your question for LUNA"
                  className="flex-1 bg-slate-50 border border-slate-300 focus:border-sky-600 focus:bg-white focus:outline-none rounded-xl px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400"
                />

                <button
                  type="submit"
                  disabled={!luna.inputValue.trim() || luna.isLoading}
                  aria-label="Send question"
                  className="inline-flex items-center gap-2 px-5 py-2.5 bg-slate-900 hover:bg-sky-700 disabled:opacity-45 disabled:cursor-not-allowed text-white font-semibold text-sm rounded-xl transition-colors cursor-pointer shrink-0 min-h-[44px]"
                >
                  <Send className="w-4 h-4" />
                  <span className="hidden sm:inline">Send</span>
                </button>
              </form>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
