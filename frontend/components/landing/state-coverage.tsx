"use client";

import { useState } from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";
import { useAccessibility } from "@/contexts/AccessibilityContext";

interface StateTile {
  code: string;
  name: string;
  type: "State" | "UT";
  col: number;
  row: number;
  highlight: string;
}

// Geographic tile-grid layout of India's 28 States & 8 Union Territories
const INDIA_TILES: StateTile[] = [
  { code: "LA", name: "Ladakh", type: "UT", col: 4, row: 1, highlight: "Border & solar subsidies" },
  { code: "JK", name: "Jammu & Kashmir", type: "UT", col: 3, row: 2, highlight: "Horticulture & youth employment" },
  { code: "HP", name: "Himachal Pradesh", type: "State", col: 4, row: 2, highlight: "Hill agriculture & pensions" },
  { code: "PB", name: "Punjab", type: "State", col: 3, row: 3, highlight: "Farmer & electricity welfare" },
  { code: "CH", name: "Chandigarh", type: "UT", col: 4, row: 3, highlight: "Urban housing & scholarships" },
  { code: "UK", name: "Uttarakhand", type: "State", col: 5, row: 3, highlight: "Rural livelihood & maternity aid" },
  { code: "HR", name: "Haryana", type: "State", col: 3, row: 4, highlight: "Parivar Pehchan & pensions" },
  { code: "DL", name: "Delhi", type: "UT", col: 4, row: 4, highlight: "Street vendor & health cover" },
  { code: "UP", name: "Uttar Pradesh", type: "State", col: 5, row: 4, highlight: "Kanya Sumangala & farmer aid" },
  { code: "SK", name: "Sikkim", type: "State", col: 8, row: 4, highlight: "Organic farming & education" },
  { code: "AR", name: "Arunachal Pradesh", type: "State", col: 10, row: 4, highlight: "Agri-horti & tribal welfare" },
  { code: "RJ", name: "Rajasthan", type: "State", col: 2, row: 5, highlight: "Chiranjeevi health & pensions" },
  { code: "MP", name: "Madhya Pradesh", type: "State", col: 4, row: 5, highlight: "Ladli Behna & farmer support" },
  { code: "BR", name: "Bihar", type: "State", col: 6, row: 5, highlight: "Student credit & scholarships" },
  { code: "WB", name: "West Bengal", type: "State", col: 7, row: 5, highlight: "Kanyashree & Krishak Bandhu" },
  { code: "AS", name: "Assam", type: "State", col: 9, row: 5, highlight: "Orunodoi & tea worker welfare" },
  { code: "NL", name: "Nagaland", type: "State", col: 10, row: 5, highlight: "Livelihood & tribal scholarships" },
  { code: "GJ", name: "Gujarat", type: "State", col: 1, row: 6, highlight: "Ganga Swarupa & MSME grants" },
  { code: "JH", name: "Jharkhand", type: "State", col: 6, row: 6, highlight: "Maiya Samman & crop relief" },
  { code: "ML", name: "Meghalaya", type: "State", col: 8, row: 6, highlight: "Maternal health & rural jobs" },
  { code: "MN", name: "Manipur", type: "State", col: 10, row: 6, highlight: "Artisan & handloom support" },
  { code: "DN", name: "Dadra & Nagar Haveli and Daman & Diu", type: "UT", col: 1, row: 7, highlight: "Fisheries & housing aid" },
  { code: "MH", name: "Maharashtra", type: "State", col: 3, row: 7, highlight: "Majhi Ladki Bahin & farmer aid" },
  { code: "CG", name: "Chhattisgarh", type: "State", col: 5, row: 7, highlight: "Mahtari Vandan & paddy bonus" },
  { code: "OD", name: "Odisha", type: "State", col: 6, row: 7, highlight: "KALIA & Subhadra Yojana" },
  { code: "TR", name: "Tripura", type: "State", col: 8, row: 7, highlight: "Social pension & bamboo mission" },
  { code: "MZ", name: "Mizoram", type: "State", col: 9, row: 7, highlight: "Healthcare & youth skill grants" },
  { code: "GA", name: "Goa", type: "State", col: 2, row: 8, highlight: "Griha Aadhar & health cover" },
  { code: "TS", name: "Telangana", type: "State", col: 4, row: 8, highlight: "Rythu Bharosa & Gruha Jyothi" },
  { code: "AP", name: "Andhra Pradesh", type: "State", col: 5, row: 8, highlight: "Annadata Sukhibhava & pensions" },
  { code: "KA", name: "Karnataka", type: "State", col: 3, row: 9, highlight: "Gruha Lakshmi & Yuva Nidhi" },
  { code: "PY", name: "Puducherry", type: "UT", col: 5, row: 9, highlight: "Fisherfolk & old-age pension" },
  { code: "KL", name: "Kerala", type: "State", col: 3, row: 10, highlight: "Karunya health & welfare board" },
  { code: "TN", name: "Tamil Nadu", type: "State", col: 4, row: 10, highlight: "Kalaignar Magalir & scholarships" },
  { code: "LD", name: "Lakshadweep", type: "UT", col: 1, row: 11, highlight: "Island fisheries & scholarships" },
  { code: "AN", name: "Andaman & Nicobar", type: "UT", col: 9, row: 11, highlight: "Island transport & housing" },
];

export function StateCoverage() {
  const [selected, setSelected] = useState<StateTile>(
    INDIA_TILES.find((t) => t.code === "OD") ?? INDIA_TILES[0]
  );
  const { lang } = useAccessibility();

  return (
    <section className="relative z-20 border-t border-ink-navy/10 bg-warm-paper py-16 sm:py-24 overflow-visible">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-center">
          {/* Left Copy + Selected State Inspector */}
          <div className="lg:col-span-5 space-y-6">
            <div className="space-y-3">
              <h2 className="font-display text-3xl font-semibold tracking-tight text-ink-navy sm:text-4xl">
                {lang === "hi"
                  ? "सभी 28 राज्यों और 8 केंद्र शासित प्रदेशों में कवरेज"
                  : "Coverage across all 28 States & 8 Union Territories"}
              </h2>
              <p className="text-base leading-relaxed text-slate-blue">
                {lang === "hi"
                  ? "केंद्रीय योजनाएँ पूरे देश में लागू होती हैं, जबकि राज्य-विशिष्ट योजनाएँ निवास के आधार पर मैप की जाती हैं।"
                  : "Central schemes apply nationwide, while state-specific welfare programs are mapped by residency. Select any tile to inspect coverage."}
              </p>
            </div>

            {/* Inspector Card */}
            <div className="rounded-2xl border border-ink-navy/15 bg-surface-elevated p-6 shadow-xs space-y-4">
              <div className="flex items-center justify-between gap-3">
                <div>
                  <span className="inline-block rounded-full bg-slate-blue-50 px-2.5 py-0.5 text-xs font-semibold text-chakra-blue">
                    {selected.type}
                  </span>
                  <h3 className="mt-2 font-display text-2xl font-semibold text-ink-navy">
                    {selected.name}
                  </h3>
                </div>
                <span className="font-mono text-xl font-bold text-ink-navy/25">
                  {selected.code}
                </span>
              </div>

              <p className="text-sm text-slate-blue">
                Key programs: <strong className="font-semibold text-ink-navy">{selected.highlight}</strong>, plus all central ministry schemes.
              </p>

              <Link
                href={`/schemes?q=${encodeURIComponent(selected.name)}`}
                className="inline-flex items-center gap-2 rounded-lg bg-saffron hover:bg-saffron-hover px-4 py-2.5 text-sm font-semibold text-ink-navy border border-ink-navy/10 transition-colors"
              >
                Browse {selected.code} schemes →
              </Link>
            </div>
          </div>

          {/* Right Geographic Tile-Grid Map */}
          <div className="lg:col-span-7">
            <div className="overflow-x-auto pt-3 pb-3 px-2">
              <div
                className="mx-auto grid w-max grid-cols-10 gap-1.5 sm:gap-2"
                role="grid"
                aria-label="Interactive tile-grid map of Indian States and Union Territories"
              >
                {INDIA_TILES.map((tile) => {
                  const isActive = selected.code === tile.code;
                  return (
                    <button
                      key={tile.code}
                      type="button"
                      onClick={() => setSelected(tile)}
                      onMouseEnter={() => setSelected(tile)}
                      style={{
                        gridColumnStart: tile.col,
                        gridRowStart: tile.row,
                      }}
                      aria-label={`${tile.name} (${tile.type})`}
                      aria-pressed={isActive}
                      className={cn(
                        "flex h-9 w-9 sm:h-11 sm:w-11 items-center justify-center rounded-lg border font-mono text-xs font-bold transition-[transform,background-color,border-color] duration-150 cursor-pointer",
                        isActive
                          ? "scale-105 border-ink-navy bg-saffron text-ink-navy shadow-sm"
                          : tile.type === "UT"
                            ? "border-chakra-blue/25 bg-slate-blue-50 text-chakra-blue hover:border-chakra-blue"
                            : "border-ink-navy/15 bg-surface-elevated text-ink-navy hover:border-chakra-blue hover:bg-surface-muted"
                      )}
                    >
                      {tile.code}
                    </button>
                  );
                })}
              </div>
            </div>
            <p className="mt-3 text-center text-xs text-slate-blue">
              Tile-grid representation of India&apos;s 28 States &amp; 8 Union Territories · Click any tile to filter
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
