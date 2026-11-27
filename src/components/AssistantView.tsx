import React, { useEffect, useRef, useState } from "react";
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

interface AssistantViewProps {
  onQuestionAsked: () => void;
}

interface ChatMessage {
  id: string;
  role: "user" | "model";
  text: string;
}

interface SpeechRecognitionInstance {
  lang: string;
  interimResults: boolean;
  maxAlternatives: number;
  start: () => void;
  stop: () => void;
  onresult: ((event: SpeechRecognitionResultEventLike) => void) | null;
  onerror: ((event: { error?: string }) => void) | null;
  onend: (() => void) | null;
}

interface SpeechRecognitionResultEventLike {
  results: {
    [index: number]: {
      [index: number]: {
        transcript: string;
      };
    };
  };
}

export const AssistantView: React.FC<AssistantViewProps> = ({
  onQuestionAsked,
}) => {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "luna-welcome",
      role: "model",
      text: "Hello! I am LUNA, your lunar exploration assistant. Ask me anything by voice or text about how the Moon formed, Apollo and Artemis missions, craters, gravity, or water ice.",
    },
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  // Voice & Speech synthesis states
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeSpokenId, setActiveSpokenId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [ttsSupported, setTtsSupported] = useState(true);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const chatEndRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    if (!win.SpeechRecognition && !win.webkitSpeechRecognition) {
      setSpeechSupported(false);
    }
    if (typeof window === "undefined" || !("speechSynthesis" in window)) {
      setTtsSupported(false);
    }

    return () => {
      if ("speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      if (recognitionRef.current) {
        try {
          recognitionRef.current.stop();
        } catch {
          // Ignore cleanup errors
        }
      }
    };
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isLoading]);

  const stopSpeech = () => {
    if ("speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveSpokenId(null);
  };

  const speakText = (text: string, messageId: string) => {
    if (isMuted || !ttsSupported) return;
    try {
      window.speechSynthesis.cancel();
      const utterance = new SpeechSynthesisUtterance(text);
      utterance.rate = 1.0;
      utterance.pitch = 1.02;

      const voices = window.speechSynthesis.getVoices();
      const preferred =
        voices.find(
          (v) =>
            v.lang.startsWith("en") &&
            (v.name.includes("Natural") ||
              v.name.includes("Google") ||
              v.name.includes("Samantha"))
        ) || voices.find((v) => v.lang.startsWith("en"));
      if (preferred) {
        utterance.voice = preferred;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        setActiveSpokenId(messageId);
      };
      utterance.onend = () => {
        setIsSpeaking(false);
        setActiveSpokenId(null);
      };
      utterance.onerror = () => {
        setIsSpeaking(false);
        setActiveSpokenId(null);
      };

      window.speechSynthesis.speak(utterance);
    } catch {
      setIsSpeaking(false);
      setActiveSpokenId(null);
    }
  };

  const sendQuestion = async (rawQuestion: string) => {
    const trimmed = rawQuestion.trim();
    if (!trimmed || isLoading) return;

    setErrorMsg(null);
    setVoiceFeedback(null);
    stopSpeech();

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const historyPayload = messages
      .filter((m) => m.id !== "luna-welcome")
      .map((m) => ({ role: m.role, text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInputValue("");
    setIsLoading(true);
    onQuestionAsked();

    try {
      const response = await fetch("/api/assistant", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: historyPayload,
        }),
      });

      const data = (await response.json()) as {
        reply?: string;
        error?: string;
      };

      if (!response.ok || !data.reply) {
        throw new Error(
          data.error || "Unable to reach LUNA right now. Please try again."
        );
      }

      const replyMsg: ChatMessage = {
        id: `luna-${Date.now()}`,
        role: "model",
        text: data.reply,
      };
      setMessages((prev) => [...prev, replyMsg]);
      speakText(replyMsg.text, replyMsg.id);
    } catch (err: unknown) {
      const msg =
        err instanceof Error
          ? err.message
          : "Network error while contacting LUNA.";
      setErrorMsg(msg);
    } finally {
      setIsLoading(false);
    }
  };

  const toggleMicrophone = () => {
    if (!speechSupported) {
      setVoiceFeedback(
        "Voice recognition is not supported in this browser. Please type your question below."
      );
      return;
    }

    if (isListening && recognitionRef.current) {
      recognitionRef.current.stop();
      setIsListening(false);
      return;
    }

    stopSpeech();
    setVoiceFeedback(null);

    const win = window as unknown as {
      SpeechRecognition?: new () => SpeechRecognitionInstance;
      webkitSpeechRecognition?: new () => SpeechRecognitionInstance;
    };
    const SpeechRec = win.SpeechRecognition || win.webkitSpeechRecognition;
    if (!SpeechRec) return;

    try {
      const recognition = new SpeechRec();
      recognition.lang = "en-US";
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onresult = (event) => {
        const transcript = event.results?.[0]?.[0]?.transcript?.trim();
        setIsListening(false);
        if (transcript) {
          void sendQuestion(transcript);
        } else {
          setVoiceFeedback("No speech was detected. Please try speaking again.");
        }
      };

      recognition.onerror = (event) => {
        setIsListening(false);
        if (event.error === "not-allowed" || event.error === "service-not-allowed") {
          setVoiceFeedback(
            "Microphone access was blocked or unavailable. Please allow microphone permission or type your question."
          );
        } else if (event.error === "no-speech") {
          setVoiceFeedback("No speech detected. Try speaking closer to the microphone.");
        } else {
          setVoiceFeedback(
            "Voice capture was interrupted. You can retry the microphone or type below."
          );
        }
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognitionRef.current = recognition;
      recognition.start();
      setIsListening(true);
    } catch {
      setIsListening(false);
      setVoiceFeedback(
        "Unable to access microphone on this device. Please type your question below."
      );
    }
  };

  const lastLunaMessage = [...messages]
    .reverse()
    .find((m) => m.role === "model");

  const handleToggleMute = () => {
    const nextMuted = !isMuted;
    setIsMuted(nextMuted);
    if (nextMuted) {
      stopSpeech();
    }
  };

  return (
    <section className="relative z-10 max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-12 pb-24">
      <div className="space-y-3 mb-8 max-w-3xl">
        <div className="text-xs font-mono-tabular uppercase tracking-widest text-sky-400">
          AI Lunar Voice &amp; Text Guide
        </div>
        <h1 className="font-display text-3xl sm:text-4xl font-bold text-white [text-wrap:balance]">
          LUNA — Your Lunar Exploration Assistant
        </h1>
        <p className="text-sm sm:text-base text-slate-300 leading-relaxed">
          Speak naturally using your microphone or type any question about the Moon.
          LUNA delivers accurate, fact-based spoken and written explanations in sync.
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Left Sidebar: Voice Controls & Suggested Questions */}
        <aside className="lg:col-span-4 space-y-6">
          {/* Audio & Voice Controls */}
          <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-5 space-y-4">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-base font-semibold text-white">
                Voice &amp; Audio Controls
              </h2>
              <span className="text-xs font-mono-tabular text-slate-400">
                {isListening
                  ? "Recording"
                  : isSpeaking
                    ? "Speaking"
                    : isMuted
                      ? "Muted"
                      : "Ready"}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-2.5">
              <button
                type="button"
                onClick={handleToggleMute}
                className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 transition-colors cursor-pointer whitespace-nowrap"
              >
                {isMuted ? (
                  <>
                    <VolumeX className="w-4 h-4 text-slate-400" />
                    Unmute Speech
                  </>
                ) : (
                  <>
                    <Volume2 className="w-4 h-4 text-sky-400" />
                    Mute Speech
                  </>
                )}
              </button>

              <button
                type="button"
                disabled={!lastLunaMessage || isMuted || !ttsSupported}
                onClick={() => {
                  if (lastLunaMessage) {
                    speakText(lastLunaMessage.text, lastLunaMessage.id);
                  }
                }}
                className="inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                <RotateCcw className="w-4 h-4 text-sky-400" />
                Repeat Last
              </button>

              <button
                type="button"
                disabled={!isSpeaking}
                onClick={stopSpeech}
                className="col-span-2 inline-flex items-center justify-center gap-2 px-3 py-2.5 text-xs font-medium rounded-lg border border-slate-700 text-slate-200 hover:bg-slate-800 disabled:opacity-45 disabled:cursor-not-allowed transition-colors cursor-pointer whitespace-nowrap"
              >
                <Square className="w-3.5 h-3.5 text-rose-400" />
                Stop Ongoing Speech
              </button>
            </div>

            {!ttsSupported && (
              <p className="text-xs text-amber-300 leading-relaxed">
                Text-to-speech playback is not supported in this browser; written
                transcripts remain fully available.
              </p>
            )}
          </div>

          {/* Suggested Questions */}
          <div className="border border-slate-800 bg-[#0b101d]/90 rounded-xl p-5 space-y-3">
            <h2 className="font-display text-base font-semibold text-white">
              Suggested Questions
            </h2>
            <div className="flex flex-col gap-2">
              {SUGGESTED_ASSISTANT_QUESTIONS.map((q) => (
                <button
                  key={q}
                  type="button"
                  disabled={isLoading}
                  onClick={() => void sendQuestion(q)}
                  className="w-full text-left px-3.5 py-2.5 text-xs sm:text-sm rounded-lg border border-slate-800 bg-slate-950/60 text-slate-200 hover:border-sky-500/50 hover:text-white transition-colors cursor-pointer disabled:opacity-50"
                >
                  {q}
                </button>
              ))}
            </div>
          </div>
        </aside>

        {/* Right Main Conversation Stage */}
        <div className="lg:col-span-8 border border-slate-800 bg-[#0b101d]/90 rounded-xl flex flex-col h-[600px]">
          {/* Transcript Header */}
          <div className="px-5 py-3.5 border-b border-slate-800/80 flex items-center justify-between gap-4">
            <div className="flex items-center gap-2.5">
              <span className="font-display text-sm font-semibold text-white">
                LUNA Dialogue &amp; Spoken Transcript
              </span>
              {isSpeaking && (
                <span className="text-xs font-mono-tabular text-sky-400">
                  Audio Playing
                </span>
              )}
            </div>
            <button
              type="button"
              onClick={() => {
                stopSpeech();
                setMessages([messages[0]]);
                setErrorMsg(null);
              }}
              className="text-xs text-slate-400 hover:text-slate-200 transition-colors cursor-pointer"
            >
              Clear Chat
            </button>
          </div>

          {/* Conversation History */}
          <div
            className="flex-1 overflow-y-auto p-5 space-y-4"
            aria-live="polite"
          >
            {messages.map((msg) => {
              const isUser = msg.role === "user";
              const isCurrentlySpoken = activeSpokenId === msg.id;

              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isUser ? "items-end" : "items-start"}`}
                >
                  <span className="text-[11px] font-mono-tabular text-slate-400 mb-1">
                    {isUser ? "Explorer (You)" : "LUNA"}
                    {isCurrentlySpoken ? " · Speaking Now" : ""}
                  </span>
                  <div
                    className={`max-w-[85%] rounded-xl px-4 py-3 text-sm sm:text-base leading-relaxed ${
                      isUser
                        ? "bg-sky-500 text-slate-950 font-medium"
                        : isCurrentlySpoken
                          ? "bg-slate-900 border border-sky-400/60 text-slate-100"
                          : "bg-slate-950/90 border border-slate-800 text-slate-200"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              );
            })}

            {isLoading && (
              <div className="flex flex-col items-start">
                <span className="text-[11px] font-mono-tabular text-slate-400 mb-1">
                  LUNA
                </span>
                <div className="bg-slate-950/90 border border-slate-800 rounded-xl px-4 py-3 text-sm text-slate-400">
                  Consulting lunar archive...
                </div>
              </div>
            )}

            <div ref={chatEndRef} />
          </div>

          {/* Voice / Error Banners */}
          {(voiceFeedback || errorMsg || isListening) && (
            <div className="px-5 py-2.5 border-t border-slate-800/80 bg-slate-950/90 text-xs">
              {isListening && (
                <div className="flex items-center gap-2 text-sky-300 font-medium">
                  <span className="w-2 h-2 rounded-full bg-rose-500" />
                  Listening via microphone — speak your lunar question, or click Stop Mic.
                </div>
              )}
              {voiceFeedback && !isListening && (
                <div className="text-amber-300">{voiceFeedback}</div>
              )}
              {errorMsg && <div className="text-rose-300">{errorMsg}</div>}
            </div>
          )}

          {/* Input Bar */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              void sendQuestion(inputValue);
            }}
            className="p-4 border-t border-slate-800 bg-slate-950/80 flex items-center gap-2.5 rounded-b-xl"
          >
            <button
              type="button"
              onClick={toggleMicrophone}
              aria-label={isListening ? "Stop microphone" : "Ask by voice"}
              className={`p-3 rounded-lg border transition-colors cursor-pointer shrink-0 min-w-[44px] min-h-[44px] flex items-center justify-center ${
                isListening
                  ? "bg-rose-600 border-rose-500 text-white"
                  : "border-slate-700 bg-slate-900 text-slate-200 hover:border-sky-400 hover:text-sky-300"
              }`}
            >
              {isListening ? (
                <MicOff className="w-4 h-4" />
              ) : (
                <Mic className="w-4 h-4" />
              )}
            </button>

            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              placeholder="Ask LUNA a question about the Moon..."
              aria-label="Type your question for LUNA"
              className="flex-1 bg-slate-900 border border-slate-800 focus:border-sky-400 focus:outline-none rounded-lg px-4 py-2.5 text-sm text-white placeholder:text-slate-500"
            />

            <button
              type="submit"
              disabled={!inputValue.trim() || isLoading}
              aria-label="Send question"
              className="inline-flex items-center gap-2 px-4 py-2.5 bg-sky-500 hover:bg-sky-400 disabled:opacity-45 disabled:cursor-not-allowed text-slate-950 font-semibold text-sm rounded-lg transition-colors cursor-pointer shrink-0 min-h-[44px]"
            >
              <Send className="w-4 h-4" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};
