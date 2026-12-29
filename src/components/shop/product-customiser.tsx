"use client";

import * as React from "react";
import * as jsxRuntime from "react/jsx-runtime";
import { ASSET_BASE } from "@/config/site";
import type { Locale } from "@/i18n/config";

const { useEffect, useState } = React;

// The tool arrives compiled: its source is kept outside this public repository.
const ASSETS = ASSET_BASE.replace(/images$/, "mockups");
const CUSTOMISER_FILE = "customiser.911c4da7cf.js";

type CustomiserProps = { locale: Locale; assets: string };
type CustomiserModule = { Customiser: React.ComponentType<CustomiserProps> };

declare global {
  interface Window {
    rgdCustomiser?: (require: (id: string) => unknown) => CustomiserModule;
  }
}

let pending: Promise<CustomiserModule> | null = null;

/** Loads the script once and gives it the React of this page. */
function loadCustomiser() {
  pending ??= new Promise<CustomiserModule>((resolve, reject) => {
    const script = document.createElement("script");
    script.src = `${ASSETS}/${CUSTOMISER_FILE}`;
    script.onload = () => {
      if (window.rgdCustomiser) resolve(window.rgdCustomiser((id) => (id === "react" ? React : jsxRuntime)));
      else reject(new Error("The customiser did not load"));
    };
    script.onerror = () => {
      script.remove();
      pending = null;
      reject(new Error("The customiser did not load"));
    };
    document.head.append(script);
  });
  return pending;
}

const messages: Record<Locale, { loading: string; error: string }> = {
  es: { loading: "Cargando…", error: "No se ha podido cargar el personalizador. Recarga la página para intentarlo de nuevo." },
  en: { loading: "Loading…", error: "The customiser could not be loaded. Reload the page to try again." },
  de: { loading: "Wird geladen…", error: "Der Konfigurator konnte nicht geladen werden. Laden Sie die Seite neu, um es noch einmal zu versuchen." },
};

export function ProductCustomiser({ locale }: { locale: Locale }) {
  const [tool, setTool] = useState<CustomiserModule | null>(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let current = true;
    loadCustomiser().then(
      (loaded) => current && setTool(loaded),
      () => current && setFailed(true),
    );
    return () => {
      current = false;
    };
  }, []);

  if (tool) return <tool.Customiser locale={locale} assets={ASSETS} />;
  return (
    <p
      role={failed ? "alert" : "status"}
      className="flex min-h-[720px] items-center justify-center rounded-[20px] border border-line bg-white px-6 text-center font-figtree text-[15px] text-muted"
    >
      {messages[locale][failed ? "error" : "loading"]}
    </p>
  );
}
