"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { fetchAllSchemes } from "@/lib/api";
import { normalizeCategoryKey } from "@/lib/categories";
import { SITE_STATS } from "@/lib/site-stats";
import { useAccessibility } from "@/contexts/AccessibilityContext";

gsap.registerPlugin(ScrollTrigger, useGSAP);

interface PosterCategory {
  key: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  image?: string;
  sketchType?: "health" | "education" | "housing" | "pension" | "livelihood" | "other";
  fallbackCount: number;
  tintBg: string;
}

const POSTER_CATEGORIES: PosterCategory[] = [
  {
    key: "agriculture",
    title: "Agriculture & Farmers",
    titleHi: "कृषि और किसान",
    subtitle: "Income support, crop insurance & irrigation",
    subtitleHi: "आय सहायता, फसल बीमा और सिंचाई",
    image: "/assets/labour.png",
    fallbackCount: 851,
    tintBg: "bg-[#E6F4E5]",
  },
  {
    key: "women_child",
    title: "Women & Child",
    titleHi: "महिला और बाल विकास",
    subtitle: "Maternity aid, nutrition & girl child savings",
    subtitleHi: "मातृत्व सहायता, पोषण और बालिका बचत",
    image: "/assets/woman.png",
    fallbackCount: 225,
    tintBg: "bg-[#FFF0E0]",
  },
  {
    key: "health",
    title: "Health & Insurance",
    titleHi: "स्वास्थ्य और बीमा",
    subtitle: "Cashless hospitalization & diagnostics",
    subtitleHi: "कैशलेस अस्पताल और जांच सुविधा",
    sketchType: "health",
    fallbackCount: 260,
    tintBg: "bg-[#EBF0F7]",
  },
  {
    key: "education",
    title: "Education & Scholarships",
    titleHi: "शिक्षा और छात्रवृत्ति",
    subtitle: "Pre-matric, post-matric & fellowships",
    subtitleHi: "मैट्रिक पूर्व, पोस्ट-मैट्रिक और फेलोशिप",
    sketchType: "education",
    fallbackCount: 1097,
    tintBg: "bg-[#F5EFE4]",
  },
  {
    key: "housing",
    title: "Housing & Shelter",
    titleHi: "आवास और आश्रय",
    subtitle: "Rural & urban pucca home grants",
    subtitleHi: "ग्रामीण और शहरी पक्का आवास सहायता",
    sketchType: "housing",
    fallbackCount: 195,
    tintBg: "bg-[#FFF0E0]",
  },
  {
    key: "pension",
    title: "Senior & Pension",
    titleHi: "वरिष्ठ नागरिक और पेंशन",
    subtitle: "Old-age, widow & worker retirement",
    subtitleHi: "वृद्धावस्था, विधवा और श्रमिक पेंशन",
    sketchType: "pension",
    fallbackCount: 240,
    tintBg: "bg-[#EBF0F7]",
  },
  {
    key: "livelihood",
    title: "Livelihood & MSME",
    titleHi: "आजीविका और MSME",
    subtitle: "Micro-credit, toolkits & skill training",
    subtitleHi: "सूक्ष्म ऋण, टूलकिट और कौशल प्रशिक्षण",
    sketchType: "livelihood",
    fallbackCount: 410,
    tintBg: "bg-[#E6F4E5]",
  },
  {
    key: "other",
    title: "Other & General Welfare",
    titleHi: "अन्य और सामान्य कल्याण",
    subtitle: "Financial inclusion, disability & civic grants",
    subtitleHi: "वित्तीय समावेशन, दिव्यांग और नागरिक सहायता",
    sketchType: "other",
    fallbackCount: 1424,
    tintBg: "bg-[#F5EFE4]",
  },
];

/**
 * Uniform navy-ink etched sketch illustrations matching the pencil aesthetic of labour.png & woman.png.
 */
function SketchArt({ type }: { type: PosterCategory["sketchType"] }) {
  const stroke = "#0B1E3D";
  switch (type) {
    case "health":
      return (
        <svg viewBox="0 0 220 220" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <path d="M110 42C76 42 54 66 54 96C54 136 110 180 110 180C110 180 166 136 166 96C166 66 144 42 110 42Z" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M110 72V124M84 98H136" stroke={stroke} strokeWidth="3.5" strokeLinecap="round" />
          <path d="M68 106H80M140 106H152" stroke={stroke} strokeWidth="1.2" strokeDasharray="3 3" opacity="0.55" />
          <circle cx="110" cy="98" r="34" stroke={stroke} strokeWidth="1" strokeDasharray="4 4" opacity="0.45" />
        </svg>
      );
    case "education":
      return (
        <svg viewBox="0 0 220 220" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <path d="M44 74C44 66 52 60 62 60H108V158H62C52 158 44 152 44 144V74Z" stroke={stroke} strokeWidth="2.2" />
          <path d="M176 74C176 66 168 60 158 60H112V158H158C168 158 176 152 176 144V74Z" stroke={stroke} strokeWidth="2.2" />
          <path d="M60 82H94M60 98H94M60 114H86M126 82H160M126 98H160M126 114H150" stroke={stroke} strokeWidth="1.4" strokeLinecap="round" opacity="0.7" />
          <path d="M36 166H184" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case "housing":
      return (
        <svg viewBox="0 0 220 220" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <path d="M38 104L110 46L182 104" stroke={stroke} strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M56 92V168H164V92" stroke={stroke} strokeWidth="2.2" strokeLinejoin="round" />
          <rect x="94" y="120" width="32" height="48" stroke={stroke} strokeWidth="2" />
          <rect x="68" y="114" width="18" height="20" stroke={stroke} strokeWidth="1.5" />
          <rect x="134" y="114" width="18" height="20" stroke={stroke} strokeWidth="1.5" />
          <path d="M30 168H190" stroke={stroke} strokeWidth="1.6" strokeLinecap="round" opacity="0.55" />
        </svg>
      );
    case "pension":
      return (
        <svg viewBox="0 0 220 220" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <circle cx="110" cy="74" r="24" stroke={stroke} strokeWidth="2.2" />
          <path d="M72 166C72 132 88 114 110 114C132 114 148 132 148 166" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M158 112V172M158 112C158 104 168 104 168 112" stroke={stroke} strokeWidth="2.2" strokeLinecap="round" />
          <path d="M56 168H182" stroke={stroke} strokeWidth="1.5" strokeLinecap="round" opacity="0.5" />
        </svg>
      );
    case "livelihood":
      return (
        <svg viewBox="0 0 220 220" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <rect x="46" y="78" width="128" height="86" rx="8" stroke={stroke} strokeWidth="2.2" />
          <path d="M84 78V62C84 56 90 52 96 52H124C130 52 136 56 136 62V78" stroke={stroke} strokeWidth="2.2" />
          <path d="M46 112H174" stroke={stroke} strokeWidth="1.8" />
          <rect x="100" y="104" width="20" height="16" rx="3" stroke={stroke} strokeWidth="1.8" fill="#FBF7F1" />
        </svg>
      );
    default:
      return (
        <svg viewBox="0 0 220 220" className="h-full w-full p-6" fill="none" aria-hidden="true">
          <circle cx="110" cy="110" r="56" stroke={stroke} strokeWidth="2" />
          <circle cx="110" cy="110" r="34" stroke={stroke} strokeWidth="1.4" strokeDasharray="4 4" />
          <path d="M110 54V166M54 110H166" stroke={stroke} strokeWidth="1.5" opacity="0.6" />
          <circle cx="110" cy="110" r="10" stroke={stroke} strokeWidth="2" />
        </svg>
      );
  }
}

function CountRollup({ target }: { target: number }) {
  const ref = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      el.textContent = target.toLocaleString("en-IN");
      return;
    }
    const obj = { val: 0 };
    const tween = gsap.to(obj, {
      val: target,
      duration: 1.1,
      ease: "power2.out",
      scrollTrigger: {
        trigger: el,
        start: "top 95%",
        once: true,
      },
      onUpdate: () => {
        el.textContent = Math.floor(obj.val).toLocaleString("en-IN");
      },
      onComplete: () => {
        el.textContent = target.toLocaleString("en-IN");
      },
    });
    return () => {
      tween.kill();
    };
  }, [target]);

  return (
    <span ref={ref} className="tabular-nums">
      {target.toLocaleString("en-IN")}
    </span>
  );
}

export function CategoryBento() {
  const sectionRef = useRef<HTMLElement>(null);
  const containerRef = useRef<HTMLDivElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [totalLive, setTotalLive] = useState<number>(SITE_STATS.totalSchemesCount);
  const { lang } = useAccessibility();

  useEffect(() => {
    let active = true;
    fetchAllSchemes()
      .then(({ schemes, total }) => {
        if (!active) return;
        const map: Record<string, number> = {};
        schemes.forEach((s) => {
          const k = normalizeCategoryKey(s.scheme_category);
          map[k] = (map[k] ?? 0) + 1;
        });
        setCounts(map);
        if (total > 0) setTotalLive(total);
      })
      .catch(() => {});
    return () => {
      active = false;
    };
  }, []);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const track = trackRef.current;
          const container = containerRef.current;
          const section = sectionRef.current;
          if (!track || !container || !section) return;

          const getScrollDist = () =>
            Math.max(0, track.scrollWidth - container.clientWidth);

          const tween = gsap.to(track, {
            x: () => -getScrollDist(),
            ease: "none",
            scrollTrigger: {
              trigger: section,
              start: "top 67px",
              end: () => `+=${Math.max(500, getScrollDist())}`,
              pin: true,
              pinSpacing: true,
              anticipatePin: 1,
              invalidateOnRefresh: true,
              scrub: 0.45,
              onUpdate: (self) => {
                if (progressRef.current) {
                  progressRef.current.style.transform = `scaleX(${Math.max(0.08, self.progress)})`;
                }
              },
            },
          });

          return () => {
            tween.kill();
          };
        }
      );

      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  const handleCardMouseMove = (e: React.MouseEvent<HTMLAnchorElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--mx", `${e.clientX - rect.left}px`);
    e.currentTarget.style.setProperty("--my", `${e.clientY - rect.top}px`);
  };

  return (
    <section
      ref={sectionRef}
      className="relative z-10 overflow-hidden border-y border-ink-navy/10 bg-[#FFF4E6] py-12 lg:py-0 lg:h-[calc(100svh-67px)] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-navy sm:text-4xl">
              {lang === "hi" ? "श्रेणी के अनुसार योजनाएँ देखें" : "Explore welfare categories"}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-blue">
              {lang === "hi"
                ? `सभी ${totalLive.toLocaleString("en-IN")} योजनाओं का श्रेणी-वार विवरण।`
                : `All ${totalLive.toLocaleString("en-IN")} mapped schemes organized across 8 civic categories.`}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-ink-navy/75">
              <span>{lang === "hi" ? "स्क्रॉल करें" : "Scroll to explore"}</span>
              <span aria-hidden="true">→</span>
            </span>
            <Link
              href="/schemes"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-chakra-blue hover:underline"
            >
              {lang === "hi" ? "सभी योजनाएँ →" : "Open full directory →"}
            </Link>
          </div>
        </div>

        {/* Horizontal Poster Track (Pinned on >=1024px, Native Swipe Snap on <1024px) */}
        <div
          ref={containerRef}
          className="overflow-x-auto lg:overflow-visible snap-x snap-mandatory lg:snap-none scrollbar-none pb-3"
        >
          <div
            ref={trackRef}
            className="group/gallery flex w-max gap-5 lg:gap-6"
          >
            {POSTER_CATEGORIES.map((cat) => {
              const liveCount = counts[cat.key] ?? cat.fallbackCount;
              return (
                <Link
                  key={cat.key}
                  href={`/schemes?category=${cat.key}`}
                  onMouseMove={handleCardMouseMove}
                  className="group relative flex w-[268px] sm:w-[292px] aspect-[3/4] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-ink-navy/15 bg-surface-elevated transition-[transform,opacity,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:scale-[1.03] hover:border-ink-navy/35 hover:shadow-xl group-hover/gallery:[&:not(:hover)]:opacity-55"
                >
                  {/* Cursor-follow spotlight */}
                  <div
                    className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255,153,51,0.14), transparent 70%)",
                    }}
                    aria-hidden="true"
                  />

                  {/* Top 2/3 Uniform Duotone Sketch Zone */}
                  <div
                    className={`relative h-[64%] w-full overflow-hidden border-b border-ink-navy/10 ${cat.tintBg}`}
                  >
                    {cat.image ? (
                      <img
                        src={cat.image}
                        alt=""
                        width={292}
                        height={250}
                        loading="lazy"
                        className="h-full w-full object-contain p-3 mix-blend-multiply contrast-125 opacity-90 transition-transform duration-300 group-hover:scale-105"
                      />
                    ) : (
                      <div className="h-full w-full transition-transform duration-300 group-hover:scale-105">
                        <SketchArt type={cat.sketchType} />
                      </div>
                    )}
                  </div>

                  {/* Bottom 1/3 Anchored Title & Live Count */}
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-ink-navy">
                        {lang === "hi" ? cat.titleHi : cat.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-blue line-clamp-2">
                        {lang === "hi" ? cat.subtitleHi : cat.subtitle}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between pt-2 border-t border-ink-navy/8">
                      <span className="font-mono text-xs font-bold text-ink-navy">
                        <CountRollup target={liveCount} /> {lang === "hi" ? "योजनाएँ" : "schemes"}
                      </span>
                      <span className="text-xs font-semibold text-chakra-blue group-hover:translate-x-0.5 transition-transform">
                        {lang === "hi" ? "देखें →" : "Explore →"}
                      </span>
                    </div>
                  </div>
                </Link>
              );
            })}
          </div>
        </div>

        {/* Desktop Scroll Progress Bar */}
        <div className="mt-5 hidden lg:block">
          <div className="h-1.5 w-full overflow-hidden rounded-full bg-ink-navy/12">
            <div
              ref={progressRef}
              className="h-full origin-left bg-ink-navy transition-transform duration-100"
              style={{ transform: "scaleX(0.12)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
