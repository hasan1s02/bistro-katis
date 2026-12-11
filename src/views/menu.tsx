"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import {
  allergenNames,
  categories,
  drinks,
  drinksCategory,
  findDish,
  popularDishIds,
  type Allergen,
  type Category,
  type Dish,
} from "@/data/menu";
import { formatPrice, useLang } from "@/lib/i18n";
import { useDishSheet } from "@/components/dish-sheet";
import { IconClose, IconSearch } from "@/components/icons";
import { Photo, type Tone } from "@/components/photo";
import { Tags } from "@/components/tags";

const h2 = "text-[22px] font-extrabold leading-tight tracking-[-0.02em]";
const toneCycle: Tone[] = ["warm", "sand", "stone", "brick"];

const fold = (s: string) =>
  s
    .toLocaleLowerCase("de")
    .normalize("NFD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/ı/g, "i");

export function MenuView() {
  const { t, pick } = useLang();
  const [query, setQuery] = useState("");
  const [active, setActive] = useState("beliebt");
  const chipsRef = useRef<HTMLDivElement>(null);

  const sections = useMemo(
    () => [
      { id: "beliebt", label: t.popular },
      ...categories.map((c) => ({ id: c.id, label: pick(c.name) })),
      { id: drinksCategory.id, label: pick(drinksCategory.name) },
    ],
    [t, pick],
  );

  // Scroll-spy: highlight the chip of the section under the sticky bars.
  useEffect(() => {
    if (query) return;
    const els = sections.map((s) => document.getElementById(s.id)).filter((x): x is HTMLElement => !!x);
    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries.filter((e) => e.isIntersecting).sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      { rootMargin: "-140px 0px -55% 0px" },
    );
    els.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [sections, query]);

  // Keep the active chip visible in the horizontal chip row.
  useEffect(() => {
    const row = chipsRef.current;
    const chip = row?.querySelector<HTMLElement>(`[data-chip="${active}"]`);
    if (row && chip) {
      const left = chip.offsetLeft - row.clientWidth / 2 + chip.clientWidth / 2;
      row.scrollTo({ left, behavior: "smooth" });
    }
  }, [active]);

  const results = useMemo(() => {
    const q = fold(query.trim());
    if (!q) return null;
    const hits: { dish: Dish; category: Category }[] = [];
    for (const category of categories) {
      for (const dish of category.dishes) {
        const hay = fold(
          [
            ...Object.values(dish.name),
            ...Object.values(dish.title ?? {}),
            ...Object.values(dish.short),
            ...Object.values(category.name),
            ...(dish.tags ?? []).flatMap((tag) => [tag, t.tags[tag]]),
          ].join(" "),
        );
        if (q.split(/\s+/).every((word) => hay.includes(word))) hits.push({ dish, category });
      }
    }
    return hits;
  }, [query, t]);

  const usedAllergens = Array.from(new Set(categories.flatMap((c) => c.dishes.flatMap((d) => d.allergens ?? [])))).sort() as Allergen[];

  return (
    <>
      <section className="px-4 pb-4 pt-6">
        <h1 className="text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em]">{t.menuTitle}</h1>
        <p className="mb-4 mt-2 text-[15px] leading-normal text-muted">{t.menuIntro}</p>
        <form role="search" onSubmit={(e) => e.preventDefault()} className="relative">
          <label htmlFor="search" className="sr-only">
            {t.search}
          </label>
          <IconSearch className="pointer-events-none absolute left-4 top-[15px] text-muted" />
          <input
            id="search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder={t.search}
            autoComplete="off"
            enterKeyHint="search"
            className="h-[50px] w-full rounded-full border-0 bg-surface pl-[46px] pr-12 text-base font-medium text-ink outline-none placeholder:text-[#6B6B6B] focus-visible:ring-2 focus-visible:ring-brand"
          />
          {query && (
            <button
              type="button"
              onClick={() => setQuery("")}
              aria-label={t.clearSearch}
              className="absolute right-1 top-[3px] flex size-11 items-center justify-center rounded-full text-muted"
            >
              <IconClose size={16} />
            </button>
          )}
        </form>
      </section>

      {results ? (
        <SearchResults results={results} />
      ) : (
        <>
          <nav
            aria-label={t.categories}
            className="sticky top-16 z-20 bg-white/95 shadow-[0_6px_14px_rgba(0,0,0,0.04)] backdrop-blur-md"
          >
            <div ref={chipsRef} className="no-scrollbar flex gap-2 overflow-x-auto px-4 py-2.5">
              {sections.map((s) => {
                const on = s.id === active;
                return (
                  <a
                    key={s.id}
                    href={`#${s.id}`}
                    data-chip={s.id}
                    aria-current={on ? "true" : undefined}
                    onClick={() => setActive(s.id)}
                    className={`press flex h-11 shrink-0 items-center rounded-full px-4 text-sm no-underline transition-colors ${on ? "bg-ink font-bold text-white" : "bg-surface font-semibold text-ink"}`}
                  >
                    {s.label}
                  </a>
                );
              })}
            </div>
          </nav>

          <PopularRow />

          {categories.map((c) => (
            <section key={c.id} id={c.id} className="scroll-mt-[136px] px-4 pt-9">
              <h2 className={h2}>{pick(c.name)}</h2>
              <ul className="mt-[18px] flex flex-col gap-6">
                {c.dishes.map((d, i) => (
                  <li key={d.id}>
                    <DishRow dish={d} category={c} tone={toneCycle[i % toneCycle.length]} />
                  </li>
                ))}
              </ul>
            </section>
          ))}

          <section id={drinksCategory.id} className="scroll-mt-[136px] px-4 pt-9">
            <h2 className={h2}>{pick(drinksCategory.name)}</h2>
            <ul className="mt-[18px] flex flex-col gap-4">
              {drinks.map((d) => (
                <li key={d.id} className="flex items-baseline justify-between gap-3 text-base">
                  <span className="font-semibold">
                    {pick(d.name)} <span className="text-sm font-medium text-muted">{pick(d.size)}</span>
                  </span>
                  <Price value={d.price} />
                </li>
              ))}
            </ul>
          </section>
        </>
      )}

      <section className="mx-4 mb-[22px] mt-9 rounded-2xl bg-surface px-[18px] py-4 text-sm leading-relaxed text-body">
        <strong className="mb-1 block text-[15px] font-extrabold text-ink">{t.allergens}</strong>
        {usedAllergens.map((a) => `${a} ${pick(allergenNames[a])}`).join(" · ")}. {t.allergenNote}
      </section>
    </>
  );
}

function Price({ value }: { value: number }) {
  const { lang } = useLang();
  return <span className="font-bold tabular-nums">{formatPrice(value, lang)}</span>;
}

function PopularRow() {
  const { t, pick, lang } = useLang();
  const { openDish } = useDishSheet();
  const items = popularDishIds.map((id) => findDish(id)).filter((x): x is NonNullable<typeof x> => !!x);
  return (
    <section id="beliebt" className="scroll-mt-[136px] pt-[22px]">
      <h2 className={`${h2} mx-4`}>{t.popular}</h2>
      <div className="no-scrollbar mt-3.5 flex snap-x snap-mandatory scroll-px-4 gap-3 overflow-x-auto px-4 pb-1">
        {items.map(({ dish, category }, i) => (
          <button key={dish.id} type="button" onClick={() => openDish(dish.id)} className="press w-[220px] shrink-0 snap-start text-left">
            <div className="relative">
              <Photo kind={category.icon} src={dish.photo} alt={pick(dish.title ?? dish.name)} tone={toneCycle[i % 4]} className="h-[165px] w-[220px] rounded-2xl" />
              <span className="absolute left-2.5 top-2.5 rounded-full bg-brand px-2.5 py-[5px] text-xs font-bold text-white">{t.popular}</span>
            </div>
            <div className="mt-2.5 text-base font-bold leading-snug">{pick(dish.title ?? dish.name)}</div>
            <div className="mt-0.5 text-[15px] font-semibold tabular-nums text-muted">{formatPrice(dish.price, lang)}</div>
          </button>
        ))}
      </div>
    </section>
  );
}

function DishRow({ dish, category, tone }: { dish: Dish; category: Category; tone: Tone }) {
  const { pick, t } = useLang();
  const { openDish } = useDishSheet();
  return (
    <button
      type="button"
      onClick={() => openDish(dish.id)}
      className="grid w-full grid-cols-[minmax(0,1fr)_104px] gap-3.5 rounded-2xl text-left transition-colors active:bg-surface"
    >
      <span className="flex min-w-0 flex-col gap-1">
        <span className="text-base font-bold leading-snug">{pick(dish.name)}</span>
        <span className="text-sm leading-[1.45] text-muted">{pick(dish.short)}</span>
        <span className="mt-1 text-[15px]">
          <Price value={dish.price} />
        </span>
        {Boolean(dish.tags?.length || dish.allergens?.length) && (
          <span className="mt-1 flex flex-wrap items-center gap-1.5">
            <Tags tags={dish.tags ?? []} />
            {dish.allergens?.length ? (
              <span className="text-xs text-muted">
                {t.allergens} {dish.allergens.join(" ")}
              </span>
            ) : null}
          </span>
        )}
      </span>
      <Photo kind={category.icon} src={dish.photo} alt="" tone={tone} glyph={34} className="size-[104px] rounded-[14px]" />
    </button>
  );
}

function SearchResults({ results }: { results: { dish: Dish; category: Category }[] }) {
  const { t } = useLang();
  if (results.length === 0) {
    return (
      <section className="px-4 pb-6 pt-10 text-center" aria-live="polite">
        <div className="mx-auto flex size-16 items-center justify-center rounded-full bg-surface text-muted">
          <IconSearch size={26} />
        </div>
        <h2 className="mt-4 text-xl font-extrabold">{t.noResults}</h2>
        <p className="mx-auto mt-1.5 max-w-[280px] text-[15px] leading-normal text-muted">{t.noResultsHint}</p>
      </section>
    );
  }
  return (
    <section className="px-4 pt-2" aria-live="polite">
      <p className="text-sm font-semibold text-muted">
        {results.length} {t.results}
      </p>
      <ul className="mt-4 flex flex-col gap-6">
        {results.map(({ dish, category }, i) => (
          <li key={dish.id}>
            <DishRow dish={{ ...dish, name: dish.title ?? dish.name }} category={category} tone={toneCycle[i % 4]} />
          </li>
        ))}
      </ul>
    </section>
  );
}
