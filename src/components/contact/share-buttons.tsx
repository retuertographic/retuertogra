"use client";

import { Check, Link2, Mail, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import { trackEvent } from "@/analytics/gtm";
import type { ShareBlockCopy } from "@/contact/copy";
import { FacebookIcon, LinkedInIcon, XTwitterIcon } from "@/components/layout/icons";
import { WhatsAppIcon } from "@/components/shop/ui";
import { cn } from "@/lib/utils";

const circle =
  "flex items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand-dark";

const noop = () => () => {};

/**
 * Share the current page: WhatsApp, Facebook, LinkedIn, X, email, copy link
 * (+ native share on phones). `compact` puts the label beside smaller
 * buttons, for page heads and the closing strip (which has its own title). Clicks send a "share" event.
 */
export function ShareButtons({ url, title, copy, compact = false, hideLabel = false }: { url: string; title: string; copy: ShareBlockCopy; compact?: boolean; hideLabel?: boolean }) {
  const [copied, setCopied] = useState(false);
  const canNativeShare = useSyncExternalStore(noop, () => typeof navigator.share === "function", () => false);
  const button = cn(circle, compact ? "size-10" : "size-11");
  const track = (method: string) => trackEvent("share", { method, item_id: new URL(url).pathname });
  const u = encodeURIComponent(url);
  const t = encodeURIComponent(title);
  const links = [
    { label: "WhatsApp", href: `https://wa.me/?text=${t}%20${u}`, icon: <WhatsAppIcon className="size-5 text-wa" /> },
    { label: "Facebook", href: `https://www.facebook.com/sharer/sharer.php?u=${u}`, icon: <FacebookIcon className="size-4" /> },
    { label: "LinkedIn", href: `https://www.linkedin.com/sharing/share-offsite/?url=${u}`, icon: <LinkedInIcon className="size-4" /> },
    { label: "X", href: `https://twitter.com/intent/tweet?text=${t}&url=${u}`, icon: <XTwitterIcon className="size-4" /> },
    { label: "Email", href: `mailto:?subject=${t}&body=${u}`, icon: <Mail className="size-[18px]" strokeWidth={1.8} aria-hidden="true" /> },
  ];
  return (
    <div role="group" aria-label={copy.share} className={compact ? "relative flex flex-wrap items-center gap-x-3 gap-y-2" : undefined}>
      {!hideLabel && <p className={cn("font-figtree text-xs font-bold uppercase tracking-[0.12em] text-muted", compact && "w-full min-[640px]:w-auto")}>{copy.share}</p>}
      <ul className={cn("flex flex-wrap", compact ? "gap-1.5" : "mt-3 gap-2")}>
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target={l.label === "Email" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={`${copy.share}: ${l.label}`} title={l.label} onClick={() => track(l.label)} className={button}>
              {l.icon}
            </a>
          </li>
        ))}
        <li>
          <button
            type="button"
            aria-label={copy.copyLink}
            title={copy.copyLink}
            onClick={() => navigator.clipboard?.writeText(url).then(() => {
              setCopied(true);
              track("copy_link");
              setTimeout(() => setCopied(false), 2000);
            })}
            className={button}
          >
            {copied ? <Check className="size-[18px] text-brand-dark" aria-hidden="true" /> : <Link2 className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />}
          </button>
        </li>
        {canNativeShare && (
          <li>
            <button type="button" aria-label={copy.more} title={copy.more} onClick={() => navigator.share({ title, url }).then(() => track("native")).catch(() => {})} className={button}>
              <Share2 className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </li>
        )}
      </ul>
      <p role="status" className={compact ? "sr-only" : "mt-2 h-5 font-figtree text-sm text-brand-dark"}>{copied ? copy.copied : ""}</p>
    </div>
  );
}
