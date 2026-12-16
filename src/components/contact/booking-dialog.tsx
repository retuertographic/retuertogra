"use client";

import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import type { Locale } from "@/i18n/config";
import { BOOKING_DAYS_AHEAD, SLOT_HOURS, composeMessage, contactCopy } from "@/contact/copy";
import { cn } from "@/lib/utils";
import { whatsappHref } from "@/components/shop/links";
import { ContactFields, openWhatsapp } from "./contact-fields";

// "Book a meeting" pop-up. Every link with data-booking opens it instead of
// navigating (without JavaScript the link still goes to the contact page):
// 1 date (weekdays, next 60 days) → 2 one-hour slot from 9:00 to 17:00 →
// 3 name, phone, email and reason → WhatsApp message "Appointment request".

const startOfDay = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const sameDay = (a: Date, b: Date) => a.getTime() === startOfDay(b).getTime();
const pad = (n: number) => String(n).padStart(2, "0");
const slotLabel = (h: number) => `${pad(h)}:00 – ${pad(h + 1)}:00`;

/** Slots still bookable on a day (today: only hours that have not started). */
function slotsFor(day: Date, now: Date) {
  return sameDay(day, now) ? SLOT_HOURS.filter((h) => h > now.getHours()) : SLOT_HOURS;
}

function isBookable(day: Date, now: Date) {
  const today = startOfDay(now);
  const last = new Date(today);
  last.setDate(today.getDate() + BOOKING_DAYS_AHEAD);
  const weekday = day.getDay();
  return weekday !== 0 && weekday !== 6 && day >= today && day <= last && slotsFor(day, now).length > 0;
}

export function BookingDialog({ locale }: { locale: Locale }) {
  const c = contactCopy(locale);
  const t = c.booking;
  const [open, setOpen] = useState(false);
  const [now, setNow] = useState(() => new Date());
  const [month, setMonth] = useState(() => startOfDay(new Date(new Date().setDate(1))));
  const [day, setDay] = useState<Date | null>(null);
  const [hour, setHour] = useState<number | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const step = !day ? 0 : hour === null ? 1 : 2;

  // Open from any link marked data-booking.
  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const link = e.target instanceof Element ? e.target.closest("a[data-booking]") : null;
      if (!link || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey) return;
      e.preventDefault();
      const current = new Date();
      setNow(current);
      setMonth(startOfDay(new Date(current.getFullYear(), current.getMonth(), 1)));
      setDay(null);
      setHour(null);
      setOpen(true);
    };
    document.addEventListener("click", onClick);
    return () => document.removeEventListener("click", onClick);
  }, []);

  // Escape closes; page scroll is locked while the pop-up is open.
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    panel.current?.focus();
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  const fmtDay = new Intl.DateTimeFormat(locale, { weekday: "long", day: "numeric", month: "long" });
  const fmtMonth = new Intl.DateTimeFormat(locale, { month: "long", year: "numeric" });
  const weekdays = Array.from({ length: 7 }, (_, i) =>
    new Intl.DateTimeFormat(locale, { weekday: "short" }).format(new Date(2024, 0, 1 + i)),
  ); // 1 Jan 2024 was a Monday
  const firstWeekday = (month.getDay() + 6) % 7; // Monday = 0
  const daysInMonth = new Date(month.getFullYear(), month.getMonth() + 1, 0).getDate();
  const cells = [...Array(firstWeekday).fill(null), ...Array.from({ length: daysInMonth }, (_, i) => new Date(month.getFullYear(), month.getMonth(), i + 1))];
  const thisMonth = new Date(now.getFullYear(), now.getMonth(), 1);
  const lastMonth = new Date(now.getFullYear(), now.getMonth(), now.getDate() + BOOKING_DAYS_AHEAD);
  const canPrev = month > thisMonth;
  const canNext = new Date(month.getFullYear(), month.getMonth() + 1, 1) <= lastMonth;
  const shiftMonth = (n: number) => setMonth(new Date(month.getFullYear(), month.getMonth() + n, 1));

  return (
    <div className="fixed inset-0 z-[1000002] flex items-end justify-center min-[640px]:items-center min-[640px]:p-6">
      <button type="button" aria-label={t.close} onClick={() => setOpen(false)} className="absolute inset-0 bg-ink/50" />
      <div
        ref={panel}
        tabIndex={-1}
        role="dialog"
        aria-modal="true"
        aria-labelledby="booking-title"
        className="shop-ui relative flex max-h-[92dvh] w-full flex-col overflow-hidden rounded-t-[24px] bg-white shadow-2xl outline-none min-[640px]:max-w-[560px] min-[640px]:rounded-[24px]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-line px-5 pb-4 pt-5 min-[640px]:px-7">
          <div>
            <h2 id="booking-title" className="font-poppins text-[22px] font-bold text-ink">{t.title}</h2>
            <p className="mt-1 font-figtree text-sm leading-[1.5] text-muted">{t.intro}</p>
          </div>
          <button type="button" onClick={() => setOpen(false)} aria-label={t.close} className="flex size-10 shrink-0 items-center justify-center rounded-full border border-line text-ink hover:border-ink">
            <X className="size-[18px]" aria-hidden="true" />
          </button>
        </div>

        <ol className="flex gap-2 px-5 pt-4 min-[640px]:px-7" aria-label={t.title}>
          {t.steps.map((label, i) => (
            <li
              key={label}
              aria-current={i === step ? "step" : undefined}
              className={cn(
                "flex flex-1 items-center gap-2 rounded-full px-3 py-1.5 font-figtree text-[13px] font-semibold",
                i === step ? "bg-ink text-white" : i < step ? "bg-brand-soft text-brand-dark" : "bg-surface text-muted",
              )}
            >
              <span>{i + 1}</span>
              <span className="truncate">{label}</span>
            </li>
          ))}
        </ol>

        <div className="overflow-y-auto px-5 pb-6 pt-4 min-[640px]:px-7">
          {/* Chosen date / time, with a way back */}
          {day && (
            <div className="mb-4 flex flex-wrap gap-2">
              <button type="button" onClick={() => { setDay(null); setHour(null); }} className="rounded-full border border-line px-3 py-1.5 font-figtree text-sm text-ink hover:border-ink">
                <span className="first-letter:uppercase">{fmtDay.format(day)}</span> · <span className="text-brand-dark">{t.change}</span>
              </button>
              {hour !== null && (
                <button type="button" onClick={() => setHour(null)} className="rounded-full border border-line px-3 py-1.5 font-figtree text-sm text-ink hover:border-ink">
                  {slotLabel(hour)} · <span className="text-brand-dark">{t.change}</span>
                </button>
              )}
            </div>
          )}

          {step === 0 && (
            <div>
              <p className="font-figtree text-[15px] font-semibold text-ink">{t.pickDate}</p>
              <div className="mt-3 flex items-center justify-between">
                <button type="button" disabled={!canPrev} onClick={() => shiftMonth(-1)} aria-label={t.prevMonth} className="flex size-9 items-center justify-center rounded-full border border-line text-ink disabled:opacity-30">
                  <ChevronLeft className="size-4" aria-hidden="true" />
                </button>
                <p className="font-poppins text-base font-semibold text-ink first-letter:uppercase" aria-live="polite">{fmtMonth.format(month)}</p>
                <button type="button" disabled={!canNext} onClick={() => shiftMonth(1)} aria-label={t.nextMonth} className="flex size-9 items-center justify-center rounded-full border border-line text-ink disabled:opacity-30">
                  <ChevronRight className="size-4" aria-hidden="true" />
                </button>
              </div>
              <div className="mt-3 grid grid-cols-7 gap-1 text-center">
                {weekdays.map((w) => (
                  <span key={w} className="pb-1 font-figtree text-xs font-semibold uppercase text-muted">{w.replace(".", "")}</span>
                ))}
                {cells.map((d, i) =>
                  d ? (
                    <button
                      key={i}
                      type="button"
                      disabled={!isBookable(d, now)}
                      onClick={() => setDay(d)}
                      aria-label={fmtDay.format(d)}
                      className={cn(
                        "aspect-square rounded-full font-figtree text-[15px] transition-colors",
                        isBookable(d, now) ? "font-semibold text-ink hover:bg-brand-soft hover:text-brand-dark" : "text-line",
                        sameDay(d, now) && "ring-1 ring-brand",
                      )}
                    >
                      {d.getDate()}
                    </button>
                  ) : (
                    <span key={i} />
                  ),
                )}
              </div>
              <p className="mt-3 font-figtree text-[13px] text-muted">{t.hours}</p>
            </div>
          )}

          {step === 1 && day && (
            <div>
              <p className="font-figtree text-[15px] font-semibold text-ink">{t.pickTime}</p>
              {slotsFor(day, now).length ? (
                <div className="mt-3 grid grid-cols-2 gap-2 min-[480px]:grid-cols-4">
                  {slotsFor(day, now).map((h) => (
                    <button
                      key={h}
                      type="button"
                      onClick={() => setHour(h)}
                      className="h-11 rounded-full border border-line font-figtree text-sm font-semibold text-ink transition-colors hover:border-brand hover:bg-brand-soft hover:text-brand-dark"
                    >
                      {slotLabel(h)}
                    </button>
                  ))}
                </div>
              ) : (
                <p className="mt-3 font-figtree text-sm text-muted">{t.noSlots}</p>
              )}
              <p className="mt-3 font-figtree text-[13px] text-muted">{t.hours}</p>
            </div>
          )}

          {step === 2 && day && hour !== null && (
            <ContactFields
              locale={locale}
              copy={c.fields}
              idPrefix="booking"
              messagePlaceholder={t.messagePlaceholder}
              onWhatsapp={(d) =>
                openWhatsapp(
                  whatsappHref(
                    composeMessage(t.waTitle, [
                      [t.waDate, fmtDay.format(day)],
                      [t.waTime, slotLabel(hour)],
                      [c.fields.name, d.name],
                      [c.fields.phone, d.phone],
                      [c.fields.email, d.email],
                      [c.fields.message, d.message],
                    ]),
                  ),
                  { locale, form: "booking" },
                )
              }
            />
          )}
        </div>
      </div>
    </div>
  );
}
