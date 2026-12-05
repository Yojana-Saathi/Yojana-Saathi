"use client";

import Link from "next/link";

const FEATURED_SCHEMES = [
  { name: "PM-KISAN Samman Nidhi", tag: "Agriculture" },
  { name: "Ayushman Bharat PM-JAY", tag: "Health" },
  { name: "PM Awas Yojana (Gramin)", tag: "Housing" },
  { name: "Sukanya Samriddhi Yojana", tag: "Women & Child" },
  { name: "PM Vishwakarma", tag: "Livelihood" },
  { name: "KALIA Farmer Support", tag: "Odisha" },
  { name: "Atal Pension Yojana", tag: "Pension" },
  { name: "PM SVANidhi", tag: "Street Vendors" },
  { name: "National Scholarship Portal", tag: "Education" },
  { name: "PM Mudra Yojana", tag: "Micro-Credit" },
];

export function SchemeMarquee() {
  return (
    <div
      aria-label="Featured welfare schemes"
      className="relative overflow-hidden border-b border-ink-navy/10 bg-surface-elevated py-3.5"
    >
      <div className="marquee-track flex w-max items-center gap-6 hover:[animation-play-state:paused]">
        {[...FEATURED_SCHEMES, ...FEATURED_SCHEMES].map((item, idx) => (
          <Link
            key={`${item.name}-${idx}`}
            href={`/schemes?q=${encodeURIComponent(item.name)}`}
            className="inline-flex shrink-0 items-center gap-2.5 rounded-full border border-ink-navy/12 bg-warm-paper px-4 py-1.5 text-xs font-semibold text-ink-navy hover:border-chakra-blue/50 hover:text-chakra-blue transition-colors"
          >
            <span className="h-1.5 w-1.5 rounded-full bg-saffron" aria-hidden="true" />
            <span>{item.name}</span>
            <span className="text-slate-blue font-normal">{item.tag}</span>
          </Link>
        ))}
      </div>

      <style jsx>{`
        .marquee-track {
          animation: ysMarquee 38s linear infinite;
          will-change: transform;
        }
        @keyframes ysMarquee {
          0% {
            transform: translate3d(0, 0, 0);
          }
          100% {
            transform: translate3d(-50%, 0, 0);
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .marquee-track {
            animation: none;
            flex-wrap: wrap;
            width: 100%;
            justify-content: center;
          }
        }
      `}</style>
    </div>
  );
}
