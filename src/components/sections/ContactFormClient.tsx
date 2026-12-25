"use client";

import { AlertCircle, CheckCircle2, Send } from "lucide-react";
import { useState } from "react";
import { getDictionary } from "@/lib/i18n/dictionaries";
import { pickLocalized } from "@/lib/i18n/utils";
import type { CompanySettings, Locale, ServiceItem } from "@/types/database";

interface ContactFormClientProps {
  locale: Locale;
  services: ServiceItem[];
  settings?: Partial<CompanySettings>;
  initialService?: string;
  initialSubject?: string;
}

export function ContactFormClient({
  locale,
  services,
  settings,
  initialService = "general",
  initialSubject = "",
}: ContactFormClientProps) {
  const dict = getDictionary(locale, settings);

  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [subject, setSubject] = useState(initialSubject);
  const [serviceSlug, setServiceSlug] = useState(initialService);
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setErrorMsg(null);
    setSubmitted(false);

    if (fullName.trim().length < 2 || !email.includes("@") || subject.trim().length < 2 || message.trim().length < 10) {
      setErrorMsg(dict.contact.errorMessage);
      return;
    }

    setSubmitting(true);
    try {
      const res = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          full_name: fullName,
          email,
          phone,
          subject,
          service_slug: serviceSlug,
          message,
        }),
      });

      if (!res.ok) {
        const data = (await res.json()) as { error?: string };
        setErrorMsg(data.error || dict.contact.errorMessage);
        return;
      }

      setSubmitted(true);
      setFullName("");
      setEmail("");
      setPhone("");
      setSubject("");
      setMessage("");
    } catch {
      setErrorMsg(dict.contact.errorMessage);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="bg-white rounded-2xl border border-[#E6E4DC] p-7 sm:p-9 shadow-sm">
      <h2 className="font-heading text-2xl font-extrabold text-[#172D3D] mb-6">
        {dict.contact.formHeading}
      </h2>

      {submitted && (
        <div
          role="status"
          className="mb-6 rounded-xl bg-emerald-50 border border-emerald-200 p-4 flex items-start gap-3 text-emerald-900"
        >
          <CheckCircle2 className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
          <div>
            <p className="font-heading font-bold text-sm">{dict.contact.successTitle}</p>
            <p className="text-sm mt-0.5">{dict.contact.successMessage}</p>
          </div>
        </div>
      )}

      {errorMsg && (
        <div
          role="alert"
          className="mb-6 rounded-xl bg-red-50 border border-red-200 p-4 flex items-start gap-3 text-red-800 text-sm"
        >
          <AlertCircle className="w-5 h-5 text-red-600 shrink-0 mt-0.5" />
          <p>{errorMsg}</p>
        </div>
      )}

      <form onSubmit={handleSubmit} className="space-y-4" noValidate>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-bold uppercase tracking-wider text-[#172D3D] mb-1.5"
            >
              {dict.contact.nameLabel} *
            </label>
            <input
              id="contact-name"
              type="text"
              required
              value={fullName}
              onChange={(e) => setFullName(e.target.value)}
              placeholder={dict.contact.namePlaceholder}
              className="w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-4 py-2.5 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-bold uppercase tracking-wider text-[#172D3D] mb-1.5"
            >
              {dict.contact.emailFieldLabel} *
            </label>
            <input
              id="contact-email"
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder={dict.contact.emailPlaceholder}
              className="w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-4 py-2.5 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none"
            />
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="contact-phone"
              className="block text-xs font-bold uppercase tracking-wider text-[#172D3D] mb-1.5"
            >
              {dict.contact.phoneFieldLabel}
            </label>
            <input
              id="contact-phone"
              type="tel"
              value={phone}
              onChange={(e) => setPhone(e.target.value)}
              placeholder={dict.contact.phonePlaceholder}
              className="w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-4 py-2.5 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none"
            />
          </div>

          <div>
            <label
              htmlFor="contact-service"
              className="block text-xs font-bold uppercase tracking-wider text-[#172D3D] mb-1.5"
            >
              {dict.contact.serviceLabel}
            </label>
            <select
              id="contact-service"
              value={serviceSlug}
              onChange={(e) => setServiceSlug(e.target.value)}
              className="w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-4 py-2.5 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none"
            >
              <option value="general">{dict.contact.serviceDefault}</option>
              {services.map((srv) => (
                <option key={srv.id} value={srv.slug}>
                  {pickLocalized(locale, srv.title_en, srv.title_am)}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-bold uppercase tracking-wider text-[#172D3D] mb-1.5"
          >
            {dict.contact.subjectLabel} *
          </label>
          <input
            id="contact-subject"
            type="text"
            required
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            placeholder={dict.contact.subjectPlaceholder}
            className="w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-4 py-2.5 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none"
          />
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-bold uppercase tracking-wider text-[#172D3D] mb-1.5"
          >
            {dict.contact.messageLabel} *
          </label>
          <textarea
            id="contact-message"
            required
            rows={5}
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder={dict.contact.messagePlaceholder}
            className="w-full rounded-lg border border-[#E6E4DC] bg-[#F3F2ED]/40 px-4 py-2.5 text-sm text-[#343A40] focus:border-[#C69A55] focus:bg-white focus:outline-none resize-y"
          />
        </div>

        <button
          type="submit"
          disabled={submitting}
          className="w-full sm:w-auto inline-flex items-center justify-center gap-2 rounded-md bg-[#C69A55] hover:bg-[#B08540] disabled:opacity-60 text-[#172D3D] font-heading font-bold text-sm px-7 py-3.5 transition-colors cursor-pointer"
        >
          <Send className="w-4 h-4" />
          <span>{submitting ? dict.contact.submitting : dict.contact.submitButton}</span>
        </button>
      </form>
    </div>
  );
}
