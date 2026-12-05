import type { Metadata } from "next";
import { Fraunces, Inter, JetBrains_Mono } from "next/font/google";
import { AccessibilityProvider } from "@/contexts/AccessibilityContext";
import { LenisProvider } from "@/components/ui/lenis-provider";
import { PageTransition } from "@/components/ui/page-transition";
import { AuthProvider } from "@/contexts/AuthContext";
import "./globals.css";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-display",
  display: "swap",
  axes: ["SOFT", "WONK", "opsz"],
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-body",
  display: "swap",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "YojanaSaathi — Find every welfare scheme you qualify for",
  description:
    "Independent open-source platform to match Indian citizens with 4,700+ central and state welfare schemes using transparent, deterministic eligibility rules.",
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
      { url: "/icon.svg", type: "image/svg+xml" },
    ],
    shortcut: "/favicon.ico",
    apple: "/icon.png",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${inter.variable} ${jetbrainsMono.variable}`}
      suppressHydrationWarning
    >
      <body
        suppressHydrationWarning
        className="min-h-screen bg-warm-paper font-body text-ink-navy antialiased"
      >
        <AccessibilityProvider>
          <AuthProvider>
            <LenisProvider>
              <PageTransition>{children}</PageTransition>
            </LenisProvider>
          </AuthProvider>
        </AccessibilityProvider>
      </body>
    </html>
  );
}
