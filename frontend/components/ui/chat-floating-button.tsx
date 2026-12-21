"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { sendChatMessage, type ChatMessage } from "@/lib/api";
import { FormattedMessage } from "@/components/ui/formatted-message";

const quickQuestions = [
  "What is PM-KISAN and who gets ₹6,000?",
  "Am I eligible for Ayushman Bharat ₹5L health cover?",
  "Scholarships and training for rural youth?",
];

export function ChatFloatingButton() {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      role: "assistant",
      content:
        "Namaste! **I am AI Saathi**.\n\nAsk me anything about central or state welfare schemes right here, without leaving your page.",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setIsOpen(false);
    };
    document.addEventListener("keydown", onKeyDown);
    return () => document.removeEventListener("keydown", onKeyDown);
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const timer = setTimeout(() => {
      if (scrollContainerRef.current) {
        scrollContainerRef.current.scrollTop = scrollContainerRef.current.scrollHeight;
      } else {
        messagesEndRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
      }
    }, 50);
    return () => clearTimeout(timer);
  }, [messages, loading, isOpen]);

  if (pathname === "/chat" || pathname === "/login" || pathname === "/register") return null;

  async function handleSend(customText?: string) {
    const userMsg = (customText ?? input).trim();
    if (!userMsg || loading) return;

    if (!customText) setInput("");
    const updated: ChatMessage[] = [...messages, { role: "user", content: userMsg }];
    setMessages(updated);
    setLoading(true);

    try {
      const res = await sendChatMessage(userMsg, messages);
      setMessages((prev) => [...prev, { role: "assistant", content: res.reply }]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          role: "assistant",
          content:
            "Could not reach the live intelligence server right now. Please check your connection and try again.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  function handleClear() {
    setMessages([
      {
        role: "assistant",
        content:
          "Namaste! **I am AI Saathi**.\n\nAsk me anything about central or state welfare schemes right here, without leaving your page.",
      },
    ]);
  }

  return (
    <div className="fixed bottom-5 right-5 z-50 flex flex-col items-end">
      <AnimatePresence mode="wait">
        {!isOpen ? (
          <motion.button
            key="chat-trigger"
            type="button"
            onClick={() => setIsOpen(true)}
            aria-label="Ask AI Saathi"
            title="Ask AI Saathi"
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.85, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.85, y: 12 }}
            whileHover={shouldReduceMotion ? undefined : { scale: 1.08, y: -4 }}
            whileTap={shouldReduceMotion ? undefined : { scale: 0.95 }}
            transition={{ duration: 0.22, ease: "easeOut" }}
            className="group relative flex flex-col items-center justify-center rounded-full p-1 cursor-pointer focus-visible:outline-2 focus-visible:outline-chakra-blue focus-visible:outline-offset-4"
          >
            {/* Idle floating & subtle sway animation on the mascot */}
            <motion.div
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      y: [0, -7, 0, -4, 0],
                      rotate: [0, -3, 0, 3, 0],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 4.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className="relative"
            >
              <img
                src="/assets/mascot/mascot-wave.png"
                alt="AI Saathi mascot"
                width={76}
                height={96}
                className="h-20 w-auto object-contain drop-shadow-[0_10px_18px_rgba(11,30,61,0.22)]"
              />
              {/* Live green status dot */}
              <span
                className="absolute right-1 top-2 h-3 w-3 rounded-full bg-india-green ring-2 ring-warm-paper"
                aria-hidden="true"
              />
            </motion.div>

            {/* Soft ground shadow that breathes with the float */}
            <motion.span
              aria-hidden="true"
              animate={
                shouldReduceMotion
                  ? undefined
                  : {
                      scaleX: [1, 0.82, 1, 0.88, 1],
                      opacity: [0.22, 0.12, 0.22, 0.15, 0.22],
                    }
              }
              transition={
                shouldReduceMotion
                  ? undefined
                  : {
                      duration: 4.2,
                      repeat: Infinity,
                      ease: "easeInOut",
                    }
              }
              className="-mt-1 h-2 w-12 rounded-full bg-ink-navy/25 blur-[2px]"
            />
          </motion.button>
        ) : (
          <motion.div
            key="chat-panel"
            role="dialog"
            aria-label="AI Saathi assistant"
            data-lenis-prevent
            initial={shouldReduceMotion ? false : { opacity: 0, scale: 0.95, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={shouldReduceMotion ? { opacity: 0 } : { opacity: 0, scale: 0.95, y: 12 }}
            transition={{ duration: 0.2 }}
            className="flex h-[520px] max-h-[82vh] w-[calc(100vw-2.5rem)] sm:w-[400px] flex-col overflow-hidden rounded-2xl border border-ink-navy/15 bg-surface-elevated shadow-2xl shadow-ink-navy/20"
          >
            <div className="h-[3px] shrink-0 tricolor-strip" aria-hidden="true" />

            {/* Header */}
            <div className="flex shrink-0 items-center justify-between border-b border-white/10 bg-ink-navy px-4 py-3 text-white">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center overflow-hidden rounded-xl bg-warm-paper border border-white/20 p-0.5">
                  <img
                    src="/assets/mascot/mascot-namaste.png"
                    alt="AI Saathi mascot"
                    width={32}
                    height={32}
                    className="h-8 w-8 object-contain"
                  />
                </div>
                <div>
                  <div className="flex items-center gap-1.5 font-display text-sm font-semibold text-white">
                    <span>AI Saathi</span>
                    <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
                  </div>
                  <p className="text-[11px] text-slate-300 leading-none">
                    Scheme Q&amp;A Assistant
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-1">
                {messages.length > 1 && (
                  <button
                    type="button"
                    onClick={handleClear}
                    aria-label="Clear conversation"
                    title="Clear conversation"
                    className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1h-4a1 1 0 00-1 1v3M4 7h16" />
                    </svg>
                  </button>
                )}

                <Link
                  href="/chat"
                  aria-label="Open full screen chat page"
                  title="Open full screen chat"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                    <path d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                  </svg>
                </Link>

                <button
                  type="button"
                  onClick={() => setIsOpen(false)}
                  aria-label="Close AI Saathi assistant"
                  title="Close"
                  className="rounded-lg p-1.5 text-slate-300 hover:bg-white/10 hover:text-white transition-colors cursor-pointer"
                >
                  <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                    <path d="M6 18L18 6M6 6l12 12" />
                  </svg>
                </button>
              </div>
            </div>

            {/* Messages Area */}
            <div
              ref={scrollContainerRef}
              data-lenis-prevent
              className="min-h-0 flex-1 space-y-3 overflow-y-auto overscroll-contain bg-warm-paper p-3.5"
            >
              {messages.map((msg, idx) => (
                <div
                  key={idx}
                  className={`flex gap-2.5 ${msg.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  {msg.role === "assistant" && (
                    <div className="mt-0.5 flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-ink-navy/12 bg-surface-elevated p-0.5">
                      <img
                        src={idx === 0 ? "/assets/mascot/mascot-namaste.png" : "/assets/mascot/mascot-main.png"}
                        alt=""
                        width={28}
                        height={28}
                        className="h-7 w-7 object-contain"
                      />
                    </div>
                  )}

                  <div
                    className={`max-w-[84%] rounded-2xl px-3.5 py-2.5 text-xs sm:text-sm leading-relaxed ${
                      msg.role === "user"
                        ? "rounded-br-xs bg-ink-navy text-white font-medium"
                        : "rounded-bl-xs border border-ink-navy/10 bg-surface-elevated text-ink-navy shadow-2xs"
                    }`}
                  >
                    {msg.role === "user" ? (
                      <p className="whitespace-pre-wrap">{msg.content}</p>
                    ) : (
                      <FormattedMessage content={msg.content} />
                    )}
                  </div>
                </div>
              ))}

              {messages.length === 1 && !loading && (
                <div className="space-y-1.5 pt-2">
                  <p className="px-1 text-xs font-semibold text-chakra-blue">
                    Suggested questions
                  </p>
                  {quickQuestions.map((q, i) => (
                    <button
                      key={i}
                      type="button"
                      onClick={() => handleSend(q)}
                      className="group flex w-full items-center justify-between rounded-xl border border-ink-navy/12 bg-surface-elevated px-3 py-2 text-left text-xs font-medium text-ink-navy hover:border-chakra-blue/40 hover:bg-surface-muted transition-colors cursor-pointer"
                    >
                      <span>{q}</span>
                      <svg
                        className="h-3.5 w-3.5 shrink-0 text-chakra-blue transition-transform group-hover:translate-x-0.5"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path d="M9 5l7 7-7 7" />
                      </svg>
                    </button>
                  ))}
                </div>
              )}

              {loading && (
                <div className="flex justify-start gap-2.5" aria-live="polite">
                  <div className="flex h-8 w-8 shrink-0 items-center justify-center overflow-hidden rounded-full border border-ink-navy/12 bg-surface-elevated p-0.5">
                    <img
                      src="/assets/mascot/mascot-thinking.png"
                      alt=""
                      width={28}
                      height={28}
                      className="h-7 w-7 object-contain"
                    />
                  </div>
                  <div className="rounded-2xl rounded-bl-xs border border-ink-navy/10 bg-surface-elevated px-4 py-3">
                    <span className="text-xs font-medium text-slate-blue">Saathi is thinking…</span>
                  </div>
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="shrink-0 border-t border-ink-navy/10 bg-surface-elevated p-3">
              <form
                onSubmit={(e) => {
                  e.preventDefault();
                  handleSend();
                }}
                className="flex items-center gap-2"
              >
                <label htmlFor="floating-chat-input" className="sr-only">
                  Ask about any government scheme
                </label>
                <input
                  id="floating-chat-input"
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask about any scheme…"
                  disabled={loading}
                  className="flex-1 rounded-lg border border-ink-navy/20 bg-warm-paper px-3.5 py-2 text-xs sm:text-sm text-ink-navy placeholder:text-ink-navy/45 focus:border-chakra-blue focus:bg-surface-elevated focus:outline-none disabled:opacity-50"
                />
                <button
                  type="submit"
                  aria-label="Send message"
                  disabled={!input.trim() || loading}
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-saffron hover:bg-saffron-hover text-ink-navy border border-ink-navy/10 transition-colors disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                    <path d="M22 2L11 13M22 2l-7 20-4-9-9-4 20-7z" />
                  </svg>
                </button>
              </form>
              <p className="mt-1.5 text-center text-[10px] text-ink-navy/60">
                Grounded in scheme documentation. Verify eligibility with official portals.
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

export default ChatFloatingButton;
