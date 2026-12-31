"use client";

import { ChevronDown } from "lucide-react";
import { useEffect, useMemo, useState } from "react";
import type { Locale } from "@/i18n/config";
import { defaultCountry, dialCodes, flag, pinnedCountries } from "@/contact/dial-codes";
import type { ContactData, FieldsCopy } from "@/contact/copy";
import { legalHref } from "@/legal/registry";
import { cn } from "@/lib/utils";
import { btn, WhatsAppIcon } from "@/components/shop/ui";
import { LAST_WHATSAPP_KEY, PENDING_SUBMIT_KEY, thanksHref } from "@/thanks/routes";

const input =
  "h-12 w-full rounded-[14px] border border-line bg-white px-4 font-figtree text-[15px] text-ink outline-none transition-colors placeholder:text-muted focus:border-brand aria-[invalid=true]:border-[#d64545]";

type Errors = Partial<Record<keyof ContactData | "privacy", string>>;

function validate(d: ContactData, accepted: boolean, t: FieldsCopy): Errors {
  const e: Errors = {};
  if (!d.name.trim()) e.name = t.required;
  if (!d.phone.trim()) e.phone = t.required;
  else if (!/^[\d\s().-]+$/.test(d.phone.trim()) || d.phone.replace(/\D/g, "").length < 6 || d.phone.replace(/\D/g, "").length > 14) e.phone = t.invalidPhone;
  if (!d.email.trim()) e.email = t.required;
  else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(d.email.trim())) e.email = t.invalidEmail;
  if (!d.message.trim()) e.message = t.required;
  if (!accepted) e.privacy = t.privacyRequired;
  return e;
}

/**
 * Name, phone (with country code), email, message and the mandatory privacy
 * policy checkbox (never pre-ticked), then "Send via WhatsApp": the only way the
 * site sends requests. Shared by the contact form, the quote
 * pop-up and the booking pop-up.
 */
export function ContactFields({
  locale,
  copy,
  messagePlaceholder,
  idPrefix,
  onWhatsapp,
}: {
  locale: Locale;
  copy: FieldsCopy;
  messagePlaceholder?: string;
  idPrefix: string;
  onWhatsapp: (data: ContactData) => void;
}) {
  const [data, setData] = useState<ContactData>({ name: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState<Errors>({});
  const [accepted, setAccepted] = useState(false);
  const [sent, setSent] = useState(false);
  const [country, setCountry] = useState(defaultCountry[locale]);
  const dial = dialCodes.find((c) => c.iso === country)?.dial ?? "+34";
  const set = (k: keyof ContactData) => (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setData((d) => ({ ...d, [k]: e.target.value }));
    if (errors[k]) setErrors((x) => ({ ...x, [k]: undefined }));
  };
  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    const found = validate(data, accepted, copy);
    setErrors(found);
    if (Object.keys(found).length) return;
    onWhatsapp({ ...data, phone: `${dial} ${data.phone.trim()}` });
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
      <div className="grid gap-4 min-[560px]:grid-cols-[1.25fr_1fr]">
        <div>
          <label htmlFor={`${idPrefix}-phone`} className="mb-1.5 block font-figtree text-sm font-semibold text-ink">{copy.phone}</label>
          <div className="flex gap-2">
            <PrefixSelect locale={locale} id={`${idPrefix}-prefix`} label={copy.prefix} value={country} onChange={setCountry} />
            <input
              id={`${idPrefix}-phone`}
              type="tel"
              inputMode="tel"
              autoComplete="tel-national"
              value={data.phone}
              onChange={set("phone")}
              aria-invalid={!!errors.phone}
              aria-describedby={errors.phone ? `${idPrefix}-phone-error` : undefined}
              className={cn(input, "min-w-0 flex-1")}
            />
          </div>
          {errors.phone && <p id={`${idPrefix}-phone-error`} className="mt-1 font-figtree text-[13px] text-[#d64545]">{errors.phone}</p>}
        </div>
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
      <div>
        <div className="flex items-start gap-3">
          <input
            id={`${idPrefix}-privacy`}
            type="checkbox"
            required
            checked={accepted}
            onChange={(e) => {
              setAccepted(e.target.checked);
              if (errors.privacy) setErrors((x) => ({ ...x, privacy: undefined }));
            }}
            aria-invalid={!!errors.privacy}
            aria-describedby={errors.privacy ? `${idPrefix}-privacy-error` : undefined}
            className="size-5 shrink-0 accent-brand-dark"
          />
          <label htmlFor={`${idPrefix}-privacy`} className="font-figtree text-sm leading-[1.5] text-ink">
            {copy.privacyBefore}
            <a href={legalHref(locale, "privacy")} target="_blank" rel="noopener" className="font-semibold underline underline-offset-2 hover:text-brand-dark">
              {copy.privacyLink}
            </a>
            {copy.privacyAfter}
          </label>
        </div>
        {errors.privacy && <p id={`${idPrefix}-privacy-error`} role="alert" className="mt-1 font-figtree text-[13px] text-[#d64545]">{errors.privacy}</p>}
      </div>
      <button type="submit" className={cn(btn.primary, "w-full min-[480px]:w-auto")}>
        <WhatsAppIcon className="size-5" />
        {copy.sendWhatsapp}
      </button>
      {sent && <p role="status" className="rounded-[14px] bg-brand-soft px-4 py-3 font-figtree text-sm text-brand-dark">{copy.sent}</p>}
    </form>
  );
}

/**
 * Country code picker: a native <select> (keyboard and screen-reader friendly,
 * native list on phones) laid transparently over a compact "flag + code" label.
 * Country names are added after mount, in the visitor's language.
 */
function PrefixSelect({ locale, id, label, value, onChange }: { locale: Locale; id: string; label: string; value: string; onChange: (iso: string) => void }) {
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const options = useMemo(() => {
    const names = mounted ? new Intl.DisplayNames([locale], { type: "region" }) : null;
    const name = (iso: string) => names?.of(iso) ?? iso;
    const pinned = pinnedCountries.map((iso) => dialCodes.find((c) => c.iso === iso)!);
    const rest = dialCodes.filter((c) => !pinnedCountries.includes(c.iso)).sort((a, b) => name(a.iso).localeCompare(name(b.iso), locale));
    return { pinned, rest, name };
  }, [mounted, locale]);
  const current = dialCodes.find((c) => c.iso === value);
  const option = (c: (typeof dialCodes)[number]) => (
    <option key={c.iso} value={c.iso}>
      {`${flag(c.iso)} ${options.name(c.iso)} (${c.dial})`}
    </option>
  );

  return (
    <div className="relative shrink-0">
      <select
        id={id}
        aria-label={label}
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="peer absolute inset-0 z-10 size-full cursor-pointer opacity-0"
      >
        {options.pinned.map(option)}
        <option disabled value="">──────────</option>
        {options.rest.map(option)}
      </select>
      <span aria-hidden="true" className={cn(input, "pointer-events-none relative flex items-center gap-1.5 pr-9 peer-focus-visible:border-brand peer-focus-visible:ring-2 peer-focus-visible:ring-brand/30")}>
        <span className="text-[17px] leading-none">{current && flag(current.iso)}</span>
        <span>{current?.dial}</span>
        <ChevronDown className="absolute right-3 size-4 text-muted" />
      </span>
    </div>
  );
}

/** Opens WhatsApp with the text (from a click, so pop-up blockers allow it). */
export function openWhatsapp(href: string, { locale, form }: { locale: Locale; form: string }) {
  window.open(href, "_blank", "noopener,noreferrer");
  try {
    sessionStorage.setItem(LAST_WHATSAPP_KEY, href);
    sessionStorage.setItem(PENDING_SUBMIT_KEY, form);
  } catch {
    // storage blocked: the thank-you page falls back to a plain chat link
  }
  // Conversion page for GA4 / Google Ads (the message stays out of the URL);
  // it sends the whatsapp_form_submit event once it has loaded.
  // A full page load on purpose: thanksHref already carries basePath and origin.
  // eslint-disable-next-line @next/next/no-location-assign-relative-destination
  window.location.href = `${thanksHref(locale)}?f=${encodeURIComponent(form)}`;
}
