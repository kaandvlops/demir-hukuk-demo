"use client";

import { useEffect } from "react";
import { X, Clock, Calendar, BookOpen, Phone } from "lucide-react";
import type { LegalArticle } from "@/data/legalContent";
import { LAWYER_PROFILE } from "@/data/legalContent";
import type { DesignTheme } from "@/types/theme";

interface ArticleModalProps {
  article: LegalArticle | null;
  theme: DesignTheme;
  onClose: () => void;
  onRequestConsultation: (topic?: string) => void;
}

export function ArticleModal({
  article,
  theme,
  onClose,
  onRequestConsultation,
}: ArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const isDark = theme === "dark";
  const titleFont =
    theme === "classic"
      ? "font-classic-serif"
      : theme === "dark"
      ? "font-editorial-serif"
      : "font-modern-sans tracking-tight";

  return (
    <div
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="article-modal-title"
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className={`relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden border shadow-2xl ${
          isDark
            ? "border-zinc-800 bg-[#111113] text-zinc-100"
            : "border-zinc-200 bg-white text-zinc-900"
        } ${theme === "modern" ? "rounded-lg font-modern-sans" : "font-clean-sans"}`}
      >
        {/* Header */}
        <div
          className={`border-b px-5 py-5 sm:px-8 sm:py-6 ${
            isDark
              ? "border-zinc-800 bg-[#0A0A0B]"
              : "border-zinc-200 bg-zinc-50"
          }`}
        >
          <div className="flex items-start justify-between gap-4">
            <div className="space-y-2.5">
              <div className="flex flex-wrap items-center gap-3 text-xs">
                <span
                  className={`font-semibold uppercase tracking-wider ${
                    isDark ? "text-zinc-300" : "text-zinc-900"
                  }`}
                >
                  {article.category}
                </span>
                <span className="inline-flex items-center gap-1 text-zinc-500">
                  <BookOpen className="h-3.5 w-3.5" />
                  {article.statuteRef}
                </span>
              </div>
              <h2
                id="article-modal-title"
                className={`text-xl font-semibold leading-snug sm:text-3xl ${titleFont}`}
              >
                {article.title}
              </h2>
              <div className="flex flex-wrap items-center gap-4 text-xs text-zinc-500">
                <span className="inline-flex items-center gap-1.5">
                  <Calendar className="h-3.5 w-3.5" />
                  {article.date}
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <Clock className="h-3.5 w-3.5" />
                  {article.readTime}
                </span>
                <span>{LAWYER_PROFILE.fullName}</span>
              </div>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Makaleyi kapat"
              className={`shrink-0 border p-2 transition-colors ${
                isDark
                  ? "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
                  : "border-zinc-200 text-zinc-500 hover:border-zinc-400 hover:text-zinc-900"
              }`}
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Scrollable Content */}
        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7 space-y-6">
          <div
            className={`border-l-2 p-4 sm:p-5 ${
              isDark
                ? "border-zinc-200 bg-zinc-900/70 text-zinc-200"
                : "border-zinc-900 bg-zinc-50 text-zinc-800"
            }`}
          >
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-widest text-zinc-500">
              Özet Hukuki Çerçeve
            </p>
            <ul className="space-y-2 text-sm leading-relaxed">
              {article.keyTakeaways.map((point, idx) => (
                <li key={idx} className="flex items-start gap-2.5">
                  <span
                    className={`mt-2 h-1.5 w-1.5 shrink-0 ${
                      isDark ? "bg-zinc-300" : "bg-zinc-900"
                    }`}
                  />
                  <span>{point}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-6">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-2.5">
                <h3 className={`text-lg font-semibold sm:text-xl ${titleFont}`}>
                  {section.heading}
                </h3>
                {section.paragraphs.map((paragraph, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-sm leading-7 sm:text-[15px] ${
                      isDark ? "text-zinc-300" : "text-zinc-600"
                    }`}
                  >
                    {paragraph}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div
            className={`flex flex-col gap-3 border-t pt-5 sm:flex-row sm:items-center sm:justify-between ${
              isDark ? "border-zinc-800" : "border-zinc-200"
            }`}
          >
            <p className="text-xs text-zinc-500">
              Somut dosyanız hakkında değerlendirme için ön görüşme talep
              edebilirsiniz.
            </p>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={LAWYER_PROFILE.phoneHref}
                className={`inline-flex items-center gap-2 border px-4 py-2.5 text-xs font-medium transition-colors ${
                  isDark
                    ? "border-zinc-700 text-zinc-200 hover:border-zinc-500"
                    : "border-zinc-300 text-zinc-800 hover:bg-zinc-100"
                }`}
              >
                <Phone className="h-3.5 w-3.5" />
                Ofisi Ara
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestConsultation(article.category);
                }}
                className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors ${
                  isDark
                    ? "bg-white text-zinc-950 hover:bg-zinc-200"
                    : "bg-zinc-950 text-white hover:bg-zinc-800"
                }`}
              >
                Ön Görüşme Talep Et
              </button>
            </div>
          </div>
        </div>

        <div
          className={`border-t px-5 py-3.5 text-[11px] leading-relaxed text-zinc-500 sm:px-8 ${
            isDark
              ? "border-zinc-800 bg-[#0A0A0B]"
              : "border-zinc-200 bg-zinc-50"
          }`}
        >
          <strong>Bilgilendirme:</strong> Bu metin güncel mevzuat hakkında genel
          bilgilendirme amacıyla hazırlanmıştır; somut olaylara yönelik hukuki
          mütalaa yerine geçmez.
        </div>
      </article>
    </div>
  );
}
