"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const BUFFER_STEPS = [
  {
    en: "Reading citizen eligibility rules…",
    hi: "नागरिक पात्रता नियम पढ़े जा रहे हैं…",
  },
  {
    en: "Cross-checking 4,700+ central & state schemes…",
    hi: "4,700+ केंद्रीय व राज्य योजनाओं का मिलान…",
  },
  {
    en: "Verifying document & residency criteria…",
    hi: "दस्तावेज़ और निवास मानदंडों की जाँच…",
  },
];

const PIPELINE_STAGES = [
  { key: "profile", label: "Profile", dot: "bg-saffron" },
  { key: "rules", label: "Rules", dot: "bg-chakra-blue" },
  { key: "schemes", label: "Schemes", dot: "bg-india-green" },
] as const;

export interface YojanaBufferProps {
  /** Optional static title override (defaults to YojanaSaathi civic buffer) */
  title?: string;
  /** Optional subtitle override (disables automatic step cycling when set) */
  message?: string;
  /** Layout footprint */
  variant?: "fullscreen" | "section" | "compact";
  /** Optional language hint */
  lang?: "en" | "hi";
  className?: string;
}

/**
 * Project-themed loading / buffering screen featuring the 24-spoke Ashoka Chakra,
 * Lotus Bud mascot, tricolor progress bar, and deterministic pipeline stages.
 */
export function YojanaBuffer({
  title,
  message,
  variant = "fullscreen",
  lang = "en",
  className,
}: YojanaBufferProps) {
  const [stepIdx, setStepIdx] = useState(0);

  useEffect(() => {
    if (message) return;
    const id = setInterval(() => {
      setStepIdx((prev) => (prev + 1) % BUFFER_STEPS.length);
    }, 1700);
    return () => clearInterval(id);
  }, [message]);

  const activeMessage = message ?? BUFFER_STEPS[stepIdx][lang];

  const containerClass =
    variant === "fullscreen"
      ? "min-h-[72vh] py-16"
      : variant === "section"
        ? "min-h-[340px] py-12 rounded-2xl border border-ink-navy/10 bg-surface-elevated/60"
        : "py-8";

  const isCompact = variant === "compact";

  return (
    <div
      role="status"
      aria-live="polite"
      aria-label={activeMessage}
      className={cn(
        "relative flex w-full flex-col items-center justify-center overflow-hidden bg-warm-paper px-6 text-center",
        containerClass,
        className
      )}
    >
      {/* Top Tricolor Shimmer Hairline */}
      {!isCompact && (
        <div
          className="pointer-events-none absolute inset-x-0 top-0 h-1 overflow-hidden bg-ink-navy/5"
          aria-hidden="true"
        >
          <div className="tricolor-strip animate-ys-tricolor h-full w-1/2" />
        </div>
      )}

      {/* Centerpiece: Rotating 24-Spoke Chakra + Orbital Arc + Lotus Bud Mascot */}
      <div
        className={cn(
          "relative flex items-center justify-center",
          isCompact ? "h-24 w-24" : "h-36 w-36"
        )}
      >
        {/* Subtle 24-spoke Ashoka Chakra */}
        <svg
          viewBox="0 0 120 120"
          className={cn(
            "animate-ys-chakra absolute inset-0 h-full w-full text-chakra-blue/15",
            isCompact ? "p-1" : "p-0"
          )}
          fill="none"
          aria-hidden="true"
        >
          <circle cx="60" cy="60" r="54" stroke="currentColor" strokeWidth="1.5" />
          <circle cx="60" cy="60" r="46" stroke="currentColor" strokeWidth="0.75" strokeDasharray="2 3" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x1 = 60 + Math.cos(angle) * 20;
            const y1 = 60 + Math.sin(angle) * 20;
            const x2 = 60 + Math.cos(angle) * 54;
            const y2 = 60 + Math.sin(angle) * 54;
            return (
              <line
                key={i}
                x1={x1.toFixed(2)}
                y1={y1.toFixed(2)}
                x2={x2.toFixed(2)}
                y2={y2.toFixed(2)}
                stroke="currentColor"
                strokeWidth="1"
              />
            );
          })}
        </svg>

        {/* Smooth Saffron/Green Orbital Arc */}
        <svg
          viewBox="0 0 120 120"
          className="animate-ys-orbit absolute inset-0 h-full w-full"
          fill="none"
          aria-hidden="true"
        >
          <circle
            cx="60"
            cy="60"
            r="42"
            stroke="#FF9933"
            strokeWidth="3"
            strokeLinecap="round"
            strokeDasharray="68 200"
          />
          <circle
            cx="60"
            cy="60"
            r="42"
            stroke="#138808"
            strokeWidth="2.5"
            strokeLinecap="round"
            strokeDasharray="42 226"
            strokeDashoffset="-132"
          />
        </svg>

        {/* Civic Seal + Floating Lotus Bud Mascot */}
        <div
          className={cn(
            "relative z-10 flex items-center justify-center rounded-full border border-ink-navy/15 bg-surface-elevated shadow-xs",
            isCompact ? "h-14 w-14 p-1.5" : "h-20 w-20 p-2"
          )}
        >
          <img
            src="/assets/mascot/mascot-thinking.png"
            alt=""
            width={64}
            height={64}
            className={cn(
              "animate-ys-bob h-full w-full object-contain select-none",
            )}
          />
        </div>
      </div>

      {/* Brand Heading & Cycling Civic Status */}
      <div className={cn("mt-5 max-w-md space-y-1.5", isCompact && "mt-3")}>
        <p className="font-display text-lg font-semibold tracking-tight text-ink-navy sm:text-xl">
          {title ?? (lang === "hi" ? "योजनासाथी तैयार हो रहा है" : "YojanaSaathi")}
        </p>
        <p className="min-h-[1.5rem] text-sm font-medium text-slate-blue transition-opacity duration-300">
          {activeMessage}
        </p>
      </div>

      {/* Deterministic 3-Stage Pipeline Indicator */}
      {!isCompact && (
        <div
          className="mt-5 inline-flex items-center gap-2 rounded-full border border-ink-navy/10 bg-surface-elevated px-3.5 py-1.5"
          aria-hidden="true"
        >
          {PIPELINE_STAGES.map((stage, i) => {
            const isActive = i === stepIdx;
            return (
              <div key={stage.key} className="flex items-center gap-1.5">
                {i > 0 && <span className="text-ink-navy/20">›</span>}
                <span
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-xs font-semibold transition-colors duration-300",
                    isActive
                      ? "bg-ink-navy text-white"
                      : "text-slate-blue"
                  )}
                >
                  <span className={cn("h-1.5 w-1.5 rounded-full", stage.dot)} />
                  {stage.label}
                </span>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}
