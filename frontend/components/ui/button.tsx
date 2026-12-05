"use client";

import React from "react";
import Link from "next/link";
import { cn } from "@/lib/utils";

export interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: "primary" | "secondary" | "outline" | "ghost" | "green";
  size?: "sm" | "md" | "lg";
  href?: string;
  target?: string;
  rel?: string;
  children: React.ReactNode;
}

export function Button({
  variant = "primary",
  size = "md",
  href,
  target,
  rel,
  className = "",
  children,
  ...props
}: ButtonProps) {
  const baseStyles =
    "inline-flex items-center justify-center gap-2 font-semibold transition-[background-color,border-color,color,transform,box-shadow] duration-200 rounded-lg focus-visible:outline-2 focus-visible:outline-chakra-blue focus-visible:outline-offset-2 disabled:opacity-60 disabled:cursor-not-allowed cursor-pointer";

  const variants = {
    primary:
      "bg-saffron hover:bg-saffron-hover text-ink-navy shadow-sm shadow-ink-navy/10 border border-ink-navy/10 active:scale-[0.98]",
    secondary:
      "bg-ink-navy hover:bg-ink-navy-700 text-white shadow-sm shadow-ink-navy/15 active:scale-[0.98]",
    green:
      "bg-india-green hover:bg-verified-teal-600 text-white shadow-sm shadow-india-green/20 active:scale-[0.98]",
    outline:
      "border border-ink-navy/20 bg-surface-elevated hover:border-chakra-blue/50 hover:bg-surface-muted text-ink-navy active:scale-[0.98]",
    ghost:
      "text-ink-navy/80 hover:text-ink-navy hover:bg-surface-muted",
  };

  const sizes = {
    sm: "px-3.5 py-1.5 text-xs",
    md: "px-5 py-2.5 text-sm",
    lg: "px-6 py-3 text-base",
  };

  const classes = cn(baseStyles, variants[variant], sizes[size], className);

  if (href) {
    return (
      <Link href={href} className={classes} target={target} rel={rel}>
        {children}
      </Link>
    );
  }

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}

export default Button;
