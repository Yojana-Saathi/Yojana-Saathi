"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { cleanSchemeTitle } from "@/lib/utils";
import { fetchAllSchemes, sanitizeCurrency, type Scheme } from "@/lib/api";
import { getCategoryInfo } from "@/lib/categories";
import { getCompleteSchemeDocuments } from "@/lib/documents";
import { YojanaBuffer } from "@/components/ui/yojana-buffer";
import { SchemeDetailSvg } from "@/components/ui/animated-topic-svgs";

export default function SchemeDetailPage() {
  const params = useParams();
  const schemeId = typeof params?.id === "string" ? params.id : "";

  const [scheme, setScheme] = useState<Scheme | null>(null);
  const [loading, setLoading] = useState(true);
  const [copied, setCopied] = useState(false);

  const handleShare = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard?.writeText(window.location.href).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }).catch(() => {});
  };

  useEffect(() => {
    let active = true;
    setLoading(true);
    fetchAllSchemes()
      .then(async ({ schemes }) => {
        if (!active) return;
        let list = schemes;
        if (list.length === 0) {
          const res = await fetch("/schemes.json");
          if (res.ok) list = (await res.json()) as Scheme[];
        }
        const found = list.find((s) => s.scheme_id === schemeId) || null;
        if (active) setScheme(found);
      })
      .catch(async () => {
        try {
          const res = await fetch("/schemes.json");
          if (!res.ok || !active) return;
          const list = (await res.json()) as Scheme[];
          setScheme(list.find((s) => s.scheme_id === schemeId) || null);
        } catch {
          // ignore
        }
      })
      .finally(() => {
        if (active) setLoading(false);
      });
    return () => {
      active = false;
    };
  }, [schemeId]);

  if (loading) {
    return (
      <YojanaBuffer
        variant="fullscreen"
        message="Fetching scheme eligibility rules & documents…"
      />
    );
  }

  if (!scheme) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-16 text-center sm:px-6">
        <img
          src="/assets/mascot/mascot-curious.png"
          alt="YojanaSaathi mascot"
          width={96}
          height={120}
          className="mx-auto mb-4 h-28 w-auto object-contain"
        />
        <h1 className="font-display text-3xl font-semibold text-ink-navy">
          Scheme not found
        </h1>
        <p className="mt-2 text-sm text-slate-blue">
          We could not find a scheme matching ID &ldquo;{schemeId}&rdquo;.
        </p>
        <div className="mt-6">
          <Button href="/schemes" variant="primary">
            Back to Browse Schemes
          </Button>
        </div>
      </div>
    );
  }

  const catInfo = getCategoryInfo(scheme.scheme_category);
  const title = cleanSchemeTitle(scheme.scheme_name);
  const benefitSummary = sanitizeCurrency(scheme.benefit_summary);
  const benefitValue = sanitizeCurrency(scheme.benefit_value_estimate);
  const docs = getCompleteSchemeDocuments(scheme);

  return (
    <div className="min-h-screen bg-warm-paper py-8 pb-24 sm:py-12 sm:pb-16">
      <div className="mx-auto max-w-4xl px-4 sm:px-6">
        {/* Breadcrumb + Share */}
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <nav aria-label="Breadcrumb" className="flex items-center gap-2 text-xs sm:text-sm text-slate-blue min-w-0">
            <Link href="/" className="hover:text-chakra-blue transition-colors shrink-0">
              Home
            </Link>
            <span aria-hidden="true">/</span>
            <Link href="/schemes" className="hover:text-chakra-blue transition-colors shrink-0">
              Schemes
            </Link>
            <span aria-hidden="true">/</span>
            <span className="truncate font-medium text-ink-navy">{title}</span>
          </nav>

          <button
            type="button"
            onClick={handleShare}
            className="inline-flex items-center gap-1.5 rounded-lg border border-ink-navy/15 bg-surface-elevated px-3 py-1.5 text-xs font-semibold text-ink-navy hover:bg-surface-muted transition-colors cursor-pointer shrink-0"
          >
            {copied ? "✓ Link copied" : "Share scheme"}
          </button>
        </div>

        {/* Header Card */}
        <div className="rounded-2xl border border-ink-navy/12 bg-surface-elevated p-6 sm:p-8 shadow-xs">
          <div className="flex items-start justify-between gap-4">
            <div className="min-w-0 flex-1">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className={`inline-flex rounded-full border px-3 py-0.5 text-xs font-semibold ${catInfo.badge}`}>
                  {catInfo.label}
                </span>
              </div>

              <h1 className="mt-4 font-display text-2xl font-semibold leading-tight text-ink-navy sm:text-4xl">
                {title}
              </h1>

              <p className="mt-3 text-base leading-relaxed text-slate-blue">
                {benefitSummary}
              </p>
            </div>
            <SchemeDetailSvg className="hidden sm:block h-16 w-16 shrink-0" />
          </div>

          <div className="mt-6 grid gap-4 rounded-xl border border-ink-navy/10 bg-warm-paper p-4 sm:grid-cols-2">
            <div>
              <p className="text-xs font-medium text-slate-blue">Issuing Authority</p>
              <p className="mt-0.5 text-sm font-semibold text-ink-navy">
                {scheme.issuing_authority || "Government Welfare Department"}
              </p>
            </div>
            {benefitValue && (
              <div>
                <p className="text-xs font-medium text-slate-blue">Estimated Benefit</p>
                <p className="mt-0.5 font-mono text-sm font-semibold text-india-green-text tabular-nums">
                  {benefitValue}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Two-column Details */}
        <div className="mt-6 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border border-ink-navy/12 bg-surface-elevated p-6">
            <h2 className="font-display text-xl font-semibold text-ink-navy">
              Check your eligibility
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-slate-blue">
              Create your free citizen profile to run our deterministic rule engine against this scheme and {cleanSchemeTitle("4,700+")} others simultaneously.
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <Button href="/register" variant="primary" size="md">
                Check My Eligibility
              </Button>
              <Button href={`/chat?q=${encodeURIComponent(`Explain ${title}`)}`} variant="outline" size="md">
                Ask AI Saathi
              </Button>
            </div>
          </div>

          <div className="rounded-2xl border border-ink-navy/12 bg-surface-elevated p-6">
            <div className="flex items-center justify-between gap-2">
              <h2 className="font-display text-xl font-semibold text-ink-navy">
                Documents required
              </h2>
              <span className="rounded-full bg-surface-muted px-2.5 py-0.5 font-mono text-xs font-semibold text-ink-navy tabular-nums">
                {docs.length} {docs.length === 1 ? "doc" : "docs"}
              </span>
            </div>
            <ul className="mt-4 space-y-2.5">
              {docs.map((doc) => (
                <li
                  key={doc.id}
                  className="flex items-start gap-2.5 rounded-lg border border-ink-navy/8 bg-warm-paper px-3.5 py-2.5 text-sm text-ink-navy"
                >
                  <svg
                    className="mt-0.5 h-4 w-4 shrink-0 text-india-green"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2.2}
                    aria-hidden="true"
                  >
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                  <div className="min-w-0 flex-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="font-semibold text-ink-navy">{doc.label}</span>
                      {doc.source === "rule" && (
                        <span className="rounded-full bg-slate-blue-50 px-2 py-0.5 text-[10px] font-semibold text-chakra-blue">
                          By rule
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-xs text-slate-blue">{doc.hint}</p>
                  </div>
                </li>
              ))}
            </ul>
            <div className="mt-4">
              <Link
                href="/documents"
                className="text-xs font-semibold text-chakra-blue hover:underline"
              >
                Manage your Document Vault →
              </Link>
            </div>
          </div>
        </div>

        {/* Official Portal & Disclaimer */}
        <div className="mt-6 rounded-2xl border border-ink-navy/12 bg-surface-elevated p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <p className="text-sm font-semibold text-ink-navy">
              Independent open-source platform
            </p>
            <p className="mt-1 text-xs text-slate-blue">
              Always verify final rules and submit applications through official government portals.
            </p>
          </div>
          {scheme.application_url && (
            <Button
              href={scheme.application_url}
              target="_blank"
              rel="noopener noreferrer"
              variant="secondary"
              size="sm"
              className="shrink-0"
            >
              Visit Official Portal
            </Button>
          )}
        </div>
      </div>
    </div>
  );
}
