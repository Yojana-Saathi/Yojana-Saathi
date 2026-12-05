"use client";

import { useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { useAccessibility } from "@/contexts/AccessibilityContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface StatItem {
  target: number;
  decimals?: number;
  suffix: string;
  prefix?: string;
  label: string;
  labelHi: string;
  accent: string;
}

const stats: StatItem[] = [
  {
    target: 4700,
    suffix: "+",
    label: "Schemes mapped",
    labelHi: "सूचीबद्ध योजनाएँ",
    accent: "text-saffron",
  },
  {
    target: 28,
    suffix: "+",
    label: "States & UTs covered",
    labelHi: "राज्य और केंद्र शासित प्रदेश",
    accent: "text-white",
  },
  {
    target: 100,
    suffix: "%",
    label: "Deterministic scoring",
    labelHi: "सटीक नियम-आधारित जाँच",
    accent: "text-emerald-400",
  },
  {
    target: 2.83,
    decimals: 2,
    prefix: "₹",
    suffix: "L Cr+",
    label: "Unclaimed benefits",
    labelHi: "अदावाकृत लाभ राशि",
    accent: "text-saffron",
  },
];

export function StatsBar() {
  const sectionRef = useRef<HTMLElement>(null);
  const countersRef = useRef<(HTMLParagraphElement | null)[]>([]);
  const { lang } = useAccessibility();

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add("(prefers-reduced-motion: no-preference)", () => {
        // Clip-path entrance from center outward on desktop
        gsap.fromTo(
          ".stats-inner",
          { clipPath: "inset(0 8% 0 8%)", opacity: 0.85 },
          {
            clipPath: "inset(0 0% 0 0%)",
            opacity: 1,
            duration: 0.7,
            ease: "power2.out",
            immediateRender: false,
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              once: true,
            },
          }
        );

        countersRef.current.forEach((el, i) => {
          if (!el) return;
          const s = stats[i];
          const obj = { val: 0 };

          gsap.to(obj, {
            val: s.target,
            duration: 1.4,
            ease: "power2.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 88%",
              once: true,
            },
            onUpdate: () => {
              const formatted = s.decimals
                ? obj.val.toFixed(s.decimals)
                : Math.floor(obj.val).toLocaleString("en-IN");
              el.textContent = `${s.prefix ?? ""}${formatted}${s.suffix}`;
            },
            onComplete: () => {
              const formatted = s.decimals
                ? s.target.toFixed(s.decimals)
                : s.target.toLocaleString("en-IN");
              el.textContent = `${s.prefix ?? ""}${formatted}${s.suffix}`;
            },
          });
        });
      });

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section
      ref={sectionRef}
      aria-label="Platform statistics"
      className="w-full bg-ink-navy text-white border-y border-white/10"
    >
      <div className="stats-inner mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
        <div className="grid grid-cols-2 gap-6 sm:grid-cols-4 sm:divide-x sm:divide-white/12">
          {stats.map((stat, i) => {
            const initial = stat.decimals
              ? stat.target.toFixed(stat.decimals)
              : stat.target.toLocaleString("en-IN");
            return (
              <div key={stat.label} className="text-center sm:px-4">
                <p
                  ref={(el) => {
                    countersRef.current[i] = el;
                  }}
                  className={`font-display text-[clamp(1.75rem,3vw,2.75rem)] font-semibold leading-none tracking-tight whitespace-nowrap tabular-nums ${stat.accent}`}
                >
                  {stat.prefix ?? ""}
                  {initial}
                  {stat.suffix}
                </p>
                <p className="mt-2 text-xs sm:text-sm font-medium text-slate-300">
                  {lang === "hi" ? stat.labelHi : stat.label}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
