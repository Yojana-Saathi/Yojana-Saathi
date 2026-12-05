"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { cn } from "@/lib/utils";
import { SITE_STATS } from "@/lib/site-stats";
import { useAccessibility } from "@/contexts/AccessibilityContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const STEPS = [
  {
    num: "01",
    title: "Citizen Profile",
    titleHi: "नागरिक प्रोफ़ाइल",
    desc: "Fill in your basic details once. Every field is encrypted client-side—no repeated portals or OTP walls.",
    descHi: "अपनी बुनियादी जानकारी एक बार भरें। सारा डेटा एन्क्रिप्टेड रहता है।",
  },
  {
    num: "02",
    title: "Rule Evaluation",
    titleHi: "नियम मूल्यांकन",
    desc: `Our deterministic engine checks ${SITE_STATS.totalSchemesDisplay} schemes row by row against published rules and ranks your best matches.`,
    descHi: `${SITE_STATS.totalSchemesDisplay} योजनाओं के नियमों की क्रमवार जाँच और रैंकिंग।`,
  },
  {
    num: "03",
    title: "Checklist & Draft",
    titleHi: "दस्तावेज़ और आवेदन",
    desc: "See missing documents at a glance, review your pre-filled application letter, and sign with confidence.",
    descHi: "ज़रूरी दस्तावेज़ देखें और पूर्व-भरा आवेदन पत्र डाउनलोड करें।",
  },
];

const PROFILE_FIELDS = [
  { label: "Full Name", value: "Ramesh Behera" },
  { label: "State & District", value: "Khordha, Odisha" },
  { label: "Annual Income", value: "₹1,20,000 / year" },
  { label: "Occupation & Land", value: "Smallholder Farmer · 1.5 Acres" },
];

const RULE_ROWS = [
  { label: "Age ≥ 18 years", val: "42 yrs", status: "pass" as const },
  { label: "Income cap ≤ ₹2.0L", val: "₹1.2L", status: "pass" as const },
  { label: "Land holding ≤ 2 ha", val: "1.5 acres", status: "pass" as const },
  { label: "Urban BPL housing", val: "Rural GP", status: "fail" as const },
  { label: "State residency", val: "Odisha", status: "pass" as const },
];

const SCHEMES_RANKED = [
  { id: "pm-kisan", name: "PM-KISAN", benefit: "₹6,000/yr", score: 96, color: "#138808" },
  { id: "kalia", name: "KALIA Odisha", benefit: "₹10,000/yr", score: 91, color: "#163A70" },
  { id: "pmay", name: "PM Awas", benefit: "₹1.20L", score: 64, color: "#9A5B00" },
];

function ScoreRingMini({ pct, color }: { pct: number; color: string }) {
  const r = 18;
  const circ = 2 * Math.PI * r;
  const offset = circ - (pct / 100) * circ;
  return (
    <svg className="h-12 w-12 -rotate-90 shrink-0" viewBox="0 0 44 44" aria-hidden="true">
      <circle cx="22" cy="22" r={r} fill="none" stroke="#E2E8F0" strokeWidth="4" />
      <circle
        cx="22"
        cy="22"
        r={r}
        fill="none"
        stroke={color}
        strokeWidth="4"
        strokeDasharray={circ}
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
    </svg>
  );
}

export function HowItWorks() {
  const sectionRef = useRef<HTMLElement>(null);
  const [progress, setProgress] = useState(0);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [mobileStep, setMobileStep] = useState(0);
  const { lang } = useAccessibility();

  useEffect(() => {
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          ScrollTrigger.create({
            trigger: sectionRef.current,
            start: "top 67px",
            end: "+=2100",
            pin: true,
            pinSpacing: true,
            anticipatePin: 1,
            invalidateOnRefresh: true,
            scrub: 0.25,
            onUpdate: (self) => {
              setProgress(self.progress);
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Determine effective progress (if reducedMotion, show completed state of active mobileStep or step 1)
  const effectiveP = reducedMotion ? 1 : progress;
  const activeStep = reducedMotion
    ? mobileStep
    : effectiveP < 0.34
      ? 0
      : effectiveP < 0.68
        ? 1
        : 2;

  // Step 1 local progress (0 -> 1 across 0.00 -> 0.34)
  const p1 = reducedMotion ? 1 : Math.min(1, Math.max(0, effectiveP / 0.32));
  // Step 2 local progress (0 -> 1 across 0.34 -> 0.68)
  const p2 = reducedMotion ? 1 : Math.min(1, Math.max(0, (effectiveP - 0.34) / 0.32));
  // Step 3 local progress (0 -> 1 across 0.68 -> 1.00)
  const p3 = reducedMotion ? 1 : Math.min(1, Math.max(0, (effectiveP - 0.68) / 0.30));

  // Subtle 3D tilt following scroll progress (transform-only)
  const tiltY = reducedMotion ? 0 : (effectiveP - 0.5) * -5;
  const tiltX = reducedMotion ? 0 : Math.sin(effectiveP * Math.PI) * 2;

  const pctComplete = Math.round(p1 * 100);

  return (
    <section
      id="how-it-works"
      ref={sectionRef}
      className="relative z-10 scroll-mt-[67px] overflow-hidden bg-[#0A1640] text-white py-14 lg:py-0 lg:h-[calc(100svh-67px)] lg:flex lg:items-center"
    >
      {/* Faint Architectural Grid */}
      <div
        className="pointer-events-none absolute inset-0 opacity-[0.06]"
        style={{
          backgroundImage:
            "linear-gradient(#ffffff 1px, transparent 1px), linear-gradient(90deg, #ffffff 1px, transparent 1px)",
          backgroundSize: "48px 48px",
        }}
        aria-hidden="true"
      />

      {/* Huge Cropped Chakra at ~6% opacity behind right side */}
      <div
        className="pointer-events-none absolute -right-48 top-1/2 h-[820px] w-[820px] -translate-y-1/2 opacity-[0.06]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 820 820" className="h-full w-full" fill="none">
          <circle cx="410" cy="410" r="390" stroke="#FFFFFF" strokeWidth="3" />
          <circle cx="410" cy="410" r="90" stroke="#FFFFFF" strokeWidth="2" />
          {Array.from({ length: 24 }).map((_, i) => {
            const a = (i * 15 * Math.PI) / 180;
            return (
              <line
                key={i}
                x1={410 + Math.cos(a) * 90}
                y1={410 + Math.sin(a) * 90}
                x2={410 + Math.cos(a) * 390}
                y2={410 + Math.sin(a) * 390}
                stroke="#FFFFFF"
                strokeWidth="1.5"
              />
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* LEFT COLUMN (40%): Giant Outlined Numerals + Tricolor Progress Rail */}
          <div className="lg:col-span-5 space-y-6">
            <div className="flex items-center justify-between gap-3">
              <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3.5 py-1 text-xs font-semibold text-saffron">
                {lang === "hi" ? "यह कैसे काम करता है" : "How YojanaSaathi Works"}
              </span>
              <span className="hidden lg:inline-flex items-center gap-1.5 font-mono text-xs text-slate-300">
                Scroll · {Math.round(effectiveP * 100)}%
              </span>
            </div>

            <div className="relative pl-8 space-y-5">
              {/* Vertical Tricolor Progress Rail */}
              <div
                className="absolute bottom-3 left-2.5 top-3 w-1 rounded-full bg-white/15 overflow-hidden"
                aria-hidden="true"
              >
                <div
                  className="w-full h-full origin-top"
                  style={{
                    background: "linear-gradient(180deg, #FF9933 0%, #FFFFFF 50%, #138808 100%)",
                    transform: `scaleY(${Math.max(0.08, effectiveP)})`,
                  }}
                />
              </div>

              {/* Chakra-shaped Traveling Dot */}
              <div
                className="pointer-events-none absolute left-0 top-3 flex h-6 w-6 items-center justify-center rounded-full border-2 border-saffron bg-[#0A1640] shadow-md transition-transform duration-75"
                style={{
                  transform: `translateY(${Math.min(210, effectiveP * 210)}px)`,
                }}
                aria-hidden="true"
              >
                <span className="h-2 w-2 rounded-full bg-white" />
              </div>

              {STEPS.map((step, idx) => {
                const isActive = activeStep === idx;
                return (
                  <button
                    key={step.num}
                    type="button"
                    onClick={() => setMobileStep(idx)}
                    className="block w-full text-left cursor-pointer focus-visible:outline-2 focus-visible:outline-saffron"
                  >
                    <div className="flex items-baseline gap-4">
                      <span
                        className="font-display text-4xl sm:text-5xl font-bold leading-none transition-colors duration-200"
                        style={
                          isActive
                            ? { color: "#FF9933" }
                            : {
                                color: "transparent",
                                WebkitTextStroke: "1.5px rgba(255,255,255,0.28)",
                              }
                        }
                      >
                        {step.num}
                      </span>
                      <h2
                        className={cn(
                          "font-display text-xl sm:text-2xl font-semibold transition-opacity duration-200",
                          isActive ? "text-white opacity-100" : "text-white/45"
                        )}
                      >
                        {lang === "hi" ? step.titleHi : step.title}
                      </h2>
                    </div>

                    <div
                      className={cn(
                        "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                        isActive ? "grid-rows-[1fr] opacity-100 mt-2" : "grid-rows-[0fr] opacity-0"
                      )}
                    >
                      <div className="overflow-hidden">
                        <p className="text-sm sm:text-base leading-relaxed text-slate-300">
                          {lang === "hi" ? step.descHi : step.desc}
                        </p>
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>
          </div>

          {/* RIGHT COLUMN (60%): Large 72vh Performing Workbench */}
          <div className="lg:col-span-7 relative">
            {/* Soft Saffron & Green Glow Behind */}
            <div
              className="pointer-events-none absolute -left-10 -top-10 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ background: "radial-gradient(circle, #FF9933 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-10 -right-10 h-72 w-72 rounded-full opacity-25 blur-3xl"
              style={{ background: "radial-gradient(circle, #138808 0%, transparent 70%)" }}
              aria-hidden="true"
            />

            <div
              className="relative flex flex-col overflow-hidden rounded-3xl border border-white/20 bg-white text-ink-navy shadow-[0_30px_90px_rgba(0,0,0,0.55)] lg:h-[72vh] min-h-[480px]"
              style={{
                transform: `perspective(1200px) rotateY(${tiltY}deg) rotateX(${tiltX}deg)`,
                transition: "transform 0.12s ease-out",
              }}
            >
              {/* Workbench Chrome Bar */}
              <div className="h-[3px] w-full tricolor-strip shrink-0" aria-hidden="true" />
              <div className="flex items-center justify-between border-b border-ink-navy/10 bg-surface-muted/70 px-5 py-3 shrink-0">
                <div className="flex items-center gap-2.5">
                  <span className="rounded-full bg-ink-navy px-2.5 py-0.5 text-xs font-semibold text-white">
                    Sample
                  </span>
                  <span className="font-mono text-sm font-semibold text-ink-navy">
                    Workbench · Step {STEPS[activeStep].num}
                  </span>
                </div>
                <span className="font-mono text-sm font-semibold text-india-green-text">
                  {activeStep === 0
                    ? `${pctComplete}% filled`
                    : activeStep === 1
                      ? "Deterministic audit"
                      : "Draft ready"}
                </span>
              </div>

              {/* Workbench Stage Body (>= 14px text everywhere) */}
              <div className="relative flex-1 overflow-hidden p-5 sm:p-7 flex flex-col justify-center">
                {/* STEP 1: Self-Typing Profile Form */}
                {activeStep === 0 && (
                  <div className="space-y-5">
                    <div className="flex items-center justify-between gap-3">
                      <h3 className="font-display text-xl sm:text-2xl font-semibold text-ink-navy">
                        Citizen Profile Intake
                      </h3>
                      <span
                        className={cn(
                          "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-sm font-semibold transition-opacity duration-200",
                          p1 > 0.85
                            ? "bg-verified-teal-50 text-india-green-text opacity-100"
                            : "bg-surface-muted text-slate-blue opacity-70"
                        )}
                      >
                        <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M12 15v2m-6 4h12a2 2 0 002-2v-6a2 2 0 00-2-2H6a2 2 0 00-2 2v6a2 2 0 002 2zm10-10V7a4 4 0 00-8 0v4h8z" />
                        </svg>
                        {p1 > 0.85 ? "Encrypted" : "Filling…"}
                      </span>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {PROFILE_FIELDS.map((field, idx) => {
                        const sliceStart = idx * 0.22;
                        const sliceEnd = sliceStart + 0.22;
                        const localP = Math.min(1, Math.max(0, (p1 - sliceStart) / (sliceEnd - sliceStart)));
                        const charCount = Math.round(localP * field.value.length);
                        const typed = field.value.slice(0, charCount);
                        const isFocused = localP > 0 && localP < 1;

                        return (
                          <div
                            key={field.label}
                            className={cn(
                              "rounded-xl border p-4 transition-colors",
                              isFocused
                                ? "border-saffron ring-2 ring-saffron/40 bg-warm-paper"
                                : "border-ink-navy/15 bg-warm-paper/60"
                            )}
                          >
                            <p className="text-sm font-medium text-slate-blue">{field.label}</p>
                            <p className="mt-1.5 min-h-[24px] font-sans text-base font-semibold text-ink-navy">
                              {typed || <span className="text-ink-navy/30">Waiting…</span>}
                            </p>
                          </div>
                        );
                      })}
                    </div>

                    <div className="space-y-2 pt-2">
                      <div className="flex justify-between text-sm font-semibold text-ink-navy">
                        <span>Profile completion</span>
                        <span className="font-mono tabular-nums">{pctComplete}%</span>
                      </div>
                      <div className="h-2.5 w-full overflow-hidden rounded-full bg-ink-navy/10">
                        <div
                          className="h-full origin-left rounded-full bg-india-green transition-transform duration-75"
                          style={{ transform: `scaleX(${Math.max(0.03, p1)})` }}
                        />
                      </div>
                    </div>
                  </div>
                )}

                {/* STEP 2: Rule Table Evaluation + Score Rings */}
                {activeStep === 1 && (
                  <div className="space-y-4">
                    <div className="divide-y divide-ink-navy/10 rounded-2xl border border-ink-navy/12 bg-warm-paper/60">
                      {RULE_ROWS.map((row, idx) => {
                        const threshold = idx * 0.16;
                        const evaluated = p2 >= threshold + 0.12;
                        const evaluating = p2 >= threshold && !evaluated;
                        return (
                          <div
                            key={row.label}
                            className="flex items-center justify-between gap-3 px-4 py-2.5 text-sm sm:text-base"
                          >
                            <span className="font-medium text-ink-navy">{row.label}</span>
                            <div className="flex items-center gap-3">
                              <span className="font-mono text-sm text-slate-blue">{row.val}</span>
                              {evaluated ? (
                                row.status === "pass" ? (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-verified-teal-50 px-2.5 py-0.5 text-sm font-semibold text-india-green-text">
                                    ✓ Pass
                                  </span>
                                ) : (
                                  <span className="inline-flex items-center gap-1 rounded-full bg-saffron px-2.5 py-0.5 text-sm font-semibold text-ink-navy">
                                    ✕ Fail
                                  </span>
                                )
                              ) : evaluating ? (
                                <span className="inline-block h-4 w-4 animate-spin rounded-full border-2 border-chakra-blue/30 border-t-chakra-blue" />
                              ) : (
                                <span className="text-sm text-ink-navy/35">Queued</span>
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    {/* Match Score Rings */}
                    <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                      {SCHEMES_RANKED.map((s) => {
                        const ringPct = Math.round(s.score * Math.min(1, p2 * 1.25));
                        return (
                          <div
                            key={s.id}
                            className="flex items-center gap-3 rounded-xl border border-ink-navy/12 bg-warm-paper p-3"
                          >
                            <ScoreRingMini pct={ringPct} color={s.color} />
                            <div className="min-w-0">
                              <p className="truncate font-display text-base font-semibold text-ink-navy">
                                {s.name}
                              </p>
                              <p className="font-mono text-sm font-bold text-slate-blue tabular-nums">
                                {ringPct}% · {s.benefit}
                              </p>
                            </div>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* STEP 3: Document Checklist + Sliding Letter + Signature + Stamp */}
                {activeStep === 2 && (
                  <div className="grid gap-5 sm:grid-cols-2 items-center">
                    {/* Checklist */}
                    <div className="space-y-3 rounded-2xl border border-ink-navy/12 bg-warm-paper p-5">
                      <h4 className="font-display text-lg font-semibold text-ink-navy">
                        PM-KISAN Checklist
                      </h4>
                      {[
                        { name: "Aadhaar Card", ready: true },
                        { name: "Bank Passbook", ready: true },
                        { name: "Land Record (RoR)", ready: false },
                      ].map((doc) => (
                        <div
                          key={doc.name}
                          className="flex items-center justify-between border-b border-ink-navy/10 py-2.5 text-sm sm:text-base last:border-0"
                        >
                          <span className="font-medium text-ink-navy">{doc.name}</span>
                          {doc.ready ? (
                            <span className="font-semibold text-india-green-text">✓ Ready</span>
                          ) : (
                            <span className="inline-flex items-center gap-1.5 font-semibold text-amber-caution">
                              <span className="h-2.5 w-2.5 rounded-full bg-saffron animate-pulse" />
                              Missing
                            </span>
                          )}
                        </div>
                      ))}
                    </div>

                    {/* Pre-filled Letter + Signature Draw + Stamp */}
                    <div className="relative rounded-2xl border border-chakra-blue/25 bg-warm-paper p-5 space-y-3">
                      <p className="text-sm font-semibold text-chakra-blue">
                        Pre-Filled Application Letter
                      </p>
                      <p className="font-mono text-sm leading-relaxed text-ink-navy">
                        To: Nodal Officer, Khordha
                        <br />
                        Applicant: Ramesh Behera
                        <br />
                        Scheme: PM-KISAN Samman Nidhi
                      </p>

                      {/* Handwritten Signature SVG */}
                      <div className="pt-2 border-t border-ink-navy/10">
                        <p className="text-sm text-slate-blue mb-1">Applicant Signature</p>
                        <svg viewBox="0 0 220 44" className="h-10 w-44" fill="none" aria-hidden="true">
                          <path
                            d="M8 32 C 26 8, 38 36, 56 22 C 74 10, 84 34, 106 20 C 122 10, 140 28, 172 18 C 188 14, 200 22, 212 18"
                            stroke="#0B1E3D"
                            strokeWidth="2.4"
                            strokeLinecap="round"
                            strokeDasharray="280"
                            strokeDashoffset={Math.round((1 - Math.min(1, p3 * 1.4)) * 280)}
                          />
                        </svg>
                      </div>

                      {/* Ready to Submit Stamp */}
                      <div
                        className="inline-block rounded-lg border-2 border-india-green bg-verified-teal-50 px-3.5 py-1.5 font-mono text-sm font-bold text-india-green-text transition-transform duration-200"
                        style={{
                          opacity: p3 > 0.65 ? 1 : 0,
                          transform: p3 > 0.65 ? "scale(1) rotate(-2deg)" : "scale(1.2) rotate(-6deg)",
                        }}
                      >
                        ✓ READY TO SUBMIT
                      </div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
