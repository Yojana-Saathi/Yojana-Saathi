"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const AUDIT_ROWS = [
  {
    criterion: "Minimum Age",
    publishedRule: "Applicant age ≥ 18 years",
    citizenValue: "42 years",
    passed: true,
  },
  {
    criterion: "Annual Household Income",
    publishedRule: "Income ≤ ₹2,00,000 / year",
    citizenValue: "₹1,20,000 / year",
    passed: true,
  },
  {
    criterion: "State Residency",
    publishedRule: "Resident of Odisha or Central",
    citizenValue: "Odisha",
    passed: true,
  },
  {
    criterion: "Urban Housing Criteria",
    publishedRule: "Requires urban municipal ward",
    citizenValue: "Rural Gram Panchayat",
    passed: false,
  },
  {
    criterion: "Landholding Status",
    publishedRule: "Small / marginal farmer (≤ 2 ha)",
    citizenValue: "1.5 acres verified",
    passed: true,
  },
];

export function Features() {
  const sectionRef = useRef<HTMLElement>(null);
  const { lang } = useAccessibility();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".audit-row",
          { opacity: 0.25, x: -12 },
          {
            opacity: 1,
            x: 0,
            duration: 0.45,
            stagger: 0.14,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: ".audit-table",
              start: "top 82%",
              once: true,
            },
          }
        );
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative z-20 w-full bg-[#0B4F05] text-white py-16 sm:py-24"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:items-center">
          {/* Left Giant Statement */}
          <div className="lg:col-span-5 space-y-5">
            <h2 className="font-display text-[clamp(2.5rem,5vw,4.5rem)] font-semibold leading-[1.05] tracking-tight text-white">
              {lang === "hi" ? "शून्य AI अनुमान।" : "Zero AI guesswork."}
            </h2>
            <p className="text-base leading-relaxed text-emerald-100/90 sm:text-lg">
              {lang === "hi"
                ? "लैंग्वेज मॉडल कभी तय नहीं करते कि आप पात्र हैं या नहीं। हर मिलान एक पारदर्शी, नियम-आधारित तालिका से होकर गुजरता है।"
                : "Language models never decide whether you qualify. Every match runs through a deterministic, open-source rule table so you see the exact reason a rule passed—or failed."}
            </p>
            <div className="pt-2 flex flex-wrap gap-3 text-xs font-semibold">
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-white">
                <span className="h-2 w-2 rounded-full bg-emerald-300" aria-hidden="true" />
                {lang === "hi" ? "पात्र नियम" : "Passed rule"}
              </span>
              <span className="inline-flex items-center gap-2 rounded-full bg-white/12 px-3.5 py-1.5 text-white">
                <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                {lang === "hi" ? "अपात्र नियम" : "Failed / excluded rule"}
              </span>
            </div>
          </div>

          {/* Right Live Rule Audit Table */}
          <div className="audit-table lg:col-span-7 overflow-hidden rounded-2xl border border-white/15 bg-[#073803] shadow-xl">
            <div className="flex items-center justify-between border-b border-white/12 px-5 py-3.5 text-xs font-mono text-emerald-200">
              <span>RULE EVALUATION LOG · DETERMINISTIC ENGINE</span>
              <span>5 / 5 CHECKED</span>
            </div>

            <div className="divide-y divide-white/10">
              {AUDIT_ROWS.map((row) => (
                <div
                  key={row.criterion}
                  className="audit-row flex flex-col gap-2 px-5 py-4 sm:flex-row sm:items-center sm:justify-between"
                >
                  <div className="min-w-0">
                    <p className="text-sm font-semibold text-white">
                      {row.criterion}
                    </p>
                    <p className="text-xs text-emerald-100/75">
                      {row.publishedRule}
                    </p>
                  </div>

                  <div className="flex items-center justify-between gap-4 sm:justify-end">
                    <span className="font-mono text-xs text-emerald-100/90">
                      {row.citizenValue}
                    </span>
                    {row.passed ? (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-400/20 px-3 py-1 text-xs font-semibold text-emerald-200">
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                        </svg>
                        Pass
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full bg-saffron px-3 py-1 text-xs font-semibold text-ink-navy">
                        <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.5} aria-hidden="true">
                          <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                        </svg>
                        Fail
                      </span>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
