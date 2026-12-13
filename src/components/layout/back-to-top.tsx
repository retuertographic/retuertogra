"use client";

import { ArrowUp } from "lucide-react";
import { useSyncExternalStore } from "react";
import { cn } from "@/lib/utils";

const subscribe = (cb: () => void) => {
  window.addEventListener("scroll", cb, { passive: true });
  return () => window.removeEventListener("scroll", cb);
};

/**
 * "Back to top" button, shown after scrolling. Stacked on the right above the
 * CRM chat bubble (70px tall at 20px from the bottom on desktop, 88px on
 * mobile, where it clears the fixed quote/WhatsApp bar), so none overlap.
 */
export function BackToTop({ label }: { label: string }) {
  const visible = useSyncExternalStore(subscribe, () => window.scrollY > 600, () => false);
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      tabIndex={visible ? 0 : -1}
      onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" })}
      className={cn(
        "fixed right-[33px] z-[45] flex size-11 items-center justify-center rounded-full border border-line bg-white text-ink shadow-[0_6px_20px_-8px_rgba(35,35,35,0.35)] transition-[opacity,transform] duration-200 hover:border-brand hover:text-brand-dark",
        "bottom-[calc(172px+env(safe-area-inset-bottom))] min-[1025px]:bottom-[106px]",
        visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
      )}
    >
      <ArrowUp className="size-5" strokeWidth={1.8} aria-hidden="true" />
    </button>
  );
}
