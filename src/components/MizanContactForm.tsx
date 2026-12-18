"use client";

import { useState } from "react";
import { Check, AlertCircle } from "lucide-react";
import type { MonochromeTone } from "@/types/theme";
import type { LocalizedContent } from "@/data/mizanContent";

interface MizanContactFormProps {
  content: LocalizedContent;
  tone: MonochromeTone;
  preselectedTopic?: string;
}

export function MizanContactForm({
  content,
  tone,
  preselectedTopic,
}: MizanContactFormProps) {
  const topics = content.casesSection.items.map((item) => item.title);
  const f = content.contactSection.form;

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [topic, setTopic] = useState(
    () => preselectedTopic || topics[0] || f.otherTopic
  );
  const [prevPreselected, setPrevPreselected] = useState(preselectedTopic);
  const [prevFirstTopic, setPrevFirstTopic] = useState(topics[0]);
  const [message, setMessage] = useState("");
  const [accepted, setAccepted] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [refCode, setRefCode] = useState<string | null>(null);

  if (preselectedTopic !== prevPreselected) {
    setPrevPreselected(preselectedTopic);
    if (preselectedTopic) {
      const matched = topics.find((t) =>
        t.toLowerCase().includes(preselectedTopic.toLowerCase())
      );
      setTopic(matched ?? preselectedTopic);
    }
  } else if (topics[0] !== prevFirstTopic) {
    setPrevFirstTopic(topics[0]);
    if (!topics.includes(topic) && topic !== f.otherTopic) {
      setTopic(topics[0]);
    }
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    if (fullName.trim().length < 2) {
      setError(f.errName);
      return;
    }
    if (phone.replace(/\D/g, "").length < 8) {
      setError(f.errPhone);
      return;
    }
    if (message.trim().length < 8) {
      setError(f.errMessage);
      return;
    }
    if (!accepted) {
      setError(f.errPrivacy);
      return;
    }

    setSubmitting(true);
    setTimeout(() => {
      const code = Math.floor(1000 + Math.random() * 9000);
      setRefCode(`MZ-2026-${code}`);
      setSubmitting(false);
    }, 250);
  };

  const reset = () => {
    setRefCode(null);
    setFullName("");
    setPhone("");
    setMessage("");
    setAccepted(false);
    setError(null);
  };

  const isDark = tone === "black";

  const inputClass = isDark
    ? "w-full border border-zinc-800 bg-[#0A0A0B] px-3.5 py-2.5 text-sm text-zinc-100 placeholder:text-zinc-600 focus:border-zinc-400 focus:outline-none transition-colors"
    : "w-full border border-zinc-300 bg-white px-3.5 py-2.5 text-sm text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none transition-colors";

  const labelClass = isDark
    ? "block text-xs font-medium text-zinc-400"
    : "block text-xs font-medium text-zinc-700";

  return (
    <div
      className={`border p-6 sm:p-8 ${
        isDark
          ? "border-zinc-800 bg-[#111112]"
          : "border-zinc-200 bg-white"
      }`}
    >
      {refCode ? (
        <div className="py-8 text-center space-y-4">
          <div
            className={`mx-auto flex h-10 w-10 items-center justify-center border ${
              isDark
                ? "border-zinc-700 text-white"
                : "border-zinc-900 text-zinc-950"
            }`}
          >
            <Check className="h-5 w-5" />
          </div>
          <h3 className="text-lg font-semibold">{f.successTitle}</h3>
          <p className="mx-auto max-w-sm text-sm leading-7 text-zinc-500">
            {f.successBody}
          </p>
          <div className="pt-1">
            <span className="block text-[11px] text-zinc-500">
              {f.refLabel}
            </span>
            <span className="mt-1 inline-block font-mono text-sm font-semibold">
              {refCode}
            </span>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={reset}
              className="text-xs underline underline-offset-4 text-zinc-500 hover:text-current"
            >
              {f.newRequestBtn}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-4" noValidate>
          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <label htmlFor="mizan-name" className={labelClass}>
                {f.nameLabel}
              </label>
              <input
                id="mizan-name"
                type="text"
                required
                value={fullName}
                onChange={(e) => setFullName(e.target.value)}
                placeholder={f.namePlaceholder}
                className={inputClass}
              />
            </div>
            <div className="space-y-1.5">
              <label htmlFor="mizan-phone" className={labelClass}>
                {f.phoneLabel}
              </label>
              <input
                id="mizan-phone"
                type="tel"
                dir="ltr"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder={f.phonePlaceholder}
                className={inputClass}
              />
            </div>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mizan-topic" className={labelClass}>
              {f.topicLabel}
            </label>
            <select
              id="mizan-topic"
              value={topic}
              onChange={(e) => setTopic(e.target.value)}
              className={inputClass}
            >
              {topics.map((t) => (
                <option key={t} value={t} className="bg-white text-zinc-900">
                  {t}
                </option>
              ))}
              <option value={f.otherTopic} className="bg-white text-zinc-900">
                {f.otherTopic}
              </option>
            </select>
          </div>

          <div className="space-y-1.5">
            <label htmlFor="mizan-message" className={labelClass}>
              {f.messageLabel}
            </label>
            <textarea
              id="mizan-message"
              rows={4}
              required
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              placeholder={f.messagePlaceholder}
              className={inputClass}
            />
          </div>

          <label className="flex items-start gap-2.5 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-zinc-900"
            />
            <span className="text-xs leading-6 text-zinc-500">
              {f.privacyText}
            </span>
          </label>

          {error && (
            <div
              role="alert"
              className={`flex items-center gap-2 border px-3 py-2 text-xs ${
                isDark
                  ? "border-red-900 bg-red-950/50 text-red-200"
                  : "border-red-200 bg-red-50 text-red-700"
              }`}
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className={`w-full py-3 px-5 text-sm font-medium transition-colors disabled:opacity-60 ${
              isDark
                ? "bg-white text-zinc-950 hover:bg-zinc-200"
                : "bg-zinc-950 text-white hover:bg-zinc-800"
            }`}
          >
            {submitting ? f.submittingBtn : f.submitBtn}
          </button>

          <p className="text-center text-[11px] text-zinc-500">
            {f.privacyFoot}
          </p>
        </form>
      )}
    </div>
  );
}
