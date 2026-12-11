"use client";

import { useEffect, useState } from "react";
import { openingHours } from "@/data/site";

/** Current weekday (0 = Monday) and minutes since midnight in Berlin time. */
function berlinNow(date: Date): { day: number; minutes: number } {
  const parts = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Europe/Berlin",
    weekday: "short",
    hour: "2-digit",
    minute: "2-digit",
    hourCycle: "h23",
  }).formatToParts(date);
  const get = (type: string) => parts.find((p) => p.type === type)?.value ?? "";
  const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
  return {
    day: Math.max(0, days.indexOf(get("weekday"))),
    minutes: Number(get("hour")) * 60 + Number(get("minute")),
  };
}

const toMinutes = (hhmm: string) => {
  const [h, m] = hhmm.split(":").map(Number);
  return h * 60 + m;
};

export type OpenStatus =
  | { state: "open"; until: string; day: number }
  | { state: "later"; opens: string; day: number }
  | { state: "tomorrow"; opens: string; day: number }
  | { state: "closed"; day: number };

export function computeStatus(date: Date): OpenStatus {
  const { day, minutes } = berlinNow(date);
  const today = openingHours[day];
  if (today) {
    const open = toMinutes(today.open);
    const close = toMinutes(today.close);
    if (minutes >= open && minutes < close) return { state: "open", until: today.close, day };
    if (minutes < open) return { state: "later", opens: today.open, day };
  }
  const tomorrow = openingHours[(day + 1) % 7];
  if (tomorrow) return { state: "tomorrow", opens: tomorrow.open, day };
  return { state: "closed", day };
}

/** Null until mounted, so the static HTML never shows a stale status. */
export function useOpenStatus(): OpenStatus | null {
  const [status, setStatus] = useState<OpenStatus | null>(null);
  useEffect(() => {
    const update = () => setStatus(computeStatus(new Date()));
    update();
    const id = window.setInterval(update, 60_000);
    return () => window.clearInterval(id);
  }, []);
  return status;
}
