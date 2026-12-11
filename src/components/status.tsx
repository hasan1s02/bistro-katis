"use client";

import { useOpenStatus, type OpenStatus } from "@/lib/hours";
import type { Dict } from "@/lib/i18n";
import { useLang } from "@/lib/i18n";

export function statusText(s: OpenStatus, t: Dict): string {
  switch (s.state) {
    case "open":
      return `${t.openNow} · ${t.until} ${s.until}`;
    case "later":
      return `${t.closedNow} · ${t.opensAt} ${s.opens}`;
    case "tomorrow":
      return `${t.closedNow} · ${t.opensTomorrow} ${s.opens}`;
    case "closed":
      return t.closedToday;
  }
}

/** Pill with a green or red dot. variant decides the background. */
export function StatusPill({ variant = "white" }: { variant?: "white" | "green" | "plain" }) {
  const { t } = useLang();
  const status = useOpenStatus();
  const open = status?.state === "open";

  const bg =
    variant === "white"
      ? "bg-white text-ink px-3 py-2 rounded-full"
      : variant === "green"
        ? `${open ? "bg-open-tint text-open-ink" : "bg-tint text-brand-dark"} px-3 py-2 rounded-full`
        : "text-ink";

  return (
    <span className={`inline-flex min-h-[18px] items-center gap-2 text-[13px] font-bold ${bg}`} aria-live="polite">
      <span aria-hidden className={`size-2 rounded-full ${status ? (open ? "bg-open" : "bg-brand") : "bg-muted/40"}`} />
      {status ? statusText(status, t) : " "}
    </span>
  );
}
