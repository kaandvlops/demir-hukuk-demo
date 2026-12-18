"use client";

import { useState, useCallback, useEffect } from "react";
import type { DesignTheme } from "@/types/theme";
import type { LegalArticle } from "@/data/legalContent";
import { ClassicLayout } from "@/components/themes/ClassicLayout";
import { ModernLayout } from "@/components/themes/ModernLayout";
import { DarkAuthorityLayout } from "@/components/themes/DarkAuthorityLayout";
import { DemoSwitcher } from "@/components/shared/DemoSwitcher";
import { ArticleModal } from "@/components/shared/ArticleModal";

export function DemirLawShowcase() {
  const [activeTheme, setActiveTheme] = useState<DesignTheme>("classic");
  const [activeArticle, setActiveArticle] = useState<LegalArticle | null>(null);
  const [preselectedTopic, setPreselectedTopic] = useState<string | undefined>(
    undefined
  );

  useEffect(() => {
    const rafId = window.requestAnimationFrame(() => {
      const params = new URLSearchParams(window.location.search);
      const paramTheme = params.get("tasarim");
      if (
        paramTheme === "classic" ||
        paramTheme === "modern" ||
        paramTheme === "dark"
      ) {
        setActiveTheme(paramTheme);
      }
    });
    return () => window.cancelAnimationFrame(rafId);
  }, []);

  const handleChangeTheme = useCallback((nextTheme: DesignTheme) => {
    setActiveTheme(nextTheme);
    window.scrollTo({ top: 0, behavior: "instant" });
    try {
      const url = new URL(window.location.href);
      url.searchParams.set("tasarim", nextTheme);
      window.history.replaceState({}, "", url.toString());
    } catch {
      // Ignore history errors in sandboxed contexts
    }
  }, []);

  const handleRequestConsultation = useCallback((topic?: string) => {
    if (topic) setPreselectedTopic(topic);
    setTimeout(() => {
      const el = document.getElementById("iletisim");
      if (el) {
        el.scrollIntoView({ behavior: "smooth" });
      }
    }, 60);
  }, []);

  return (
    <>
      {activeTheme === "classic" && (
        <ClassicLayout
          onOpenArticle={setActiveArticle}
          onRequestConsultation={handleRequestConsultation}
          preselectedTopic={preselectedTopic}
        />
      )}
      {activeTheme === "modern" && (
        <ModernLayout
          onOpenArticle={setActiveArticle}
          onRequestConsultation={handleRequestConsultation}
          preselectedTopic={preselectedTopic}
        />
      )}
      {activeTheme === "dark" && (
        <DarkAuthorityLayout
          onOpenArticle={setActiveArticle}
          onRequestConsultation={handleRequestConsultation}
          preselectedTopic={preselectedTopic}
        />
      )}

      <DemoSwitcher
        activeTheme={activeTheme}
        onChangeTheme={handleChangeTheme}
      />

      <ArticleModal
        article={activeArticle}
        theme={activeTheme}
        onClose={() => setActiveArticle(null)}
        onRequestConsultation={handleRequestConsultation}
      />
    </>
  );
}
