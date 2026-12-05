"use client";

import React, { createContext, useContext, useEffect, useState } from "react";

export type TextSize = "sm" | "md" | "lg";
export type UILang = "en" | "hi";

interface AccessibilityContextValue {
  textSize: TextSize;
  setTextSize: (size: TextSize) => void;
  lang: UILang;
  setLang: (lang: UILang) => void;
  toggleLang: () => void;
}

const AccessibilityContext = createContext<AccessibilityContextValue | null>(null);

const SIZE_MAP: Record<TextSize, string> = {
  sm: "15px",
  md: "16px",
  lg: "17.5px",
};

export function AccessibilityProvider({ children }: { children: React.ReactNode }) {
  const [textSize, setTextSizeState] = useState<TextSize>("md");
  const [lang, setLangState] = useState<UILang>("en");

  useEffect(() => {
    try {
      const savedSize = localStorage.getItem("ys_text_size") as TextSize | null;
      const savedLang = localStorage.getItem("ys_lang") as UILang | null;
      if (savedSize && SIZE_MAP[savedSize]) {
        setTextSizeState(savedSize);
        document.documentElement.style.fontSize = SIZE_MAP[savedSize];
      }
      if (savedLang === "en" || savedLang === "hi") {
        setLangState(savedLang);
        document.documentElement.lang = savedLang;
      }
    } catch {
      // Ignore storage access errors
    }
  }, []);

  const setTextSize = (size: TextSize) => {
    setTextSizeState(size);
    document.documentElement.style.fontSize = SIZE_MAP[size];
    try {
      localStorage.setItem("ys_text_size", size);
    } catch {
      // Ignore
    }
  };

  const setLang = (next: UILang) => {
    setLangState(next);
    document.documentElement.lang = next;
    try {
      localStorage.setItem("ys_lang", next);
    } catch {
      // Ignore
    }
  };

  const toggleLang = () => setLang(lang === "en" ? "hi" : "en");

  return (
    <AccessibilityContext.Provider
      value={{ textSize, setTextSize, lang, setLang, toggleLang }}
    >
      {children}
    </AccessibilityContext.Provider>
  );
}

export function useAccessibility() {
  const ctx = useContext(AccessibilityContext);
  if (!ctx) {
    return {
      textSize: "md" as TextSize,
      setTextSize: () => {},
      lang: "en" as UILang,
      setLang: () => {},
      toggleLang: () => {},
    };
  }
  return ctx;
}
