"use client";

import { Check, Link2, Mail, Share2 } from "lucide-react";
import { useState, useSyncExternalStore } from "react";
import type { ShareBlockCopy } from "@/contact/copy";
import { FacebookIcon, LinkedInIcon, XTwitterIcon } from "@/components/layout/icons";
import { WhatsAppIcon } from "@/components/shop/ui";

const circle =
  "flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink transition-colors hover:border-brand hover:text-brand-dark";

const noop = () => () => {};

/** Share the current page: WhatsApp, Facebook, LinkedIn, X, email, copy link (+ native share on phones). */
export function ShareButtons({ url, title, copy }: { url: string; title: string; copy: ShareBlockCopy }) {
  const [copied, setCopied] = useState(false);
  const canNativeShare = useSyncExternalStore(noop, () => typeof navigator.share === "function", () => false);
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
    <div>
      <p className="font-figtree text-xs font-bold uppercase tracking-[0.12em] text-muted">{copy.share}</p>
      <ul className="mt-3 flex flex-wrap gap-2">
        {links.map((l) => (
          <li key={l.label}>
            <a href={l.href} target={l.label === "Email" ? undefined : "_blank"} rel="noopener noreferrer" aria-label={`${copy.share}: ${l.label}`} title={l.label} className={circle}>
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
              setTimeout(() => setCopied(false), 2000);
            })}
            className={circle}
          >
            {copied ? <Check className="size-[18px] text-brand-dark" aria-hidden="true" /> : <Link2 className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />}
          </button>
        </li>
        {canNativeShare && (
          <li>
            <button type="button" aria-label={copy.more} title={copy.more} onClick={() => navigator.share({ title, url }).catch(() => {})} className={circle}>
              <Share2 className="size-[18px]" strokeWidth={1.8} aria-hidden="true" />
            </button>
          </li>
        )}
      </ul>
      <p role="status" className="mt-2 h-5 font-figtree text-sm text-brand-dark">{copied ? copy.copied : ""}</p>
    </div>
  );
}
