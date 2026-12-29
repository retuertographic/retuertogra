"use client";

import { type ReactNode, useSyncExternalStore } from "react";
import type { Locale } from "@/i18n/config";
import { btn, Container } from "./ui";

/**
 * Sites where the tools may run. When one is installed for a client, add its domain here.
 * This stops straight copies of the page and other sites showing it in a frame; it is a
 * deterrent, not a lock: code that runs in a browser can always be edited.
 */
const HOSTS = ["retuertographicdesign.com", "www.retuertographicdesign.com", "retuertographic.github.io", "localhost", "127.0.0.1"];
const HOME = "https://retuertographicdesign.com/";

const copy: Record<Locale, { text: string; link: string }> = {
  es: { text: "Esta herramienta es de Retuerto Graphic Design y solo funciona en su web.", link: "Abrir la herramienta original" },
  en: { text: "This tool belongs to Retuerto Graphic Design and only works on its website.", link: "Open the original tool" },
  de: { text: "Dieses Werkzeug gehört Retuerto Graphic Design und funktioniert nur auf deren Website.", link: "Originalwerkzeug öffnen" },
};

const allowed = () => window.self === window.top && HOSTS.includes(window.location.hostname);
const never = () => () => {};

export function ToolGuard({ locale, children }: { locale: Locale; children: ReactNode }) {
  const ok = useSyncExternalStore(never, allowed, () => true);
  if (ok) return children;
  return (
    <Container className="rounded-[20px] border border-line bg-white py-10 text-center">
      <p className="font-figtree text-[17px] text-ink">{copy[locale].text}</p>
      <a href={HOME} target="_top" rel="noopener" className={`${btn.primary} mt-5`}>
        {copy[locale].link}
      </a>
    </Container>
  );
}
