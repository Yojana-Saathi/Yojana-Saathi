"use client";

import { useState } from "react";
import { cn } from "@/lib/utils";
import { SITE_STATS } from "@/lib/site-stats";
import { useAccessibility } from "@/contexts/AccessibilityContext";

const faqs = [
  {
    q: "Is YojanaSaathi a government website?",
    a: "No. YojanaSaathi is an independent, open-source civic tech project built by community contributors. We are not affiliated with the Government of India or any state government. Always verify final eligibility on the official scheme portal before applying.",
  },
  {
    q: "How is my eligibility calculated?",
    a: "By a deterministic rule engine — not an AI or LLM. Every eligibility decision compares your profile against published scheme rules (age limits, income thresholds, residency requirements, and occupation). You receive a clear reason for every match and exclusion.",
  },
  {
    q: "Is my personal data safe?",
    a: "Yes. Your profile and document checklist data are encrypted in transit and at rest. We never share or sell your personal information, and you can delete your account and all associated data at any time.",
  },
  {
    q: "Which schemes are covered?",
    a: `We currently map ${SITE_STATS.totalSchemesDisplay} central and state welfare schemes across ${SITE_STATS.statesAndUTsDisplay} states and union territories—spanning agriculture, housing, health, education, pension, livelihood, and women & child welfare.`,
  },
  {
    q: "Does matching here guarantee I will receive benefits?",
    a: "No. Our eligibility check tells you which schemes you likely qualify for based on published rules. Final approval always rests with the respective government department or authority.",
  },
  {
    q: "How is this different from a regular AI chatbot?",
    a: "We never ask a language model to guess your eligibility. The matching engine is 100% deterministic—the same profile always produces the exact same results. AI Saathi is used only to explain scheme rules and answer questions in plain language.",
  },
];

export function FAQ() {
  const [open, setOpen] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const { lang } = useAccessibility();

  const handleToggle = (i: number, q: string) => {
    const next = open === i ? null : i;
    setOpen(next);
    setAnnouncement(next !== null ? `Expanded: ${q}` : `Collapsed: ${q}`);
  };

  return (
    <section className="border-t border-ink-navy/10 bg-surface-muted/65 py-16 sm:py-24">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left: Real People Sketches + Editorial Intro */}
          <div className="lg:col-span-5 space-y-6">
            <div>
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-navy sm:text-4xl">
                {lang === "hi" ? "नागरिकों के सामान्य प्रश्न" : "Built for real citizens, answered plainly"}
              </h2>
              <p className="mt-3 text-base leading-relaxed text-slate-blue">
                {lang === "hi"
                  ? "पात्रता, डेटा सुरक्षा और योजना विवरण से जुड़े आपके प्रमुख सवालों के स्पष्ट उत्तर।"
                  : "Whether you are a smallholder farmer, student, artisan, or mother navigating welfare portals—here is how YojanaSaathi works for you."}
              </p>
            </div>

            {/* Real Citizen Editorial Photos */}
            <div className="grid grid-cols-2 gap-4 pt-2">
              <div className="group overflow-hidden rounded-2xl border border-ink-navy/12 bg-surface-elevated shadow-xs">
                <div className="relative h-52 w-full overflow-hidden bg-surface-muted">
                  <img
                    src="/assets/categories/agriculture.jpg"
                    alt="Indian farmer standing in a sunlit crop field"
                    width={260}
                    height={208}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-navy/40 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <p className="py-2.5 text-center text-xs font-semibold text-ink-navy">
                  {lang === "hi" ? "श्रमिक और किसान" : "Workers & Farmers"}
                </p>
              </div>
              <div className="group overflow-hidden rounded-2xl border border-ink-navy/12 bg-surface-elevated shadow-xs">
                <div className="relative h-52 w-full overflow-hidden bg-surface-muted">
                  <img
                    src="/assets/categories/women-child.jpg"
                    alt="Indian mother and daughter smiling together"
                    width={260}
                    height={208}
                    loading="lazy"
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-105"
                  />
                  <div
                    className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-navy/40 via-transparent to-transparent"
                    aria-hidden="true"
                  />
                </div>
                <p className="py-2.5 text-center text-xs font-semibold text-ink-navy">
                  {lang === "hi" ? "महिलाएँ और परिवार" : "Women & Families"}
                </p>
              </div>
            </div>
          </div>

          {/* Right: Refined Accordion (all collapsed on load, grid-template-rows animation) */}
          <div className="lg:col-span-7 space-y-3">
            <div className="sr-only" aria-live="polite">
              {announcement}
            </div>
            {faqs.map((faq, i) => {
              const isOpen = open === i;
              const panelId = `faq-panel-${i}`;
              const btnId = `faq-btn-${i}`;
              return (
                <div
                  key={faq.q}
                  className={cn(
                    "rounded-2xl border transition-colors",
                    isOpen
                      ? "border-chakra-blue/40 bg-surface-elevated shadow-xs"
                      : "border-ink-navy/12 bg-surface-elevated/80 hover:border-ink-navy/25"
                  )}
                >
                  <button
                    id={btnId}
                    type="button"
                    onClick={() => handleToggle(i, faq.q)}
                    aria-expanded={isOpen}
                    aria-controls={panelId}
                    className="flex w-full items-center justify-between gap-4 px-5 py-4 text-left cursor-pointer"
                  >
                    <span className="font-display text-base font-semibold text-ink-navy sm:text-lg">
                      {faq.q}
                    </span>
                    <svg
                      className={cn(
                        "h-5 w-5 shrink-0 text-chakra-blue transition-transform duration-200",
                        isOpen && "rotate-180"
                      )}
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth={2}
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      aria-hidden="true"
                    >
                      <path d="M6 9l6 6 6-6" />
                    </svg>
                  </button>

                  <div
                    id={panelId}
                    role="region"
                    aria-labelledby={btnId}
                    className={cn(
                      "grid transition-[grid-template-rows,opacity] duration-300 ease-out",
                      isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0"
                    )}
                  >
                    <div className="overflow-hidden">
                      <div className="border-t border-ink-navy/10 px-5 pb-4 pt-3">
                        <p className="text-sm sm:text-base leading-relaxed text-slate-blue">
                          {faq.a}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
