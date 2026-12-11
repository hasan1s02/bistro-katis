"use client";

import { createContext, useCallback, useContext, useEffect, useMemo, useRef, useState } from "react";
import { allergenNames, findDish, type Dish } from "@/data/menu";
import { site } from "@/data/site";
import { formatPrice, useLang } from "@/lib/i18n";
import { IconBag, IconClose } from "./icons";
import { Photo } from "./photo";
import { Tags } from "./tags";

type Ctx = { openDish: (id: string) => void };
const SheetContext = createContext<Ctx | null>(null);

export function useDishSheet(): Ctx {
  const ctx = useContext(SheetContext);
  if (!ctx) throw new Error("useDishSheet must be used inside DishSheetProvider");
  return ctx;
}

export function DishSheetProvider({ children }: { children: React.ReactNode }) {
  const [dishId, setDishId] = useState<string | null>(null);
  const returnFocus = useRef<HTMLElement | null>(null);

  const openDish = useCallback((id: string) => {
    returnFocus.current = document.activeElement as HTMLElement | null;
    setDishId(id);
  }, []);

  const close = useCallback(() => {
    setDishId(null);
    returnFocus.current?.focus();
  }, []);

  const value = useMemo(() => ({ openDish }), [openDish]);
  const found = dishId ? findDish(dishId) : undefined;

  return (
    <SheetContext.Provider value={value}>
      {children}
      {found && <Sheet dish={found.dish} kind={found.category.icon} onClose={close} />}
    </SheetContext.Provider>
  );
}

function Sheet({ dish, kind, onClose }: { dish: Dish; kind: Parameters<typeof Photo>[0]["kind"]; onClose: () => void }) {
  const { t, pick, lang } = useLang();
  const closeRef = useRef<HTMLButtonElement>(null);
  const dialogRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && dialogRef.current) {
        const items = dialogRef.current.querySelectorAll<HTMLElement>("a[href], button");
        const first = items[0];
        const last = items[items.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [onClose]);

  const allergens = dish.allergens ?? [];
  const spicyOnRequest = dish.spicyOnRequest;

  return (
    <div className="fixed inset-0 z-50">
      <button
        type="button"
        aria-label={t.close}
        tabIndex={-1}
        onClick={onClose}
        className="anim-fade absolute inset-0 cursor-default bg-black/45"
      />
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="dish-title"
        className="anim-sheet absolute inset-x-0 bottom-0 mx-auto max-h-[92dvh] max-w-[560px] overflow-y-auto overscroll-contain rounded-t-[28px] bg-white shadow-[0_-12px_40px_rgba(0,0,0,0.2)]"
      >
        <div className="relative">
          <Photo
            kind={kind}
            src={dish.photo}
            alt={pick(dish.title ?? dish.name)}
            tone="warm"
            glyph={72}
            className="h-[280px] w-full"
          />
          <div aria-hidden className="absolute left-1/2 top-2 h-[5px] w-10 -translate-x-1/2 rounded-full bg-white/90" />
          {dish.popular && (
            <span className="absolute left-4 top-5 rounded-full bg-brand px-3 py-1.5 text-[13px] font-bold text-white">
              {t.popular}
            </span>
          )}
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.close}
            className="press absolute right-3.5 top-4 flex size-11 items-center justify-center rounded-full bg-white text-ink shadow-[0_2px_10px_rgba(0,0,0,0.15)]"
          >
            <IconClose size={18} />
          </button>
        </div>
        <div className="px-[18px] pb-[calc(22px+env(safe-area-inset-bottom))] pt-5">
          <h2 id="dish-title" className="text-[25px] font-extrabold leading-tight tracking-[-0.02em]">
            {pick(dish.title ?? dish.name)}
          </h2>
          <div className="mt-1.5 text-xl font-extrabold tabular-nums">{formatPrice(dish.price, lang)}</div>
          <p className="mt-2.5 text-[15px] leading-relaxed text-body">{pick(dish.long ?? dish.short)}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <Tags tags={(dish.tags ?? []).filter((x) => !(spicyOnRequest && x === "scharf"))} size="md" />
            {spicyOnRequest && (
              <span className="rounded-full bg-tint px-3 py-1.5 text-[13px] font-bold text-brand">{t.spicyOnRequest}</span>
            )}
          </div>
          {allergens.length > 0 && (
            <div className="mt-3.5 rounded-[14px] bg-surface px-3.5 py-3 text-sm leading-normal">
              <span className="font-extrabold">{t.allergens}:</span>{" "}
              {allergens.map((a) => `${a} ${pick(allergenNames[a])}`).join(" · ")}
            </div>
          )}
          <a
            href={site.woltHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press mt-4 flex h-14 items-center justify-center gap-2.5 rounded-2xl bg-brand text-base font-extrabold text-white no-underline shadow-[0_8px_20px_rgba(179,38,30,0.25)] hover:bg-brand-dark"
          >
            <IconBag size={21} />
            {t.orderWolt}
          </a>
          <p className="mt-2.5 text-center text-[13px] text-muted">{t.inRestaurant}</p>
        </div>
      </div>
    </div>
  );
}
