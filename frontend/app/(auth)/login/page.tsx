"use client";

import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useAuth } from "@/hooks/useAuth";
import Link from "next/link";
import { LoginPortalSvg } from "@/components/ui/animated-topic-svgs";

export default function LoginPage() {
  const { signIn } = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");
    setBusy(true);
    // Only follow same-site redirects, so a crafted link can't send users away.
    const requested = new URLSearchParams(window.location.search).get("redirect");
    let redirectPath = "/dashboard";
    if (requested?.startsWith("/")) {
      const url = new URL(requested, window.location.origin);
      if (url.origin === window.location.origin && !url.pathname.startsWith("//")) {
        redirectPath = url.pathname + url.search + url.hash;
      }
    }
    const result = await signIn(email, password, redirectPath);
    setBusy(false);
    if (result.error) {
      if (
        result.error.toLowerCase().includes("invalid login credentials") ||
        result.error.toLowerCase().includes("invalid_grant") ||
        result.error.toLowerCase().includes("email not confirmed")
      ) {
        setError("Invalid credentials or email not verified.");
      } else {
        setError(result.error);
      }
    }
  }

  return (
    <div className="flex min-h-screen flex-col">
      <main className="flex flex-1">
        <div className="flex w-full flex-col lg:flex-row">
          {/* Brand panel */}
          <div className="relative hidden flex-1 items-center justify-center overflow-hidden bg-ink-navy lg:flex">
            <div className="absolute inset-x-0 top-0 h-[3px] tricolor-strip" aria-hidden="true" />
            <div className="pointer-events-none absolute -right-20 -top-20 h-[500px] w-[500px] rounded-full bg-saffron/12 blur-3xl" />
            <div className="pointer-events-none absolute -bottom-20 -left-20 h-[400px] w-[400px] rounded-full bg-india-green/12 blur-3xl" />
            <div className="relative px-12 text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl bg-white/10 ring-1 ring-white/20 backdrop-blur-sm">
                <LoginPortalSvg className="h-16 w-16" />
              </div>
              <h2 className="mt-6 font-display text-3xl font-semibold text-white">YojanaSaathi</h2>
              <p className="mt-2 max-w-sm text-sm leading-relaxed text-white/60">
                Find every government welfare scheme you qualify for. One profile, all schemes — from central to state.
              </p>
            </div>
          </div>

          {/* Form panel */}
          <div className="flex flex-1 items-center justify-center px-4 py-12">
            <div className="w-full max-w-sm">
              <div className="text-center lg:hidden">
                <div className="mx-auto flex h-14 w-14 items-center justify-center overflow-hidden rounded-2xl bg-white shadow-sm ring-1 ring-ink-navy/10">
                  <img src="/assets/logo-bg.png" alt="YojanaSaathi Logo" className="h-full w-full object-contain" loading="lazy" />
                </div>
                <h1 className="mt-4 font-display text-2xl font-semibold tracking-tight text-ink-navy">Welcome back</h1>
                <p className="mt-1 text-sm text-slate-blue">Sign in to check your schemes</p>
              </div>

              <div className="hidden lg:block">
                <h1 className="font-display text-2xl font-semibold tracking-tight text-ink-navy">Welcome back</h1>
                <p className="mt-1 text-sm text-slate-blue">Sign in to check your schemes</p>
              </div>

              <form className="mt-8 space-y-4" onSubmit={handleSubmit}>
                <Input
                  label="Email"
                  type="email"
                  placeholder="you@example.com"
                  autoComplete="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  required
                />
                <Input
                  label="Password"
                  type="password"
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  required
                />

                {error && (
                  <div className="text-xs text-red-600 bg-red-50 border border-red-200 rounded-xl px-3.5 py-2.5 leading-relaxed">
                    {error}
                  </div>
                )}

                <Button type="submit" className="w-full" disabled={busy}>
                  {busy ? "Signing in…" : "Sign in"}
                </Button>
              </form>

              <p className="mt-8 text-center text-sm text-slate-blue">
                Don&apos;t have an account?{" "}
                <Link href="/register" className="font-semibold text-chakra-blue underline-offset-2 hover:underline">Create one</Link>
              </p>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
