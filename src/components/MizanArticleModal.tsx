"use client";

import { useEffect } from "react";
import { X, Phone } from "lucide-react";
import type { Language, MonochromeTone } from "@/types/theme";
import {
  CONTACT_DATA,
  type LegalArticle,
  type LocalizedContent,
} from "@/data/mizanContent";

interface MizanArticleModalProps {
  article: LegalArticle | null;
  content: LocalizedContent;
  lang: Language;
  tone: MonochromeTone;
  onClose: () => void;
  onRequestConsultation: (topic?: string) => void;
}

export function MizanArticleModal({
  article,
  content,
  lang,
  tone,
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

  const isDark = tone === "black";
  const isPersian = lang === "fa";

  return (
    <div
      dir={content.dir}
      onClick={onClose}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/70 p-3 sm:p-6 ${
        isPersian ? "font-persian" : ""
      }`}
      role="dialog"
      aria-modal="true"
      aria-labelledby="mizan-article-title"
    >
      <article
        onClick={(e) => e.stopPropagation()}
        className={`flex max-h-[88vh] w-full max-w-2xl flex-col overflow-hidden border shadow-2xl ${
          isDark
            ? "border-zinc-800 bg-[#111112] text-zinc-100"
            : "border-zinc-200 bg-white text-zinc-950"
        }`}
      >
        <div
          className={`flex items-start justify-between gap-4 border-b px-6 py-5 sm:px-8 sm:py-6 ${
            isDark ? "border-zinc-800" : "border-zinc-200"
          }`}
        >
          <div className="space-y-2">
            <p className="text-xs text-zinc-500">
              {article.category} • {article.statuteRef} • {article.readTime}
            </p>
            <h2
              id="mizan-article-title"
              className={`text-xl font-semibold leading-snug sm:text-2xl ${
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
            className={`shrink-0 border p-2 transition-colors ${
              isDark
                ? "border-zinc-800 text-zinc-400 hover:border-zinc-600 hover:text-white"
                : "border-zinc-200 text-zinc-500 hover:border-zinc-900 hover:text-zinc-950"
            }`}
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex-1 overflow-y-auto px-6 py-6 sm:px-8 space-y-6">
          <div
            className={`border-s-2 ps-4 py-1 space-y-2 ${
              isDark ? "border-zinc-300" : "border-zinc-900"
            }`}
          >
            <p className="text-xs font-semibold uppercase tracking-wider text-zinc-500">
              {content.modal.summaryTitle}
            </p>
            <ul className="space-y-2 text-sm leading-7">
              {article.takeaways.map((item, idx) => (
                <li
                  key={idx}
                  className={isDark ? "text-zinc-200" : "text-zinc-800"}
                >
                  — {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="space-y-5">
            {article.sections.map((section, idx) => (
              <section key={idx} className="space-y-2">
                <h3
                  className={`text-base font-semibold sm:text-lg ${
                    isPersian ? "" : "font-editorial"
                  }`}
                >
                  {section.heading}
                </h3>
                {section.paragraphs.map((p, pIdx) => (
                  <p
                    key={pIdx}
                    className={`text-sm leading-7 ${
                      isDark ? "text-zinc-400" : "text-zinc-600"
                    }`}
                  >
                    {p}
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
            <p className="text-xs text-zinc-500">{content.modal.ctaPrompt}</p>
            <div className="flex items-center gap-2.5 shrink-0">
              <a
                href={CONTACT_DATA.trPhoneHref}
                className={`inline-flex items-center gap-1.5 border px-4 py-2 text-xs font-medium transition-colors ${
                  isDark
                    ? "border-zinc-700 text-zinc-200 hover:border-white"
                    : "border-zinc-300 text-zinc-800 hover:border-zinc-950"
                }`}
              >
                <Phone className="h-3.5 w-3.5" />
                {content.modal.callBtn}
              </a>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onRequestConsultation(article.category);
                }}
                className={`px-4 py-2 text-xs font-medium transition-colors ${
                  isDark
                    ? "bg-white text-zinc-950 hover:bg-zinc-200"
                    : "bg-zinc-950 text-white hover:bg-zinc-800"
                }`}
              >
                {content.modal.consultBtn}
              </button>
            </div>
          </div>
        </div>

        <div
          className={`border-t px-6 py-3.5 text-[11px] text-zinc-500 sm:px-8 ${
            isDark
              ? "border-zinc-800 bg-[#0A0A0B]"
              : "border-zinc-200 bg-zinc-50"
          }`}
        >
          {content.modal.footerNote}
        </div>
      </article>
    </div>
  );
}
