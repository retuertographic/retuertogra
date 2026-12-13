import type { OptionalCategory } from "./copy";

// Consent storage, compatible with the old site's Complianz cookies:
// cmplz_<category>=allow|deny and cmplz_banner-status=dismissed, 365 days, path "/".
// Scripts that need consent read hasConsent("statistics") and listen to the
// "cmplz_status_change" event, as with Complianz.

const PREFIX = "cmplz_";
const EXPIRY_DAYS = 365;
const OPEN_EVENT = "cmplz_open_banner";
const CHANGE_EVENT = "cmplz_status_change";

export type Choices = Record<OptionalCategory, boolean>;

function readCookie(name: string): string | undefined {
  if (typeof document === "undefined") return undefined;
  return document.cookie
    .split("; ")
    .find((c) => c.startsWith(`${PREFIX}${name}=`))
    ?.split("=")[1];
}

function writeCookie(name: string, value: string) {
  const expires = new Date(Date.now() + EXPIRY_DAYS * 864e5).toUTCString();
  const secure = location.protocol === "https:" ? "; Secure" : "";
  document.cookie = `${PREFIX}${name}=${value}; expires=${expires}; path=/; SameSite=Lax${secure}`;
}

export const hasDecided = () => readCookie("banner-status") === "dismissed";

export const hasConsent = (category: OptionalCategory | "functional") =>
  category === "functional" || readCookie(category) === "allow";

export const storedChoices = (): Choices => ({
  preferences: hasConsent("preferences"),
  statistics: hasConsent("statistics"),
  marketing: hasConsent("marketing"),
});

let forcedOpen = false;
const listeners = new Set<() => void>();
const notify = () => listeners.forEach((l) => l());

export function saveChoices(choices: Choices) {
  writeCookie("functional", "allow");
  for (const [category, allowed] of Object.entries(choices)) writeCookie(category, allowed ? "allow" : "deny");
  writeCookie("banner-status", "dismissed");
  forcedOpen = false;
  window.dispatchEvent(new CustomEvent(CHANGE_EVENT, { detail: { categories: { functional: true, ...choices } } }));
  notify();
}

/** Reopen the notice (footer link / "Manage consent" tab). */
export function openConsent() {
  window.dispatchEvent(new Event(OPEN_EVENT));
}

// useSyncExternalStore plumbing: the snapshot is a string, so it is stable between reads.
export function subscribe(listener: () => void) {
  const onOpen = () => {
    forcedOpen = true;
    notify();
  };
  listeners.add(listener);
  window.addEventListener(OPEN_EVENT, onOpen);
  return () => {
    listeners.delete(listener);
    window.removeEventListener(OPEN_EVENT, onOpen);
  };
}

/** "open" while the visitor has not decided (or reopened it), else "closed". */
export const snapshot = () => (forcedOpen || !hasDecided() ? "open" : "closed");
/** Server render / first paint: nothing, so static pages never flash the notice. */
/**
 * Static HTML always contains the notice so it paints immediately (it is the
 * largest element on first load); CONSENT_HEAD_SCRIPT hides it before paint
 * for visitors who already chose.
 */
export const serverSnapshot = () => "ssr";

/** Inline <head> script: flags returning visitors before the first paint. */
export const CONSENT_HEAD_SCRIPT = `if(document.cookie.indexOf("${PREFIX}banner-status=dismissed")>-1)document.documentElement.setAttribute("data-consent","dismissed")`;
