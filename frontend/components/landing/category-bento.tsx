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
  tag: string;
  tagHi: string;
  title: string;
  titleHi: string;
  subtitle: string;
  subtitleHi: string;
  image: string;
  fallbackCount: number;
  accentDot: string;
}

const POSTER_CATEGORIES: PosterCategory[] = [
  {
    key: "agriculture",
    tag: "Agriculture",
    tagHi: "कृषि",
    title: "Agriculture & Farmers",
    titleHi: "कृषि और किसान",
    subtitle: "Income support, crop insurance & irrigation",
    subtitleHi: "आय सहायता, फसल बीमा और सिंचाई",
    image: "/assets/categories/agriculture.jpg",
    fallbackCount: 851,
    accentDot: "bg-india-green",
  },
  {
    key: "women_child",
    tag: "Women & Child",
    tagHi: "महिला एवं बाल",
    title: "Women & Child",
    titleHi: "महिला और बाल विकास",
    subtitle: "Maternity aid, nutrition & girl child savings",
    subtitleHi: "मातृत्व सहायता, पोषण और बालिका बचत",
    image: "/assets/categories/women-child.jpg",
    fallbackCount: 225,
    accentDot: "bg-saffron",
  },
  {
    key: "health",
    tag: "Healthcare",
    tagHi: "स्वास्थ्य",
    title: "Health & Insurance",
    titleHi: "स्वास्थ्य और बीमा",
    subtitle: "Cashless hospitalization & diagnostics",
    subtitleHi: "कैशलेस अस्पताल और जांच सुविधा",
    image: "/assets/categories/health.jpg",
    fallbackCount: 260,
    accentDot: "bg-chakra-blue",
  },
  {
    key: "education",
    tag: "Education",
    tagHi: "शिक्षा",
    title: "Education & Scholarships",
    titleHi: "शिक्षा और छात्रवृत्ति",
    subtitle: "Pre-matric, post-matric & fellowships",
    subtitleHi: "मैट्रिक पूर्व, पोस्ट-मैट्रिक और फेलोशिप",
    image: "/assets/categories/education.jpg",
    fallbackCount: 1097,
    accentDot: "bg-saffron",
  },
  {
    key: "housing",
    tag: "Housing",
    tagHi: "आवास",
    title: "Housing & Shelter",
    titleHi: "आवास और आश्रय",
    subtitle: "Rural & urban pucca home grants",
    subtitleHi: "ग्रामीण और शहरी पक्का आवास सहायता",
    image: "/assets/categories/housing.jpg",
    fallbackCount: 195,
    accentDot: "bg-india-green",
  },
  {
    key: "pension",
    tag: "Pensions",
    tagHi: "पेंशन",
    title: "Senior & Pension",
    titleHi: "वरिष्ठ नागरिक और पेंशन",
    subtitle: "Old-age, widow & worker retirement",
    subtitleHi: "वृद्धावस्था, विधवा और श्रमिक पेंशन",
    image: "/assets/categories/pension.jpg",
    fallbackCount: 240,
    accentDot: "bg-chakra-blue",
  },
  {
    key: "livelihood",
    tag: "Livelihood",
    tagHi: "आजीविका",
    title: "Livelihood & MSME",
    titleHi: "आजीविका और MSME",
    subtitle: "Micro-credit, toolkits & skill training",
    subtitleHi: "सूक्ष्म ऋण, टूलकिट और कौशल प्रशिक्षण",
    image: "/assets/categories/livelihood.jpg",
    fallbackCount: 410,
    accentDot: "bg-saffron",
  },
  {
    key: "other",
    tag: "Civic Welfare",
    tagHi: "नागरिक कल्याण",
    title: "Other & General Welfare",
    titleHi: "अन्य और सामान्य कल्याण",
    subtitle: "Financial inclusion, disability & civic grants",
    subtitleHi: "वित्तीय समावेशन, दिव्यांग और नागरिक सहायता",
    image: "/assets/categories/other.jpg",
    fallbackCount: 1424,
    accentDot: "bg-india-green",
  },
];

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
      id="explore-categories"
      className="relative z-10 overflow-hidden border-y border-ink-navy/10 bg-warm-paper py-14 lg:py-0 lg:h-[calc(100svh-67px)] lg:flex lg:flex-col lg:justify-center"
    >
      <div className="mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8">
        {/* Header Row */}
        <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-ink-navy/12 bg-surface-elevated px-3 py-1 text-xs font-semibold text-chakra-blue">
              <span className="h-1.5 w-1.5 rounded-full bg-saffron" aria-hidden="true" />
              {lang === "hi" ? "8 कल्याण श्रेणियाँ" : "8 Civic Categories"}
            </span>
            <h2 className="mt-2.5 font-display text-3xl font-semibold tracking-tight text-ink-navy sm:text-4xl">
              {lang === "hi" ? "श्रेणी के अनुसार योजनाएँ देखें" : "Explore welfare categories"}
            </h2>
            <p className="mt-1.5 text-sm sm:text-base text-slate-blue">
              {lang === "hi"
                ? `सभी ${totalLive.toLocaleString("en-IN")} योजनाओं का श्रेणी-वार विवरण।`
                : `All ${totalLive.toLocaleString("en-IN")} mapped schemes organized across 8 civic categories.`}
            </p>
          </div>

          <div className="flex items-center gap-4 shrink-0">
            <span className="hidden lg:inline-flex items-center gap-1.5 text-xs font-semibold text-ink-navy/70">
              <span>{lang === "hi" ? "स्क्रॉल करें" : "Scroll to explore"}</span>
              <span aria-hidden="true">→</span>
            </span>
            <Link
              href="/schemes"
              className="inline-flex items-center gap-1.5 rounded-lg border border-ink-navy/15 bg-surface-elevated px-3.5 py-2 text-xs sm:text-sm font-semibold text-chakra-blue transition-colors hover:border-ink-navy/30 hover:bg-surface-muted"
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
                  className="group relative flex w-[272px] sm:w-[300px] aspect-[3/4] shrink-0 snap-start flex-col overflow-hidden rounded-3xl border border-ink-navy/15 bg-surface-elevated shadow-xs transition-[transform,opacity,border-color,box-shadow] duration-300 hover:-translate-y-1.5 hover:border-ink-navy/35 hover:shadow-xl group-hover/gallery:[&:not(:hover)]:opacity-60"
                >
                  {/* Cursor-follow subtle saffron spotlight */}
                  <div
                    className="pointer-events-none absolute inset-0 z-20 opacity-0 transition-opacity duration-200 group-hover:opacity-100"
                    style={{
                      background:
                        "radial-gradient(240px circle at var(--mx, 50%) var(--my, 50%), rgba(255,153,51,0.12), transparent 70%)",
                    }}
                    aria-hidden="true"
                  />

                  {/* Top 58% Real Editorial Photo */}
                  <div className="relative h-[58%] w-full overflow-hidden border-b border-ink-navy/10 bg-surface-muted">
                    <img
                      src={cat.image}
                      alt={lang === "hi" ? cat.titleHi : cat.title}
                      width={300}
                      height={232}
                      loading="lazy"
                      className="h-full w-full object-cover object-center transition-transform duration-500 ease-out group-hover:scale-105"
                    />
                    <div
                      className="pointer-events-none absolute inset-0 bg-gradient-to-t from-ink-navy/45 via-ink-navy/5 to-transparent"
                      aria-hidden="true"
                    />
                    <span className="absolute left-3.5 top-3.5 inline-flex items-center gap-1.5 rounded-full border border-white/25 bg-ink-navy/85 px-2.5 py-1 text-[11px] font-semibold text-white backdrop-blur-xs">
                      <span className={`h-1.5 w-1.5 rounded-full ${cat.accentDot}`} aria-hidden="true" />
                      {lang === "hi" ? cat.tagHi : cat.tag}
                    </span>
                  </div>

                  {/* Bottom 42% Anchored Title & Live Count */}
                  <div className="relative z-10 flex flex-1 flex-col justify-between p-5">
                    <div>
                      <h3 className="font-display text-lg font-semibold leading-snug text-ink-navy">
                        {lang === "hi" ? cat.titleHi : cat.title}
                      </h3>
                      <p className="mt-1 text-xs sm:text-sm text-slate-blue line-clamp-2">
                        {lang === "hi" ? cat.subtitleHi : cat.subtitle}
                      </p>
                    </div>

                    <div className="mt-3 flex items-center justify-between pt-2.5 border-t border-ink-navy/10">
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
              className="h-full origin-left bg-gradient-to-r from-saffron via-chakra-blue to-india-green transition-transform duration-100"
              style={{ transform: "scaleX(0.12)" }}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
