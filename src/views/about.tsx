"use client";

import Link from "next/link";
import { site } from "@/data/site";
import { useLang } from "@/lib/i18n";
import { IconChevron, IconStar } from "@/components/icons";
import { Photo } from "@/components/photo";
import { photoFor } from "@/data/photos";

const h2 = "text-[22px] font-extrabold leading-tight tracking-[-0.02em]";

export function AboutView() {
  const { t } = useLang();
  const facts = [
    [t.fact1, t.fact1Sub],
    [t.fact2, t.fact2Sub],
    [t.fact3, t.fact3Sub],
    [t.fact4, t.fact4Sub],
  ];

  return (
    <>
      <section className="px-3 pt-3">
        <div className="relative h-[360px] overflow-hidden rounded-3xl">
          <Photo
            kind="room"
            tone="brick"
            src={photoFor("room")}
            label={t.photoLabels.brick}
            glyph={80}
            className={photoFor("room") ? "absolute inset-0 size-full" : "absolute inset-0 items-start pt-20"}
          />
          <div aria-hidden className="absolute inset-x-0 bottom-0 h-[220px] bg-gradient-to-b from-black/0 to-black/75" />
          <div className="absolute inset-x-0 bottom-0 px-5 pb-6 text-white">
            <p className="text-[13px] font-bold text-[#FFD9D5]">{t.navAbout}</p>
            <h1 className="mt-1.5 text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em]">{t.aboutTitle}</h1>
          </div>
        </div>
      </section>

      <section className="px-5 pt-7">
        <p className="text-[13px] font-bold text-brand">{t.storyKicker}</p>
        <p className="mt-2.5 text-[17px] leading-[1.7] text-[#2B2B2B]">{t.story1}</p>
        <p className="mt-3.5 text-[17px] leading-[1.7] text-[#2B2B2B]">{t.story2}</p>
        <p className="mt-3.5 rounded-xl bg-tint px-3.5 py-3 text-sm leading-[1.55] text-[#7A1A14]">{t.storyPlaceholder}</p>
      </section>

      <section className="grid grid-cols-2 gap-2.5 px-4 pt-7">
        {facts.map(([title, sub]) => (
          <div key={title} className="rounded-[18px] bg-surface p-4">
            <div className="text-xl font-extrabold leading-tight tracking-[-0.02em]">{title}</div>
            <div className="mt-1 text-[13px] leading-snug text-muted">{sub}</div>
          </div>
        ))}
      </section>

      <section className="px-4 pt-10">
        <h2 className={h2}>{t.inside}</h2>
        <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">{t.insideText}</p>
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <Photo kind="room" tone="brick" src={photoFor("room-2")} label={t.photoLabels.room} glyph={56} className="col-span-2 h-[230px] w-full rounded-[18px]" />
          <Photo kind="room" tone="sand" src={photoFor("tables")} label={t.photoLabels.tables} className="h-[170px] w-full rounded-[18px]" />
          <Photo kind="deco" tone="warm" src={photoFor("deco")} label={t.photoLabels.deco} className="h-[170px] w-full rounded-[18px]" />
        </div>
      </section>

      <section className="px-4 pt-10">
        <h2 className={h2}>{t.outside}</h2>
        <p className="mt-1.5 text-[15px] leading-[1.55] text-muted">{t.outsideText}</p>
        <div className="mt-3.5 grid grid-cols-2 gap-2">
          <Photo kind="terrace" tone="green" src={photoFor("terrace")} label={t.photoLabels.terrace} className="h-[200px] w-full rounded-[18px]" />
          <Photo kind="deco" tone="green" src={photoFor("flowers")} label={t.photoLabels.flowers} className="h-[200px] w-full rounded-[18px]" />
        </div>
      </section>

      <section className="pt-10">
        <div className="px-4">
          <h2 className={h2}>{t.guestsSay}</h2>
          <div className="mt-1.5 flex items-center gap-1.5 text-[15px]">
            <IconStar size={18} fill="#E3A008" />
            <strong>{site.rating}</strong>
            <span className="text-muted">
              · {site.ratingCount} {t.googleReviews}
            </span>
          </div>
        </div>
        <div className="no-scrollbar mt-3.5 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
          {[1, 2, 3].map((n) => (
            <figure key={n} className="w-[280px] shrink-0 snap-start rounded-[20px] bg-surface p-[18px]">
              <div role="img" aria-label={t.fiveStars} className="flex gap-0.5">
                {[0, 1, 2, 3, 4].map((s) => (
                  <IconStar key={s} fill="#E3A008" />
                ))}
              </div>
              <blockquote className="mt-2.5 text-[15px] leading-relaxed text-body">{t.reviewPlaceholder}</blockquote>
              <figcaption className="mt-3 text-[13px] font-bold">[Name] · Google</figcaption>
            </figure>
          ))}
        </div>
        <div className="px-4">
          <a
            href={site.reviewsHref}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2.5 inline-flex min-h-11 items-center gap-1.5 text-[15px] font-bold no-underline"
          >
            {t.allReviews}
            <IconChevron size={17} />
          </a>
        </div>
      </section>

      <section className="px-4 pb-10 pt-9">
        <div className="rounded-3xl bg-ink px-5 py-6 text-white">
          <h2 className="text-2xl font-extrabold leading-tight tracking-[-0.02em]">{t.hungry}</h2>
          <p className="mt-2 text-[15px] leading-[1.55] text-[#D9D9D9]">{t.hungryText}</p>
          <div className="mt-[18px] grid grid-cols-2 gap-2.5">
            <Link
              href="/speisekarte/"
              className="press flex h-[50px] items-center justify-center rounded-[14px] bg-white text-[15px] font-bold text-ink no-underline"
            >
              {t.navMenu}
            </Link>
            <a
              href={site.woltHref}
              target="_blank"
              rel="noopener noreferrer"
              className="press flex h-[50px] items-center justify-center rounded-[14px] bg-brand text-center text-[15px] font-bold leading-tight text-white no-underline"
            >
              {t.orderWolt}
            </a>
          </div>
        </div>
      </section>
    </>
  );
}
