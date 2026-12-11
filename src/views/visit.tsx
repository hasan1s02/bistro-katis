"use client";

import { openingHours, site } from "@/data/site";
import { useOpenStatus } from "@/lib/hours";
import { useLang } from "@/lib/i18n";
import { IconBag, IconChat, IconPhone, IconPin, IconSun } from "@/components/icons";
import { Photo } from "@/components/photo";
import { photoFor } from "@/data/photos";
import { StatusPill } from "@/components/status";
import { MapPlaceholder } from "./home";

const h2 = "text-[22px] font-extrabold leading-tight tracking-[-0.02em]";

export function VisitView() {
  const { t } = useLang();
  const status = useOpenStatus();

  return (
    <>
      <section className="px-4 pt-6">
        <h1 className="text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em]">{t.visitTitle}</h1>
        <div className="mt-3">
          <StatusPill variant="green" />
        </div>
      </section>

      <section className="px-4 pt-5">
        <div className="overflow-hidden rounded-3xl bg-surface">
          <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="block">
            <MapPlaceholder ratio="aspect-[4/3]" />
          </a>
          <div className="px-4 pb-4 pt-[18px]">
            <div className="text-lg font-extrabold">{site.street}</div>
            <div className="mt-0.5 text-[15px] text-muted">
              {site.zip} {site.city}-{site.district} · {t.nearTransit} {site.transit}
            </div>
            <a
              href={site.mapsHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press mt-3.5 flex h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-brand text-base font-extrabold text-white no-underline shadow-[0_8px_20px_rgba(179,38,30,0.22)] hover:bg-brand-dark"
            >
              <IconPin strokeWidth={2} />
              {t.planRoute}
            </a>
          </div>
        </div>
      </section>

      <section className="px-4 pt-9">
        <h2 className={h2}>{t.hoursTitle}</h2>
        <table className="mt-3.5 w-full border-separate border-spacing-0 overflow-hidden rounded-2xl bg-surface">
          <thead>
            <tr>
              <th scope="col" className="w-1/2 px-3.5 pb-1.5 pt-3 text-left text-xs font-bold text-muted">
                {t.day}
              </th>
              <th scope="col" className="w-1/2 px-3.5 pb-1.5 pt-3 text-right text-xs font-bold text-muted">
                {t.time}
              </th>
            </tr>
          </thead>
          <tbody>
            {openingHours.map((h, i) => {
              const isToday = status?.day === i;
              const cell = `px-3.5 py-3 text-[15px] ${isToday ? "bg-tint font-extrabold text-ink" : ""}`;
              return (
                <tr key={i} aria-current={isToday ? "date" : undefined}>
                  <th scope="row" className={`${cell} text-left ${isToday ? "" : "font-semibold text-ink"}`}>
                    {t.weekdays[i]}
                    {isToday && (
                      <span className="ml-1.5 rounded-full bg-brand px-2 py-0.5 text-[11px] font-bold text-white">{t.today}</span>
                    )}
                  </th>
                  <td className={`${cell} text-right tabular-nums ${isToday ? "" : "font-medium text-body"}`}>
                    {h ? `${h.open} – ${h.close}` : t.closed}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
        <p className="mx-1 mt-2.5 text-[13px] text-muted">{t.hoursNote}</p>
      </section>

      <section id="reservieren" className="scroll-mt-20 px-4 pt-9">
        <h2 className={h2}>{t.reserveTitle}</h2>
        <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">{t.reserveText}</p>
        <div className="mt-3.5 flex flex-col gap-2.5">
          <a
            href={site.whatsappHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-ink text-base font-extrabold text-white no-underline"
          >
            <IconChat />
            {t.reserveWhatsapp}
          </a>
          <a
            href={site.phoneHref}
            className="press flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-surface text-base font-bold text-ink no-underline"
          >
            <IconPhone strokeWidth={2} className="text-brand" />
            {site.phoneDisplay}
          </a>
        </div>
      </section>

      <section className="px-4 pt-9">
        <div className="rounded-3xl bg-surface px-3 pb-[18px] pt-3">
          <Photo kind="terrace" tone="green" src={photoFor("terrace-2") ?? photoFor("terrace")} label={t.photoLabels.terrace} glyph={56} className="aspect-video w-full rounded-2xl" />
          <div className="flex items-start gap-3 px-2 pt-4">
            <IconSun className="mt-0.5 shrink-0 text-brand" />
            <div>
              <div className="text-[17px] font-extrabold">{t.terraceTitle}</div>
              <p className="mt-1 text-[15px] leading-[1.55] text-body">{t.terraceText}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="px-4 pb-10 pt-4">
        <div className="rounded-3xl bg-tint p-5">
          <div className="text-[17px] font-extrabold">{t.homeTitle}</div>
          <p className="mb-3.5 mt-1 text-[15px] leading-[1.55] text-body">{t.homeText}</p>
          <a
            href={site.woltHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press flex h-[52px] items-center justify-center gap-2.5 rounded-2xl bg-brand text-base font-extrabold text-white no-underline shadow-[0_8px_20px_rgba(179,38,30,0.22)] hover:bg-brand-dark"
          >
            <IconBag />
            {t.orderWolt}
          </a>
        </div>
      </section>
    </>
  );
}
