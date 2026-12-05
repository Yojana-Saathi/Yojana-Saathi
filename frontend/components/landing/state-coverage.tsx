"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import dynamic from "next/dynamic";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { fetchAllSchemes, type Scheme } from "@/lib/api";
import { INDIA_STATES, STATE_BY_CODE } from "@/lib/india-states";
import { SITE_STATS } from "@/lib/site-stats";

const LazyIndiaMapSvg = dynamic(
  () => import("./india-map-svg").then((m) => m.IndiaMapSvg),
  {
    ssr: false,
    loading: () => (
      <div
        className="flex aspect-[10/11] w-full animate-pulse items-center justify-center rounded-2xl border border-ink-navy/10 bg-surface-muted/60"
        aria-label="Loading India map"
      >
        <span className="text-sm font-medium text-slate-blue">Loading India map…</span>
      </div>
    ),
  }
);

const CHIP_STATES = INDIA_STATES.filter((s) => s.isChip);
const STATES_LIST = INDIA_STATES.filter((s) => s.type === "State").sort((a, b) =>
  a.name.localeCompare(b.name)
);
const UTS_LIST = INDIA_STATES.filter((s) => s.type === "UT").sort((a, b) =>
  a.name.localeCompare(b.name)
);

export function StateCoverage() {
  const { lang } = useAccessibility();
  const sectionRef = useRef<HTMLElement>(null);

  const [shouldLoadMap, setShouldLoadMap] = useState(false);
  const [selectedCode, setSelectedCode] = useState<string | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [schemes, setSchemes] = useState<Scheme[]>([]);
  const [cardVisible, setCardVisible] = useState(true);
  const [displayedCode, setDisplayedCode] = useState<string | null>(null);

  // Detect reduced motion & mobile viewport
  useEffect(() => {
    const mqMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
    const mqMobile = window.matchMedia("(max-width: 767px)");
    setReducedMotion(mqMotion.matches);
    setIsMobile(mqMobile.matches);

    const onMotion = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    const onMobile = (e: MediaQueryListEvent) => setIsMobile(e.matches);
    mqMotion.addEventListener("change", onMotion);
    mqMobile.addEventListener("change", onMobile);
    return () => {
      mqMotion.removeEventListener("change", onMotion);
      mqMobile.removeEventListener("change", onMobile);
    };
  }, []);

  // Lazy-load map component & scheme data when section approaches viewport
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || shouldLoadMap) return;

    if (typeof IntersectionObserver === "undefined") {
      setShouldLoadMap(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          setShouldLoadMap(true);
          observer.disconnect();
        }
      },
      { rootMargin: "350px 0px" }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [shouldLoadMap]);

  // Fetch schemes for live counts once section is near viewport
  useEffect(() => {
    if (!shouldLoadMap) return;
    let active = true;

    fetchAllSchemes()
      .then(async ({ schemes: loaded }) => {
        if (loaded.length > 0) {
          if (active) setSchemes(loaded);
          return;
        }
        // Fallback to static /schemes.json if Supabase is not configured
        const res = await fetch("/schemes.json");
        if (!res.ok) return;
        const raw = (await res.json()) as Scheme[];
        if (active && Array.isArray(raw)) setSchemes(raw);
      })
      .catch(() => {
        fetch("/schemes.json")
          .then((r) => (r.ok ? r.json() : []))
          .then((raw: Scheme[]) => {
            if (active && Array.isArray(raw)) setSchemes(raw);
          })
          .catch(() => {});
      });

    return () => {
      active = false;
    };
  }, [shouldLoadMap]);

  // Esc key resets selection to whole India
  useEffect(() => {
    if (!selectedCode) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedCode(null);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedCode]);

  // Smooth cross-fade for the inspector card
  useEffect(() => {
    if (reducedMotion) {
      setDisplayedCode(selectedCode);
      setCardVisible(true);
      return;
    }
    setCardVisible(false);
    const t = setTimeout(() => {
      setDisplayedCode(selectedCode);
      setCardVisible(true);
    }, 150);
    return () => clearTimeout(t);
  }, [selectedCode, reducedMotion]);

  const { schemeCounts, centralCount, totalCount } = useMemo(() => {
    const counts: Record<string, number> = {};
    for (const st of INDIA_STATES) counts[st.code] = 0;

    let central = 0;
    for (const s of schemes) {
      const auth = (s.issuing_authority || "").toLowerCase();
      const name = (s.scheme_name || "").toLowerCase();
      const rules = JSON.stringify(s.eligibility_rules || {}).toLowerCase();
      const haystack = `${auth} ${name} ${rules}`;

      if (
        auth.includes("ministry") ||
        auth.includes("central") ||
        auth.includes("government of india")
      ) {
        central += 1;
      }

      for (const st of INDIA_STATES) {
        if (st.aliases.some((alias) => haystack.includes(alias))) {
          counts[st.code] += 1;
        }
      }
    }

    return {
      schemeCounts: counts,
      centralCount: central,
      totalCount: schemes.length || SITE_STATS.totalSchemesCount,
    };
  }, [schemes]);

  const displayedState = displayedCode ? (STATE_BY_CODE.get(displayedCode) ?? null) : null;
  const liveSelected = selectedCode ? (STATE_BY_CODE.get(selectedCode) ?? null) : null;
  const displayedCount = displayedState ? (schemeCounts[displayedState.code] ?? 0) : 0;

  return (
    <section
      ref={sectionRef}
      id="state-coverage"
      className="relative z-20 border-t border-ink-navy/10 bg-warm-paper py-16 sm:py-24"
    >
      {/* Screen-reader live announcement */}
      <div className="sr-only" aria-live="polite" aria-atomic="true">
        {liveSelected
          ? `${liveSelected.name} selected. ${schemeCounts[liveSelected.code] ?? 0} state schemes and ${centralCount} central schemes.`
          : "Showing all India: 28 States and 8 Union Territories."}
      </div>

      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left / Below-on-mobile: Copy + Inspector Card */}
          <div className="order-2 space-y-6 lg:order-1 lg:col-span-5">
            <div className="space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-navy sm:text-4xl">
                {lang === "hi"
                  ? "सभी 28 राज्यों और 8 केंद्र शासित प्रदेशों में कवरेज"
                  : "Coverage across all 28 States & 8 Union Territories"}
              </h2>
              <p className="text-base leading-relaxed text-slate-blue">
                {lang === "hi"
                  ? "केंद्रीय योजनाएँ पूरे देश में लागू होती हैं, जबकि राज्य-विशिष्ट योजनाएँ निवास के आधार पर मैप की जाती हैं।"
                  : "Central schemes apply nationwide, while state-specific welfare programs are mapped by residency. Select any state or union territory to inspect coverage."}
              </p>
            </div>

            {/* Inspector Card (cross-fades cleanly) */}
            <div
              className={cn(
                "rounded-2xl border border-ink-navy/15 bg-surface-elevated p-6 transition-opacity duration-200",
                cardVisible ? "opacity-100" : "opacity-0"
              )}
            >
              {displayedState ? (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-full bg-slate-blue-50 px-2.5 py-0.5 text-xs font-semibold text-chakra-blue">
                        {displayedState.type === "UT"
                          ? lang === "hi"
                            ? "केंद्र शासित प्रदेश"
                            : "Union Territory"
                          : lang === "hi"
                            ? "राज्य"
                            : "State"}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-ink-navy">
                        {lang === "hi" ? displayedState.nameHi : displayedState.name}
                      </h3>
                    </div>
                    <span className="font-mono text-xl font-bold text-ink-navy/25">
                      {displayedState.code}
                    </span>
                  </div>

                  {/* Live scheme counts */}
                  <div className="grid grid-cols-2 gap-3 rounded-xl border border-ink-navy/10 bg-warm-paper/70 p-3">
                    <div>
                      <p className="text-xs font-medium text-slate-blue">
                        {lang === "hi" ? "राज्य/UT योजनाएँ" : "State / UT schemes"}
                      </p>
                      <p className="font-mono text-xl font-bold text-ink-navy">
                        {schemes.length > 0 ? displayedCount.toLocaleString("en-IN") : "—"}
                      </p>
                    </div>
                    <div className="border-l border-ink-navy/10 pl-3">
                      <p className="text-xs font-medium text-slate-blue">
                        {lang === "hi" ? "केंद्रीय योजनाएँ" : "Central schemes"}
                      </p>
                      <p className="font-mono text-xl font-bold text-india-green-text">
                        {schemes.length > 0 ? `+${centralCount.toLocaleString("en-IN")}` : "—"}
                      </p>
                    </div>
                  </div>

                  <div>
                    <p className="mb-1.5 text-xs font-semibold uppercase tracking-wide text-slate-blue">
                      {lang === "hi" ? "प्रमुख कार्यक्रम" : "Key programs"}
                    </p>
                    <ul className="flex flex-wrap gap-1.5">
                      {displayedState.programs.map((prog) => (
                        <li
                          key={prog}
                          className="rounded-md border border-ink-navy/10 bg-surface-muted/70 px-2.5 py-1 text-xs font-medium text-ink-navy"
                        >
                          {prog}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap items-center gap-3 pt-1">
                    <Link
                      href={`/schemes?q=${encodeURIComponent(displayedState.searchQuery)}`}
                      className="inline-flex items-center gap-2 rounded-lg border border-ink-navy/10 bg-saffron px-4 py-2.5 text-sm font-semibold text-ink-navy transition-colors hover:bg-saffron-hover"
                    >
                      {lang === "hi"
                        ? `${displayedState.nameHi} की योजनाएँ देखें →`
                        : `Browse ${displayedState.name} schemes →`}
                    </Link>
                    <button
                      type="button"
                      onClick={() => setSelectedCode(null)}
                      className="rounded-lg px-3 py-2 text-xs font-semibold text-slate-blue transition-colors hover:bg-surface-muted hover:text-ink-navy cursor-pointer"
                    >
                      {lang === "hi" ? "पूरा भारत दिखाएँ" : "Show all India"}
                    </button>
                  </div>
                </div>
              ) : (
                <div className="space-y-4">
                  <div className="flex items-start justify-between gap-3">
                    <div>
                      <span className="inline-block rounded-full bg-slate-blue-50 px-2.5 py-0.5 text-xs font-semibold text-chakra-blue">
                        {lang === "hi" ? "संपूर्ण भारत" : "All India"}
                      </span>
                      <h3 className="mt-2 font-display text-2xl font-semibold text-ink-navy">
                        {lang === "hi"
                          ? "28 राज्य और 8 केंद्र शासित प्रदेश"
                          : "28 States & 8 Union Territories"}
                      </h3>
                    </div>
                    <span className="font-mono text-xl font-bold text-ink-navy/25">IN</span>
                  </div>

                  <p className="text-sm leading-relaxed text-slate-blue">
                    {lang === "hi"
                      ? `${totalCount.toLocaleString("en-IN")}+ योजनाओं का डेटाबेस। स्थानीय योजनाओं और केंद्र शासित प्रदेशों की सूची देखने के लिए मानचित्र पर किसी भी राज्य पर क्लिक करें।`
                      : `Explore ${totalCount.toLocaleString("en-IN")}+ verified welfare schemes (${centralCount > 0 ? `${centralCount.toLocaleString("en-IN")} central` : "central"} & state-level). Click any state on the map or pick one from the selector to inspect coverage.`}
                  </p>

                  <Link
                    href="/schemes"
                    className="inline-flex items-center gap-2 rounded-lg border border-ink-navy/10 bg-saffron px-4 py-2.5 text-sm font-semibold text-ink-navy transition-colors hover:bg-saffron-hover"
                  >
                    {lang === "hi" ? "सभी योजनाएँ देखें →" : "Browse all schemes →"}
                  </Link>
                </div>
              )}
            </div>
          </div>

          {/* Right / Top-on-mobile: Search/Select + Interactive SVG Map + Small UT Chips */}
          <div className="order-1 space-y-3 lg:order-2 lg:col-span-7">
            {/* Search / Select Control above the map */}
            <div className="flex flex-wrap items-center justify-between gap-2">
              <label htmlFor="india-state-select" className="text-xs font-semibold text-slate-blue">
                {lang === "hi" ? "राज्य या केंद्र शासित प्रदेश चुनें:" : "Select State or UT:"}
              </label>
              <div className="flex items-center gap-2">
                <select
                  id="india-state-select"
                  value={selectedCode ?? ""}
                  onChange={(e) => setSelectedCode(e.target.value || null)}
                  className="rounded-lg border border-ink-navy/20 bg-surface-elevated px-3 py-1.5 text-sm font-medium text-ink-navy focus:border-chakra-blue focus:outline-none"
                >
                  <option value="">
                    {lang === "hi" ? "सभी भारत (28 राज्य + 8 UT)" : "All India (28 States & 8 UTs)"}
                  </option>
                  <optgroup label={lang === "hi" ? "राज्य (28)" : "States (28)"}>
                    {STATES_LIST.map((s) => (
                      <option key={s.code} value={s.code}>
                        {lang === "hi" ? s.nameHi : s.name}
                      </option>
                    ))}
                  </optgroup>
                  <optgroup label={lang === "hi" ? "केंद्र शासित प्रदेश (8)" : "Union Territories (8)"}>
                    {UTS_LIST.map((s) => (
                      <option key={s.code} value={s.code}>
                        {lang === "hi" ? s.nameHi : s.name}
                      </option>
                    ))}
                  </optgroup>
                </select>
              </div>
            </div>

            {/* Interactive SVG Map (lazy-loaded near viewport) */}
            {shouldLoadMap ? (
              <LazyIndiaMapSvg
                selectedCode={selectedCode}
                onSelect={setSelectedCode}
                schemeCounts={schemeCounts}
                reducedMotion={reducedMotion}
                isMobile={isMobile}
                lang={lang}
              />
            ) : (
              <div
                className="flex aspect-[10/11] w-full items-center justify-center rounded-2xl border border-ink-navy/10 bg-surface-muted/40"
                aria-label="India map placeholder"
              >
                <span className="text-sm text-slate-blue">Preparing India map…</span>
              </div>
            )}

            {/* Compact Chip Row for Small UTs & States */}
            <div className="pt-1">
              <div
                className="flex flex-wrap items-center justify-center gap-1.5"
                role="group"
                aria-label="Quick select for small Union Territories and states"
              >
                <span className="mr-1 text-xs font-medium text-slate-blue">
                  {lang === "hi" ? "छोटे राज्य / UT:" : "Small UTs & Goa:"}
                </span>
                {CHIP_STATES.map((st) => {
                  const isActive = selectedCode === st.code;
                  return (
                    <button
                      key={st.code}
                      type="button"
                      onClick={() => setSelectedCode(isActive ? null : st.code)}
                      aria-pressed={isActive}
                      className={cn(
                        "rounded-full border px-2.5 py-1 text-xs font-medium transition-colors cursor-pointer",
                        isActive
                          ? "border-ink-navy bg-saffron font-semibold text-ink-navy"
                          : "border-ink-navy/15 bg-surface-elevated text-ink-navy hover:border-chakra-blue hover:bg-slate-blue-50"
                      )}
                    >
                      {st.chipLabel ?? st.name}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Required one-line Survey of India boundary caption */}
            <p className="text-center text-xs text-slate-blue">
              {lang === "hi"
                ? "यह मानचित्र केवल नेविगेशन के लिए है; आधिकारिक सीमा भारतीय सर्वेक्षण विभाग (Survey of India) के अनुसार है।"
                : "Map is for navigation; official boundary as per the Survey of India."}
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
