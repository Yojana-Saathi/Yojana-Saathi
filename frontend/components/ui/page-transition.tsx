"use client";

import { useRef, useEffect } from "react";
import { usePathname } from "next/navigation";
import gsap from "gsap";

export function PageTransition({ children }: { children: React.ReactNode }) {
  const pathname = usePathname();
  const elRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = elRef.current;
    if (!el) return;

    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    gsap.killTweensOf(el);
    const ctx = gsap.context(() => {
      // Opacity-only transition on root wrapper so sticky Navbar is never inside a transformed ancestor
      gsap.fromTo(
        el,
        { opacity: 0.4 },
        {
          opacity: 1,
          duration: 0.3,
          ease: "power2.out",
          clearProps: "opacity",
        }
      );
    }, elRef);

    return () => ctx.revert();
  }, [pathname]);

  return <div ref={elRef}>{children}</div>;
}
