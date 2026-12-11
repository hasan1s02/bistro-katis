"use client";

import Link from "next/link";
import { categories, findDish, popularDishIds } from "@/data/menu";
import { openingHours, site } from "@/data/site";
import { formatPrice, useLang } from "@/lib/i18n";
import { useOpenStatus } from "@/lib/hours";
import { useDishSheet } from "@/components/dish-sheet";
import { IconBag, IconCalendar, IconChevron, IconClock, IconPhone, IconPin, IconStar } from "@/components/icons";
import { Photo, type Tone } from "@/components/photo";
import { photoFor } from "@/data/photos";
import { StatusPill } from "@/components/status";
import { HeroCarousel } from "@/components/hero-carousel";

const h2 = "text-[22px] font-extrabold leading-tight tracking-[-0.02em]";

export function HomeView() {
  const { t, pick, lang } = useLang();
  const { openDish } = useDishSheet();
  const status = useOpenStatus();
  const today = status ? openingHours[status.day] : null;

  const popular = popularDishIds
    .map((id) => findDish(id))
    .filter((x): x is NonNullable<typeof x> => Boolean(x));

  const heroSlides = [
    { src: photoFor("room"), label: t.photoLabels.room },
    { src: photoFor("terrace"), label: t.photoLabels.terrace },
    { src: photoFor("tables"), label: t.photoLabels.tables },
    { src: photoFor("terrace-2"), label: t.photoLabels.flowers },
  ];

  const tiles: { id: string; tone: Tone; photo: string }[] = [
    { id: "doener", tone: "warm", photo: "doener-teller" },
    { id: "nudeln", tone: "sand", photo: "nudeln-gemuese" },
    { id: "pide", tone: "brick", photo: "lahmacun" },
    { id: "vorspeisen", tone: "green", photo: "fruehlingsrollen" },
  ];

  return (
    <>
      {/* Hero: venue photos, swipeable */}
      <section className="px-3 pt-3">
        <div className="relative h-[260px] overflow-hidden rounded-3xl">
          <HeroCarousel slides={heroSlides}>
            <div className="absolute left-3 top-3">
              <StatusPill variant="white" />
            </div>
            <div className="absolute inset-x-0 bottom-0 px-4 pb-4 text-white">
              <h1 className="text-[32px] font-extrabold leading-none tracking-[-0.035em]">{site.name}</h1>
              <p className="mt-1.5 text-[15px] font-medium leading-snug text-[#F2F2F2]">{t.tagline}</p>
              <div className="mt-2.5 flex flex-wrap items-center gap-2 text-[13px] font-semibold">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white/20 px-2.5 py-1">
                  <IconStar size={13} fill="#FFC53D" />
                  {site.rating} · {site.ratingCount} {t.reviews}
                </span>
                <span className="rounded-full bg-white/20 px-2.5 py-1">{site.priceRange}</span>
              </div>
            </div>
          </HeroCarousel>
        </div>
      </section>

      {/* Actions */}
      <section className="px-4 pt-4">
        <a
          href={site.woltHref}
          target="_blank"
          rel="noopener noreferrer"
          className="press flex h-[58px] items-center justify-center gap-2.5 rounded-2xl bg-brand text-base font-extrabold text-white no-underline shadow-[0_8px_20px_rgba(179,38,30,0.22)] hover:bg-brand-dark"
        >
          <IconBag />
          {t.orderWolt}
        </a>
        <div className="mt-2.5 grid grid-cols-3 gap-2.5">
          {[
            { href: site.phoneHref, label: t.call, icon: <IconPhone size={21} className="text-brand" />, external: false },
            { href: site.mapsHref, label: t.route, icon: <IconPin size={21} className="text-brand" />, external: true },
          ].map((a) => (
            <a
              key={a.label}
              href={a.href}
              {...(a.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
              className="press flex h-[76px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-surface text-sm font-bold text-ink no-underline"
            >
              {a.icon}
              {a.label}
            </a>
          ))}
          <Link
            href="/kontakt/#reservieren"
            className="press flex h-[76px] flex-col items-center justify-center gap-1.5 rounded-2xl bg-surface text-sm font-bold text-ink no-underline"
          >
            <IconCalendar size={21} className="text-brand" />
            {t.reserve}
          </Link>
        </div>
        <ul className="no-scrollbar mt-3.5 flex gap-2 overflow-x-auto text-[13px] font-semibold text-body">
          {[t.chipTerrace, t.chipReserve, t.chipDelivery].map((c) => (
            <li key={c} className="shrink-0 rounded-full bg-surface px-3 py-2">
              {c}
            </li>
          ))}
        </ul>
      </section>

      {/* Popular */}
      <section className="pt-9">
        <div className="flex items-center justify-between px-4">
          <h2 className={h2}>{t.popularTitle}</h2>
          <Link href="/speisekarte/" className="flex min-h-11 items-center text-sm font-bold no-underline">
            {t.all}
          </Link>
        </div>
        <div className="no-scrollbar mt-3 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
          {popular.map(({ dish, category }, i) => (
            <button
              key={dish.id}
              type="button"
              onClick={() => openDish(dish.id)}
              className="press w-60 shrink-0 snap-start text-left"
            >
              <Photo
                kind={category.icon}
                src={dish.photo}
                alt={pick(dish.name)}
                tone={(["warm", "sand", "brick", "stone"] as Tone[])[i % 4]}
                className="h-[180px] w-60 rounded-[18px]"
              />
              <div className="mt-2.5 text-base font-bold">
                {pick(dish.title ?? dish.name)}
              </div>
              <div className="mt-0.5 line-clamp-1 text-sm text-muted">{pick(dish.short)}</div>
              <div className="mt-1 text-[15px] font-bold tabular-nums">{formatPrice(dish.price, lang)}</div>
            </button>
          ))}
        </div>
      </section>

      {/* Categories */}
      <section className="px-4 pt-9">
        <h2 className={h2}>{t.whatTitle}</h2>
        <div className="mt-3.5 grid grid-cols-2 gap-x-3 gap-y-4">
          {tiles.map(({ id, tone, photo }) => {
            const c = categories.find((x) => x.id === id)!;
            return (
              <Link key={id} href={`/speisekarte/#${id}`} className="press text-ink no-underline">
                <Photo kind={c.icon} tone={tone} src={photoFor(photo)} glyph={40} className="h-28 w-full rounded-2xl" />
                <div className="mt-2 text-[15px] font-bold">{pick(c.name)}</div>
              </Link>
            );
          })}
        </div>
        <Link
          href="/speisekarte/"
          className="press mt-[18px] flex h-[52px] items-center justify-center gap-2 rounded-[14px] bg-surface text-[15px] font-bold text-ink no-underline"
        >
          {t.fullMenu}
          <IconChevron />
        </Link>
      </section>

      {/* About teaser */}
      <section className="px-4 pt-9">
        <div className="rounded-3xl bg-surface px-3 pb-5 pt-3">
          <Photo kind="room" tone="brick" src={photoFor("room")} label={t.photoLabels.brick} glyph={56} className="aspect-[16/10] w-full rounded-2xl" />
          <div className="px-2 pt-[18px]">
            <p className="text-[13px] font-bold text-brand">{t.aboutKicker}</p>
            <h2 className="mt-1.5 text-2xl font-extrabold leading-tight tracking-[-0.02em]">{t.aboutTeaserTitle}</h2>
            <p className="mt-2.5 text-[15px] leading-[1.65] text-body">{t.aboutTeaser}</p>
            <Link href="/ueber-uns/" className="mt-2 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-bold no-underline">
              {t.moreAbout}
              <IconChevron size={17} />
            </Link>
          </div>
        </div>
      </section>

      {/* Gallery */}
      <section className="pt-9">
        <h2 className={`${h2} mx-4`}>{t.insideOutside}</h2>
        <div className="no-scrollbar mt-3 flex snap-x snap-mandatory scroll-px-4 gap-2.5 overflow-x-auto px-4 pb-1">
          <Photo kind="room" tone="brick" src={photoFor("tables")} label={t.photoLabels.room} glyph={52} className="h-[210px] w-[280px] shrink-0 snap-start rounded-[18px]" />
          <Photo kind="terrace" tone="green" src={photoFor("terrace")} label={t.photoLabels.terrace} glyph={52} className="h-[210px] w-[280px] shrink-0 snap-start rounded-[18px]" />
          <Photo kind="deco" tone="sand" src={photoFor("deco")} label={t.photoLabels.deco} glyph={52} className="h-[210px] w-[280px] shrink-0 snap-start rounded-[18px]" />
        </div>
      </section>

      {/* Find us */}
      <section className="px-4 pb-10 pt-9">
        <h2 className={h2}>{t.findUs}</h2>
        <div className="mt-3 overflow-hidden rounded-3xl bg-surface">
          <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className="block">
            <MapPlaceholder />
          </a>
          <div className="flex flex-col gap-3.5 p-4 text-[15px]">
            <div className="flex items-start gap-3">
              <IconPin className="mt-px shrink-0 text-brand" />
              <div>
                <div className="font-bold">
                  {site.street}, {site.zip} {site.city}
                </div>
                <div className="mt-0.5 text-muted">
                  {site.district} · {t.nearTransit} {site.transit}
                </div>
              </div>
            </div>
            <div className="flex items-start gap-3">
              <IconClock className="mt-px shrink-0 text-brand" />
              <div>
                <div className="font-bold">
                  {t.today} {today ? `${today.open} – ${today.close}` : status ? t.closed : " "}
                </div>
                <Link href="/kontakt/" className="mt-0.5 inline-block font-semibold no-underline">
                  {t.allHours}
                </Link>
              </div>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              <a
                href={site.mapsHref}
                target="_blank"
                rel="noopener noreferrer"
                className="press flex h-[50px] items-center justify-center rounded-[14px] bg-brand text-[15px] font-bold text-white no-underline"
              >
                {t.route}
              </a>
              <a
                href={site.phoneHref}
                className="press flex h-[50px] items-center justify-center rounded-[14px] bg-white text-[15px] font-bold text-ink no-underline"
              >
                {t.call}
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}

/** Stylised street map: no third-party map embed, so no data leaves the page. */
export function MapPlaceholder({ ratio = "aspect-[16/10]" }: { ratio?: string }) {
  return (
    <div className={`relative w-full overflow-hidden bg-[#ECE7E1] ${ratio}`} aria-hidden>
      <svg viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 size-full">
        <rect width="320" height="200" fill="#ECE7E1" />
        <path d="M-10 70 L330 40" stroke="#fff" strokeWidth="14" />
        <path d="M-10 150 L330 130" stroke="#fff" strokeWidth="10" />
        <path d="M150 -10 L170 210" stroke="#fff" strokeWidth="16" />
        <path d="M60 -10 L80 210" stroke="#fff" strokeWidth="8" />
        <path d="M250 -10 L260 210" stroke="#fff" strokeWidth="8" />
        <rect x="185" y="62" width="50" height="52" rx="6" fill="#DCE3CF" />
        <rect x="90" y="85" width="48" height="36" rx="6" fill="#E3DCD3" />
        <rect x="190" y="145" width="45" height="40" rx="6" fill="#E3DCD3" />
        <circle cx="168" cy="98" r="9" fill="#1A1A1A" />
        <text x="168" y="102" textAnchor="middle" fontSize="10" fontWeight="800" fill="#fff" fontFamily="sans-serif">
          U
        </text>
      </svg>
      <div className="absolute left-[38%] top-[47%] -translate-x-1/2 -translate-y-full">
        <svg width="40" height="48" viewBox="0 0 40 48" aria-hidden>
          <path d="M20 46s16-14 16-27A16 16 0 0 0 4 19c0 13 16 27 16 27z" fill="#B3261E" />
          <circle cx="20" cy="19" r="6" fill="#fff" />
        </svg>
      </div>
    </div>
  );
}
