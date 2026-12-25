import React from "react";
import { cn } from "@/lib/utils";

interface SvgProps {
  className?: string;
}

/** 1. /schemes — Animated magnifying glass scanning scheme cards */
export function SchemesDirectorySvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-16 w-16 shrink-0", className)} fill="none" aria-hidden="true">
      <rect x="12" y="14" width="46" height="58" rx="8" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" />
      <path d="M22 28H48M22 38H44M22 48H38" stroke="#163A70" strokeWidth="2.2" strokeLinecap="round" opacity="0.65" />
      <rect x="22" y="56" width="18" height="6" rx="3" fill="#138808" opacity="0.85" />
      <g className="animate-ys-float">
        <circle cx="56" cy="48" r="16" fill="#FFF4E6" fillOpacity="0.9" stroke="#FF9933" strokeWidth="3" />
        <circle cx="56" cy="48" r="10" stroke="#0B1E3D" strokeWidth="1.5" strokeDasharray="3 3" className="animate-ys-spin-slow" />
        <path d="M67 59L77 69" stroke="#0B1E3D" strokeWidth="3.5" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** 2. /schemes/[id] — Animated eligibility checklist with verified seal */
export function SchemeDetailSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-14 w-14 shrink-0", className)} fill="none" aria-hidden="true">
      <rect x="16" y="12" width="48" height="64" rx="8" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" />
      <path d="M26 28L30 32L38 24" stroke="#138808" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M43 28H55" stroke="#0B1E3D" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      <path d="M26 42L30 46L38 38" stroke="#138808" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M43 42H55" stroke="#0B1E3D" strokeWidth="2.2" strokeLinecap="round" opacity="0.6" />
      <path d="M26 56H42" stroke="#0B1E3D" strokeWidth="2.2" strokeLinecap="round" opacity="0.4" />
      <g className="animate-ys-float">
        <circle cx="64" cy="60" r="14" fill="#FF9933" stroke="#FFFFFF" strokeWidth="2.5" />
        <circle cx="64" cy="60" r="17" stroke="#FF9933" strokeWidth="1.5" className="animate-ys-pulse-ring" />
        <path d="M58 60L62 64L70 56" stroke="#0B1E3D" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** 3. /about — Deterministic civic rule network */
export function AboutCivicSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 96 96" className={cn("h-16 w-16 shrink-0", className)} fill="none" aria-hidden="true">
      <circle cx="48" cy="48" r="36" stroke="#163A70" strokeWidth="1.5" strokeDasharray="4 4" className="animate-ys-spin-slow" />
      <path d="M22 48H74" stroke="#FF9933" strokeWidth="2" className="animate-ys-dash" />
      <path d="M48 22V74" stroke="#138808" strokeWidth="2" className="animate-ys-dash" />
      <circle cx="48" cy="48" r="12" fill="#0B1E3D" stroke="#FF9933" strokeWidth="2.5" />
      <circle cx="48" cy="48" r="4" fill="#FFFFFF" />
      <circle cx="22" cy="48" r="6" fill="#FF9933" className="animate-ys-pulse-ring" />
      <circle cx="74" cy="48" r="6" fill="#138808" className="animate-ys-pulse-ring" />
      <circle cx="48" cy="22" r="5" fill="#163A70" />
      <circle cx="48" cy="74" r="5" fill="#163A70" />
    </svg>
  );
}

/** 4. /get-involved — Open-source contributor nodes & glowing star */
export function GetInvolvedSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-16 w-16 shrink-0", className)} fill="none" aria-hidden="true">
      <path d="M22 62L44 26L66 62" stroke="#163A70" strokeWidth="2" className="animate-ys-dash" />
      <path d="M22 62H66" stroke="#138808" strokeWidth="2" className="animate-ys-dash" />
      <circle cx="22" cy="62" r="8" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" />
      <circle cx="66" cy="62" r="8" fill="#FFFFFF" stroke="#138808" strokeWidth="2.2" />
      <g className="animate-ys-float">
        <circle cx="44" cy="26" r="13" fill="#FFF4E6" stroke="#FF9933" strokeWidth="2.2" />
        <path d="M44 17L46.7 22.5L52.8 23.4L48.4 27.7L49.4 33.8L44 30.9L38.6 33.8L39.6 27.7L35.2 23.4L41.3 22.5L44 17Z" fill="#FF9933" stroke="#0B1E3D" strokeWidth="1.4" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** 5. /support — Civic help beacon with radiating waves */
export function SupportHelpSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-16 w-16 shrink-0", className)} fill="none" aria-hidden="true">
      <circle cx="44" cy="44" r="32" stroke="#FF9933" strokeWidth="1.8" className="animate-ys-pulse-ring" />
      <circle cx="44" cy="44" r="22" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.4" />
      <g className="animate-ys-float">
        <path d="M38.5 38.5C38.5 35.2 41 33 44 33C47 33 49.5 35.2 49.5 38C49.5 41.2 44 42.5 44 46.5" stroke="#FF9933" strokeWidth="3" strokeLinecap="round" />
        <circle cx="44" cy="53.5" r="2" fill="#138808" />
      </g>
    </svg>
  );
}

/** 6. /privacy — Security shield with sweeping RLS scan */
export function PrivacyVaultSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-16 w-16 shrink-0", className)} fill="none" aria-hidden="true">
      <path d="M44 12L70 22V44C70 60 58 72 44 77C30 72 18 60 18 44V22L44 12Z" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.4" strokeLinejoin="round" />
      <rect x="34" y="41" width="20" height="16" rx="4" fill="#FFF4E6" stroke="#0B1E3D" strokeWidth="2" />
      <path d="M38 41V36C38 32.7 40.7 30 44 30C47.3 30 50 32.7 50 36V41" stroke="#138808" strokeWidth="2.2" strokeLinecap="round" />
      <line x1="25" y1="30" x2="63" y2="30" stroke="#FF9933" strokeWidth="2.2" strokeLinecap="round" className="animate-ys-scan-y" />
    </svg>
  );
}

/** 7. /terms — Legal charter scroll with verified stamp */
export function TermsScrollSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-16 w-16 shrink-0", className)} fill="none" aria-hidden="true">
      <rect x="18" y="14" width="52" height="60" rx="6" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" />
      <path d="M28 28H60M28 38H56M28 48H48" stroke="#163A70" strokeWidth="2.2" strokeLinecap="round" opacity="0.7" />
      <g className="animate-ys-float">
        <circle cx="58" cy="58" r="11" fill="#EAF6E8" stroke="#138808" strokeWidth="2.2" />
        <path d="M53 58L56.5 61.5L63.5 54.5" stroke="#138808" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** 8. /login — Citizen key & glowing verification ring */
export function LoginPortalSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-14 w-14 shrink-0", className)} fill="none" aria-hidden="true">
      <circle cx="44" cy="44" r="32" stroke="#FF9933" strokeWidth="2" strokeDasharray="6 6" className="animate-ys-spin-slow" />
      <circle cx="44" cy="44" r="24" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" />
      <g className="animate-ys-float">
        <circle cx="36" cy="44" r="7" fill="#FFF4E6" stroke="#FF9933" strokeWidth="2.4" />
        <path d="M43 44H58M53 44V50M57 44V48" stroke="#0B1E3D" strokeWidth="2.4" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** 9. /register — Citizen ID card with verified badge */
export function RegisterCitizenSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-14 w-14 shrink-0", className)} fill="none" aria-hidden="true">
      <rect x="12" y="20" width="64" height="48" rx="8" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" />
      <circle cx="30" cy="40" r="7" fill="#FFF4E6" stroke="#FF9933" strokeWidth="2" />
      <path d="M21 56C21 51 25 48 30 48C35 48 39 51 39 56" stroke="#0B1E3D" strokeWidth="2" strokeLinecap="round" />
      <path d="M46 36H64M46 46H60" stroke="#163A70" strokeWidth="2.2" strokeLinecap="round" />
      <g className="animate-ys-float">
        <circle cx="68" cy="24" r="10" fill="#138808" stroke="#FFFFFF" strokeWidth="2" />
        <path d="M64 24L67 27L72 21" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

/** 10. /dashboard — Radial match-score gauge with orbiting scheme dot */
export function DashboardRadarSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-14 w-14 shrink-0", className)} fill="none" aria-hidden="true">
      <circle cx="44" cy="44" r="32" stroke="#0B1E3D" strokeOpacity="0.12" strokeWidth="5" />
      <circle cx="44" cy="44" r="32" stroke="#FF9933" strokeWidth="5" strokeDasharray="130 202" strokeLinecap="round" className="animate-ys-spin-slow" />
      <circle cx="44" cy="44" r="22" stroke="#138808" strokeWidth="3.5" strokeDasharray="82 140" strokeLinecap="round" className="animate-ys-spin-rev" />
      <circle cx="44" cy="44" r="10" fill="#0B1E3D" />
      <path d="M40 44L43 47L49 41" stroke="#FFFFFF" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  );
}

/** 11. /documents — Document vault with sweeping OCR scan beam */
export function DocumentsOcrSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-14 w-14 shrink-0", className)} fill="none" aria-hidden="true">
      <rect x="18" y="14" width="52" height="60" rx="8" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" />
      <path d="M28 28H46M28 38H58M28 48H54M28 58H42" stroke="#163A70" strokeWidth="2" strokeLinecap="round" opacity="0.55" />
      <line x1="14" y1="26" x2="74" y2="26" stroke="#138808" strokeWidth="2.8" strokeLinecap="round" className="animate-ys-scan-y" />
    </svg>
  );
}

/** 12. /profile — Citizen profile compass & residency pin */
export function ProfileCompassSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-14 w-14 shrink-0", className)} fill="none" aria-hidden="true">
      <circle cx="44" cy="44" r="32" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" />
      <circle cx="44" cy="44" r="26" stroke="#163A70" strokeWidth="1.4" strokeDasharray="4 4" className="animate-ys-spin-slow" />
      <g className="animate-ys-float">
        <circle cx="44" cy="36" r="8" fill="#FFF4E6" stroke="#FF9933" strokeWidth="2.2" />
        <path d="M30 60C30 52 36 48 44 48C52 48 58 52 58 60" stroke="#0B1E3D" strokeWidth="2.2" strokeLinecap="round" />
      </g>
    </svg>
  );
}

/** 13. /notifications — Civic alert bell with radiating pulse */
export function NotificationsBellSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-14 w-14 shrink-0", className)} fill="none" aria-hidden="true">
      <circle cx="44" cy="44" r="32" stroke="#FF9933" strokeWidth="1.6" className="animate-ys-pulse-ring" />
      <g className="animate-ys-bell">
        <path d="M44 18C34 18 28 25 28 35V48L22 56H66L60 48V35C60 25 54 18 44 18Z" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.2" strokeLinejoin="round" />
        <path d="M38 58C38 61.3 40.7 64 44 64C47.3 64 50 61.3 50 58" stroke="#FF9933" strokeWidth="2.4" strokeLinecap="round" />
        <circle cx="58" cy="24" r="5" fill="#138808" stroke="#FFFFFF" strokeWidth="1.5" />
      </g>
    </svg>
  );
}

/** 14. /settings — Interlocking navy & saffron gears */
export function SettingsGearsSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-14 w-14 shrink-0", className)} fill="none" aria-hidden="true">
      <g className="animate-ys-spin-slow">
        <circle cx="36" cy="38" r="14" fill="#FFFFFF" stroke="#0B1E3D" strokeWidth="2.4" />
        <circle cx="36" cy="38" r="19" stroke="#0B1E3D" strokeWidth="3.2" strokeDasharray="5 5" />
        <circle cx="36" cy="38" r="5" fill="#FF9933" />
      </g>
      <g className="animate-ys-spin-rev">
        <circle cx="60" cy="56" r="10" fill="#FFF4E6" stroke="#138808" strokeWidth="2.2" />
        <circle cx="60" cy="56" r="14" stroke="#138808" strokeWidth="2.6" strokeDasharray="4 4" />
        <circle cx="60" cy="56" r="3.5" fill="#0B1E3D" />
      </g>
    </svg>
  );
}

/** 15. /chat — AI Saathi speech waveform */
export function ChatBeaconSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 88 88" className={cn("h-12 w-12 shrink-0", className)} fill="none" aria-hidden="true">
      <path d="M16 24C16 19.6 19.6 16 24 16H64C68.4 16 72 19.6 72 24V52C72 56.4 68.4 60 64 60H36L20 72V60H24C19.6 60 16 56.4 16 52V24Z" fill="#FFFFFF" stroke="#FF9933" strokeWidth="2.4" strokeLinejoin="round" />
      <circle cx="32" cy="38" r="4" fill="#FF9933" className="animate-ys-pulse-ring" />
      <circle cx="44" cy="38" r="4" fill="#0B1E3D" className="animate-ys-float" />
      <circle cx="56" cy="38" r="4" fill="#138808" className="animate-ys-pulse-ring" />
    </svg>
  );
}

/** 16. /test-agents — Multi-agent pipeline packet flow */
export function AgentPipelineSvg({ className }: SvgProps) {
  return (
    <svg viewBox="0 0 96 64" className={cn("h-12 w-20 shrink-0", className)} fill="none" aria-hidden="true">
      <path d="M18 32H78" stroke="#FF9933" strokeWidth="2.5" className="animate-ys-dash" />
      <circle cx="18" cy="32" r="9" fill="#FFFFFF" stroke="#FF9933" strokeWidth="2.4" />
      <circle cx="48" cy="32" r="10" fill="#0B1E3D" stroke="#FFFFFF" strokeWidth="2.4" />
      <circle cx="78" cy="32" r="9" fill="#FFFFFF" stroke="#138808" strokeWidth="2.4" />
      <circle cx="48" cy="32" r="4" fill="#FF9933" className="animate-ys-pulse-ring" />
    </svg>
  );
}
