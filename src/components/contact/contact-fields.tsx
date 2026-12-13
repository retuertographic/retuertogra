"use client";

import { Mail } from "lucide-react";
import { useState } from "react";
import { CONTACT_EMAIL_ENDPOINT } from "@/config/site";
import type { ContactData, FieldsCopy } from "@/contact/copy";
import { cn } from "@/lib/utils";
import { btn, WhatsAppIcon } from "@/components/shop/ui";

const input =
  "h-12 w-full rounded-[14px] border border-line bg-white px-4 font-figtree text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-brand aria-[invalid=true]:border-[#d64545]";

type Errors = Partial<Record<keyof ContactData, string>>;

function validate(d: ContactData, t: FieldsCopy): Errors {
  const e: Errors = {};
  if (!d.name.trim()) e.name = t.required;
  if (!d.phone.trim()) e.phone = t.required;
  else if (d.phone.replace(/\D/g, "").length < 9) e.phone = t.invalidPhone;
  if (!d.email.trim()) e.email = t.required;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = t.invalidEmail;
  if (!d.message.trim()) e.message = t.required;
  return e;
}

/**
 * Name, phone, email and message, then "Send via WhatsApp" (and "Send by email"
 * once CONTACT_EMAIL_ENDPOINT is configured). Shared by the contact form and
 * the booking pop-up.
 */
export function ContactFields({
  copy,
  messagePlaceholder,
  idPrefix,
  onWhatsapp,
}: {
  copy: FieldsCopy;
  messagePlaceholder?: string;
  idPrefix: string;
  onWhatsapp: (data: ContactData) => void;
}) {
  const [data, setData] = useState<ContactData>({ name: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [sent, setSent] = useState(false);
  const set = (k: keyof ContactData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(data, copy);
    setErrors(found);
    if (Object.keys(found).length) return;
    onWhatsapp(data);
    setSent(true);
  };

  const field = (k: keyof ContactData, label: string, type: string, autoComplete: string) => (
    <div>
      <label htmlFor={`${idPrefix}-${k}`} className="mb-1.5 block font-figtree text-sm font-semibold text-ink">{label}</label>
      <input
        id={`${idPrefix}-${k}`}
        type={type}
        autoComplete={autoComplete}
        value={data[k]}
        onChange={set(k)}
        aria-invalid={!!errors[k]}
        aria-describedby={errors[k] ? `${idPrefix}-${k}-error` : undefined}
        className={input}
      />
      {errors[k] && <p id={`${idPrefix}-${k}-error`} className="mt-1 font-figtree text-[13px] text-[#d64545]">{errors[k]}</p>}
    </div>
  );

  return (
    <form noValidate onSubmit={submit} className="space-y-4">
      {field("name", copy.name, "text", "name")}
      <div className="grid gap-4 min-[560px]:grid-cols-2">
        {field("phone", copy.phone, "tel", "tel")}
        {field("email", copy.email, "email", "email")}
      </div>
      <div>
        <label htmlFor={`${idPrefix}-message`} className="mb-1.5 block font-figtree text-sm font-semibold text-ink">{copy.message}</label>
        <textarea
          id={`${idPrefix}-message`}
          rows={4}
          value={data.message}
          onChange={set("message")}
          placeholder={messagePlaceholder ?? copy.messagePlaceholder}
          aria-invalid={!!errors.message}
          aria-describedby={errors.message ? `${idPrefix}-message-error` : undefined}
          className={cn(input, "h-auto py-3")}
        />
        {errors.message && <p id={`${idPrefix}-message-error`} className="mt-1 font-figtree text-[13px] text-[#d64545]">{errors.message}</p>}
      </div>
      <div className="flex flex-col gap-3 min-[480px]:flex-row">
        <button type="submit" className={cn(btn.primary, "w-full min-[480px]:w-auto")}>
          <WhatsAppIcon className="size-5" />
          {copy.sendWhatsapp}
        </button>
        {CONTACT_EMAIL_ENDPOINT && (
          <button type="button" className={cn(btn.secondary, "w-full min-[480px]:w-auto")}>
            <Mail className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
            {copy.sendEmail}
          </button>
        )}
      </div>
      {sent && <p role="status" className="rounded-[14px] bg-brand-soft px-4 py-3 font-figtree text-sm text-brand-dark">{copy.sent}</p>}
    </form>
  );
}

/** Opens WhatsApp with the text (from a click, so pop-up blockers allow it). */
export function openWhatsapp(href: string) {
  window.open(href, "_blank", "noopener,noreferrer");
}
