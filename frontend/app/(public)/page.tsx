import { Hero } from "@/components/landing/hero";
import { StatsBar } from "@/components/landing/stats-bar";
import { SchemeMarquee } from "@/components/landing/scheme-marquee";
import { HowItWorks } from "@/components/landing/how-it-works";
import { CategoryBento } from "@/components/landing/category-bento";
import { Features } from "@/components/landing/features";
import { StateCoverage } from "@/components/landing/state-coverage";
import { FAQ } from "@/components/landing/faq";
import { ClosingCTA } from "@/components/landing/closing-cta";

export default function LandingPage() {
  return (
    <div className="flex flex-col">
      <Hero />
      <StatsBar />
      <SchemeMarquee />
      <HowItWorks />
      <CategoryBento />
      <Features />
      <StateCoverage />
      <FAQ />
      <ClosingCTA />
    </div>
  );
}
