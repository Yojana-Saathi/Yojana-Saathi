"use client";

import React from "react";
import Link from "next/link";
import { SITE_STATS } from "@/lib/site-stats";

export function Footer() {
  return (
    <footer className="relative mt-auto bg-ink-navy text-slate-200 border-t border-white/10">
      {/* 3px Tricolor Strip */}
      <div className="h-[3px] w-full tricolor-strip" aria-hidden="true" />

      <div className="mx-auto max-w-7xl px-4 pt-12 pb-8 sm:px-6 lg:px-8">
        {/* Independent Non-Government Notice Banner */}
        <div className="mb-10 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl border border-white/12 bg-white/[0.04] px-4 py-3 text-xs text-slate-200">
          <div className="flex items-start sm:items-center gap-2.5">
            <span
              className="mt-1 sm:mt-0 h-2 w-2 shrink-0 rounded-full bg-saffron"
              aria-hidden="true"
            />
            <p>
              <strong className="font-semibold text-white">Independent open-source platform:</strong>{" "}
              YojanaSaathi is not affiliated with the Government of India or any state government. Always verify final eligibility on official portals before applying.
            </p>
          </div>
          <Link
            href="/about"
            className="shrink-0 font-semibold text-saffron hover:underline"
          >
            How we verify rules
          </Link>
        </div>

        <div className="grid grid-cols-1 gap-10 md:grid-cols-12 mb-10">
          {/* Brand & Mission */}
          <div className="md:col-span-5 space-y-4">
            <Link href="/" className="inline-flex items-center gap-2.5 group" translate="no">
              <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 border border-white/15 p-1">
                <img
                  src="/assets/logo-bg.png"
                  alt="YojanaSaathi logo"
                  width={28}
                  height={28}
                  className="h-7 w-7 object-contain"
                />
              </div>
              <span className="font-display text-xl font-semibold tracking-tight text-white">
                YojanaSaathi
              </span>
            </Link>

            <p className="max-w-sm text-sm leading-relaxed text-slate-300">
              Deterministic welfare discovery across {SITE_STATS.totalSchemesDisplay} central and state schemes spanning {SITE_STATS.statesAndUTsDisplay} states and union territories.
            </p>

            <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-3 py-1 text-xs font-medium text-emerald-300">
              <span className="h-1.5 w-1.5 rounded-full bg-india-green" aria-hidden="true" />
              Open-source · Auditable · Free for citizens
            </div>
          </div>

          {/* Platform Links */}
          <div className="md:col-span-2 md:col-start-6 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Platform</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/schemes" className="text-slate-300 hover:text-white transition-colors">
                  Browse Schemes
                </Link>
              </li>
              <li>
                <Link href="/documents" className="text-slate-300 hover:text-white transition-colors">
                  Document Vault
                </Link>
              </li>
              <li>
                <Link href="/chat" className="text-slate-300 hover:text-white transition-colors">
                  AI Assistant
                </Link>
              </li>
              <li>
                <Link href="/dashboard" className="text-slate-300 hover:text-white transition-colors">
                  Dashboard
                </Link>
              </li>
            </ul>
          </div>

          {/* Citizens Links */}
          <div className="md:col-span-2 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Citizens</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <Link href="/register" className="text-slate-300 hover:text-white transition-colors">
                  Check Eligibility
                </Link>
              </li>
              <li>
                <Link href="/login" className="text-slate-300 hover:text-white transition-colors">
                  Sign In
                </Link>
              </li>
              <li>
                <Link href="/#how-it-works" className="text-slate-300 hover:text-white transition-colors">
                  How It Works
                </Link>
              </li>
              <li>
                <Link href="/support" className="text-slate-300 hover:text-white transition-colors">
                  Support
                </Link>
              </li>
            </ul>
          </div>

          {/* Open Source */}
          <div className="md:col-span-3 space-y-3">
            <h3 className="font-display text-sm font-semibold text-white">Project</h3>
            <ul className="space-y-2.5 text-sm">
              <li>
                <a
                  href="https://github.com/Yojana-Saathi/Yojana-Saathi"
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 text-slate-300 hover:text-white transition-colors"
                >
                  <svg className="h-4 w-4" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path
                      fillRule="evenodd"
                      clipRule="evenodd"
                      d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z"
                    />
                  </svg>
                  GitHub Repository
                </a>
              </li>
              <li>
                <Link href="/get-involved" className="text-slate-300 hover:text-white transition-colors">
                  Get Involved
                </Link>
              </li>
              <li>
                <Link href="/privacy" className="text-slate-300 hover:text-white transition-colors">
                  Privacy Policy
                </Link>
              </li>
              <li>
                <Link href="/terms" className="text-slate-300 hover:text-white transition-colors">
                  Terms of Service
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 border-t border-white/10 pt-6 text-xs text-slate-300">
          <p>© 2026 YojanaSaathi · MIT Licensed Open-Source Civic Tech</p>
          <div className="flex items-center gap-6">
            <span className="inline-flex items-center gap-1.5">
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" aria-hidden="true" />
              Deterministic Engine Online
            </span>
            <Link href="/privacy" className="hover:text-white transition-colors">
              Privacy
            </Link>
            <Link href="/terms" className="hover:text-white transition-colors">
              Terms
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
