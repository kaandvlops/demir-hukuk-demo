"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { X, Clock, Calendar, BookOpen, CheckCircle2, Phone } from "lucide-react";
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

  const themeStyles = {
    classic: {
      backdrop: "bg-[#0F172A]/80 backdrop-blur-sm",
      surface:
        "bg-[#F8F6F0] text-[#0F172A] border border-[#C5A059]/40 shadow-2xl",
      headerBg: "bg-[#0F172A] text-[#F8F6F0] border-b border-[#C5A059]/30",
      badge: "text-[#C5A059] border border-[#C5A059]/40 bg-[#C5A059]/10",
      titleFont: "font-classic-serif",
      bodyFont: "font-clean-sans",
      takeawayBox: "bg-white border-l-2 border-[#C5A059] text-[#1E293B]",
      muted: "text-slate-600",
      headingColor: "text-[#0F172A]",
      ctaPrimary:
        "bg-[#0F172A] text-[#F8F6F0] hover:bg-[#1E293B] border border-[#C5A059]/40",
      ctaSecondary:
        "border border-[#0F172A]/25 text-[#0F172A] hover:bg-[#0F172A]/5",
      closeBtn:
        "text-[#F8F6F0]/80 hover:text-[#C5A059] hover:bg-white/10 border border-white/15",
      disclaimerBg: "bg-[#EFECE3] border-t border-[#C5A059]/25 text-slate-600",
      iconAccent: "text-[#C5A059]",
    },
    modern: {
      backdrop: "bg-zinc-950/60 backdrop-blur-md",
      surface:
        "bg-white text-zinc-900 border border-zinc-200 rounded-2xl shadow-2xl",
      headerBg: "bg-[#F4F4F5] text-zinc-900 border-b border-zinc-200",
      badge: "text-[#064E3B] bg-[#064E3B]/10 border border-[#064E3B]/20",
      titleFont: "font-modern-sans tracking-tight",
      bodyFont: "font-modern-sans",
      takeawayBox:
        "bg-[#F4F4F5] border border-zinc-200/80 rounded-xl text-zinc-800",
      muted: "text-zinc-600",
      headingColor: "text-zinc-900",
      ctaPrimary:
        "bg-[#064E3B] text-white hover:bg-[#065F46] rounded-lg",
      ctaSecondary:
        "border border-zinc-300 text-zinc-800 hover:bg-zinc-100 rounded-lg",
      closeBtn:
        "text-zinc-600 hover:text-zinc-900 hover:bg-zinc-200/80 border border-zinc-300/70 rounded-lg",
      disclaimerBg: "bg-[#F4F4F5] border-t border-zinc-200 text-zinc-500",
      iconAccent: "text-[#064E3B]",
    },
    dark: {
      backdrop: "bg-black/85 backdrop-blur-md",
      surface:
        "bg-[#141923] text-[#EAE6DF] border border-[#D4AF37]/25 shadow-2xl",
      headerBg: "bg-[#0B0E14] text-[#EAE6DF] border-b border-white/10",
      badge: "text-[#D4AF37] border border-[#D4AF37]/30 bg-[#D4AF37]/10",
      titleFont: "font-editorial-serif tracking-wide",
      bodyFont: "font-clean-sans",
      takeawayBox:
        "bg-[#0B0E14] border-l-2 border-[#D4AF37] text-[#D7D2C8]",
      muted: "text-slate-400",
      headingColor: "text-[#F4F1EA]",
      ctaPrimary:
        "bg-[#D4AF37] text-[#0B0E14] hover:bg-[#DFBE54] font-medium",
      ctaSecondary:
        "border border-white/20 text-[#EAE6DF] hover:bg-white/5",
      closeBtn:
        "text-slate-300 hover:text-[#D4AF37] hover:bg-white/5 border border-white/15",
      disclaimerBg: "bg-[#0B0E14] border-t border-white/10 text-slate-400",
      iconAccent: "text-[#D4AF37]",
    },
  }[theme];

  return (
    <AnimatePresence>
      {article && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
          onClick={onClose}
          className={`fixed inset-0 z-50 flex items-center justify-center p-3 sm:p-6 ${themeStyles.backdrop}`}
          role="dialog"
          aria-modal="true"
          aria-labelledby="article-modal-title"
        >
          <motion.article
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 16, scale: 0.98 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            onClick={(e) => e.stopPropagation()}
            className={`relative flex max-h-[90vh] w-full max-w-3xl flex-col overflow-hidden ${themeStyles.surface} ${themeStyles.bodyFont}`}
          >
            {/* Modal Header */}
            <div className={`px-5 py-5 sm:px-8 sm:py-6 ${themeStyles.headerBg}`}>
              <div className="flex items-start justify-between gap-4">
                <div className="space-y-3">
                  <div className="flex flex-wrap items-center gap-2 text-xs font-medium">
                    <span className={`px-2.5 py-1 ${themeStyles.badge}`}>
                      {article.category}
                    </span>
                    <span className="inline-flex items-center gap-1 opacity-75">
                      <BookOpen className="h-3.5 w-3.5" />
                      {article.statuteRef}
                    </span>
                  </div>
                  <h2
                    id="article-modal-title"
                    className={`text-xl font-semibold leading-snug sm:text-3xl ${themeStyles.titleFont}`}
                  >
                    {article.title}
                  </h2>
                  <div className="flex flex-wrap items-center gap-4 text-xs opacity-75">
                    <span className="inline-flex items-center gap-1.5">
                      <Calendar className="h-3.5 w-3.5" />
                      {article.date}
                    </span>
                    <span className="inline-flex items-center gap-1.5">
                      <Clock className="h-3.5 w-3.5" />
                      {article.readTime}
                    </span>
                    <span>Yazar: {LAWYER_PROFILE.fullName}</span>
                  </div>
                </div>
                <button
                  type="button"
                  onClick={onClose}
                  aria-label="Makaleyi kapat"
                  className={`shrink-0 p-2 transition-colors ${themeStyles.closeBtn}`}
                >
                  <X className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Scrollable Body */}
            <div className="flex-1 overflow-y-auto px-5 py-6 sm:px-8 sm:py-7 space-y-6">
              {/* Key Takeaways */}
              <div className={`p-4 sm:p-5 ${themeStyles.takeawayBox}`}>
                <p className="mb-3 text-xs font-semibold uppercase tracking-widest opacity-80">
                  Özet Hukuki Çerçeve
                </p>
                <ul className="space-y-2.5 text-sm leading-relaxed">
                  {article.keyTakeaways.map((point, idx) => (
                    <li key={idx} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className={`mt-0.5 h-4 w-4 shrink-0 ${themeStyles.iconAccent}`}
                      />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Article Sections */}
              <div className="space-y-6">
                {article.sections.map((section, idx) => (
                  <section key={idx} className="space-y-3">
                    <h3
                      className={`text-lg font-semibold sm:text-xl ${themeStyles.titleFont} ${themeStyles.headingColor}`}
                    >
                      {section.heading}
                    </h3>
                    {section.paragraphs.map((paragraph, pIdx) => (
                      <p
                        key={pIdx}
                        className={`text-sm leading-7 sm:text-[15px] ${themeStyles.muted}`}
                      >
                        {paragraph}
                      </p>
                    ))}
                  </section>
                ))}
              </div>

              {/* Action bar inside modal */}
              <div className="flex flex-col gap-3 pt-2 sm:flex-row sm:items-center sm:justify-between border-t border-current/10">
                <p className={`text-xs leading-relaxed ${themeStyles.muted}`}>
                  Somut dosyanızın süre ve usul yönünden değerlendirilmesi için
                  randevu talep edebilirsiniz.
                </p>
                <div className="flex flex-wrap items-center gap-2.5 shrink-0">
                  <a
                    href={LAWYER_PROFILE.phoneHref}
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors ${themeStyles.ctaSecondary}`}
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
                    className={`inline-flex items-center gap-2 px-4 py-2.5 text-xs font-medium transition-colors ${themeStyles.ctaPrimary}`}
                  >
                    Ön Görüşme Talep Et
                  </button>
                </div>
              </div>
            </div>

            {/* TBB Info Notice Footer */}
            <div className={`px-5 py-3.5 text-[11px] leading-relaxed sm:px-8 ${themeStyles.disclaimerBg}`}>
              <strong>Bilgilendirme Notu:</strong> Bu metin, güncel mevzuat
              hakkında genel bilgilendirme amacıyla hazırlanmış olup somut
              olaylara yönelik hukuki mütalaa yerine geçmez.
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
