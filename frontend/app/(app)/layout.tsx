"use client";

import { useEffect } from "react";
import { usePathname, useRouter } from "next/navigation";
import { ChatFloatingButton } from "@/components/ui/chat-floating-button";
import { Footer } from "@/components/ui/footer";
import { Navbar } from "@/components/ui/navbar";
import { YojanaBuffer } from "@/components/ui/yojana-buffer";
import { useAuth } from "@/hooks/useAuth";

export default function AppLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const { session, loading } = useAuth();
  const pathname = usePathname();
  const router = useRouter();

  useEffect(() => {
    if (!loading && !session) {
      router.replace(`/login?redirect=${encodeURIComponent(pathname)}`);
    }
  }, [loading, pathname, router, session]);

  if (loading || !session) {
    return (
      <YojanaBuffer
        variant="fullscreen"
        message="Verifying your citizen session…"
        className="min-h-screen"
      />
    );
  }

  return (
    <div className="flex min-h-screen flex-col">
      <Navbar />
      <main id="main-content" className="flex-1 flex flex-col">
        {children}
      </main>
      {pathname !== "/chat" && <Footer />}
      <ChatFloatingButton />
    </div>
  );
}
