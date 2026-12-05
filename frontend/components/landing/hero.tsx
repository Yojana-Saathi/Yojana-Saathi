"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { HeroMatchEngine } from "@/components/landing/hero-match-engine";
import { SITE_STATS } from "@/lib/site-stats";
import { useAccessibility } from "@/contexts/AccessibilityContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

const HERO_COPY = {
  en: {
    pill: "Independent Civic Tech · 28 States & 8 Union Territories",
    line1: "Thousands of schemes.",
    line2Prefix: "Know which you ",
    qualifyWord: "qualify",
    line2Suffix: " for.",
    subtitle: `India runs ${SITE_STATS.totalSchemesDisplay} central and state welfare schemes across ${SITE_STATS.statesAndUTsDisplay} states & UTs. Share your profile once — our deterministic rule engine matches you instantly.`,
    ctaPrimary: "Find Your Schemes",
    ctaSecondary: "Browse All Schemes",
    trust: [
      "Deterministic rules — zero AI guesswork",
      "Encrypted & private",
      "MIT open source",
    ],
  },
  hi: {
    pill: "स्वतंत्र नागरिक मंच · 28 राज्य और 8 केंद्र शासित प्रदेश",
    line1: "हज़ारों सरकारी योजनाएँ।",
    line2Prefix: "जानिए आप किनके ",
    qualifyWord: "पात्र",
    line2Suffix: " हैं।",
    subtitle: `भारत के ${SITE_STATS.statesAndUTsDisplay} राज्यों और केंद्र शासित प्रदेशों में ${SITE_STATS.totalSchemesDisplay} से अधिक योजनाएँ। एक बार जानकारी दें — सटीक पात्रता जाँचें।`,
    ctaPrimary: "अपनी योजनाएँ खोजें",
    ctaSecondary: "सभी योजनाएँ देखें",
    trust: [
      "नियम-आधारित सटीक जाँच",
      "एन्क्रिप्टेड और सुरक्षित",
      "ओपन-सोर्स",
    ],
  },
} as const;

export function Hero() {
  const sectionRef = useRef<HTMLElement>(null);
  const { lang } = useAccessibility();
  const copy = HERO_COPY[lang];

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".hero-word-inner",
          { yPercent: 110, opacity: 0 },
          {
            yPercent: 0,
            opacity: 1,
            duration: 0.65,
            stagger: 0.1,
            ease: "power3.out",
            clearProps: "transform",
          }
        );

        gsap.fromTo(
          ".qualify-underline-path",
          { strokeDashoffset: 260 },
          {
            strokeDashoffset: 0,
            duration: 0.9,
            delay: 0.45,
            ease: "power2.out",
          }
        );

        gsap.to(".hero-chakra-bg", {
          rotation: 360,
          duration: 90,
          repeat: -1,
          ease: "none",
          transformOrigin: "50% 50%",
        });
      });

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          gsap.to(".hero-chakra-scroll", {
            scale: 1.25,
            rotation: 45,
            opacity: 0.16,
            ease: "none",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top top",
              end: "bottom top",
              scrub: 0.6,
            },
          });
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      className="relative flex min-h-[calc(100svh-67px)] items-center overflow-hidden bg-warm-paper py-8 sm:py-12"
    >
      {/* Oversized 24-Spoke Ashoka-Inspired Chakra Backdrop (navy 11% + thin saffron ring) */}
      <div
        className="hero-chakra-scroll pointer-events-none absolute -right-[340px] top-1/2 h-[960px] w-[960px] -translate-y-1/2 opacity-[0.11]"
        aria-hidden="true"
      >
        <svg viewBox="0 0 960 960" className="hero-chakra-bg h-full w-full" fill="none">
          <circle cx="480" cy="480" r="452" stroke="#163A70" strokeWidth="3.5" />
          <circle cx="480" cy="480" r="424" stroke="#FF9933" strokeWidth="2.5" />
          <circle cx="480" cy="480" r="372" stroke="#163A70" strokeWidth="1.2" strokeDasharray="6 10" />
          <circle cx="480" cy="480" r="96" stroke="#163A70" strokeWidth="2.5" />
          {Array.from({ length: 24 }).map((_, i) => {
            const angle = (i * 15 * Math.PI) / 180;
            const x1 = 480 + Math.cos(angle) * 96;
            const y1 = 480 + Math.sin(angle) * 96;
            const x2 = 480 + Math.cos(angle) * 452;
            const y2 = 480 + Math.sin(angle) * 452;
            return (
              <line
                key={i}
                x1={x1}
                y1={y1}
                x2={x2}
                y2={y2}
                stroke="#163A70"
                strokeWidth="1.8"
              />
            );
          })}
        </svg>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Left Editorial Headline */}
          <div className="lg:col-span-6 space-y-5">
            <div className="inline-flex items-center gap-2.5 rounded-full border border-ink-navy/15 bg-surface-elevated px-3.5 py-1.5 text-xs font-semibold text-ink-navy shadow-2xs">
              <span className="inline-flex items-center gap-1" aria-hidden="true">
                <span className="h-2 w-2 rounded-full bg-saffron" />
                <span className="h-2 w-2 rounded-full bg-chakra-blue" />
                <span className="h-2 w-2 rounded-full bg-india-green" />
              </span>
              <span>{copy.pill}</span>
            </div>

            <h1 className="font-display text-[clamp(2.5rem,5.2vw,4.75rem)] font-semibold leading-[1.08] tracking-tight text-ink-navy text-balance">
              <span className="block overflow-hidden">
                <span className="hero-word-inner inline-block">{copy.line1}</span>
              </span>
              <span className="block overflow-hidden">
                <span className="hero-word-inner inline-block">
                  {copy.line2Prefix}
                  <span className="relative inline-block pb-2.5">
                    {copy.qualifyWord}
                    <svg
                      className="pointer-events-none absolute bottom-0 left-0 h-2.5 w-full"
                      viewBox="0 0 240 12"
                      fill="none"
                      preserveAspectRatio="none"
                      aria-hidden="true"
                    >
                      <defs>
                        <linearGradient id="tricolorLine" x1="0" y1="0" x2="240" y2="0" gradientUnits="userSpaceOnUse">
                          <stop offset="0%" stopColor="#FF9933" />
                          <stop offset="35%" stopColor="#FF9933" />
                          <stop offset="50%" stopColor="#163A70" />
                          <stop offset="65%" stopColor="#138808" />
                          <stop offset="100%" stopColor="#138808" />
                        </linearGradient>
                      </defs>
                      <path
                        className="qualify-underline-path"
                        d="M 2 7 Q 120 2, 238 7"
                        stroke="url(#tricolorLine)"
                        strokeWidth="4.5"
                        strokeLinecap="round"
                        strokeDasharray="260"
                        strokeDashoffset="0"
                      />
                    </svg>
                  </span>
                  {copy.line2Suffix}
                </span>
              </span>
            </h1>

            <p className="max-w-xl text-base leading-relaxed text-slate-blue sm:text-lg">
              {copy.subtitle}
            </p>

            <div className="flex flex-col gap-3 pt-1 sm:flex-row sm:items-center">
              <Button href="/register" variant="primary" size="lg">
                {copy.ctaPrimary}
                <svg
                  className="h-4 w-4"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2.2}
                  aria-hidden="true"
                >
                  <path strokeLinecap="round" strokeLinejoin="round" d="M5 12h14M12 5l7 7-7 7" />
                </svg>
              </Button>
              <Button href="/schemes" variant="outline" size="lg">
                {copy.ctaSecondary}
              </Button>
            </div>

            <ul className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs font-medium text-ink-navy/85">
              {copy.trust.map((item) => (
                <li key={item} className="inline-flex items-center gap-1.5 whitespace-nowrap">
                  <svg
                    className="h-4 w-4 shrink-0 text-india-green"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Right Live Interactive Match Engine with Faint Tricolor Aura */}
          <div className="relative lg:col-span-6">
            <div
              className="pointer-events-none absolute -left-8 -top-8 h-64 w-64 rounded-full opacity-20 blur-3xl"
              style={{ background: "radial-gradient(circle, #FF9933 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute -bottom-8 -right-6 h-64 w-64 rounded-full opacity-20 blur-3xl"
              style={{ background: "radial-gradient(circle, #138808 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute left-1/2 top-1/2 h-48 w-48 -translate-x-1/2 -translate-y-1/2 rounded-full opacity-10 blur-3xl"
              style={{ background: "radial-gradient(circle, #163A70 0%, transparent 70%)" }}
              aria-hidden="true"
            />
            <div className="relative z-10">
              <HeroMatchEngine />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
