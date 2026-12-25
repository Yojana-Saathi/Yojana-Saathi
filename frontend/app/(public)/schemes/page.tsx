"use client";

import { Suspense, useCallback, useEffect, useMemo, useRef, useState } from "react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { motion, useReducedMotion } from "motion/react";
import { cn, cleanSchemeTitle } from "@/lib/utils";
import { fetchAllSchemes, sanitizeCurrency, type Scheme } from "@/lib/api";
import { CATEGORY_LIST, getCategoryInfo, normalizeCategoryKey } from "@/lib/categories";
import { YojanaBuffer } from "@/components/ui/yojana-buffer";
import { SchemesDirectorySvg } from "@/components/ui/animated-topic-svgs";

const PAGE_SIZE = 20;

function SchemeCardSkeleton() {
  return (
    <div className="animate-pulse rounded-2xl border border-ink-navy/10 bg-surface-elevated p-5">
      <div className="mb-3 flex items-start justify-between">
        <div className="h-5 w-24 rounded-full bg-surface-muted" />
        <div className="h-4 w-20 rounded-full bg-surface-muted" />
      </div>
      <div className="mb-2 h-5 w-4/5 rounded bg-surface-muted" />
      <div className="mb-1 h-4 w-full rounded bg-surface-muted" />
      <div className="mb-4 h-4 w-3/4 rounded bg-surface-muted" />
      <div className="h-4 w-28 rounded bg-surface-muted" />
    </div>
  );
}

function SchemesDirectoryContent() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const shouldReduceMotion = useReducedMotion();

  const initialCat = searchParams.get("category") || "all";
  const initialQ = searchParams.get("q") || "";
  const initialPage = Math.max(1, parseInt(searchParams.get("page") || "1", 10) || 1);

  const [allSchemes, setAllSchemes] = useState<Scheme[]>([]);
  const [total, setTotal] = useState(0);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState(initialQ);
  const [debouncedSearch, setDebouncedSearch] = useState(initialQ);
  const [category, setCategory] = useState(initialCat);
  const [page, setPage] = useState(initialPage);
  const [pageInput, setPageInput] = useState(String(initialPage));
  const debounceRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const resultsTopRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setLoading(true);
    fetchAllSchemes()
      .then(({ schemes, total }) => {
        setAllSchemes(schemes);
        setTotal(total);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  // Sync URL query params when category, debouncedSearch, or page changes
  useEffect(() => {
    const params = new URLSearchParams();
    if (category !== "all") params.set("category", category);
    if (debouncedSearch.trim()) params.set("q", debouncedSearch.trim());
    if (page > 1) params.set("page", String(page));
    const qs = params.toString();
    router.replace(qs ? `/schemes?${qs}` : "/schemes", { scroll: false });
  }, [category, debouncedSearch, page, router]);

  useEffect(() => {
    if (debounceRef.current) clearTimeout(debounceRef.current);
    debounceRef.current = setTimeout(() => {
      setDebouncedSearch(search);
      setPage(1);
    }, 250);
    return () => {
      if (debounceRef.current) clearTimeout(debounceRef.current);
    };
  }, [search]);

  useEffect(() => {
    setPage(1);
  }, [category]);

  const filtered = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();
    return allSchemes.filter((s) => {
      const matchCat =
        category === "all" || normalizeCategoryKey(s.scheme_category) === category;
      const cleanName = cleanSchemeTitle(s.scheme_name).toLowerCase();
      const matchSearch =
        !q ||
        cleanName.includes(q) ||
        (s.benefit_summary || "").toLowerCase().includes(q) ||
        (s.issuing_authority || "").toLowerCase().includes(q) ||
        (s.scheme_category || "").toLowerCase().includes(q);
      return matchCat && matchSearch;
    });
  }, [allSchemes, debouncedSearch, category]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.min(page, totalPages);
  const startIdx = (safePage - 1) * PAGE_SIZE;
  const visible = filtered.slice(startIdx, startIdx + PAGE_SIZE);

  useEffect(() => {
    setPageInput(String(safePage));
  }, [safePage]);

  const goToPage = useCallback(
    (nextPage: number) => {
      const clamped = Math.max(1, Math.min(totalPages, nextPage));
      setPage(clamped);
      setPageInput(String(clamped));
      resultsTopRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    },
    [totalPages]
  );

  const paginationNumbers = useMemo(() => {
    const pages: (number | "...")[] = [];
    if (totalPages <= 7) {
      for (let i = 1; i <= totalPages; i++) pages.push(i);
    } else {
      pages.push(1);
      if (safePage > 3) pages.push("...");
      const start = Math.max(2, safePage - 1);
      const end = Math.min(totalPages - 1, safePage + 1);
      for (let i = start; i <= end; i++) pages.push(i);
      if (safePage < totalPages - 2) pages.push("...");
      pages.push(totalPages);
    }
    return pages;
  }, [safePage, totalPages]);

  const catCounts = useMemo(() => {
    const q = debouncedSearch.toLowerCase().trim();
    const base = q
      ? allSchemes.filter((s) => {
          const cleanName = cleanSchemeTitle(s.scheme_name).toLowerCase();
          return (
            cleanName.includes(q) ||
            (s.benefit_summary || "").toLowerCase().includes(q) ||
            (s.issuing_authority || "").toLowerCase().includes(q) ||
            (s.scheme_category || "").toLowerCase().includes(q)
          );
        })
      : allSchemes;
    const map: Record<string, number> = {};
    base.forEach((s) => {
      const key = normalizeCategoryKey(s.scheme_category);
      map[key] = (map[key] ?? 0) + 1;
    });
    return map;
  }, [allSchemes, debouncedSearch]);

  const displayTotal = total || allSchemes.length;

  const [showLeft, setShowLeft] = useState(false);
  const [showRight, setShowRight] = useState(true);

  const checkScrollLimits = useCallback(() => {
    const el = scrollRef.current;
    if (!el) return;
    setShowLeft(el.scrollLeft > 5);
    setShowRight(el.scrollLeft < el.scrollWidth - el.clientWidth - 5);
  }, []);

  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;
    checkScrollLimits();
    el.addEventListener("scroll", checkScrollLimits);
    window.addEventListener("resize", checkScrollLimits);
    const timer = setTimeout(checkScrollLimits, 300);
    return () => {
      el.removeEventListener("scroll", checkScrollLimits);
      window.removeEventListener("resize", checkScrollLimits);
      clearTimeout(timer);
    };
  }, [allSchemes, filtered, checkScrollLimits]);

  const scrollByAmount = (amount: number) => {
    if (scrollRef.current) {
      scrollRef.current.scrollBy({ left: amount, behavior: "smooth" });
    }
  };

  return (
    <div className="min-h-screen bg-warm-paper">
      {/* Civic Directory Header */}
      <div className="border-b border-ink-navy/10 bg-surface-elevated">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-12 lg:px-8">
          <div className="mx-auto max-w-3xl text-center">
            <SchemesDirectorySvg className="mx-auto mb-3 h-16 w-16" />
            <h1 className="font-display text-3xl font-semibold tracking-tight text-ink-navy sm:text-4xl lg:text-5xl">
              Browse Welfare Schemes
            </h1>
            <p className="mt-3 text-base leading-relaxed text-slate-blue">
              {loading
                ? "Loading scheme directory…"
                : `Search across ${displayTotal.toLocaleString("en-IN")} central and state welfare schemes.`}
            </p>

            {/* Search Input */}
            <div className="mt-7">
              <div className="relative">
                <label htmlFor="scheme-search" className="sr-only">
                  Search schemes by name, category, state, or ministry
                </label>
                <svg
                  className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-ink-navy/45"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  aria-hidden="true"
                >
                  <circle cx="11" cy="11" r="8" />
                  <path d="M21 21l-4.35-4.35" />
                </svg>
                <input
                  id="scheme-search"
                  type="search"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                  placeholder="Search by scheme name, state, or ministry…"
                  className="w-full rounded-xl border border-ink-navy/20 bg-warm-paper py-3.5 pl-12 pr-12 text-sm text-ink-navy placeholder:text-ink-navy/45 focus:border-chakra-blue focus:bg-surface-elevated focus:outline-none transition-colors"
                />
                {search && (
                  <button
                    type="button"
                    onClick={() => setSearch("")}
                    aria-label="Clear search"
                    className="absolute right-3.5 top-1/2 -translate-y-1/2 rounded-md p-1 text-ink-navy/50 hover:bg-surface-muted hover:text-ink-navy transition-colors cursor-pointer"
                  >
                    <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                      <path d="M6 18L18 6M6 6l12 12" />
                    </svg>
                  </button>
                )}
              </div>
            </div>

            {/* Live Stats Row */}
            {!loading && (
              <div className="mt-5 flex flex-wrap items-center justify-center gap-5 text-xs font-medium text-slate-blue">
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <span className="h-2 w-2 rounded-full bg-india-green" aria-hidden="true" />
                  {displayTotal.toLocaleString("en-IN")} total schemes
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <span className="h-2 w-2 rounded-full bg-saffron" aria-hidden="true" />
                  {filtered.length.toLocaleString("en-IN")} matching
                </span>
                <span className="inline-flex items-center gap-1.5 tabular-nums">
                  <span className="h-2 w-2 rounded-full bg-chakra-blue" aria-hidden="true" />
                  {Object.keys(catCounts).length} categories
                </span>
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Category Filter Strip */}
      <div className="sticky top-[67px] z-30 border-b border-ink-navy/10 bg-warm-paper/95 backdrop-blur-md">
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          {showLeft && (
            <button
              type="button"
              onClick={() => scrollByAmount(-240)}
              aria-label="Scroll categories left"
              className="absolute left-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-ink-navy/15 bg-surface-elevated text-ink-navy shadow-sm hover:bg-surface-muted cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                <path d="M15 19l-7-7 7-7" />
              </svg>
            </button>
          )}

          <div
            ref={scrollRef}
            className="scrollbar-none flex items-center gap-2 overflow-x-auto py-3 select-none scroll-smooth"
          >
            {CATEGORY_LIST.map((cat) => {
              const count = cat.key === "all" ? filtered.length : (catCounts[cat.key] ?? 0);
              const isActive = category === cat.key;
              return (
                <button
                  key={cat.key}
                  type="button"
                  onClick={() => setCategory(cat.key)}
                  aria-pressed={isActive}
                  className={cn(
                    "flex shrink-0 items-center gap-2 rounded-full border px-3.5 py-1.5 text-xs font-semibold whitespace-nowrap transition-colors cursor-pointer",
                    isActive
                      ? "border-ink-navy bg-ink-navy text-white"
                      : "border-ink-navy/15 bg-surface-elevated text-ink-navy/80 hover:border-chakra-blue/40 hover:text-ink-navy"
                  )}
                >
                  <span>{cat.label}</span>
                  {count > 0 && (
                    <span
                      className={cn(
                        "rounded-full px-1.5 py-0.5 text-[10px] font-mono tabular-nums",
                        isActive ? "bg-white/15 text-white" : "bg-surface-muted text-ink-navy/70"
                      )}
                    >
                      {count >= 1000 ? `${(count / 1000).toFixed(1)}k` : count}
                    </span>
                  )}
                </button>
              );
            })}
          </div>

          {showRight && (
            <button
              type="button"
              onClick={() => scrollByAmount(240)}
              aria-label="Scroll categories right"
              className="absolute right-2 top-1/2 z-10 flex h-8 w-8 -translate-y-1/2 items-center justify-center rounded-full border border-ink-navy/15 bg-surface-elevated text-ink-navy shadow-sm hover:bg-surface-muted cursor-pointer"
            >
              <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} aria-hidden="true">
                <path d="M9 5l7 7-7 7" />
              </svg>
            </button>
          )}
        </div>
      </div>

      {/* Results Grid */}
      <div ref={resultsTopRef} className="scroll-mt-32 mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        {!loading && (
          <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
            <p className="text-sm text-slate-blue tabular-nums">
              Showing{" "}
              <strong className="font-semibold text-ink-navy">
                {(startIdx + 1).toLocaleString("en-IN")}–{Math.min(startIdx + visible.length, filtered.length).toLocaleString("en-IN")}
              </strong>{" "}
              of{" "}
              <strong className="font-semibold text-ink-navy">{filtered.length.toLocaleString("en-IN")}</strong> schemes
              <span className="ml-2 text-xs text-slate-blue">
                (Page {safePage} of {totalPages})
              </span>
              {debouncedSearch && (
                <span>
                  {" "}for &ldquo;<span className="font-medium text-ink-navy">{debouncedSearch}</span>&rdquo;
                </span>
              )}
            </p>
            {(debouncedSearch || category !== "all") && (
              <button
                type="button"
                onClick={() => {
                  setSearch("");
                  setCategory("all");
                }}
                className="inline-flex items-center gap-1.5 rounded-lg border border-ink-navy/15 bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-ink-navy hover:bg-surface-muted transition-colors cursor-pointer"
              >
                <svg className="h-3.5 w-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path d="M6 18L18 6M6 6l12 12" />
                </svg>
                Clear filters
              </button>
            )}
          </div>
        )}

        {loading ? (
          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 12 }).map((_, i) => (
              <SchemeCardSkeleton key={i} />
            ))}
          </div>
        ) : filtered.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-ink-navy/20 bg-surface-elevated p-12 text-center">
            <img
              src="/assets/mascot/mascot-curious.png"
              alt="YojanaSaathi mascot looking for schemes"
              width={96}
              height={120}
              className="mx-auto mb-4 h-28 w-auto object-contain"
            />
            <p className="font-display text-xl font-semibold text-ink-navy">
              No matching schemes found
            </p>
            <p className="mx-auto mt-2 max-w-md text-sm text-slate-blue">
              Try a broader keyword or switch back to all categories.
            </p>
            <button
              type="button"
              onClick={() => {
                setSearch("");
                setCategory("all");
              }}
              className="mt-5 inline-flex items-center gap-2 rounded-lg bg-saffron hover:bg-saffron-hover px-5 py-2.5 text-sm font-semibold text-ink-navy border border-ink-navy/10 transition-colors cursor-pointer"
            >
              Reset all filters
            </button>
          </div>
        ) : (
          <>
            <motion.div
              key={`${category}-${debouncedSearch}-${safePage}`}
              initial={shouldReduceMotion ? false : { opacity: 0.4, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.22, ease: "easeOut" }}
              className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3"
            >
              {visible.map((s) => {
                const cs = getCategoryInfo(s.scheme_category);
                const cleanTitle = cleanSchemeTitle(s.scheme_name);
                const cleanBenefit = sanitizeCurrency(s.benefit_summary);
                const benefitEstimate = sanitizeCurrency(s.benefit_value_estimate);

                return (
                  <Link
                    key={s.scheme_id}
                    href={`/schemes/${s.scheme_id}`}
                    className={cn(
                      "group flex flex-col rounded-2xl border border-ink-navy/10 border-l-4 bg-surface-elevated p-5 transition-[border-color,transform,box-shadow] duration-200 hover:-translate-y-0.5 hover:border-ink-navy/20 hover:shadow-md hover:shadow-ink-navy/5 [content-visibility:auto] [contain-intrinsic-size:210px]",
                      cs.border
                    )}
                  >
                    <div className="mb-3 flex items-start justify-between gap-2">
                      <span
                        className={cn(
                          "inline-flex items-center rounded-full border px-2.5 py-0.5 text-[11px] font-semibold",
                          cs.badge
                        )}
                      >
                        {cs.label}
                      </span>
                      {benefitEstimate && (
                        <span className="shrink-0 rounded-full border border-india-green/20 bg-verified-teal-50 px-2.5 py-0.5 text-[11px] font-semibold text-india-green-text tabular-nums">
                          {benefitEstimate.length > 22
                            ? `${benefitEstimate.slice(0, 22)}…`
                            : benefitEstimate}
                        </span>
                      )}
                    </div>

                    <h2 className="mb-2 font-display text-base font-semibold leading-snug text-ink-navy group-hover:text-chakra-blue transition-colors line-clamp-2">
                      {cleanTitle}
                    </h2>

                    <p className="mb-4 flex-1 text-xs leading-relaxed text-slate-blue line-clamp-3">
                      {cleanBenefit}
                    </p>

                    <div className="flex items-center justify-between border-t border-ink-navy/8 pt-3">
                      <p className="max-w-[82%] truncate text-[11px] font-medium text-ink-navy/65">
                        {s.issuing_authority || "Central / State Authority"}
                      </p>
                      <svg
                        className="h-4 w-4 shrink-0 text-chakra-blue/60 transition-transform group-hover:translate-x-0.5 group-hover:text-chakra-blue"
                        viewBox="0 0 24 24"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth={2}
                        aria-hidden="true"
                      >
                        <path strokeLinecap="round" strokeLinejoin="round" d="M9 18l6-6-6-6" />
                      </svg>
                    </div>
                  </Link>
                );
              })}
            </motion.div>

            {totalPages > 1 && (
              <nav
                aria-label="Schemes pagination"
                className="mt-10 mb-14 sm:mb-0 flex flex-col items-center justify-between gap-4 rounded-2xl border border-ink-navy/12 bg-surface-elevated p-4 sm:flex-row"
              >
                {/* Page Number Buttons */}
                <div className="flex flex-wrap items-center justify-center gap-1.5">
                  <button
                    type="button"
                    onClick={() => goToPage(safePage - 1)}
                    disabled={safePage <= 1}
                    className="rounded-lg border border-ink-navy/15 bg-warm-paper px-3 py-1.5 text-xs font-semibold text-ink-navy hover:bg-surface-muted disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    Previous
                  </button>

                  {paginationNumbers.map((num, idx) =>
                    num === "..." ? (
                      <span key={`ellipsis-${idx}`} className="px-2 text-xs text-slate-blue">
                        …
                      </span>
                    ) : (
                      <button
                        key={num}
                        type="button"
                        onClick={() => goToPage(num)}
                        aria-current={safePage === num ? "page" : undefined}
                        className={cn(
                          "min-w-[34px] rounded-lg border px-2.5 py-1.5 font-mono text-xs font-semibold tabular-nums transition-colors cursor-pointer",
                          safePage === num
                            ? "border-ink-navy bg-ink-navy text-white"
                            : "border-ink-navy/15 bg-warm-paper text-ink-navy hover:border-chakra-blue/50"
                        )}
                      >
                        {num}
                      </button>
                    )
                  )}

                  <button
                    type="button"
                    onClick={() => goToPage(safePage + 1)}
                    disabled={safePage >= totalPages}
                    className="rounded-lg border border-ink-navy/15 bg-warm-paper px-3 py-1.5 text-xs font-semibold text-ink-navy hover:bg-surface-muted disabled:opacity-40 disabled:pointer-events-none cursor-pointer"
                  >
                    Next
                  </button>
                </div>

                {/* Type Page Number to Jump */}
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const parsed = parseInt(pageInput, 10);
                    if (!isNaN(parsed)) goToPage(parsed);
                  }}
                  className="flex items-center gap-2"
                >
                  <label htmlFor="jump-page-input" className="text-xs font-medium text-slate-blue">
                    Go to page
                  </label>
                  <input
                    id="jump-page-input"
                    type="number"
                    min={1}
                    max={totalPages}
                    value={pageInput}
                    onChange={(e) => setPageInput(e.target.value)}
                    className="w-16 rounded-lg border border-ink-navy/20 bg-warm-paper px-2.5 py-1.5 text-center font-mono text-xs font-semibold text-ink-navy focus:border-chakra-blue focus:outline-none"
                  />
                  <span className="text-xs text-slate-blue tabular-nums">/ {totalPages}</span>
                  <button
                    type="submit"
                    className="rounded-lg bg-saffron hover:bg-saffron-hover px-3 py-1.5 text-xs font-semibold text-ink-navy border border-ink-navy/10 transition-colors cursor-pointer"
                  >
                    Go
                  </button>
                </form>
              </nav>
            )}
          </>
        )}
      </div>
    </div>
  );
}

export default function SchemesPage() {
  return (
    <Suspense
      fallback={
        <YojanaBuffer
          variant="fullscreen"
          message="Loading 4,700+ central & state welfare schemes…"
        />
      }
    >
      <SchemesDirectoryContent />
    </Suspense>
  );
}
