"use client";

import { useState } from "react";
import { Check, AlertCircle } from "lucide-react";
import type { LocalizedContent } from "@/data/mizanContent";

interface MizanContactFormProps {
  content: LocalizedContent;
  preselectedTopic?: string;
}

export function MizanContactForm({
  content,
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

  const inputClass =
    "w-full border border-zinc-300 bg-white px-4 py-3 text-base text-zinc-950 placeholder:text-zinc-400 focus:border-zinc-950 focus:outline-none transition-colors";
  const labelClass = "block text-sm font-medium text-zinc-800";

  return (
    <div className="border border-zinc-200 bg-white p-5 sm:p-8">
      {refCode ? (
        <div className="py-8 text-center space-y-4">
          <div className="mx-auto flex h-12 w-12 items-center justify-center border border-zinc-900 text-zinc-950">
            <Check className="h-6 w-6" />
          </div>
          <h3 className="text-xl font-semibold text-zinc-950">
            {f.successTitle}
          </h3>
          <p className="mx-auto max-w-sm text-[15px] leading-7 text-zinc-700">
            {f.successBody}
          </p>
          <div className="pt-1">
            <span className="block text-xs text-zinc-500">{f.refLabel}</span>
            <span className="mt-1 inline-block font-mono text-base font-semibold text-zinc-950">
              {refCode}
            </span>
          </div>
          <div className="pt-2">
            <button
              type="button"
              onClick={reset}
              className="text-sm font-medium underline underline-offset-4 text-zinc-700 hover:text-zinc-950"
            >
              {f.newRequestBtn}
            </button>
          </div>
        </div>
      ) : (
        <form onSubmit={handleSubmit} className="space-y-5" noValidate>
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
            <div className="space-y-2">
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
            <div className="space-y-2">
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

          <div className="space-y-2">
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

          <div className="space-y-2">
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

          <label className="flex items-start gap-3 cursor-pointer select-none">
            <input
              type="checkbox"
              checked={accepted}
              onChange={(e) => setAccepted(e.target.checked)}
              className="mt-1 h-4 w-4 shrink-0 accent-zinc-950"
            />
            <span className="text-sm leading-6 text-zinc-700">
              {f.privacyText}
            </span>
          </label>

          {error && (
            <div
              role="alert"
              className="flex items-center gap-2.5 border border-red-200 bg-red-50 px-3.5 py-2.5 text-sm text-red-700"
            >
              <AlertCircle className="h-4 w-4 shrink-0" />
              <span>{error}</span>
            </div>
          )}

          <button
            type="submit"
            disabled={submitting}
            className="w-full bg-zinc-950 py-3.5 px-6 text-base font-medium text-white hover:bg-zinc-800 transition-colors disabled:opacity-60"
          >
            {submitting ? f.submittingBtn : f.submitBtn}
          </button>

          <p className="text-center text-xs text-zinc-600">{f.privacyFoot}</p>
        </form>
      )}
    </div>
  );
}
