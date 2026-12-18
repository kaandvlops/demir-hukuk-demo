"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import {
  CheckCircle2,
  Send,
  Lock,
  RotateCcw,
  CalendarCheck,
  AlertCircle,
} from "lucide-react";
import { PRACTICE_AREAS } from "@/data/legalContent";
import type { DesignTheme } from "@/types/theme";

interface ConsultationFormProps {
  theme: DesignTheme;
  preselectedTopic?: string;
}

function resolvePracticeTopic(input?: string): string {
  if (!input) return PRACTICE_AREAS[0].title;
  const matched = PRACTICE_AREAS.find(
    (p) =>
      p.title.toLowerCase().includes(input.toLowerCase()) ||
      input.toLowerCase().includes(p.shortTitle.toLowerCase())
  );
  return matched ? matched.title : PRACTICE_AREAS[0].title;
}

export function ConsultationForm({
  theme,
  preselectedTopic,
}: ConsultationFormProps) {
  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [topic, setTopic] = useState(() =>
    resolvePracticeTopic(preselectedTopic)
  );
  const [prevPreselected, setPrevPreselected] = useState(preselectedTopic);
  const [meetingType, setMeetingType] = useState<"ofis" | "online">("ofis");
  const [message, setMessage] = useState("");
  const [kvkkAccepted, setKvkkAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  if (preselectedTopic !== prevPreselected) {
    setPrevPreselected(preselectedTopic);
    if (preselectedTopic) {
      setTopic(resolvePracticeTopic(preselectedTopic));
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (!fullName.trim() || fullName.trim().length < 3) {
      setError("Lütfen adınızı ve soyadınızı eksiksiz giriniz.");
      return;
    }
    if (!phone.trim() || phone.replace(/\D/g, "").length < 10) {
      setError("Lütfen geçerli bir telefon numarası giriniz.");
      return;
    }
    if (!email.trim() || !email.includes("@")) {
      setError("Lütfen geçerli bir e-posta adresi giriniz.");
      return;
    }
    if (!message.trim() || message.trim().length < 12) {
      setError("Lütfen hukuki konunuz hakkında kısa bir özet paylaşınız.");
      return;
    }
    if (!kvkkAccepted) {
      setError(
        "Başvurunuzu iletebilmek için KVKK aydınlatma onayını işaretlemeniz gerekmektedir."
      );
      return;
    }

    setIsSubmitting(true);
    setTimeout(() => {
      const randomCode = Math.floor(1000 + Math.random() * 9000);
      setSubmittedRef(`DH-2026-${randomCode}`);
      setIsSubmitting(false);
    }, 550);
  };

  const resetForm = () => {
    setSubmittedRef(null);
    setFullName("");
    setPhone("");
    setEmail("");
    setMessage("");
    setKvkkAccepted(false);
    setError(null);
  };

  const styles = {
    classic: {
      wrapper:
        "bg-[#F8F6F0] text-[#0F172A] border border-[#C5A059]/40 p-6 sm:p-8 shadow-xl",
      label: "text-xs font-semibold uppercase tracking-wider text-[#0F172A]/80",
      input:
        "w-full bg-white border border-slate-300 px-3.5 py-2.5 text-sm text-[#0F172A] placeholder:text-slate-400 focus:border-[#C5A059] focus:outline-none focus:ring-1 focus:ring-[#C5A059] transition-colors",
      toggleActive:
        "bg-[#0F172A] text-[#F8F6F0] border-[#0F172A]",
      toggleIdle:
        "bg-white text-[#0F172A]/75 border-slate-300 hover:border-[#C5A059]",
      submitBtn:
        "w-full bg-[#0F172A] text-[#F8F6F0] hover:bg-[#1E293B] border border-[#C5A059]/50 py-3.5 px-6 text-sm font-medium tracking-wide transition-colors flex items-center justify-center gap-2 disabled:opacity-60",
      successCard: "text-[#0F172A]",
      successIcon: "text-[#C5A059]",
      refBadge: "bg-[#0F172A] text-[#C5A059] border border-[#C5A059]/40",
      muted: "text-slate-600",
      errorBox: "bg-red-50 border border-red-200 text-red-800",
    },
    modern: {
      wrapper:
        "bg-white text-zinc-900 border border-zinc-200 rounded-2xl p-6 sm:p-8 shadow-sm",
      label: "text-xs font-semibold text-zinc-700",
      input:
        "w-full bg-[#F4F4F5]/70 border border-zinc-200 rounded-xl px-4 py-3 text-sm text-zinc-900 placeholder:text-zinc-400 focus:bg-white focus:border-[#064E3B] focus:outline-none focus:ring-2 focus:ring-[#064E3B]/15 transition-all",
      toggleActive:
        "bg-[#064E3B] text-white border-[#064E3B] rounded-xl",
      toggleIdle:
        "bg-[#F4F4F5] text-zinc-700 border-zinc-200 hover:border-zinc-300 rounded-xl",
      submitBtn:
        "w-full bg-[#064E3B] text-white hover:bg-[#065F46] rounded-xl py-3.5 px-6 text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-60",
      successCard: "text-zinc-900",
      successIcon: "text-[#064E3B]",
      refBadge: "bg-[#064E3B]/10 text-[#064E3B] rounded-lg",
      muted: "text-zinc-600",
      errorBox: "bg-red-50 border border-red-200 text-red-700 rounded-xl",
    },
    dark: {
      wrapper:
        "bg-[#141923] text-[#EAE6DF] border border-white/10 p-6 sm:p-8 shadow-2xl",
      label:
        "text-[11px] font-medium uppercase tracking-[0.16em] text-slate-300",
      input:
        "w-full bg-[#0B0E14] border border-white/15 px-4 py-3 text-sm text-[#EAE6DF] placeholder:text-slate-500 focus:border-[#D4AF37] focus:outline-none focus:ring-1 focus:ring-[#D4AF37]/50 transition-colors",
      toggleActive:
        "bg-[#D4AF37] text-[#0B0E14] border-[#D4AF37] font-semibold",
      toggleIdle:
        "bg-[#0B0E14] text-slate-300 border-white/15 hover:border-[#D4AF37]/50",
      submitBtn:
        "w-full bg-[#D4AF37] text-[#0B0E14] hover:bg-[#E0BE52] py-3.5 px-6 text-sm font-semibold tracking-wider uppercase transition-colors flex items-center justify-center gap-2 disabled:opacity-60",
      successCard: "text-[#EAE6DF]",
      successIcon: "text-[#D4AF37]",
      refBadge: "bg-[#0B0E14] text-[#D4AF37] border border-[#D4AF37]/40",
      muted: "text-slate-400",
      errorBox: "bg-red-950/60 border border-red-500/30 text-red-200",
    },
  }[theme];

  return (
    <div className={styles.wrapper}>
      <AnimatePresence mode="wait">
        {submittedRef ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.35 }}
            className={`py-6 text-center space-y-5 ${styles.successCard}`}
          >
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full border border-current/15 bg-current/5">
              <CheckCircle2 className={`h-7 w-7 ${styles.successIcon}`} />
            </div>
            <div className="space-y-2">
              <h3 className="text-xl font-semibold">
                Ön Görüşme Talebiniz Alındı
              </h3>
              <p className={`mx-auto max-w-md text-sm leading-relaxed ${styles.muted}`}>
                Sayın <strong>{fullName}</strong>, <strong>{topic}</strong>{" "}
                konulu {meetingType === "ofis" ? "ofis içi yüz yüze" : "çevrim içi"}{" "}
                randevu talebiniz sekreteryamıza iletilmiştir. Mesai saatleri
                içerisinde en kısa sürede dönüş sağlanacaktır.
              </p>
            </div>
            <div className="flex flex-col items-center gap-2 pt-1">
              <span className="text-xs uppercase tracking-widest opacity-60">
                Talep Referans Numaranız
              </span>
              <span
                className={`inline-flex items-center gap-2 px-4 py-2 font-mono text-sm font-semibold ${styles.refBadge}`}
              >
                <CalendarCheck className="h-4 w-4" />
                {submittedRef}
              </span>
            </div>
            <div className="pt-3">
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 text-xs font-medium underline underline-offset-4 opacity-80 hover:opacity-100"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                Yeni Bir Talep Oluştur
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.form
            key="form"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onSubmit={handleSubmit}
            className="space-y-4"
            noValidate
          >
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor={`name-${theme}`} className={styles.label}>
                  Ad Soyad *
                </label>
                <input
                  id={`name-${theme}`}
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Örn. Mehmet Yılmaz"
                  className={styles.input}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor={`phone-${theme}`} className={styles.label}>
                  Telefon Numarası *
                </label>
                <input
                  id={`phone-${theme}`}
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="05XX XXX XX XX"
                  className={styles.input}
                />
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <label htmlFor={`email-${theme}`} className={styles.label}>
                  E-posta Adresi *
                </label>
                <input
                  id={`email-${theme}`}
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="ornek@eposta.com"
                  className={styles.input}
                />
              </div>
              <div className="space-y-1.5">
                <label htmlFor={`topic-${theme}`} className={styles.label}>
                  Hukuki Konu Alanı
                </label>
                <select
                  id={`topic-${theme}`}
                  value={topic}
                  onChange={(e) => setTopic(e.target.value)}
                  className={styles.input}
                >
                  {PRACTICE_AREAS.map((area) => (
                    <option
                      key={area.id}
                      value={area.title}
                      className="bg-white text-slate-900"
                    >
                      {area.title}
                    </option>
                  ))}
                  <option
                    value="Diğer Hukuki Konular"
                    className="bg-white text-slate-900"
                  >
                    Diğer Hukuki Konular
                  </option>
                </select>
              </div>
            </div>

            {/* Meeting preference */}
            <div className="space-y-1.5">
              <span className={styles.label}>Görüşme Tercihi</span>
              <div className="grid grid-cols-2 gap-3 pt-0.5">
                <button
                  type="button"
                  onClick={() => setMeetingType("ofis")}
                  className={`border px-3 py-2.5 text-xs font-medium transition-colors ${
                    meetingType === "ofis"
                      ? styles.toggleActive
                      : styles.toggleIdle
                  }`}
                >
                  Levent Ofiste Yüz Yüze
                </button>
                <button
                  type="button"
                  onClick={() => setMeetingType("online")}
                  className={`border px-3 py-2.5 text-xs font-medium transition-colors ${
                    meetingType === "online"
                      ? styles.toggleActive
                      : styles.toggleIdle
                  }`}
                >
                  Çevrim İçi Görüntülü
                </button>
              </div>
            </div>

            <div className="space-y-1.5">
              <label htmlFor={`message-${theme}`} className={styles.label}>
                Kısa Konu Özeti *
              </label>
              <textarea
                id={`message-${theme}`}
                rows={4}
                required
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Süreciniz ve varsa tebliğ tarihleri hakkında kısa bilgi paylaşabilirsiniz..."
                className={styles.input}
              />
            </div>

            {/* KVKK Consent */}
            <label className="flex items-start gap-2.5 cursor-pointer select-none">
              <input
                type="checkbox"
                checked={kvkkAccepted}
                onChange={(e) => setKvkkAccepted(e.target.checked)}
                className="mt-1 h-4 w-4 shrink-0 accent-[#064E3B]"
              />
              <span className={`text-xs leading-relaxed ${styles.muted}`}>
                6698 sayılı KVKK kapsamında, iletişim bilgilerimin yalnızca ön
                görüşme randevusu planlanması amacıyla işlenmesini kabul
                ediyorum. Bu formun gönderilmesi tek başına avukat-müvekkil
                ilişkisi kurmaz.
              </span>
            </label>

            {error && (
              <div
                role="alert"
                className={`flex items-center gap-2 px-3.5 py-2.5 text-xs ${styles.errorBox}`}
              >
                <AlertCircle className="h-4 w-4 shrink-0" />
                <span>{error}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isSubmitting}
              className={styles.submitBtn}
            >
              <Send className="h-4 w-4" />
              {isSubmitting
                ? "Talebiniz İletiliyor..."
                : "Ön Görüşme Talebi Gönder"}
            </button>

            <p className={`flex items-center justify-center gap-1.5 text-[11px] ${styles.muted}`}>
              <Lock className="h-3 w-3" />
              Paylaşılan bilgiler avukatlık meslek sırrı ve gizlilik ilkesi
              kapsamında korunur.
            </p>
          </motion.form>
        )}
      </AnimatePresence>
    </div>
  );
}
