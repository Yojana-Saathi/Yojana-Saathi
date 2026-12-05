"use client";

import { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { SITE_STATS } from "@/lib/site-stats";
import { useAccessibility } from "@/contexts/AccessibilityContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const CTA_COPY = {
  en: {
    line1: "Stop guessing.",
    line2: "Claim what is yours.",
    subtitle: `Check your eligibility across ${SITE_STATS.totalSchemesDisplay} central and state welfare schemes in under two minutes—free, encrypted, and deterministically auditable.`,
    primary: "Find Your Schemes Now",
    secondary: "Browse All Schemes",
  },
  hi: {
    line1: "अनुमान लगाना बंद करें।",
    line2: "अपना अधिकार जानें।",
    subtitle: `दो मिनट से कम समय में ${SITE_STATS.totalSchemesDisplay} केंद्रीय और राज्य योजनाओं में अपनी पात्रता जाँचें — निःशुल्क और सुरक्षित।`,
    primary: "अपनी योजनाएँ खोजें",
    secondary: "सभी योजनाएँ देखें",
  },
} as const;

export function ClosingCTA() {
  const sectionRef = useRef<HTMLElement>(null);
  const btnRef = useRef<HTMLAnchorElement>(null);
  const { lang } = useAccessibility();
  const copy = CTA_COPY[lang];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".cta-word",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.7,
            stagger: 0.12,
            ease: "power3.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 78%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".cta-btn-item",
          { y: 16, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.5,
            stagger: 0.1,
            delay: 0.2,
            ease: "power2.out",
            immediateRender: false,
            clearProps: "transform",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 75%",
              once: true,
            },
          }
        );

        gsap.fromTo(
          ".cta-chakra-wrap",
          { scale: 0.85, rotation: 0 },
          {
            scale: 1.08,
            rotation: 40,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top bottom",
              end: "bottom top",
              scrub: 0.6,
            },
          }
        );
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  // Magnetic button on desktop
  useEffect(() => {
    const mm = gsap.matchMedia();
    mm.add(
      "(min-width: 1024px) and (pointer: fine) and (prefers-reduced-motion: no-preference)",
      () => {
        const el = btnRef.current;
        if (!el) return;
        const xTo = gsap.quickTo(el, "x", { duration: 0.35, ease: "power3.out" });
        const yTo = gsap.quickTo(el, "y", { duration: 0.35, ease: "power3.out" });

        const onMove = (e: MouseEvent) => {
          const rect = el.getBoundingClientRect();
          const dx = (e.clientX - (rect.left + rect.width / 2)) * 0.25;
          const dy = (e.clientY - (rect.top + rect.height / 2)) * 0.25;
          xTo(dx);
          yTo(dy);
        };
        const onLeave = () => {
          xTo(0);
          yTo(0);
        };

        el.addEventListener("mousemove", onMove, { passive: true });
        el.addEventListener("mouseleave", onLeave);
        return () => {
          el.removeEventListener("mousemove", onMove);
          el.removeEventListener("mouseleave", onLeave);
        };
      }
    );

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative z-20 flex min-h-[80svh] items-center overflow-hidden border-t border-ink-navy/15 py-20"
      style={{
        background:
          "linear-gradient(135deg, rgba(255,153,51,0.88) 0%, #FBF7F1 48%, rgba(19,136,8,0.82) 100%)",
      }}
    >
      {/* Huge Cropped Chakra Behind */}
      <div
        className="cta-chakra-wrap pointer-events-none absolute -bottom-[340px] left-1/2 h-[820px] w-[820px] -translate-x-1/2 opacity-[0.11]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 820 820" className="h-full w-full" fill="none">
          <circle cx="410" cy="410" r="390" stroke="#0B1E3D" strokeWidth="3.5" />
          <circle cx="410" cy="410" r="90" stroke="#0B1E3D" strokeWidth="2.5" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x1 = 410 + Math.cos(angle) * 90;
            const y1 = 410 + Math.sin(angle) * 90;
            const x2 = 410 + Math.cos(angle) * 390;
            const y2 = 410 + Math.sin(angle) * 390;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#0B1E3D"
                strokeWidth="1.8"
              />
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-6xl px-4 text-center sm:px-6 lg:px-8">
        <h2 className="font-display text-[clamp(2.75rem,7vw,6.75rem)] font-semibold leading-[1.03] tracking-tight text-ink-navy text-balance">
          <span className="block overflow-hidden">
            <span className="cta-word inline-block">{copy.line1}</span>
          </span>
          <span className="block overflow-hidden">
            <span className="cta-word inline-block">{copy.line2}</span>
          </span>
        </h2>

        <p className="mx-auto mt-6 max-w-2xl rounded-2xl bg-warm-paper/85 px-6 py-4 text-base font-medium leading-relaxed text-ink-navy backdrop-blur-xs sm:text-lg">
          {copy.subtitle}
        </p>

        <div className="mt-9 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Link
            ref={btnRef}
            href="/register"
            className="cta-btn-item inline-flex items-center gap-3 rounded-full border-2 border-ink-navy bg-saffron hover:bg-saffron-hover px-9 py-4 text-base sm:text-lg font-semibold text-ink-navy shadow-lg shadow-ink-navy/15 transition-colors"
          >
            {copy.primary}
            <svg
              className="h-5 w-5"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth={2.4}
              aria-hidden="true"
            >
              <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
            </svg>
          </Link>
          <Link
            href="/schemes"
            className="cta-btn-item inline-flex items-center rounded-full border-2 border-ink-navy bg-white hover:bg-warm-paper px-8 py-4 text-base sm:text-lg font-semibold text-ink-navy shadow-md transition-colors"
          >
            {copy.secondary}
          </Link>
        </div>
      </div>
    </section>
  );
}
