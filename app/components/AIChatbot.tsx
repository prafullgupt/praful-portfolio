"use client";

import React, { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import {
  MessageCircle,
  X,
  Send,
  User,
  Bot,
  Mail,
  ArrowRight,
  Sparkles,
  RotateCcw,
  Zap,
  ExternalLink,
  ChevronRight,
  Mic,
  MicOff,
  Volume2,
  VolumeX,
} from "lucide-react";
import {
  QUICK_SUGGESTIONS,
  findBestResponse,
  isHindiQuery,
  type ChatMessage,
} from "@/lib/chatbot-data";

export default function AIChatbot(): React.ReactNode {
  const [isOpen, setIsOpen] = useState<boolean>(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 1,
      type: "bot",
      text: `👋 **Namaste!** I am **Praful's AI Assistant**.\n\nYou can ask in **Hindi or English** by voice (🎙️) or text.\n\nAsk me about Praful's **name**, **experience**, current role at **Samcint Solutions**, **CreditMitra**, **tech stack**, or **contact**!`,
      time: new Date().toLocaleTimeString([], {
        hour: "2-digit",
        minute: "2-digit",
      }),
    },
  ]);
  const [inputValue, setInputValue] = useState<string>("");
  const [isTyping, setIsTyping] = useState<boolean>(false);
  const [unreadPing, setUnreadPing] = useState<boolean>(true);
  const [showTooltip, setShowTooltip] = useState<boolean>(true);

  // Voice Interaction States
  const [isVoiceEnabled, setIsVoiceEnabled] = useState<boolean>(true);
  const [isSpeaking, setIsSpeaking] = useState<boolean>(false);
  const [isListening, setIsListening] = useState<boolean>(false);
  const [voiceLang, setVoiceLang] = useState<"hi-IN" | "en-IN">("hi-IN");
  const [currentlySpeakingId, setCurrentlySpeakingId] = useState<number | null>(null);

  const messagesEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const recognitionRef = useRef<any>(null);

  // Clean Markdown & Emojis for Natural Speech
  const cleanTextForSpeech = (rawText: string): string => {
    return rawText
      .replace(/\[CONTACT_BUTTON\]/g, "You can connect with Praful directly on the contact page.")
      .replace(/\[([^\]]+)\]\([^)]+\)/g, "$1") // [Play Store](url) -> Play Store
      .replace(/\*\*([^*]+)\*\*/g, "$1") // **bold** -> bold
      .replace(/\*([^*]+)\*/g, "$1")
      .replace(/•/g, "")
      .replace(/[👋✨🚀⚡📱🌐📧📍📞🎙️🇮🇳]/g, "") // strip emojis from speech
      .replace(/\n+/g, ". ")
      .trim();
  };

  // Text-To-Speech (TTS) Function with Language Awareness
  const speakText = useCallback(
    (textToSpeak: string, msgId?: number) => {
      if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

      // Cancel any ongoing speech
      window.speechSynthesis.cancel();

      const clean = cleanTextForSpeech(textToSpeak);
      if (!clean) return;

      const utterance = new SpeechSynthesisUtterance(clean);
      utterance.rate = 1.0;
      utterance.pitch = 1.0;

      const isHindi = isHindiQuery(textToSpeak);
      utterance.lang = isHindi ? "hi-IN" : "en-IN";

      // Select preferred voice based on language
      const voices = window.speechSynthesis.getVoices();
      let preferredVoice: SpeechSynthesisVoice | undefined;

      if (isHindi) {
        preferredVoice = voices.find(
          (v) =>
            v.lang.startsWith("hi") ||
            v.lang.includes("hi-IN") ||
            v.name.toLowerCase().includes("hindi")
        );
      } else {
        preferredVoice = voices.find(
          (v) =>
            (v.lang.includes("en-IN") ||
              v.lang.includes("en-US") ||
              v.lang.includes("en-GB")) &&
            !v.name.toLowerCase().includes("whisper")
        );
      }

      // Fallback to Indian English or available voice
      if (!preferredVoice && isHindi) {
        preferredVoice = voices.find((v) => v.lang.includes("en-IN"));
      }

      if (preferredVoice) {
        utterance.voice = preferredVoice;
      }

      utterance.onstart = () => {
        setIsSpeaking(true);
        if (msgId) setCurrentlySpeakingId(msgId);
      };

      utterance.onend = () => {
        setIsSpeaking(false);
        setCurrentlySpeakingId(null);
      };

      utterance.onerror = () => {
        setIsSpeaking(false);
        setCurrentlySpeakingId(null);
      };

      window.speechSynthesis.speak(utterance);
    },
    []
  );

  // Stop Speech
  const stopSpeech = useCallback(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    setIsSpeaking(false);
    setCurrentlySpeakingId(null);
  }, []);

  // Auto-scroll to bottom
  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, isListening]);

  // Focus input when opened (desktop) & lock body scroll on phone full-screen view
  useEffect(() => {
    if (isOpen) {
      setUnreadPing(false);
      setShowTooltip(false);
      const isPhone = typeof window !== "undefined" && window.innerWidth < 768;
      const prevOverflow = document.body.style.overflow;
      if (isPhone) {
        document.body.style.overflow = "hidden";
      }
      const timer = setTimeout(() => {
        if (!isPhone) {
          inputRef.current?.focus();
        }
      }, 350);
      return () => {
        clearTimeout(timer);
        if (isPhone) {
          document.body.style.overflow = prevOverflow;
        }
      };
    } else {
      stopSpeech();
    }
  }, [isOpen, stopSpeech]);

  // Hide floating invite tooltip after 12 seconds
  useEffect(() => {
    const timer = setTimeout(() => {
      setShowTooltip(false);
    }, 12000);
    return () => clearTimeout(timer);
  }, []);

  // Pre-load voices on mount
  useEffect(() => {
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.getVoices();
      window.speechSynthesis.onvoiceschanged = () => {
        window.speechSynthesis.getVoices();
      };
    }
  }, []);

  // Handle Send Message (from keyboard or speech)
  const handleSend = useCallback(
    (text: string = inputValue) => {
      const trimmed = text.trim();
      if (!trimmed) return;

      // Stop any current bot speech
      stopSpeech();

      const userMsg: ChatMessage = {
        id: Date.now(),
        type: "user",
        text: trimmed,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      };

      setMessages((prev) => [...prev, userMsg]);
      setInputValue("");
      setIsTyping(true);

      // Realistic AI thinking delay
      const delay = 500 + Math.random() * 400;
      const timer = setTimeout(() => {
        const response = findBestResponse(trimmed);
        const newBotId = Date.now() + 1;
        const botMsg: ChatMessage = {
          id: newBotId,
          type: "bot",
          text: response,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        setMessages((prev) => [...prev, botMsg]);
        setIsTyping(false);

        // Speak the response in matching language if voice is enabled!
        if (isVoiceEnabled) {
          speakText(response, newBotId);
        }
      }, delay);

      return () => clearTimeout(timer);
    },
    [inputValue, isVoiceEnabled, speakText, stopSpeech]
  );

  // Speech Recognition (Microphone STT)
  const toggleSpeechRecognition = () => {
    if (typeof window === "undefined") return;

    const SpeechRecognition =
      (window as any).SpeechRecognition ||
      (window as any).webkitSpeechRecognition;

    if (!SpeechRecognition) {
      alert(
        "Voice input is supported in Google Chrome, Microsoft Edge, and Safari. Please use a supported browser."
      );
      return;
    }

    if (isListening) {
      // Stop listening if already active
      if (recognitionRef.current) {
        recognitionRef.current.stop();
      }
      setIsListening(false);
      return;
    }

    // Stop bot speech before user speaks
    stopSpeech();

    try {
      const recognition = new SpeechRecognition();
      recognition.lang = voiceLang; // "hi-IN" or "en-IN"
      recognition.interimResults = false;
      recognition.maxAlternatives = 1;

      recognition.onstart = () => {
        setIsListening(true);
      };

      recognition.onresult = (event: any) => {
        const transcript = event.results[0][0].transcript;
        if (transcript && transcript.trim()) {
          setInputValue(transcript);
          // Automatically send the recognized speech as chat message!
          handleSend(transcript);
        }
        setIsListening(false);
      };

      recognition.onerror = (event: any) => {
        console.warn("Speech recognition error:", event.error);
        setIsListening(false);
      };

      recognition.onend = () => {
        setIsListening(false);
      };

      recognition.start();
      recognitionRef.current = recognition;
    } catch (err) {
      console.error("Speech recognition error:", err);
      setIsListening(false);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  const handleSuggestionClick = (suggestion: string) => {
    handleSend(suggestion);
  };

  const handleClearChat = () => {
    stopSpeech();
    setMessages([
      {
        id: Date.now(),
        type: "bot",
        text: `✨ Chat history cleared! How can I assist you with Praful Gupta's portfolio or projects?`,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      },
    ]);
  };

  // Render message text with markdown bolding, links, bullets, and contact button
  const renderMessageContent = (text: string): React.ReactNode[] => {
    const lines = text.split("\n");
    const nodes: React.ReactNode[] = [];

    lines.forEach((line, lineIndex) => {
      // 1. Render Contact Button when tag is present
      if (line.trim() === "[CONTACT_BUTTON]") {
        nodes.push(
          <div key={`contact-btn-${lineIndex}`} className="mt-3 mb-1">
            <a
              href="/contact"
              onClick={() => {
                stopSpeech();
                setIsOpen(false);
              }}
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 hover:from-amber-400 hover:to-orange-500 text-white font-semibold text-xs tracking-wide shadow-lg shadow-amber-500/25 transition-all duration-200 transform hover:-translate-y-0.5 active:translate-y-0"
            >
              <Mail size={15} />
              <span>Connect on Contact Page</span>
              <ArrowRight size={14} />
            </a>
          </div>
        );
        return;
      }

      // 2. Parse Links: [Label](url) and Bold: **text**
      const parseLineText = (rawText: string) => {
        const linkRegex = /\[([^\]]+)\]\(([^)]+)\)/g;
        const segments: React.ReactNode[] = [];
        let lastIndex = 0;
        let match;

        while ((match = linkRegex.exec(rawText)) !== null) {
          if (match.index > lastIndex) {
            segments.push(
              renderBoldText(
                rawText.slice(lastIndex, match.index),
                `pre-${lastIndex}`
              )
            );
          }

          const label = match[1];
          const url = match[2];

          segments.push(
            <a
              key={`link-${match.index}`}
              href={url}
              target={url.startsWith("http") ? "_blank" : undefined}
              rel={url.startsWith("http") ? "noopener noreferrer" : undefined}
              className="inline-flex items-center gap-1 mx-1 px-2 py-0.5 rounded-md bg-blue-500/20 hover:bg-blue-500/35 border border-blue-400/40 text-blue-300 hover:text-white font-medium text-xs transition-colors duration-150 underline-offset-2"
            >
              <span>{label}</span>
              <ExternalLink size={11} className="opacity-80" />
            </a>
          );

          lastIndex = linkRegex.lastIndex;
        }

        if (lastIndex < rawText.length) {
          segments.push(
            renderBoldText(rawText.slice(lastIndex), `post-${lastIndex}`)
          );
        }

        return segments.length > 0 ? segments : renderBoldText(rawText, "full");
      };

      const renderBoldText = (str: string, keyPrefix: string) => {
        const parts = str.split(/(\*\*.*?\*\*)/g);
        return parts.map((part, pIdx) => {
          if (part.startsWith("**") && part.endsWith("**")) {
            return (
              <strong
                key={`${keyPrefix}-bold-${pIdx}`}
                className="font-bold text-amber-300 dark:text-amber-400"
              >
                {part.slice(2, -2)}
              </strong>
            );
          }
          return <span key={`${keyPrefix}-txt-${pIdx}`}>{part}</span>;
        });
      };

      if (!line.trim()) {
        nodes.push(<div key={`spacer-${lineIndex}`} className="h-2" />);
        return;
      }

      const isBullet =
        line.trim().startsWith("•") || line.trim().startsWith("-");
      nodes.push(
        <div
          key={`line-${lineIndex}`}
          className={`leading-relaxed ${
            isBullet ? "pl-2 flex items-start gap-1.5 my-0.5" : "my-0.5"
          }`}
        >
          {isBullet && (
            <span className="text-cyan-400 font-bold select-none">•</span>
          )}
          <div className="flex-1">
            {parseLineText(isBullet ? line.trim().slice(1).trim() : line)}
          </div>
        </div>
      );
    });

    return nodes;
  };

  return (
    <>
      {/* ====================================================
          ADVANCED CHATBOT STYLES & ANIMATIONS
          ==================================================== */}
      <style jsx global>{`
        @keyframes fabSpinGlow {
          0% {
            transform: rotate(0deg);
          }
          100% {
            transform: rotate(360deg);
          }
        }

        @keyframes fabPulse {
          0%,
          100% {
            transform: scale(1);
            box-shadow: 0 0 25px rgba(56, 189, 248, 0.4),
              0 0 50px rgba(99, 102, 241, 0.25);
          }
          50% {
            transform: scale(1.04);
            box-shadow: 0 0 35px rgba(56, 189, 248, 0.65),
              0 0 65px rgba(139, 92, 246, 0.45);
          }
        }

        @keyframes botFloat {
          0%,
          100% {
            transform: translateY(0px);
          }
          50% {
            transform: translateY(-4px);
          }
        }

        @keyframes soundWave {
          0%,
          100% {
            height: 4px;
            opacity: 0.4;
          }
          50% {
            height: 18px;
            opacity: 1;
          }
        }

        @keyframes micPulse {
          0%,
          100% {
            transform: scale(1);
            box-shadow: 0 0 10px rgba(239, 68, 68, 0.5);
          }
          50% {
            transform: scale(1.15);
            box-shadow: 0 0 25px rgba(239, 68, 68, 0.9),
              0 0 35px rgba(236, 72, 153, 0.6);
          }
        }

        @keyframes chatPanelOpen {
          0% {
            opacity: 0;
            transform: translateY(30px) scale(0.92);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes msgEntrance {
          0% {
            opacity: 0;
            transform: translateY(8px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        .chat-open-anim {
          animation: chatPanelOpen 0.35s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .msg-anim {
          animation: msgEntrance 0.28s cubic-bezier(0.16, 1, 0.3, 1) forwards;
        }

        .mic-listening-pulse {
          animation: micPulse 1.2s ease-in-out infinite;
        }

        .fab-ring-conic {
          background: conic-gradient(
            from 0deg,
            #38bdf8,
            #818cf8,
            #c084fc,
            #34d399,
            #38bdf8
          );
          animation: fabSpinGlow 5s linear infinite;
        }

        .fab-pulse-effect {
          animation: fabPulse 3s ease-in-out infinite;
        }

        .chat-scrollbar::-webkit-scrollbar {
          width: 5px;
        }
        .chat-scrollbar::-webkit-scrollbar-track {
          background: transparent;
        }
        .chat-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255, 255, 255, 0.12);
          border-radius: 10px;
        }
        .chat-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(56, 189, 248, 0.35);
        }
      `}</style>

      {/* ====================================================
          FIXED CONTAINER FOR CHATBOT
          ==================================================== */}
      <div
        className={`fixed z-[9990] flex flex-col pointer-events-none select-none font-sans ${
          isOpen
            ? "inset-0 md:inset-auto md:bottom-[88px] md:right-4 lg:bottom-6 lg:right-6 md:items-end"
            : "bottom-[88px] right-3 sm:right-4 lg:bottom-6 lg:right-6 items-end"
        }`}
      >
        {/* ====================================================
            1. EXPANDED CHAT PANEL (Full-screen on phone, floating card on tablet/desktop)
            ==================================================== */}
        {isOpen && (
          <div
            className="chat-open-anim pointer-events-auto w-full h-[100dvh] md:w-[390px] md:max-w-[calc(100vw-32px)] md:h-[540px] lg:h-[590px] md:max-h-[calc(100vh-165px)] lg:max-h-[calc(100vh-90px)] flex flex-col rounded-none md:rounded-3xl overflow-hidden backdrop-blur-2xl bg-slate-950/95 border-0 md:border md:border-cyan-500/30 shadow-[0_25px_60px_-15px_rgba(0,0,0,0.85),0_0_40px_rgba(56,189,248,0.2)] mb-0 md:mb-3 pt-[env(safe-area-inset-top)] md:pt-0 pb-[env(safe-area-inset-bottom)] md:pb-0 transition-all duration-300"
            style={{
              backgroundImage: `
                radial-gradient(circle at 100% 0%, rgba(56, 189, 248, 0.12) 0%, transparent 40%),
                radial-gradient(circle at 0% 100%, rgba(139, 92, 246, 0.12) 0%, transparent 40%)
              `,
            }}
          >
            {/* Top Glowing Ambient Line */}
            <div className="h-[2px] w-full bg-gradient-to-r from-cyan-400 via-indigo-500 to-purple-500" />

            {/* Header */}
            <div className="px-4 py-3 bg-slate-900/80 backdrop-blur-md border-b border-white/10 flex items-center justify-between">
              <div className="flex items-center gap-3">
                {/* Avatar with Animated Holographic Ring */}
                <div className="relative w-10 h-10 rounded-full p-[2px] fab-ring-conic flex-shrink-0 shadow-[0_0_12px_rgba(56,189,248,0.5)]">
                  <div className="relative w-full h-full rounded-full overflow-hidden bg-slate-900">
                    <Image
                      src="/images/PrafulGupta.png"
                      alt="Praful Gupta - AI Assistant"
                      fill
                      className="object-cover"
                      sizes="40px"
                    />
                  </div>
                  {/* Green Pulse Ring */}
                  <span className="absolute bottom-0 right-0 w-3 h-3 rounded-full bg-emerald-500 border-2 border-slate-950 flex items-center justify-center">
                    <span className="animate-ping absolute w-full h-full rounded-full bg-emerald-400 opacity-75" />
                  </span>
                </div>

                {/* Info & Status */}
                <div>
                  <div className="flex items-center gap-1.5">
                    <h3 className="font-bold text-sm text-white tracking-wide">
                      Praful Voice & AI
                    </h3>
                    <span className="px-1.5 py-0.2 rounded text-[9px] font-mono font-semibold bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                      Bilingual
                    </span>
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] text-emerald-400 font-medium">
                    <Zap size={11} className="fill-emerald-400" />
                    <span>
                      {isSpeaking
                        ? "Speaking response..."
                        : isListening
                        ? `Listening in ${voiceLang === "hi-IN" ? "Hindi" : "English"}...`
                        : "Neural Network Online"}
                    </span>
                  </div>
                </div>
              </div>

              {/* Action Buttons (Voice Toggle, Clear & Close) */}
              <div className="flex items-center gap-1">
                {/* Voice Output Mute/Unmute Toggle */}
                <button
                  onClick={() => {
                    if (isSpeaking) stopSpeech();
                    setIsVoiceEnabled(!isVoiceEnabled);
                  }}
                  title={
                    isVoiceEnabled ? "Mute Bot Voice" : "Enable Bot Voice"
                  }
                  className={`p-1.5 rounded-xl transition-all duration-150 cursor-pointer ${
                    isVoiceEnabled
                      ? "text-cyan-300 bg-cyan-500/20 border border-cyan-400/40 shadow-[0_0_8px_rgba(56,189,248,0.3)]"
                      : "text-slate-400 hover:text-white hover:bg-white/10"
                  }`}
                  aria-label="Toggle voice output"
                >
                  {isVoiceEnabled ? (
                    <Volume2 size={16} className={isSpeaking ? "animate-pulse text-cyan-300" : ""} />
                  ) : (
                    <VolumeX size={16} />
                  )}
                </button>

                {/* Clear Chat History */}
                <button
                  onClick={handleClearChat}
                  title="Clear chat history"
                  className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-colors duration-150 cursor-pointer"
                  aria-label="Clear chat"
                >
                  <RotateCcw size={15} />
                </button>

                {/* Close Panel */}
                <button
                  onClick={() => {
                    stopSpeech();
                    setIsOpen(false);
                  }}
                  title="Close chat"
                  className="p-1.5 rounded-xl text-slate-400 hover:text-white hover:bg-white/10 transition-transform duration-200 hover:rotate-90 cursor-pointer"
                  aria-label="Close chat"
                >
                  <X size={18} />
                </button>
              </div>
            </div>

            {/* Messages Body */}
            <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3 chat-scrollbar">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`msg-anim flex items-start gap-2.5 ${
                    msg.type === "user" ? "flex-row-reverse" : "flex-row"
                  }`}
                >
                  {/* Message Icon Avatar */}
                  <div
                    className={`w-7 h-7 rounded-full flex items-center justify-center flex-shrink-0 text-white shadow-md ${
                      msg.type === "user"
                        ? "bg-gradient-to-tr from-blue-600 to-indigo-600 border border-blue-400/40"
                        : "bg-gradient-to-tr from-cyan-500 to-indigo-600 border border-cyan-400/40"
                    }`}
                  >
                    {msg.type === "user" ? (
                      <User size={13} />
                    ) : (
                      <Bot size={13} />
                    )}
                  </div>

                  {/* Message Bubble */}
                  <div
                    className={`max-w-[82%] px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed shadow-lg ${
                      msg.type === "user"
                        ? "bg-gradient-to-br from-blue-600 via-indigo-600 to-purple-600 text-white rounded-tr-sm border border-white/15 shadow-blue-500/20"
                        : "bg-slate-900/85 text-slate-200 rounded-tl-sm border border-cyan-500/20 shadow-black/40 backdrop-blur-sm"
                    }`}
                  >
                    <div className="select-text">
                      {renderMessageContent(msg.text)}
                    </div>

                    {/* Bottom Metadata: Time & Re-Listen Speaker Button */}
                    <div className="flex items-center justify-between gap-2 mt-1.5 pt-1 border-t border-white/5 text-[9px] font-mono select-none">
                      {msg.type === "bot" && (
                        <button
                          onClick={() => {
                            if (currentlySpeakingId === msg.id && isSpeaking) {
                              stopSpeech();
                            } else {
                              speakText(msg.text, msg.id);
                            }
                          }}
                          className={`inline-flex items-center gap-1 px-1.5 py-0.5 rounded transition-all cursor-pointer ${
                            currentlySpeakingId === msg.id && isSpeaking
                              ? "bg-cyan-500/30 text-cyan-300 border border-cyan-400/40"
                              : "text-slate-400 hover:text-cyan-300 hover:bg-white/5"
                          }`}
                          title="Listen with Voice"
                        >
                          <Volume2 size={11} />
                          <span>
                            {currentlySpeakingId === msg.id && isSpeaking
                              ? "Speaking..."
                              : "Listen"}
                          </span>
                        </button>
                      )}

                      <span
                        className={`ml-auto ${
                          msg.type === "user"
                            ? "text-blue-200/70"
                            : "text-slate-500"
                        }`}
                      >
                        {msg.time}
                      </span>
                    </div>
                  </div>
                </div>
              ))}

              {/* Typing / Neural Analysis Indicator */}
              {isTyping && (
                <div className="msg-anim flex items-start gap-2.5">
                  <div className="w-7 h-7 rounded-full bg-gradient-to-tr from-cyan-500 to-indigo-600 border border-cyan-400/40 flex items-center justify-center text-white flex-shrink-0 shadow-md">
                    <Sparkles size={13} className="animate-spin" />
                  </div>
                  <div className="px-4 py-3 rounded-2xl rounded-tl-sm bg-slate-900/85 border border-cyan-500/25 flex items-center gap-3 shadow-lg">
                    {/* Animated Sound Wave Bars */}
                    <div className="flex items-center gap-1 h-4">
                      <span
                        className="w-1 bg-cyan-400 rounded-full"
                        style={{
                          animation: "soundWave 0.9s ease-in-out infinite",
                        }}
                      />
                      <span
                        className="w-1 bg-indigo-400 rounded-full"
                        style={{
                          animation: "soundWave 1.1s ease-in-out infinite 0.15s",
                        }}
                      />
                      <span
                        className="w-1 bg-purple-400 rounded-full"
                        style={{
                          animation: "soundWave 0.8s ease-in-out infinite 0.3s",
                        }}
                      />
                      <span
                        className="w-1 bg-pink-400 rounded-full"
                        style={{
                          animation: "soundWave 1.0s ease-in-out infinite 0.45s",
                        }}
                      />
                    </div>
                    <span className="text-xs font-mono text-cyan-300">
                      Analyzing query & preparing voice...
                    </span>
                  </div>
                </div>
              )}

              {/* Listening Active Indicator */}
              {isListening && (
                <div className="msg-anim flex items-center gap-2 p-2.5 rounded-xl bg-red-500/15 border border-red-500/30 text-red-300 text-xs font-medium">
                  <span className="relative flex h-3 w-3">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3 w-3 bg-red-500" />
                  </span>
                  <span>
                    Listening in {voiceLang === "hi-IN" ? "Hindi (हिंदी)" : "English"}... Speak your question now!
                  </span>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Quick Suggestion Chips */}
            {messages.length < 5 && !isTyping && (
              <div className="px-4 py-2 bg-slate-900/40 border-t border-white/5 flex flex-wrap gap-1.5 overflow-x-auto max-h-24 chat-scrollbar">
                {QUICK_SUGGESTIONS.map((s, idx) => (
                  <button
                    key={`sug-${idx}`}
                    onClick={() => handleSuggestionClick(s)}
                    className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-[11px] font-medium bg-cyan-500/10 hover:bg-cyan-500/20 text-cyan-300 hover:text-white border border-cyan-500/30 hover:border-cyan-400/60 transition-all duration-150 transform hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
                  >
                    <span>{s}</span>
                    <ChevronRight size={11} className="opacity-70" />
                  </button>
                ))}
              </div>
            )}

            {/* Input Bar with Voice Microphone, Language Switcher, and Send */}
            <div className="p-3 bg-slate-900/90 border-t border-white/10 backdrop-blur-md">
              <div className="relative flex items-center gap-2">
                {/* Language Switcher Pill */}
                <button
                  onClick={() => {
                    const next = voiceLang === "hi-IN" ? "en-IN" : "hi-IN";
                    setVoiceLang(next);
                    if (recognitionRef.current && isListening) {
                      recognitionRef.current.stop();
                    }
                  }}
                  title={`Voice Language: ${voiceLang === "hi-IN" ? "Hindi" : "English"}. Click to switch.`}
                  className={`px-2 py-1.5 rounded-full text-[10px] font-bold font-mono transition-all border cursor-pointer whitespace-nowrap flex-shrink-0 ${
                    voiceLang === "hi-IN"
                      ? "bg-amber-500/20 text-amber-300 border-amber-500/40 hover:bg-amber-500/30"
                      : "bg-cyan-500/20 text-cyan-300 border-cyan-500/40 hover:bg-cyan-500/30"
                  }`}
                  aria-label="Switch voice language"
                >
                  {voiceLang === "hi-IN" ? "🇮🇳 HI" : "🌐 EN"}
                </button>

                {/* Voice Microphone Input Button */}
                <button
                  onClick={toggleSpeechRecognition}
                  title={
                    isListening
                      ? "Listening... Click to stop"
                      : `Speak in ${voiceLang === "hi-IN" ? "Hindi" : "English"}`
                  }
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 cursor-pointer ${
                    isListening
                      ? "bg-red-500 text-white mic-listening-pulse border border-red-400"
                      : "bg-cyan-500/15 hover:bg-cyan-500/30 text-cyan-300 hover:text-white border border-cyan-400/40 hover:scale-105"
                  }`}
                  aria-label="Voice input"
                >
                  {isListening ? (
                    <MicOff size={16} className="animate-pulse" />
                  ) : (
                    <Mic size={16} />
                  )}
                </button>

                {/* Text Input */}
                <input
                  ref={inputRef}
                  type="text"
                  placeholder={
                    isListening
                      ? `Listening in ${voiceLang === "hi-IN" ? "Hindi" : "English"}...`
                      : "Type or click mic to speak..."
                  }
                  value={inputValue}
                  onChange={(e: React.ChangeEvent<HTMLInputElement>) =>
                    setInputValue(e.target.value)
                  }
                  onKeyDown={handleKeyDown}
                  disabled={isTyping}
                  aria-label="Message Praful AI"
                  className="flex-1 px-3.5 py-2.5 rounded-full bg-white/5 border border-white/15 focus:border-cyan-400/80 focus:ring-2 focus:ring-cyan-500/20 text-white text-base md:text-xs placeholder:text-slate-400 outline-none transition-all duration-200"
                />

                {/* Send Button */}
                <button
                  onClick={() => handleSend()}
                  disabled={!inputValue.trim() || isTyping}
                  aria-label="Send message"
                  className={`w-9 h-9 rounded-full flex items-center justify-center transition-all duration-200 flex-shrink-0 ${
                    inputValue.trim() && !isTyping
                      ? "bg-gradient-to-r from-cyan-500 to-indigo-600 text-white shadow-md shadow-cyan-500/40 hover:scale-105 active:scale-95 cursor-pointer"
                      : "bg-white/5 text-slate-500 cursor-not-allowed"
                  }`}
                >
                  <Send
                    size={15}
                    className={inputValue.trim() ? "translate-x-0.5" : ""}
                  />
                </button>
              </div>

              {/* Footer Tech Branding */}
              <div className="mt-2 text-center text-[10px] text-slate-500 font-mono flex items-center justify-center gap-1.5">
                <Sparkles size={10} className="text-cyan-400" />
                <span>Bilingual Voice Engine • Speaks & Answers in Hindi or English</span>
              </div>
            </div>
          </div>
        )}

        {/* ====================================================
            2. ADVANCED ANIMATED FLOATING TRIGGER BUTTON (FAB)
            ==================================================== */}
        {!isOpen && (
          <div className="relative flex items-center gap-3 pointer-events-auto">
            {/* Interactive Invitation Tooltip Badge */}
            {showTooltip && (
              <div
                onClick={() => setIsOpen(true)}
                className="group hidden sm:flex items-center gap-2 px-3 py-1.5 rounded-full bg-slate-900/90 backdrop-blur-md border border-cyan-500/40 text-xs font-semibold text-cyan-300 shadow-[0_4px_20px_rgba(0,0,0,0.5),0_0_15px_rgba(56,189,248,0.3)] cursor-pointer transform hover:scale-105 transition-all duration-200 animate-bounce"
              >
                <span className="flex h-2 w-2 relative">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
                </span>
                <span>🎙️ Talk with Praful&apos;s AI</span>
                <Sparkles size={13} className="text-amber-400" />
              </div>
            )}

            {/* Main Floating Trigger Button */}
            <div className="relative">
              {/* Outer Rotating Conic Neon Glow Halo */}
              <div className="absolute -inset-1 rounded-full fab-ring-conic opacity-75 blur-sm" />

              {/* Glowing Button Body */}
              <button
                onClick={() => setIsOpen(true)}
                title="Chat & Talk with Praful's AI Assistant"
                aria-label="Open AI Assistant"
                className="relative w-14 h-14 rounded-full bg-gradient-to-tr from-slate-950 via-slate-900 to-indigo-950 border border-cyan-400/50 flex items-center justify-center text-white shadow-2xl fab-pulse-effect cursor-pointer group hover:scale-110 active:scale-95 transition-all duration-300"
              >
                {/* Floating AI Robot / Message Icon */}
                <div style={{ animation: "botFloat 2.5s ease-in-out infinite" }}>
                  <MessageCircle
                    size={26}
                    className="text-cyan-300 group-hover:text-white transition-colors duration-200"
                  />
                </div>

                {/* Sparkling Accent Star */}
                <Sparkles
                  size={13}
                  className="absolute top-2.5 right-2.5 text-amber-400 animate-pulse"
                />

                {/* Unread Ping Badge */}
                {unreadPing && (
                  <span className="absolute -top-1 -right-1 flex h-3.5 w-3.5">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-cyan-400 opacity-75" />
                    <span className="relative inline-flex rounded-full h-3.5 w-3.5 bg-gradient-to-tr from-cyan-400 to-blue-500 border border-white" />
                  </span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
