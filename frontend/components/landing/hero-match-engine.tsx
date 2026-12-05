"use client";

import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import gsap from "gsap";
import { cn } from "@/lib/utils";

interface PersonaScheme {
  id: string;
  name: string;
  benefit: string;
  score: number;
  status: "High confidence" | "Rules verified" | "1 doc missing";
  tone: "green" | "blue" | "saffron";
}

interface Persona {
  id: string;
  chip: string;
  name: string;
  summary: string;
  state: string;
  income: string;
  schemes: PersonaScheme[];
}

const PERSONAS: Persona[] = [
  {
    id: "farmer",
    chip: "Farmer, Odisha",
    name: "Ramesh Behera",
    summary: "Smallholder farmer · 1.5 acres · Age 42",
    state: "Odisha",
    income: "₹1.2L / yr",
    schemes: [
      {
        id: "pm-kisan",
        name: "PM-KISAN Samman Nidhi",
        benefit: "₹6,000 / year direct income",
        score: 96,
        status: "High confidence",
        tone: "green",
      },
      {
        id: "kalia",
        name: "KALIA Farmer Support",
        benefit: "₹10,000 / year cultivation aid",
        score: 91,
        status: "Rules verified",
        tone: "blue",
      },
      {
        id: "pmay-g",
        name: "PM Awas Yojana (Gramin)",
        benefit: "₹1.20 Lakh housing grant",
        score: 64,
        status: "1 doc missing",
        tone: "saffron",
      },
    ],
  },
  {
    id: "student",
    chip: "Student, Bihar",
    name: "Anjali Kumari",
    summary: "Undergraduate · First-gen · Age 19",
    state: "Bihar",
    income: "₹1.8L / yr",
    schemes: [
      {
        id: "pms-bihar",
        name: "Post-Matric Scholarship",
        benefit: "Tuition + ₹15,000 / yr stipend",
        score: 94,
        status: "High confidence",
        tone: "green",
      },
      {
        id: "bscc",
        name: "Bihar Student Credit Card",
        benefit: "Up to ₹4 Lakh education loan",
        score: 88,
        status: "Rules verified",
        tone: "blue",
      },
      {
        id: "pm-jay",
        name: "Ayushman Bharat PM-JAY",
        benefit: "₹5 Lakh family health cover",
        score: 72,
        status: "1 doc missing",
        tone: "saffron",
      },
    ],
  },
  {
    id: "widow",
    chip: "Widow, Gujarat",
    name: "Kamuben Patel",
    summary: "Homemaker · Rural household · Age 54",
    state: "Gujarat",
    income: "₹85,000 / yr",
    schemes: [
      {
        id: "ganga-swarupa",
        name: "Ganga Swarupa Pension",
        benefit: "₹1,250 / month direct pension",
        score: 97,
        status: "High confidence",
        tone: "green",
      },
      {
        id: "pm-jay",
        name: "Ayushman Bharat PM-JAY",
        benefit: "₹5 Lakh cashless hospitalization",
        score: 89,
        status: "Rules verified",
        tone: "blue",
      },
      {
        id: "ujjwala",
        name: "PM Ujjwala Yojana",
        benefit: "Free LPG connection + refill subsidy",
        score: 76,
        status: "1 doc missing",
        tone: "saffron",
      },
    ],
  },
  {
    id: "vendor",
    chip: "Street vendor, Delhi",
    name: "Imran Siddiqui",
    summary: "Vegetable vendor · Urban · Age 35",
    state: "Delhi",
    income: "₹1.6L / yr",
    schemes: [
      {
        id: "svanidhi",
        name: "PM SVANidhi Micro-Credit",
        benefit: "₹10,000–₹50,000 working capital",
        score: 95,
        status: "High confidence",
        tone: "green",
      },
      {
        id: "pm-sby",
        name: "PM Suraksha Bima Yojana",
        benefit: "₹2 Lakh accident cover @ ₹20/yr",
        score: 90,
        status: "Rules verified",
        tone: "blue",
      },
      {
        id: "pmsym",
        name: "PM Shram Yogi Maandhan",
        benefit: "₹3,000 / month pension after 60",
        score: 68,
        status: "1 doc missing",
        tone: "saffron",
      },
    ],
  },
];

function AnimatedScoreRing({
  target,
  tone,
}: {
  target: number;
  tone: "green" | "blue" | "saffron";
}) {
  const shouldReduceMotion = useReducedMotion();
  const [display, setDisplay] = useState(target);
  const r = 20;
  const circ = 2 * Math.PI * r;
  const dashOffset = circ - (display / 100) * circ;

  useEffect(() => {
    if (shouldReduceMotion) {
      setDisplay(target);
      return;
    }
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: target,
      duration: 0.75,
      ease: "power2.out",
      onUpdate: () => setDisplay(Math.round(obj.val)),
    });
    return () => {
      tween.kill();
    };
  }, [target, shouldReduceMotion]);

  const strokeColor =
    tone === "green" ? "#138808" : tone === "blue" ? "#163A70" : "#9A5B00";
  const textColor =
    tone === "green"
      ? "text-india-green-text"
      : tone === "blue"
        ? "text-chakra-blue"
        : "text-amber-caution";

  return (
    <div className="relative flex h-12 w-12 shrink-0 items-center justify-center">
      <svg className="h-12 w-12 -rotate-90" viewBox="0 0 48 48" aria-hidden="true">
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          className="text-ink-navy/10"
        />
        <circle
          cx="24"
          cy="24"
          r={r}
          fill="none"
          stroke={strokeColor}
          strokeWidth="4"
          strokeDasharray={circ}
          strokeDashoffset={dashOffset}
          strokeLinecap="round"
        />
      </svg>
      <span className={cn("absolute font-mono text-xs font-bold tabular-nums", textColor)}>
        {display}%
      </span>
    </div>
  );
}

export function HeroMatchEngine() {
  const [activeIdx, setActiveIdx] = useState(0);
  const [userInteracted, setUserInteracted] = useState(false);
  const shouldReduceMotion = useReducedMotion();
  const wrapperRef = useRef<HTMLDivElement>(null);
  const cardsGroupRef = useRef<HTMLDivElement>(null);

  const persona = PERSONAS[activeIdx];

  // Auto-cycle every 5s until user interacts
  useEffect(() => {
    if (userInteracted || shouldReduceMotion) return;
    const timer = setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % PERSONAS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, [userInteracted, shouldReduceMotion]);

  // Desktop-only subtle mouse parallax
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const container = wrapperRef.current;
        const target = cardsGroupRef.current;
        if (!container || !target) return;

        const xTo = gsap.quickTo(target, "x", { duration: 0.5, ease: "power3.out" });
        const yTo = gsap.quickTo(target, "y", { duration: 0.5, ease: "power3.out" });

        const onMove = (e: MouseEvent) => {
          const rect = container.getBoundingClientRect();
          const rx = ((e.clientX - rect.left) / rect.width - 0.5) * 14;
          const ry = ((e.clientY - rect.top) / rect.height - 0.5) * 10;
          xTo(rx);
          yTo(ry);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        container.addEventListener("mousemove", onMove, { passive: true });
        container.addEventListener("mouseleave", onLeave);

        return () => {
          container.removeEventListener("mousemove", onMove);
          container.removeEventListener("mouseleave", onLeave);
        };
      }
    );

    return () => mm.revert();
  }, []);

  const handleSelectPersona = (idx: number) => {
    setUserInteracted(true);
    setActiveIdx(idx);
  };

  return (
    <div ref={wrapperRef} className="relative w-full">
      {/* Top Bar: Sample label + Persona Chips */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-navy/15 bg-surface-elevated px-3 py-1 text-xs font-semibold text-ink-navy">
          <span className="h-2 w-2 rounded-full bg-india-green" aria-hidden="true" />
          Sample · Live rule match
        </span>

        <div className="flex flex-wrap gap-1.5" role="group" aria-label="Sample citizen personas">
          {PERSONAS.map((p, idx) => {
            const isActive = idx === activeIdx;
            return (
              <button
                key={p.id}
                type="button"
                onClick={() => handleSelectPersona(idx)}
                aria-pressed={isActive}
                className={cn(
                  "rounded-full border px-3 py-1.5 text-xs font-semibold transition-colors cursor-pointer",
                  isActive
                    ? "border-ink-navy bg-ink-navy text-white"
                    : "border-ink-navy/15 bg-surface-elevated text-ink-navy hover:border-chakra-blue/50"
                )}
              >
                {p.chip}
              </button>
            );
          })}
        </div>
      </div>

      {/* Match Engine Stage */}
      <div className="relative grid grid-cols-1 items-center gap-4 lg:grid-cols-[230px_1fr] lg:gap-8">
        {/* Profile Card */}
        <motion.div
          key={persona.id}
          initial={shouldReduceMotion ? false : { opacity: 0.75, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.25 }}
          className="relative z-10 overflow-hidden rounded-2xl border border-ink-navy/15 bg-surface-elevated p-5 shadow-sm"
        >
          <div className="absolute inset-x-0 top-0 h-[3px] tricolor-strip" aria-hidden="true" />
          <div className="mb-3 flex items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-saffron/25 font-display text-base font-bold text-ink-navy">
              {persona.name[0]}
            </div>
            <div className="min-w-0">
              <p className="truncate font-display text-base font-semibold text-ink-navy">
                {persona.name}
              </p>
              <p className="text-xs font-medium text-chakra-blue">Citizen profile</p>
            </div>
          </div>

          <p className="text-sm leading-snug text-slate-blue">{persona.summary}</p>

          <div className="mt-4 space-y-2 border-t border-ink-navy/10 pt-3 text-sm">
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-blue">State</span>
              <span className="font-semibold text-ink-navy">{persona.state}</span>
            </div>
            <div className="flex items-center justify-between gap-2">
              <span className="text-slate-blue">Income</span>
              <span className="font-mono font-semibold text-ink-navy tabular-nums">
                {persona.income}
              </span>
            </div>
          </div>
        </motion.div>

        {/* Desktop Connecting SVG Paths with Traveling Pulse */}
        <svg
          className="pointer-events-none absolute left-[220px] top-1/2 hidden h-[260px] w-[48px] -translate-y-1/2 lg:block"
          viewBox="0 0 48 260"
          fill="none"
          aria-hidden="true"
        >
          <path
            d="M 0 130 C 20 130, 24 38, 48 38"
            stroke="#138808"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity="0.7"
          />
          <path
            d="M 0 130 L 48 130"
            stroke="#163A70"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity="0.7"
          />
          <path
            d="M 0 130 C 20 130, 24 222, 48 222"
            stroke="#9A5B00"
            strokeWidth="2"
            strokeDasharray="4 4"
            opacity="0.7"
          />
          {!shouldReduceMotion && (
            <>
              <circle r="3.5" fill="#138808">
                <animateMotion dur="2s" repeatCount="indefinite" path="M 0 130 C 20 130, 24 38, 48 38" />
              </circle>
              <circle r="3.5" fill="#163A70">
                <animateMotion dur="2.2s" repeatCount="indefinite" path="M 0 130 L 48 130" />
              </circle>
              <circle r="3.5" fill="#9A5B00">
                <animateMotion dur="2.5s" repeatCount="indefinite" path="M 0 130 C 20 130, 24 222, 48 222" />
              </circle>
            </>
          )}
        </svg>

        {/* 3 Scheme Match Cards with FLIP layout transition */}
        <div ref={cardsGroupRef} className="space-y-3 lg:min-w-[360px]">
          {persona.schemes.map((scheme) => {
            const borderClass =
              scheme.tone === "green"
                ? "border-india-green/35"
                : scheme.tone === "blue"
                  ? "border-chakra-blue/30"
                  : "border-amber-caution/35";
            const badgeClass =
              scheme.tone === "green"
                ? "bg-verified-teal-50 text-india-green-text"
                : scheme.tone === "blue"
                  ? "bg-slate-blue-50 text-chakra-blue"
                  : "bg-caution-amber-50 text-amber-caution";

            return (
              <motion.div
                key={scheme.id}
                layout={!shouldReduceMotion}
                transition={{ type: "spring", stiffness: 320, damping: 28 }}
                className={cn(
                  "flex items-center gap-4 rounded-2xl border bg-surface-elevated p-4 shadow-xs",
                  borderClass
                )}
              >
                <AnimatedScoreRing target={scheme.score} tone={scheme.tone} />

                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-display text-base font-semibold text-ink-navy">
                      {scheme.name}
                    </p>
                    <span
                      className={cn(
                        "rounded-full px-2.5 py-0.5 text-xs font-semibold",
                        badgeClass
                      )}
                    >
                      {scheme.status}
                    </span>
                  </div>
                  <p className="mt-1 text-sm text-slate-blue">{scheme.benefit}</p>
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
