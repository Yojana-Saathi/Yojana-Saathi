"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import { Button } from "@/components/ui/button";
import { SITE_STATS } from "@/lib/site-stats";
import { AboutCivicSvg } from "@/components/ui/animated-topic-svgs";

gsap.registerPlugin(useGSAP);

export default function AboutPage() {
  const pageRef = useRef<HTMLDivElement>(null);
  const [zoomedDiagram, setZoomedDiagram] = useState<{ src: string; title: string } | null>(null);

  useEffect(() => {
    if (!zoomedDiagram) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") setZoomedDiagram(null);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [zoomedDiagram]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          ".ab-in",
          { autoAlpha: 0, y: 16 },
          {
            autoAlpha: 1,
            y: 0,
            duration: 0.5,
            stagger: 0.08,
            ease: "power2.out",
            clearProps: "transform",
          }
        );
      });
      return () => mm.revert();
    },
    { scope: pageRef }
  );

  return (
    <div ref={pageRef} className="min-h-screen bg-warm-paper">
      {/* Editorial Civic Hero */}
      <section className="border-b border-ink-navy/10 bg-surface-elevated">
        <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          <div className="flex flex-col gap-8 md:flex-row md:items-center md:justify-between">
            <div className="max-w-2xl space-y-5">
              <div className="ab-in inline-flex items-center gap-2 rounded-full border border-india-green/25 bg-verified-teal-50 px-3 py-1 text-xs font-semibold text-india-green-text">
                <span className="h-1.5 w-1.5 rounded-full bg-india-green" aria-hidden="true" />
                Open Source · MIT License · Independent Civic Tech
              </div>

              <h1 className="ab-in font-display text-4xl font-semibold leading-[1.12] tracking-tight text-ink-navy sm:text-5xl">
                India&apos;s open-source welfare discovery platform
              </h1>

              <p className="ab-in text-base leading-relaxed text-slate-blue sm:text-lg">
                We match citizens to central and state welfare schemes they qualify for — completely free, deterministically auditable, and open source. No government affiliation, no fees, and no AI black boxes.
              </p>

              <div className="ab-in flex flex-wrap gap-3 pt-1">
                <Button href="/register" variant="primary" size="md">
                  Check My Eligibility
                </Button>
                <Button
                  href="https://github.com/Yojana-Saathi/Yojana-Saathi"
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="outline"
                  size="md"
                >
                  View on GitHub
                </Button>
              </div>
            </div>

            <div className="ab-in hidden md:flex h-36 w-36 shrink-0 items-center justify-center rounded-3xl border border-ink-navy/10 bg-warm-paper shadow-xs">
              <AboutCivicSvg className="h-24 w-24" />
            </div>
          </div>
        </div>
      </section>

      {/* Unified Stats Band (Single Source of Truth) */}
      <section aria-label="Platform metrics" className="border-b border-ink-navy/10 bg-warm-paper">
        <div className="mx-auto max-w-5xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-2 divide-y divide-ink-navy/10 sm:grid-cols-4 sm:divide-y-0 sm:divide-x">
            {[
              { value: SITE_STATS.totalSchemesDisplay, label: "Schemes mapped" },
              { value: SITE_STATS.statesAndUTsDisplay, label: "States & UTs covered" },
              { value: SITE_STATS.deterministicScoreDisplay, label: "Deterministic scoring" },
              { value: "₹0", label: "Cost to citizens" },
            ].map((s) => (
              <div key={s.label} className="py-7 px-4 text-center">
                <p className="font-display text-3xl font-semibold text-ink-navy tabular-nums">
                  {s.value}
                </p>
                <p className="mt-1 text-xs font-medium text-slate-blue">
                  {s.label}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Main Content */}
      <div className="mx-auto max-w-5xl px-4 py-14 sm:px-6 sm:py-18 lg:px-8 space-y-16">
        {/* Problem */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold text-ink-navy">
              Why welfare discovery is broken
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-4 text-base leading-relaxed text-slate-blue">
            <p>
              India runs {SITE_STATS.totalSchemesDisplay} welfare schemes across central and state governments — pension support, health coverage, housing subsidies, scholarships, and agricultural assistance. Together they represent{" "}
              <strong className="font-semibold text-ink-navy">
                {SITE_STATS.unclaimedBenefitsDisplay} in estimated unclaimed benefits
              </strong>
              .
            </p>
            <p>
              The barrier isn&apos;t eligibility — it&apos;s discovery. Schemes are scattered across ministry portals in different formats. A farmer in Odisha may qualify for PM-KISAN, KALIA, Ayushman Bharat, and a state housing scheme — with no single place to check all of them at once.
            </p>
            <p>
              YojanaSaathi lets citizens enter their profile once and matches them deterministically against every mapped scheme, showing missing documents and pre-filled application drafts.
            </p>
          </div>
        </section>

        <hr className="border-ink-navy/10" />

        {/* Architecture & Pipeline SVGs */}
        <section className="space-y-8">
          <div className="max-w-2xl">
            <h2 className="font-display text-2xl font-semibold text-ink-navy sm:text-3xl">
              Transparent architecture
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-blue">
              Eligibility scoring is strictly rule-based and deterministic. Language models are used only for plain-language Q&amp;A and drafting assistance.
            </p>
          </div>

          <div className="grid gap-6 md:grid-cols-2">
            <div className="rounded-2xl border border-ink-navy/12 bg-surface-elevated p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-ink-navy">
                  Deterministic + AI Agent Pipeline
                </h3>
                <span className="text-xs font-semibold text-chakra-blue">Click to zoom</span>
              </div>
              <p className="mt-1 mb-4 text-xs text-slate-blue">
                How a citizen profile flows through rule evaluation, document checks, and drafting.
              </p>
              <button
                type="button"
                onClick={() =>
                  setZoomedDiagram({
                    src: "/assets/agent-pipeline.svg",
                    title: "Deterministic + AI Agent Pipeline",
                  })
                }
                aria-label="Zoom Deterministic + AI Agent Pipeline diagram"
                className="group relative block w-full overflow-hidden rounded-xl border border-ink-navy/10 bg-warm-paper p-3 text-left transition-colors hover:border-chakra-blue cursor-zoom-in"
              >
                <img
                  src="/assets/agent-pipeline.svg"
                  alt="YojanaSaathi agent pipeline diagram"
                  width={600}
                  height={360}
                  loading="lazy"
                  className="h-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </button>
            </div>

            <div className="rounded-2xl border border-ink-navy/12 bg-surface-elevated p-5">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-base font-semibold text-ink-navy">
                  System Architecture
                </h3>
                <span className="text-xs font-semibold text-chakra-blue">Click to zoom</span>
              </div>
              <p className="mt-1 mb-4 text-xs text-slate-blue">
                Next.js frontend, FastAPI rule engine, Supabase auth &amp; encrypted document storage.
              </p>
              <button
                type="button"
                onClick={() =>
                  setZoomedDiagram({
                    src: "/assets/system-architecture.svg",
                    title: "System Architecture",
                  })
                }
                aria-label="Zoom System Architecture diagram"
                className="group relative block w-full overflow-hidden rounded-xl border border-ink-navy/10 bg-warm-paper p-3 text-left transition-colors hover:border-chakra-blue cursor-zoom-in"
              >
                <img
                  src="/assets/system-architecture.svg"
                  alt="YojanaSaathi system architecture diagram"
                  width={600}
                  height={360}
                  loading="lazy"
                  className="h-auto w-full object-contain transition-transform duration-200 group-hover:scale-[1.02]"
                />
              </button>
            </div>
          </div>
        </section>

        <hr className="border-ink-navy/10" />

        {/* Team & Contributors */}
        <section className="grid gap-8 lg:grid-cols-12">
          <div className="lg:col-span-4">
            <h2 className="font-display text-2xl font-semibold text-ink-navy">
              Who built this
            </h2>
          </div>
          <div className="lg:col-span-8 space-y-5 text-base leading-relaxed text-slate-blue">
            <p>
              YojanaSaathi is maintained by independent developers under the{" "}
              <a
                href="https://github.com/Yojana-Saathi"
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-chakra-blue underline underline-offset-2"
              >
                Yojana-Saathi
              </a>{" "}
              organization on GitHub. We are not a company or a government body.
            </p>

            <div className="flex flex-col gap-3 sm:flex-row">
              {[
                { name: "Prem Rajesh", handle: "PREMRAJESH", href: "https://github.com/PREMRAJESH" },
                { name: "Dvij Joshi", handle: "Dvij-Joshi", href: "https://github.com/Dvij-Joshi" },
              ].map((person) => (
                <a
                  key={person.handle}
                  href={person.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-xl border border-ink-navy/12 bg-surface-elevated px-4 py-3 text-sm transition-colors hover:border-chakra-blue/40"
                >
                  <div>
                    <p className="font-semibold text-ink-navy group-hover:text-chakra-blue transition-colors">
                      {person.name}
                    </p>
                    <p className="text-xs text-slate-blue">@{person.handle}</p>
                  </div>
                </a>
              ))}
            </div>
          </div>
        </section>

        {/* Star / Contribute Callout */}
        <section className="flex flex-col gap-6 rounded-2xl bg-ink-navy p-8 text-white sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-display text-2xl font-semibold text-white">
              Contribute or star on GitHub
            </h2>
            <p className="mt-2 max-w-md text-sm leading-relaxed text-slate-300">
              Help us map more state schemes, translate summaries into regional languages, or improve accessibility.
            </p>
          </div>
          <div className="flex flex-wrap gap-3 shrink-0">
            <Link
              href="/get-involved"
              className="rounded-lg border border-white/20 px-4 py-2.5 text-sm font-semibold text-white hover:bg-white/10 transition-colors"
            >
              Get Involved
            </Link>
            <a
              href="https://github.com/Yojana-Saathi/Yojana-Saathi"
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-lg bg-saffron hover:bg-saffron-hover px-5 py-2.5 text-sm font-semibold text-ink-navy transition-colors"
            >
              Star on GitHub
            </a>
          </div>
        </section>
      </div>

      {/* Zoomed Diagram Lightbox Modal */}
      {zoomedDiagram && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedDiagram.title}
          onClick={() => setZoomedDiagram(null)}
          className="fixed inset-0 z-[100] flex items-center justify-center bg-ink-navy/85 p-4 sm:p-8 backdrop-blur-xs"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="relative flex max-h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-white/15 bg-surface-elevated shadow-2xl"
          >
            <div className="flex items-center justify-between border-b border-ink-navy/10 bg-ink-navy px-5 py-3.5 text-white">
              <h3 className="font-display text-base font-semibold">{zoomedDiagram.title}</h3>
              <button
                type="button"
                onClick={() => setZoomedDiagram(null)}
                aria-label="Close diagram preview"
                className="rounded-lg bg-white/10 px-3 py-1.5 text-xs font-semibold text-white hover:bg-white/20 transition-colors cursor-pointer"
              >
                Close (Esc)
              </button>
            </div>
            <div className="flex-1 overflow-auto overscroll-contain bg-[#091326] p-4 sm:p-6">
              <img
                src={zoomedDiagram.src}
                alt={zoomedDiagram.title}
                className="mx-auto h-auto w-full max-w-5xl object-contain"
              />
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
