"use client";

import { useState, useCallback, useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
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
    window.scrollTo({ top: 0, behavior: "smooth" });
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
    }, 120);
  }, []);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={activeTheme}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22, ease: "easeOut" }}
        >
          {activeTheme === "classic" && (
            <ClassicLayout
              onOpenArticle={setActiveArticle}
              preselectedTopic={preselectedTopic}
            />
          )}
          {activeTheme === "modern" && (
            <ModernLayout
              onOpenArticle={setActiveArticle}
              preselectedTopic={preselectedTopic}
            />
          )}
          {activeTheme === "dark" && (
            <DarkAuthorityLayout
              onOpenArticle={setActiveArticle}
              preselectedTopic={preselectedTopic}
            />
          )}
        </motion.div>
      </AnimatePresence>

      {/* Persistent Bottom Presentation Demo Switcher */}
      <DemoSwitcher
        activeTheme={activeTheme}
        onChangeTheme={handleChangeTheme}
      />

      {/* Interactive SEO Legal Article Reader Modal */}
      <ArticleModal
        article={activeArticle}
        theme={activeTheme}
        onClose={() => setActiveArticle(null)}
        onRequestConsultation={handleRequestConsultation}
      />
    </>
  );
}
