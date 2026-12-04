import { useCallback, useEffect, useRef, useState } from "react";

export interface LunaChatMessage {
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

const INITIAL_WELCOME_MESSAGE: LunaChatMessage = {
  id: "luna-welcome",
  role: "model",
  text: "Hello! I am LUNA, your personal lunar guide. Tap the microphone or type below to explore how the Moon formed, Apollo and Artemis missions, craters, gravity, or polar water ice.",
};

export function useLunaAssistant(onQuestionAsked: () => void) {
  const [messages, setMessages] = useState<LunaChatMessage[]>([
    INITIAL_WELCOME_MESSAGE,
  ]);
  const [inputValue, setInputValue] = useState("");
  const [isLoading, setIsLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  const [isMuted, setIsMuted] = useState(false);
  const [speechRate, setSpeechRate] = useState<number>(1.0);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [activeSpokenId, setActiveSpokenId] = useState<string | null>(null);
  const [isListening, setIsListening] = useState(false);
  const [voiceFeedback, setVoiceFeedback] = useState<string | null>(null);
  const [speechSupported, setSpeechSupported] = useState(true);
  const [ttsSupported, setTtsSupported] = useState(true);

  const recognitionRef = useRef<SpeechRecognitionInstance | null>(null);
  const isMutedRef = useRef(isMuted);
  isMutedRef.current = isMuted;
  const speechRateRef = useRef(speechRate);
  speechRateRef.current = speechRate;
  const messagesRef = useRef(messages);
  messagesRef.current = messages;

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
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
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

  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setActiveSpokenId(null);
  }, []);

  const speakText = useCallback(
    (text: string, messageId: string, rateOverride?: number) => {
      if (isMutedRef.current || !ttsSupported) return;
      try {
        window.speechSynthesis.cancel();
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = rateOverride ?? speechRateRef.current;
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
    },
    [ttsSupported]
  );

  const sendQuestion = useCallback(
    async (rawQuestion: string) => {
      const trimmed = rawQuestion.trim();
      if (!trimmed || isLoading) return;

      setErrorMsg(null);
      setVoiceFeedback(null);
      stopSpeech();

      const userMsg: LunaChatMessage = {
        id: `user-${Date.now()}`,
        role: "user",
        text: trimmed,
      };

      const historyPayload = messagesRef.current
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

        const replyMsg: LunaChatMessage = {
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
    },
    [isLoading, onQuestionAsked, speakText, stopSpeech]
  );

  const toggleMicrophone = useCallback(() => {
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
        if (
          event.error === "not-allowed" ||
          event.error === "service-not-allowed"
        ) {
          setVoiceFeedback(
            "Microphone access was blocked or unavailable. Please allow microphone permission or type your question."
          );
        } else if (event.error === "no-speech") {
          setVoiceFeedback(
            "No speech detected. Try speaking closer to the microphone."
          );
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
  }, [isListening, sendQuestion, speechSupported, stopSpeech]);

  const handleToggleMute = useCallback(() => {
    setIsMuted((prev) => {
      const nextMuted = !prev;
      if (nextMuted) {
        stopSpeech();
      }
      return nextMuted;
    });
  }, [stopSpeech]);

  const clearMessages = useCallback(() => {
    stopSpeech();
    setMessages([INITIAL_WELCOME_MESSAGE]);
    setErrorMsg(null);
    setVoiceFeedback(null);
  }, [stopSpeech]);

  const lastLunaMessage = [...messages]
    .reverse()
    .find((m) => m.role === "model");

  return {
    messages,
    inputValue,
    setInputValue,
    isLoading,
    errorMsg,
    isMuted,
    speechRate,
    setSpeechRate,
    isSpeaking,
    activeSpokenId,
    isListening,
    voiceFeedback,
    speechSupported,
    ttsSupported,
    lastLunaMessage,
    sendQuestion,
    toggleMicrophone,
    stopSpeech,
    speakText,
    handleToggleMute,
    clearMessages,
  };
}

export type LunaAssistantController = ReturnType<typeof useLunaAssistant>;
