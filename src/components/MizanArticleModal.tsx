"use client";

import { useEffect } from "react";
import { X, Phone } from "lucide-react";
import type { Language } from "@/types/theme";
import {
  CONTACT_DATA,
  type LegalArticle,
  type LocalizedContent,
} from "@/data/mizanContent";

interface MizanArticleModalProps {
  article: LegalArticle | null;
  content: LocalizedContent;
  lang: Language;
  onClose: () => void;
  onRequestConsultation: (topic?: string) => void;
}

export function MizanArticleModal({
  article,
  content,
  lang,
  onClose,
  onRequestConsultation,
}: MizanArticleModalProps) {
  useEffect(() => {
    if (!article) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", onKeyDown);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [article, onClose]);

  if (!article) return null;

  const isPersian = lang === "fa";

  return (
    <div
      dir={content.dir}
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 sm:p-6 ${
        isPersian ? "font-persian" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mizan-article-title"
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className="flex max-h-[90vh] w-full max-w-2xl flex-col overflow-hidden border border-zinc-200 bg-white text-zinc-950 shadow-2xl"
      >
        <div className="flex items-start justify-between gap-4 border-b border-zinc-200 px-5 py-5 sm:px-8 sm:py-6">
          <div className="space-y-2">
            <p className="text-sm text-zinc-600">
              {article.category} • {article.readTime}
            </p>
            <h2
              id="mizan-article-title"
              className={`text-xl font-semibold leading-snug text-zinc-950 sm:text-2xl ${
                isPersian ? "" : "font-editorial"
              }`}
            >
              {article.title}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={content.modal.closeAria}
            className="shrink-0 border border-zinc-300 p-2.5 text-zinc-700 hover:border-zinc-950 hover:text-zinc-950 transition-colors"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 space-y-6">
          <div className="border-s-2 border-zinc-950 ps-4 py-1 space-y-2.5">
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-600">
              {content.modal.summaryTitle}
            </p>
            <ul className="space-y-2.5 text-[15px] leading-7 text-zinc-800">
              {article.takeaways.map((item, idx) => (
                <li key={idx}>— {item}</li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-2.5">
                <h3
                  className={`text-lg font-semibold text-zinc-950 sm:text-xl ${
                    isPersian ? "" : "font-editorial"
                  }`}
                >
                  {section.heading}
                </h3>
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className="text-[15px] leading-8 text-zinc-700 sm:text-base"
                  >
                    {p}
                  </p>
                ))}
              </section>
            ))}
          </div>

          <div className="flex flex-col gap-3 border-t border-zinc-200 pt-5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-sm text-zinc-600">{content.modal.ctaPrompt}</p>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <a
                href={CONTACT_DATA.trPhoneHref}
                className="inline-flex items-center gap-2 border border-zinc-300 px-4 py-2.5 text-sm font-medium text-zinc-900 hover:border-zinc-950 transition-colors"
              >
                <Phone className="h-4 w-4" />
                {content.modal.callBtn}
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestConsultation(article.category);
                }}
                className="bg-zinc-950 px-5 py-2.5 text-sm font-medium text-white hover:bg-zinc-800 transition-colors"
              >
                {content.modal.consultBtn}
              </button>
            </div>
          </div>
        </div>

        <div className="border-t border-zinc-200 bg-zinc-50 px-5 py-4 text-xs leading-6 text-zinc-600 sm:px-8">
          {content.modal.footerNote}
        </div>
      </article>
    </div>
  );
}
