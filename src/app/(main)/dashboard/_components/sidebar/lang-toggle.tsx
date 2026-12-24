"use client";

import { useEffect, useState } from "react";

import { Languages } from "lucide-react";

import { Button } from "@/components/ui/button";

// Tradução PT↔EN do app inteiro via Google Translate (sem reescrever strings).
declare global {
  interface Window {
    googleTranslateElementInit?: () => void;
    google?: any;
  }
}

function getLang(): "pt" | "en" {
  const m = document.cookie.match(/googtrans=\/[^/]+\/(\w+)/);
  return m && m[1] === "en" ? "en" : "pt";
}

function setLang(lang: "pt" | "en") {
  const value = `/pt/${lang}`;
  // cobre domínio atual e subdomínios
  document.cookie = `googtrans=${value};path=/`;
  const host = window.location.hostname.replace(/^www\./, "");
  document.cookie = `googtrans=${value};path=/;domain=.${host}`;
  window.location.reload();
}

export function LangToggle() {
  const [lang, setLangState] = useState<"pt" | "en">("pt");

  useEffect(() => {
    setLangState(getLang());
    if (document.getElementById("google-translate-script")) return;

    window.googleTranslateElementInit = () => {
      try {
        new window.google.translate.TranslateElement(
          { pageLanguage: "pt", includedLanguages: "en,pt", autoDisplay: false },
          "google_translate_element",
        );
      } catch {
        /* noop */
      }
    };
    const s = document.createElement("script");
    s.id = "google-translate-script";
    s.src = "https://translate.google.com/translate_a/element.js?cb=googleTranslateElementInit";
    s.async = true;
    document.body.appendChild(s);
  }, []);

  return (
    <>
      <div id="google_translate_element" className="hidden" />
      <Button
        size="icon"
        variant="secondary"
        title={lang === "pt" ? "Translate to English" : "Traduzir para Português"}
        onClick={() => setLang(lang === "pt" ? "en" : "pt")}
      >
        <Languages className="size-4" />
        <span className="sr-only">Idioma</span>
      </Button>
    </>
  );
}
