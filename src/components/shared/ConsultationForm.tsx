"use client";

import { useState } from "react";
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
    }, 350);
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

  const isDark = theme === "dark";
  const rounded = theme === "modern" ? "rounded-lg" : "";

  const wrapperClass = isDark
    ? "border border-zinc-800 bg-[#141416] text-zinc-100 p-6 sm:p-8"
    : theme === "modern"
    ? "border border-zinc-200 bg-white text-zinc-900 rounded-xl p-6 sm:p-8"
    : "border border-zinc-200 bg-white text-zinc-950 p-6 sm:p-8";

  const labelClass = isDark
    ? "block text-xs font-medium text-zinc-300"
    : "block text-xs font-medium text-zinc-700";

  const inputClass = isDark
    ? `w-full border border-zinc-800 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-500 focus:border-zinc-400 focus:outline-none transition-colors ${rounded}`
    : `w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-900 placeholder:text-zinc-400 focus:border-zinc-900 focus:outline-none transition-colors ${rounded}`;

  const activeToggle = isDark
    ? `bg-white text-zinc-950 border-white ${rounded}`
    : `bg-zinc-950 text-white border-zinc-950 ${rounded}`;

  const idleToggle = isDark
    ? `bg-[#0A0A0B] text-zinc-300 border-zinc-800 hover:border-zinc-600 ${rounded}`
    : `bg-zinc-50 text-zinc-700 border-zinc-200 hover:border-zinc-400 ${rounded}`;

  const submitClass = isDark
    ? `w-full bg-white text-zinc-950 hover:bg-zinc-200 py-3.5 px-6 text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-60 ${rounded}`
    : `w-full bg-zinc-950 text-white hover:bg-zinc-800 py-3.5 px-6 text-sm font-semibold transition-colors flex items-center justify-center gap-2 disabled:opacity-60 ${rounded}`;

  return (
    <div className={wrapperClass}>
      {submittedRef ? (
        <div className="py-8 text-center space-y-5">
          <div
            className={`mx-auto flex h-12 w-12 items-center justify-center border ${
              isDark
                ? "border-zinc-700 bg-zinc-900 text-white"
                : "border-zinc-200 bg-zinc-50 text-zinc-950"
            } ${rounded}`}
          >
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div className="space-y-2">
            <h3 className="text-xl font-semibold">
              Ön Görüşme Talebiniz Alındı
            </h3>
            <p
              className={`mx-auto max-w-md text-sm leading-relaxed ${
                isDark ? "text-zinc-400" : "text-zinc-600"
              }`}
            >
              Sayın <strong>{fullName}</strong>, <strong>{topic}</strong>{" "}
              konulu {meetingType === "ofis" ? "ofis içi yüz yüze" : "çevrim içi"}{" "}
              görüşme talebiniz iletildi. Mesai saatleri içinde dönüş
              yapılacaktır.
            </p>
          </div>
          <div className="flex flex-col items-center gap-2">
            <span className="text-[11px] uppercase tracking-widest text-zinc-500">
              Talep Referans Numaranız
            </span>
            <span
              className={`inline-flex items-center gap-2 border px-4 py-2 font-mono text-sm font-semibold ${
                isDark
                  ? "border-zinc-700 bg-[#0A0A0B] text-white"
                  : "border-zinc-300 bg-zinc-50 text-zinc-950"
              } ${rounded}`}
            >
              <CalendarCheck className="h-4 w-4" />
              {submittedRef}
            </span>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={resetForm}
              className="inline-flex items-center gap-2 text-xs font-medium underline underline-offset-4 text-zinc-500 hover:text-current"
            >
              <RotateCcw className="h-3.5 w-3.5" />
              Yeni Talep Oluştur
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={`name-${theme}`} className={labelClass}>
                Ad Soyad *
              </label>
              <input
                id={`name-${theme}`}
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder="Örn. Mehmet Yılmaz"
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor={`phone-${theme}`} className={labelClass}>
                Telefon Numarası *
              </label>
              <input
                id={`phone-${theme}`}
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="05XX XXX XX XX"
                className={inputClass}
              />
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor={`email-${theme}`} className={labelClass}>
                E-posta Adresi *
              </label>
              <input
                id={`email-${theme}`}
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="ornek@eposta.com"
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor={`topic-${theme}`} className={labelClass}>
                Hukuki Konu Alanı
              </label>
              <select
                id={`topic-${theme}`}
                value={topic}
                onChange={(e) => setTopic(e.target.value)}
                className={inputClass}
              >
                {PRACTICE_AREAS.map((area) => (
                  <option
                    key={area.id}
                    value={area.title}
                    className="bg-white text-zinc-900"
                  >
                    {area.title}
                  </option>
                ))}
                <option
                  value="Diğer Hukuki Konular"
                  className="bg-white text-zinc-900"
                >
                  Diğer Hukuki Konular
                </option>
              </select>
            </div>
          </div>

          <div className="space-y-1.5">
            <span className={labelClass}>Görüşme Tercihi</span>
            <div className="grid grid-cols-2 gap-3">
              <button
                type="button"
                onClick={() => setMeetingType("ofis")}
                className={`border px-3 py-2.5 text-xs font-medium transition-colors ${
                  meetingType === "ofis" ? activeToggle : idleToggle
                }`}
              >
                Levent Ofiste Yüz Yüze
              </button>
              <button
                type="button"
                onClick={() => setMeetingType("online")}
                className={`border px-3 py-2.5 text-xs font-medium transition-colors ${
                  meetingType === "online" ? activeToggle : idleToggle
                }`}
              >
                Çevrim İçi Görüntülü
              </button>
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor={`message-${theme}`} className={labelClass}>
              Kısa Konu Özeti *
            </label>
            <textarea
              id={`message-${theme}`}
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder="Süreciniz ve varsa tebliğ tarihleri hakkında kısa bilgi paylaşabilirsiniz..."
              className={inputClass}
            />
          </div>

          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={kvkkAccepted}
              onChange={(e) => setKvkkAccepted(e.target.checked)}
              className="mt-0.5 h-4 w-4 shrink-0 accent-zinc-900"
            />
            <span className="text-xs leading-relaxed text-zinc-500">
              6698 sayılı KVKK kapsamında iletişim bilgilerimin yalnızca ön
              görüşme randevusu planlanması amacıyla işlenmesini onaylıyorum. Bu
              formun gönderilmesi tek başına avukat-müvekkil ilişkisi kurmaz.
            </span>
          </label>

          {error && (
            <div
              role="alert"
              className={`flex items-center gap-2 border px-3.5 py-2.5 text-xs ${
                isDark
                  ? "border-red-900 bg-red-950/60 text-red-200"
                  : "border-red-200 bg-red-50 text-red-800"
              } ${rounded}`}
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={isSubmitting}
            className={submitClass}
          >
            <Send className="h-4 w-4" />
            {isSubmitting
              ? "Talebiniz İletiliyor..."
              : "Ön Görüşme Talebi Gönder"}
          </button>

          <p className="flex items-center justify-center gap-1.5 text-[11px] text-zinc-500">
            <Lock className="h-3 w-3" />
            Bilgileriniz meslek sırrı ve gizlilik ilkesi kapsamında korunur.
          </p>
        </form>
      )}
    </div>
  );
}
