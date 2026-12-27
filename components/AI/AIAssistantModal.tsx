"use client";

import React, { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Mic, MicOff, Volume2, VolumeX } from "lucide-react";
import { useAudio } from "@/context/AudioContext";
import {
  askDeepuGrokAI,
  transcribeAudioWithGroq,
  AIResponse,
  ChatTurn,
  GROK_STORAGE_KEY,
  getActiveApiKey,
} from "@/lib/aiKnowledgeEngine";

interface Message {
  id: string;
  sender: "user" | "ai";
  text: string;
  timestamp: string;
  quickSuggestions?: string[];
}

interface AIAssistantModalProps {
  isOpen: boolean;
  onClose: () => void;
  initialQuery?: string;
}

const INITIAL_SUGGESTIONS = [
  "⚡ What is Deepu's tech stack?",
  "🤖 Tell me about the Urbanchat AI project",
  "💼 What is his work experience?",
  "🏥 Explain the Flex ERM project",
  "💻 Show Deepu's GitHub repos",
  "🎓 What is his education & GPA?",
  "📬 How do I contact or hire Deepu?",
];

export const AIAssistantModal: React.FC<AIAssistantModalProps> = ({
  isOpen,
  onClose,
  initialQuery = "",
}) => {
  const { playClick, playHover, playLaser, playSuccess } = useAudio();
  const [messages, setMessages] = useState<Message[]>([
    {
      id: "welcome",
      sender: "ai",
      text: "⚡ **NEURAL AI ASSISTANT ONLINE**\n\nGreetings! I am Deepu Paswan's interactive AI assistant. You can ask me anything about Deepu's **.NET Core & MERN stack experience**, **AI projects**, **education**, **technical skills**, or **contact info**.",
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
      quickSuggestions: INITIAL_SUGGESTIONS,
    },
  ]);
  const [inputQuery, setInputQuery] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const [showKeyConfig, setShowKeyConfig] = useState(false);
  const [apiKeyInput, setApiKeyInput] = useState("");
  const [hasApiKey, setHasApiKey] = useState(false);
  const [activeProvider, setActiveProvider] = useState<"grok" | "groq" | "local">("local");
  const [serverWhisperAvailable, setServerWhisperAvailable] = useState(false);
  const [isListening, setIsListening] = useState(false);
  const [isTranscribing, setIsTranscribing] = useState(false);
  const [speakingMsgId, setSpeakingMsgId] = useState<string | null>(null);
  const [autoSpeak, setAutoSpeak] = useState(true);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<{ stop: () => void; start: () => void } | null>(null);
  const mediaRecorderRef = useRef<MediaRecorder | null>(null);
  const mediaStreamRef = useRef<MediaStream | null>(null);
  const audioChunksRef = useRef<Blob[]>([]);
  const isListeningRef = useRef(false);
  const baseInputBeforeSpeechRef = useRef<string>("");

  const stopSpeaking = () => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setSpeakingMsgId(null);
  };

  const cleanTextForSpeech = (text: string) =>
    text
      .replace(/!\[[^\]]*\]\([^)]+\)/g, "") // remove markdown images
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // keep link label only
      .replace(/[*_`#•>]/g, " ")
      .replace(/\s+/g, " ")
      .trim();

  const speakMessage = (msgId: string, rawText: string) => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    if (speakingMsgId === msgId) {
      stopSpeaking();
      return;
    }
    stopSpeaking();
    const clean = cleanTextForSpeech(rawText);
    if (!clean) return;
    const utterance = new SpeechSynthesisUtterance(clean);
    const hasDevanagari = /[\u0900-\u097F]/.test(clean);
    const targetLang = hasDevanagari ? "hi-IN" : "en-IN";
    utterance.lang = targetLang;
    utterance.rate = 1.0;
    utterance.pitch = 1.0;
    const voices = window.speechSynthesis.getVoices();
    const matchingVoice = voices.find((v) =>
      v.lang.toLowerCase().startsWith(targetLang.split("-")[0].toLowerCase())
    );
    if (matchingVoice) {
      utterance.voice = matchingVoice;
    }
    utterance.onend = () => setSpeakingMsgId(null);
    utterance.onerror = () => setSpeakingMsgId(null);
    setSpeakingMsgId(msgId);
    window.speechSynthesis.speak(utterance);
  };

  const stopListening = () => {
    isListeningRef.current = false;
    if (mediaRecorderRef.current && mediaRecorderRef.current.state !== "inactive") {
      try {
        mediaRecorderRef.current.stop();
      } catch {
        // Ignore if already stopped
      }
      setIsListening(false);
      return;
    }
    try {
      recognitionRef.current?.stop();
    } catch {
      // Ignore if already stopped
    }
    setIsListening(false);
    inputRef.current?.focus();
  };

  const toggleVoiceInput = async () => {
    playClick();
    if (isListening) {
      stopListening();
      return;
    }
    if (typeof window === "undefined") return;

    stopSpeaking();
    baseInputBeforeSpeechRef.current = inputQuery.trim();

    // Preferred path: Groq Whisper Large V3 Turbo (browser key OR secure server-side /api/transcribe on Vercel!)
    const activeKey = getActiveApiKey();
    const canUseWhisper =
      (Boolean(activeKey) && activeKey.startsWith("gsk_")) ||
      serverWhisperAvailable;
    if (
      canUseWhisper &&
      typeof navigator !== "undefined" &&
      navigator.mediaDevices?.getUserMedia &&
      typeof MediaRecorder !== "undefined"
    ) {
      try {
        const stream = await navigator.mediaDevices.getUserMedia({ audio: true });
        mediaStreamRef.current = stream;
        audioChunksRef.current = [];

        const preferredMime = MediaRecorder.isTypeSupported("audio/webm;codecs=opus")
          ? "audio/webm;codecs=opus"
          : MediaRecorder.isTypeSupported("audio/webm")
          ? "audio/webm"
          : "";

        const recorder = preferredMime
          ? new MediaRecorder(stream, { mimeType: preferredMime })
          : new MediaRecorder(stream);

        recorder.ondataavailable = (ev) => {
          if (ev.data && ev.data.size > 0) {
            audioChunksRef.current.push(ev.data);
          }
        };

        recorder.onstop = async () => {
          // Always stop microphone tracks
          mediaStreamRef.current?.getTracks().forEach((t) => t.stop());
          mediaStreamRef.current = null;
          mediaRecorderRef.current = null;
          isListeningRef.current = false;
          setIsListening(false);

          const blob = new Blob(audioChunksRef.current, {
            type: recorder.mimeType || "audio/webm",
          });
          audioChunksRef.current = [];

          if (blob.size < 500) return;

          setIsTranscribing(true);
          try {
            // Auto-detect Hindi, English, or Hinglish automatically (no manual language selection needed)
            const transcript = await transcribeAudioWithGroq(blob);
            if (transcript) {
              const combined = [baseInputBeforeSpeechRef.current, transcript]
                .filter(Boolean)
                .join(" ");
              setInputQuery(combined);
            }
          } catch (err) {
            const message =
              err instanceof Error ? err.message : "Could not transcribe audio.";
            setMessages((prev) => [
              ...prev,
              {
                id: Date.now().toString(),
                sender: "ai",
                text: `⚠️ **Voice Transcription Failed**\n\n${message}`,
                timestamp: new Date().toLocaleTimeString([], {
                  hour: "2-digit",
                  minute: "2-digit",
                }),
              },
            ]);
          } finally {
            setIsTranscribing(false);
            inputRef.current?.focus();
          }
        };

        mediaRecorderRef.current = recorder;
        isListeningRef.current = true;
        setIsListening(true);
        recorder.start(250);
        return;
      } catch {
        // Fall through to browser SpeechRecognition if mic denied or unavailable
      }
    }

    const w = window as unknown as {
      SpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: ((e: { results: ArrayLike<{ isFinal?: boolean } & ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
      webkitSpeechRecognition?: new () => {
        lang: string;
        interimResults: boolean;
        continuous: boolean;
        onresult: ((e: { results: ArrayLike<{ isFinal?: boolean } & ArrayLike<{ transcript: string }>> }) => void) | null;
        onerror: (() => void) | null;
        onend: (() => void) | null;
        start: () => void;
        stop: () => void;
      };
    };
    const SpeechRecognitionClass = w.SpeechRecognition || w.webkitSpeechRecognition;
    if (!SpeechRecognitionClass) {
      setMessages((prev) => [
        ...prev,
        {
          id: Date.now().toString(),
          sender: "ai",
          text: "⚠️ Voice input is not supported in this browser. Please use **Chrome** or **Edge**, or type your question below.",
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
      return;
    }

    const recognition = new SpeechRecognitionClass();
    recognition.lang = "hi-IN";
    recognition.interimResults = true;
    recognition.continuous = true;

    recognition.onresult = (event) => {
      let sessionText = "";
      for (let i = 0; i < event.results.length; i++) {
        sessionText += event.results[i][0].transcript + " ";
      }
      const combined = [baseInputBeforeSpeechRef.current, sessionText.trim()]
        .filter(Boolean)
        .join(" ");
      setInputQuery(combined);
    };

    recognition.onerror = () => {
      isListeningRef.current = false;
      setIsListening(false);
    };

    recognition.onend = () => {
      isListeningRef.current = false;
      setIsListening(false);
    };

    recognitionRef.current = recognition;
    isListeningRef.current = true;
    setIsListening(true);
    recognition.start();
  };

  useEffect(() => {
    if (!isOpen) {
      stopSpeaking();
      stopListening();
    }
    return () => {
      stopSpeaking();
      stopListening();
    };
  }, [isOpen]);

  useEffect(() => {
    const existing = getActiveApiKey();
    if (existing) {
      setHasApiKey(true);
      setActiveProvider(existing.startsWith("gsk_") ? "groq" : "grok");
      setServerWhisperAvailable(existing.startsWith("gsk_"));
      return;
    }

    setHasApiKey(false);
    setActiveProvider("local");
    setServerWhisperAvailable(false);

    // On Vercel / localhost, detect whether server-side GROK_API_KEY is configured (never exposes the key!)
    const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";
    if (basePath === "" && isOpen) {
      fetch("/api/ai/status")
        .then((r) => (r.ok ? r.json() : null))
        .then((info) => {
          if (info?.configured) {
            setHasApiKey(true);
            setActiveProvider(info.provider === "groq" ? "groq" : "grok");
            setServerWhisperAvailable(Boolean(info.whisperAvailable));
          }
        })
        .catch(() => {
          // Static host or offline — stay on Local KB
        });
    }
  }, [isOpen]);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      setTimeout(() => {
        inputRef.current?.focus();
        scrollToBottom();
      }, 200);
      if (initialQuery) {
        handleSendMessage(initialQuery);
      }
    }
  }, [isOpen]);

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  // Lock background page scroll while modal is open
  useEffect(() => {
    if (!isOpen) return;
    const prevBodyOverflow = document.body.style.overflow;
    const prevHtmlOverflow = document.documentElement.style.overflow;
    document.body.style.overflow = "hidden";
    document.documentElement.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevBodyOverflow;
      document.documentElement.style.overflow = prevHtmlOverflow;
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, onClose]);

  const handleSaveApiKey = (e: React.FormEvent) => {
    e.preventDefault();
    playClick();
    const trimmed = apiKeyInput.trim();
    if (typeof window !== "undefined") {
      if (trimmed) {
        window.localStorage.setItem(GROK_STORAGE_KEY, trimmed);
        setHasApiKey(true);
        setActiveProvider(trimmed.startsWith("gsk_") ? "groq" : "grok");
        setServerWhisperAvailable(trimmed.startsWith("gsk_"));
        playSuccess();
      } else {
        window.localStorage.removeItem(GROK_STORAGE_KEY);
        const envKey = getActiveApiKey("");
        if (envKey) {
          setHasApiKey(true);
          setActiveProvider(envKey.startsWith("gsk_") ? "groq" : "grok");
          setServerWhisperAvailable(envKey.startsWith("gsk_"));
        } else {
          setHasApiKey(false);
          setActiveProvider("local");
          setServerWhisperAvailable(false);
          if ((process.env.NEXT_PUBLIC_BASE_PATH || "") === "") {
            fetch("/api/ai/status")
              .then((r) => (r.ok ? r.json() : null))
              .then((info) => {
                if (info?.configured) {
                  setHasApiKey(true);
                  setActiveProvider(info.provider === "groq" ? "groq" : "grok");
                  setServerWhisperAvailable(Boolean(info.whisperAvailable));
                }
              })
              .catch(() => {});
          }
        }
      }
    }
    setApiKeyInput("");
    setShowKeyConfig(false);
  };

  const handleSendMessage = async (textToSend?: string) => {
    const query = (textToSend || inputQuery).trim();
    if (!query || isTyping) return;

    playClick();
    const userMsg: Message = {
      id: Date.now().toString(),
      sender: "user",
      text: query,
      timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    };

    const history: ChatTurn[] = messages
      .filter((m) => m.id !== "welcome")
      .map((m) => ({
        role: m.sender === "user" ? "user" : "assistant",
        content: m.text,
      }));

    setMessages((prev) => [...prev, userMsg]);
    setInputQuery("");
    setIsTyping(true);

    try {
      const response: AIResponse = await askDeepuGrokAI(query, history);
      if (response.source) setActiveProvider(response.source);
      playLaser();

      const aiMsgId = (Date.now() + 1).toString();
      const aiMsg: Message = {
        id: aiMsgId,
        sender: "ai",
        text: response.answer,
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        quickSuggestions: response.quickSuggestions,
      };

      setMessages((prev) => [...prev, aiMsg]);
      if (autoSpeak) {
        speakMessage(aiMsgId, response.answer);
      }
    } catch (err) {
      const message = err instanceof Error ? err.message : "Failed to reach Grok API.";
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          sender: "ai",
          text: `⚠️ **API Request Failed**\n\n${message}\n\nPlease check your API key in the **API KEY** settings above (supports \`xai-...\` for xAI Grok and \`gsk_...\` for Groq).`,
          timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        },
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const handleClearChat = () => {
    playClick();
    setMessages([
      {
        id: Date.now().toString(),
        sender: "ai",
        text: "⚡ **SESSION RESET**\n\nNeural memory cleared. What would you like to know about Deepu Paswan?",
        timestamp: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
        quickSuggestions: INITIAL_SUGGESTIONS,
      },
    ]);
  };

  // Basic markdown-like parser for images, bold, links, code, and lists
  const formatMessageText = (text: string) => {
    const lines = text.split("\n");
    return lines.map((line, lineIdx) => {
      // Parse standalone or inline markdown images ![alt](url)
      const imgMatch = line.trim().match(/^!\[([^\]]*)\]\(([^)]+)\)$/);
      if (imgMatch) {
        const alt = imgMatch[1] || "Image";
        const src = imgMatch[2];
        return (
          <a
            key={lineIdx}
            href={src}
            target="_blank"
            rel="noopener noreferrer"
            className="my-2 block overflow-hidden cut-corner-10 border border-primary/40 bg-bg/80 max-w-[260px] hover:border-primary transition-all shadow-[0_0_15px_var(--glow)]"
          >
            <img
              src={src}
              alt={alt}
              className="w-full h-auto object-cover"
            />
            {alt && (
              <div className="px-2.5 py-1.5 font-mono text-[10px] text-primary border-t border-primary/20">
                {alt} ↗
              </div>
            )}
          </a>
        );
      }

      // Parse markdown links [text](url)
      const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
      const parts = [];
      let lastIndex = 0;
      let match;

      while ((match = linkRegex.exec(line)) !== null) {
        if (match.index > lastIndex) {
          parts.push(line.substring(lastIndex, match.index));
        }
        parts.push(
          <a
            key={match.index}
            href={match[2]}
            target="_blank"
            rel="noopener noreferrer"
            className="text-primary underline hover:text-primary-light font-bold"
          >
            {match[1]}
          </a>
        );
        lastIndex = match.index + match[0].length;
      }
      if (lastIndex < line.length) {
        parts.push(line.substring(lastIndex));
      }

      const formattedLine = parts.map((part, pIdx) => {
        if (typeof part !== "string") return part;
        // Parse bold **text** and code `code`
        const boldParts = part.split(/(\*\*[^*]+\*\*|`[^`]+`)/g);
        return boldParts.map((sub, sIdx) => {
          if (sub.startsWith("**") && sub.endsWith("**")) {
            return (
              <strong key={sIdx} className="text-hud-text font-bold text-primary">
                {sub.slice(2, -2)}
              </strong>
            );
          }
          if (sub.startsWith("`") && sub.endsWith("`")) {
            return (
              <code
                key={sIdx}
                className="rounded bg-primary/15 px-1.5 py-0.5 font-mono text-xs text-primary border border-primary/30"
              >
                {sub.slice(1, -1)}
              </code>
            );
          }
          return sub;
        });
      });

      return (
        <p key={lineIdx} className={line.startsWith("•") || line.startsWith("1.") || line.startsWith("2.") || line.startsWith("3.") ? "ml-2 my-1" : "my-1.5"}>
          {formattedLine.length > 0 ? formattedLine : <br />}
        </p>
      );
    });
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6 select-none">
          {/* Backdrop Blur overlay */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            onWheel={(e) => e.stopPropagation()}
            onTouchMove={(e) => e.stopPropagation()}
            className="absolute inset-0 bg-bg/85 backdrop-blur-xl"
          />

          {/* Holographic AI Terminal Modal Window */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.92, y: 20 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            data-lenis-prevent
            onWheel={(e) => e.stopPropagation()}
            className="relative flex flex-col w-full max-w-2xl h-[640px] max-h-[90vh] cut-corner-14 border border-primary/50 bg-bg-secondary/95 shadow-[0_0_50px_var(--glow)] z-10 overflow-hidden"
          >
            {/* Top HUD Telemetry Bar */}
            <div className="flex items-center justify-between gap-3 border-b border-primary/25 bg-bg/80 px-4 sm:px-5 py-3.5">
              <div className="flex items-center gap-3 min-w-0">
                <div className="relative flex h-8 w-8 shrink-0 items-center justify-center cut-corner-button border border-primary/60 bg-primary/10">
                  <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
                  <span className="absolute font-mono text-[10px] font-bold text-primary">
                    AI
                  </span>
                </div>
                <div className="min-w-0">
                  <div className="font-display text-xs sm:text-sm font-bold tracking-wider text-hud-text truncate">
                    DEEPU AI // NEURAL TERMINAL
                  </div>
                  <div className="font-mono text-[10px] text-hud-muted tracking-wider truncate">
                    RESUME + GITHUB KNOWLEDGE BASE
                  </div>
                </div>
              </div>

              {/* Action Buttons: ONLY Voice, Key, Clear, Close */}
              <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                <button
                  onClick={() => {
                    playClick();
                    if (autoSpeak) {
                      stopSpeaking();
                      setAutoSpeak(false);
                    } else {
                      setAutoSpeak(true);
                    }
                  }}
                  onMouseEnter={playHover}
                  title={autoSpeak ? "Auto-speak AI replies: ON" : "Auto-speak AI replies: OFF"}
                  className={`flex items-center gap-1 whitespace-nowrap shrink-0 cut-corner-button border px-2.5 py-1.5 font-mono text-[10px] transition-all ${
                    autoSpeak
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-primary/30 bg-bg text-hud-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {autoSpeak ? <Volume2 className="h-3.5 w-3.5 shrink-0" /> : <VolumeX className="h-3.5 w-3.5 shrink-0" />}
                  <span className="hidden sm:inline">{autoSpeak ? "VOICE ON" : "VOICE OFF"}</span>
                </button>
                <button
                  onClick={() => {
                    playClick();
                    setShowKeyConfig((v) => !v);
                  }}
                  onMouseEnter={playHover}
                  title="Configure Grok / Groq API Key"
                  className={`whitespace-nowrap shrink-0 cut-corner-button border px-2.5 py-1.5 font-mono text-[10px] transition-all ${
                    hasApiKey
                      ? "border-primary bg-primary/15 text-primary"
                      : "border-primary/30 bg-bg text-hud-muted hover:border-primary hover:text-primary"
                  }`}
                >
                  {hasApiKey ? "KEY ✓" : "API KEY"}
                </button>
                <button
                  onClick={handleClearChat}
                  onMouseEnter={playHover}
                  title="Reset conversation memory"
                  className="whitespace-nowrap shrink-0 cut-corner-button border border-primary/30 bg-bg px-2.5 py-1.5 font-mono text-[10px] text-hud-muted transition-all hover:border-primary hover:text-primary"
                >
                  CLEAR
                </button>
                <button
                  onClick={onClose}
                  onMouseEnter={playHover}
                  aria-label="Close AI Assistant"
                  className="flex h-8 w-8 shrink-0 items-center justify-center cut-corner-button border border-primary/40 bg-bg text-hud-muted transition-all hover:border-primary hover:text-primary hover:bg-primary/10"
                >
                  ✕
                </button>
              </div>
            </div>

            {/* Optional Grok / Groq API Key Drawer */}
            <AnimatePresence>
              {showKeyConfig && (
                <motion.form
                  initial={{ height: 0, opacity: 0 }}
                  animate={{ height: "auto", opacity: 1 }}
                  exit={{ height: 0, opacity: 0 }}
                  onSubmit={handleSaveApiKey}
                  className="overflow-hidden border-b border-primary/25 bg-bg/95 px-5 py-3"
                >
                  <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-2">
                    <input
                      type="password"
                      value={apiKeyInput}
                      onChange={(e) => setApiKeyInput(e.target.value)}
                      placeholder="Paste xAI Grok (xai-...) or Groq (gsk_...) API key (saved locally)"
                      className="flex-1 cut-corner-button border border-primary/40 bg-bg-secondary px-3 py-2 font-mono text-[11px] text-hud-text placeholder:text-hud-muted/50 focus:border-primary focus:outline-none"
                    />
                    <button
                      type="submit"
                      className="cut-corner-button bg-primary px-4 py-2 font-mono text-[10px] font-bold uppercase text-bg hover:bg-primary-light"
                    >
                      SAVE KEY
                    </button>
                  </div>
                  <p className="mt-1.5 font-mono text-[9px] text-hud-muted">
                    Stored only in your browser localStorage. Leave empty and click Save Key to clear. On Vercel, set server-side{" "}
                    <code className="text-primary">GROK_API_KEY</code> in Environment Variables (never exposed to browsers).
                  </p>
                </motion.form>
              )}
            </AnimatePresence>

            {/* Middle Message Stream */}
            <div
              data-lenis-prevent
              onWheel={(e) => e.stopPropagation()}
              onTouchMove={(e) => e.stopPropagation()}
              className="flex-1 min-h-0 overflow-y-auto overscroll-contain p-4 sm:p-5 space-y-4 scanlines touch-pan-y select-text"
            >
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${
                    msg.sender === "user" ? "items-end" : "items-start"
                  }`}
                >
                  <div
                    className={`max-w-[85%] sm:max-w-[80%] rounded-2xl p-4 text-sm leading-relaxed ${
                      msg.sender === "user"
                        ? "cut-corner-button border border-primary/60 bg-primary/20 text-hud-text shadow-[0_0_15px_var(--glow)] font-mono text-xs"
                        : "cut-corner-10 border border-primary/30 bg-bg-secondary/90 text-hud-muted shadow-md font-body"
                    }`}
                  >
                    {/* Message Header */}
                    <div className="flex items-center justify-between gap-4 mb-2 pb-1.5 border-b border-primary/15 font-mono text-[10px] text-primary/70">
                      <span>{msg.sender === "user" ? "TRANSMISSION // OPERATOR" : "DEEPU AI // RESPONSE"}</span>
                      <div className="flex items-center gap-2">
                        {msg.sender === "ai" && (
                          <button
                            type="button"
                            onClick={() => speakMessage(msg.id, msg.text)}
                            title={speakingMsgId === msg.id ? "Stop reading" : "Read aloud"}
                            className={`transition-colors hover:text-primary ${
                              speakingMsgId === msg.id ? "text-primary animate-pulse" : "text-hud-muted"
                            }`}
                          >
                            {speakingMsgId === msg.id ? (
                              <VolumeX className="h-3.5 w-3.5" />
                            ) : (
                              <Volume2 className="h-3.5 w-3.5" />
                            )}
                          </button>
                        )}
                        <span>{msg.timestamp}</span>
                      </div>
                    </div>

                    {/* Message Content */}
                    <div className="text-hud-text">{formatMessageText(msg.text)}</div>

                    {/* Quick Suggestion Chips attached to AI messages */}
                    {msg.quickSuggestions && msg.quickSuggestions.length > 0 && (
                      <div className="mt-4 pt-3 border-t border-primary/20 flex flex-wrap gap-2">
                        {msg.quickSuggestions.map((suggestion, sIdx) => (
                          <button
                            key={sIdx}
                            onClick={() => handleSendMessage(suggestion)}
                            onMouseEnter={playHover}
                            className="cut-corner-button border border-primary/40 bg-primary/10 px-2.5 py-1 font-mono text-[11px] text-primary transition-all duration-200 hover:bg-primary hover:text-bg hover:shadow-[0_0_12px_var(--glow)] hover:scale-102"
                          >
                            {suggestion}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              ))}

              {/* Typing indicator */}
              {isTyping && (
                <div className="flex items-start">
                  <div className="cut-corner-10 border border-primary/40 bg-bg-secondary/90 p-4 shadow-md font-mono text-xs text-primary flex items-center gap-3">
                    <span className="h-2 w-2 rounded-full bg-primary animate-ping" />
                    <span>NEURAL INFERENCE COMPUTING...</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Bottom Query Input Box */}
            <div className="border-t border-primary/25 bg-bg/90 p-3 sm:p-4">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  if (isListening) stopListening();
                  handleSendMessage();
                }}
                className="flex items-center gap-2"
              >
                <div className="relative flex-1">
                  <input
                    ref={inputRef}
                    type="text"
                    value={inputQuery}
                    onChange={(e) => setInputQuery(e.target.value)}
                    placeholder={
                      isTranscribing
                        ? "Transcribing your voice (auto-detect)..."
                        : isListening
                        ? "Recording... click mic to stop & transcribe, then send"
                        : "Speak or type in any language (Hindi / English)..."
                    }
                    className="w-full cut-corner-button border border-primary/40 bg-bg-secondary/90 px-4 py-3 font-mono text-xs text-hud-text placeholder:text-hud-muted/50 focus:border-primary focus:shadow-[0_0_15px_var(--glow)] focus:outline-none"
                  />
                  <span className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 font-mono text-[10px] text-primary/50 hidden sm:inline">
                    PRESS ENTER ↵
                  </span>
                </div>

                <button
                  type="button"
                  onClick={toggleVoiceInput}
                  onMouseEnter={playHover}
                  title={isListening ? "Stop listening" : "Speak your question"}
                  aria-label={isListening ? "Stop voice input" : "Start voice input"}
                  className={`flex h-[42px] w-[42px] flex-none items-center justify-center cut-corner-button border transition-all duration-200 ${
                    isListening
                      ? "border-primary bg-primary text-bg shadow-[0_0_18px_var(--glow)] animate-pulse"
                      : "border-primary/40 bg-bg-secondary/90 text-primary hover:border-primary hover:bg-primary/15"
                  }`}
                >
                  {isListening ? <MicOff className="h-4 w-4" /> : <Mic className="h-4 w-4" />}
                </button>

                <button
                  type="submit"
                  disabled={!inputQuery.trim() || isTyping}
                  onMouseEnter={playHover}
                  className="cut-corner-button bg-primary px-5 py-3 font-display text-xs font-bold uppercase tracking-wider text-bg transition-all duration-300 hover:bg-primary-light hover:shadow-[0_0_20px_var(--glow)] disabled:opacity-40 disabled:pointer-events-none"
                >
                  TRANSMIT
                </button>
              </form>

              {/* Footer Status Row */}
              <div className="mt-2 flex items-center justify-between px-1 font-mono text-[9px] text-hud-muted">
                <span>AUTO-DETECT: HINDI &amp; ENGLISH VOICE</span>
                <span className="inline-flex items-center gap-1.5 rounded-full bg-primary/15 px-2 py-0.5 text-primary border border-primary/35 uppercase">
                  <span className="h-1.5 w-1.5 rounded-full bg-primary animate-pulse" />
                  {activeProvider === "groq"
                    ? "GROQ LIVE"
                    : activeProvider === "grok"
                    ? "GROK LIVE"
                    : "LOCAL KB"}
                </span>
              </div>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
};
