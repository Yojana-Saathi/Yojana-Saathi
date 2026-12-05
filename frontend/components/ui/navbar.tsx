"use client";

import React, { useState, useRef, useEffect } from "react";
import Link from "next/link";
import { useAuth } from "@/hooks/useAuth";
import { useAccessibility } from "@/contexts/AccessibilityContext";
import { useRouter, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";

const NAV_LABELS = {
  en: {
    notice: "Independent open-source civic platform · Not a government site",
    skip: "Skip to main content",
    howItWorks: "How It Works",
    browse: "Browse Schemes",
    assistant: "AI Assistant",
    about: "About",
    dashboard: "Dashboard",
    documents: "Document Vault",
    signIn: "Sign In",
    getStarted: "Find Your Schemes",
    profile: "Citizen Profile",
    settings: "Settings",
    signOut: "Sign Out",
  },
  hi: {
    notice: "स्वतंत्र ओपन-सोर्स मंच · सरकारी वेबसाइट नहीं",
    skip: "मुख्य सामग्री पर जाएँ",
    howItWorks: "यह कैसे काम करता है",
    browse: "योजनाएँ देखें",
    assistant: "AI साथी",
    about: "हमारे बारे में",
    dashboard: "डैशबोर्ड",
    documents: "दस्तावेज़ वॉल्ट",
    signIn: "लॉग इन",
    getStarted: "योजनाएँ खोजें",
    profile: "नागरिक प्रोफ़ाइल",
    settings: "सेटिंग्स",
    signOut: "साइन आउट",
  },
} as const;

export function Navbar() {
  const { user, signOut, loading } = useAuth();
  const { textSize, setTextSize, lang, toggleLang } = useAccessibility();
  const router = useRouter();
  const pathname = usePathname() || "";
  const [menuOpen, setMenuOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);
  const mobileMenuRef = useRef<HTMLDivElement>(null);

  const t = NAV_LABELS[lang];

  useEffect(() => {
    function handleClick(e: MouseEvent) {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setMenuOpen(false);
      }
      if (mobileMenuRef.current && !mobileMenuRef.current.contains(e.target as Node)) {
        setMobileMenuOpen(false);
      }
    }
    function handleKeyDown(e: KeyboardEvent) {
      if (e.key === "Escape") {
        setMenuOpen(false);
        setMobileMenuOpen(false);
      }
    }
    document.addEventListener("mousedown", handleClick);
    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("mousedown", handleClick);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [pathname]);

  const initials = user?.user_metadata?.full_name
    ? (user.user_metadata.full_name as string)
        .split(" ")
        .map((n: string) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : user?.email?.[0]?.toUpperCase() ?? "U";

  async function handleSignOut() {
    setMenuOpen(false);
    setMobileMenuOpen(false);
    await signOut();
    router.push("/");
  }

  function getNavLinkClass(href: string) {
    const isActive =
      pathname === href ||
      (href !== "/" && href !== "/dashboard" && !href.startsWith("/#") && pathname.startsWith(href));
    return cn(
      "relative py-1.5 text-sm font-medium transition-colors duration-150",
      isActive
        ? "text-chakra-blue font-semibold after:absolute after:inset-x-0 after:-bottom-0.5 after:h-0.5 after:bg-chakra-blue after:rounded-full"
        : "text-ink-navy/75 hover:text-chakra-blue"
    );
  }

  return (
    <>
      {/* Slim Civic Utility Bar — scrolls away normally */}
      <div className="bg-ink-navy text-white/90 text-xs border-b border-white/10">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-3 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex items-center gap-3 min-w-0">
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:rounded focus:bg-saffron focus:px-2 focus:py-0.5 focus:font-semibold focus:text-ink-navy"
            >
              {t.skip}
            </a>
            <span className="inline-flex items-center gap-2 truncate text-white/90">
              <span className="h-2 w-2 shrink-0 rounded-full bg-india-green" aria-hidden="true" />
              <span className="truncate">{t.notice}</span>
            </span>
          </div>

          <div className="flex shrink-0 items-center gap-2 sm:gap-3">
            {/* Text Size Controls */}
            <div
              className="hidden sm:flex items-center rounded border border-white/15 bg-white/5 p-0.5"
              role="group"
              aria-label="Text size"
            >
              {(["sm", "md", "lg"] as const).map((sz, idx) => (
                <button
                  key={sz}
                  type="button"
                  onClick={() => setTextSize(sz)}
                  aria-pressed={textSize === sz}
                  aria-label={sz === "sm" ? "Small text" : sz === "md" ? "Default text" : "Large text"}
                  className={cn(
                    "px-2 py-0.5 rounded text-xs font-medium transition-colors cursor-pointer",
                    textSize === sz
                      ? "bg-saffron text-ink-navy font-semibold"
                      : "text-white/85 hover:text-white hover:bg-white/10"
                  )}
                >
                  {idx === 0 ? "A-" : idx === 1 ? "A" : "A+"}
                </button>
              ))}
            </div>

            {/* Language Toggle */}
            <button
              type="button"
              onClick={toggleLang}
              aria-label={lang === "en" ? "Switch interface labels to Hindi" : "Switch interface labels to English"}
              className="inline-flex items-center gap-1 rounded border border-white/20 bg-white/5 px-2.5 py-0.5 text-xs font-medium text-white hover:bg-white/15 transition-colors cursor-pointer"
            >
              <span className={lang === "en" ? "font-semibold text-saffron" : "text-white/80"}>EN</span>
              <span className="text-white/40">/</span>
              <span className={lang === "hi" ? "font-semibold text-saffron" : "text-white/80"}>हिन्दी</span>
            </button>
          </div>
        </div>
      </div>

      {/* Sticky Main Header + 3px Tricolor Strip */}
      <div className="sticky top-0 z-50 w-full">
        <div className="h-[3px] w-full tricolor-strip" aria-hidden="true" />
        <header
          ref={mobileMenuRef}
          className="bg-warm-paper/95 backdrop-blur-md border-b border-ink-navy/10"
        >
        <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
          <Link
            href={user ? "/dashboard" : "/"}
            className="flex items-center gap-2.5 shrink-0"
            translate="no"
          >
            <img
              src="/assets/logo-bg.png"
              alt="YojanaSaathi logo"
              width={34}
              height={34}
              className="h-8 w-8 rounded-lg object-contain"
            />
            <span className="font-display text-lg font-semibold tracking-tight text-ink-navy">
              YojanaSaathi
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
            {user ? (
              <>
                <Link href="/dashboard" className={getNavLinkClass("/dashboard")}>
                  {t.dashboard}
                </Link>
                <Link href="/schemes" className={getNavLinkClass("/schemes")}>
                  {t.browse}
                </Link>
                <Link href="/documents" className={getNavLinkClass("/documents")}>
                  {t.documents}
                </Link>
                <Link href="/chat" className={getNavLinkClass("/chat")}>
                  {t.assistant}
                </Link>
                <Link href="/about" className={getNavLinkClass("/about")}>
                  {t.about}
                </Link>
              </>
            ) : (
              <>
                <Link href="/#how-it-works" className={getNavLinkClass("/#how-it-works")}>
                  {t.howItWorks}
                </Link>
                <Link href="/schemes" className={getNavLinkClass("/schemes")}>
                  {t.browse}
                </Link>
                <Link href="/chat" className={getNavLinkClass("/chat")}>
                  {t.assistant}
                </Link>
                <Link href="/about" className={getNavLinkClass("/about")}>
                  {t.about}
                </Link>
              </>
            )}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            {loading ? (
              <div className="h-8 w-24 rounded-lg bg-surface-muted animate-pulse" />
            ) : user ? (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenuOpen((o) => !o)}
                  aria-expanded={menuOpen}
                  aria-haspopup="menu"
                  aria-label="Open account menu"
                  className="flex items-center gap-2 rounded-full border border-ink-navy/15 bg-surface-elevated px-2.5 py-1 hover:border-chakra-blue/40 transition-colors cursor-pointer"
                >
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-ink-navy text-xs font-semibold text-white">
                    {initials}
                  </span>
                  <span className="hidden sm:block max-w-[120px] truncate text-sm font-medium text-ink-navy">
                    {user.user_metadata?.full_name ?? user.email}
                  </span>
                  <svg
                    className={cn("h-3.5 w-3.5 text-ink-navy/60 transition-transform", menuOpen && "rotate-180")}
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth={2}
                    aria-hidden="true"
                  >
                    <path d="M6 9l6 6 6-6" />
                  </svg>
                </button>

                {menuOpen && (
                  <div
                    role="menu"
                    className="absolute right-0 mt-2 w-52 rounded-xl border border-ink-navy/12 bg-surface-elevated py-1.5 shadow-lg shadow-ink-navy/10 z-50"
                  >
                    <div className="border-b border-ink-navy/10 px-4 py-2">
                      <p className="truncate text-xs font-semibold text-ink-navy">{user.email}</p>
                    </div>
                    <Link
                      href="/dashboard"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-ink-navy/85 hover:bg-surface-muted hover:text-ink-navy transition-colors"
                    >
                      {t.dashboard}
                    </Link>
                    <Link
                      href="/profile"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-ink-navy/85 hover:bg-surface-muted hover:text-ink-navy transition-colors"
                    >
                      {t.profile}
                    </Link>
                    <Link
                      href="/settings"
                      role="menuitem"
                      onClick={() => setMenuOpen(false)}
                      className="block px-4 py-2 text-sm text-ink-navy/85 hover:bg-surface-muted hover:text-ink-navy transition-colors"
                    >
                      {t.settings}
                    </Link>
                    <div className="my-1 border-t border-ink-navy/10" />
                    <button
                      type="button"
                      role="menuitem"
                      onClick={handleSignOut}
                      className="w-full px-4 py-2 text-left text-sm font-medium text-red-700 hover:bg-red-50 transition-colors cursor-pointer"
                    >
                      {t.signOut}
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <div className="hidden md:flex items-center gap-2.5">
                <Link
                  href="/login"
                  className="rounded-lg px-3.5 py-2 text-sm font-medium text-ink-navy hover:bg-surface-muted transition-colors"
                >
                  {t.signIn}
                </Link>
                <Link
                  href="/register"
                  className="rounded-lg bg-saffron hover:bg-saffron-hover px-4 py-2 text-sm font-semibold text-ink-navy border border-ink-navy/10 shadow-xs transition-colors"
                >
                  {t.getStarted}
                </Link>
              </div>
            )}

            {/* Mobile Menu Toggle */}
            <button
              type="button"
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-expanded={mobileMenuOpen}
              aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
              className="md:hidden inline-flex h-10 w-10 items-center justify-center rounded-lg border border-ink-navy/15 bg-surface-elevated text-ink-navy hover:bg-surface-muted transition-colors cursor-pointer"
            >
              {mobileMenuOpen ? (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
                </svg>
              ) : (
                <svg className="h-5 w-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} aria-hidden="true">
                  <path strokeLinecap="round" strokeLinejoin="round" d="M4 6h16M4 12h16M4 18h16" />
                </svg>
              )}
            </button>
          </div>
        </div>

        {/* Mobile Drawer */}
        {mobileMenuOpen && (
          <nav
            aria-label="Mobile navigation"
            className="md:hidden border-t border-ink-navy/10 bg-surface-elevated px-4 py-4 space-y-1.5"
          >
            {user ? (
              <>
                <Link href="/dashboard" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.dashboard}
                </Link>
                <Link href="/schemes" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.browse}
                </Link>
                <Link href="/documents" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.documents}
                </Link>
                <Link href="/chat" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.assistant}
                </Link>
                <Link href="/about" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.about}
                </Link>
              </>
            ) : (
              <>
                <Link href="/#how-it-works" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.howItWorks}
                </Link>
                <Link href="/schemes" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.browse}
                </Link>
                <Link href="/chat" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.assistant}
                </Link>
                <Link href="/about" className="block rounded-lg px-3 py-2.5 text-sm font-medium text-ink-navy hover:bg-surface-muted">
                  {t.about}
                </Link>
                <div className="pt-3 flex flex-col gap-2 border-t border-ink-navy/10">
                  <Link
                    href="/login"
                    className="w-full rounded-lg border border-ink-navy/20 px-4 py-2.5 text-center text-sm font-semibold text-ink-navy hover:bg-surface-muted"
                  >
                    {t.signIn}
                  </Link>
                  <Link
                    href="/register"
                    className="w-full rounded-lg bg-saffron px-4 py-2.5 text-center text-sm font-semibold text-ink-navy"
                  >
                    {t.getStarted}
                  </Link>
                </div>
              </>
            )}
          </nav>
        )}
      </header>
      </div>
    </>
  );
}

export default Navbar;
