"use client";

import Image from "next/image";
import { ChevronDown, X } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { ASSET_BASE } from "@/config/site";
import { type ConsentCopy, type OptionalCategory, consentCategories } from "@/consent/copy";
import { type Choices, openConsent, saveChoices, serverSnapshot, snapshot, storedChoices, subscribe } from "@/consent/store";
import { cn } from "@/lib/utils";

// Cookie notice cloned from the old site's Complianz banner (banner-1-optin):
// bottom-right card, 526px wide, Accept / Deny / View preferences, four
// categories, links to the cookie policy, privacy policy and legal notice.
// Colours and sizes are the banner's own settings.

const btnBase = "h-[45px] w-full rounded-[6px] border px-2 leading-tight font-figtree text-[15px] font-medium transition-opacity hover:opacity-90";
const btn = {
  accept: cn(btnBase, "border-[#4a7322] bg-[#4a7322] text-white hover:bg-[#3f651d]"),
  deny: cn(btnBase, "border-[#f2f2f2] bg-[#f9f9f9] text-[#222222]"),
  settings: cn(btnBase, "border-[#f2f2f2] bg-[#f9f9f9] text-[#333333]"),
};

function Toggle({ checked, onChange, label }: { checked: boolean; onChange: (v: boolean) => void; label: string }) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={checked}
      aria-label={label}
      onClick={(e) => {
        e.preventDefault(); // inside <summary>: don't fold the category
        onChange(!checked);
      }}
      className={cn("relative h-[20px] w-[40px] shrink-0 rounded-full transition-colors", checked ? "bg-[#4a7322]" : "bg-[#F56E28]")}
    >
      <span className={cn("absolute top-[3px] size-[14px] rounded-full bg-white transition-[left]", checked ? "left-[23px]" : "left-[3px]")} />
    </button>
  );
}

function Banner({ copy, ssr = false }: { copy: ConsentCopy; ssr?: boolean }) {
  const [expanded, setExpanded] = useState(false);
  const [choices, setChoices] = useState<Choices>(storedChoices);
  const all = (value: boolean): Choices => ({ preferences: value, statistics: value, marketing: value });

  return (
    <div
      role="dialog"
      aria-modal="true"
      data-consent-banner={ssr ? "ssr" : "live"}
      aria-labelledby="consent-title"
      aria-describedby="consent-message"
      className="fixed inset-x-[10px] bottom-[10px] z-[1000001] grid max-h-[calc(100vh-20px)] overflow-y-auto rounded-[12px] border border-[#f2f2f2] bg-white p-5 font-figtree text-[#222222] shadow-[0_0_10px_rgba(0,0,0,0.1)] min-[640px]:inset-x-auto min-[640px]:right-[10px] min-[640px]:w-[526px]"
    >
      <div className="grid grid-cols-[100px_1fr_100px] items-center">
        <Image src={`${ASSET_BASE}/logo.png`} alt="Retuerto Graphic Design" width={310} height={98} className="h-auto max-h-[40px] w-auto max-w-[100px]" />
        <p id="consent-title" className="hidden justify-self-center text-center text-[15px] font-semibold min-[426px]:block">{copy.title}</p>
        <button type="button" onClick={() => saveChoices(all(false))} aria-label={copy.close} className="col-start-3 justify-self-end p-1 text-[#222222] hover:opacity-70">
          <X className="size-[18px]" aria-hidden="true" />
        </button>
      </div>
      <div className="-mx-5 my-4 border-t border-[#f2f2f2]" />

      <p id="consent-message" className="text-[12px] leading-[1.5]">{copy.message}</p>

      {expanded && (
        <div className="mt-4 space-y-2.5">
          {consentCategories.map((category) => {
            const { title, description } = copy.categories[category];
            return (
              <details key={category} className="group rounded-[6px] bg-[#f9f9f9]">
                <summary className="flex cursor-pointer list-none items-center gap-3 px-3 py-2.5 [&::-webkit-details-marker]:hidden">
                  <span className="flex-1 text-[14px] font-semibold">{title}</span>
                  {category === "functional" ? (
                    <span className="text-[12px] font-semibold text-[green]">{copy.alwaysActive}</span>
                  ) : (
                    <Toggle
                      label={title}
                      checked={choices[category as OptionalCategory]}
                      onChange={(v) => setChoices((c) => ({ ...c, [category]: v }))}
                    />
                  )}
                  <ChevronDown className="size-4 shrink-0 transition-transform group-open:rotate-180" aria-hidden="true" />
                </summary>
                <p className="px-3 pb-3 text-[12px] leading-[1.5]">{description}</p>
              </details>
            );
          })}
        </div>
      )}

      <div className="mt-4 grid gap-2.5 min-[426px]:grid-cols-3">
        <button type="button" onClick={() => saveChoices(all(true))} className={btn.accept}>{copy.accept}</button>
        <button type="button" onClick={() => saveChoices(all(false))} className={btn.deny}>{copy.deny}</button>
        {expanded ? (
          <button type="button" onClick={() => saveChoices(choices)} className={btn.settings}>{copy.savePreferences}</button>
        ) : (
          <button type="button" onClick={() => setExpanded(true)} className={btn.settings}>{copy.viewPreferences}</button>
        )}
      </div>

      <nav className="mt-3 flex flex-wrap justify-center gap-x-4 gap-y-1 text-[12px]" aria-label={copy.title}>
        {copy.links.map((l) => (
          <a key={l.href} href={l.href} className="text-[#4a7322] underline-offset-2 hover:underline">{l.label}</a>
        ))}
      </nav>
    </div>
  );
}

/** Cookie notice + "Manage consent" tab (desktop) to change the choice later. */
export function CookieConsent({ copy }: { copy: ConsentCopy }) {
  const state = useSyncExternalStore(subscribe, snapshot, serverSnapshot);
  if (state === "open" || state === "ssr") return <Banner copy={copy} ssr={state === "ssr"} />;
  if (state !== "closed") return null;
  return (
    <button
      type="button"
      onClick={openConsent}
      className="fixed bottom-0 left-10 z-[9998] hidden translate-y-[12px] rounded-t-[12px] border border-b-0 border-[#f2f2f2] bg-white px-[15px] pb-[22px] pt-[10px] font-figtree text-[12px] text-[#222222] shadow-[0_0_10px_rgba(0,0,0,0.1)] transition-transform hover:translate-y-0 min-[1025px]:block"
    >
      {copy.manage}
    </button>
  );
}

/** Footer link that reopens the notice (works on every screen size). */
export function ManageConsentLink({ label, className }: { label: string; className?: string }) {
  return (
    <button type="button" onClick={openConsent} className={className}>
      {label}
    </button>
  );
}
