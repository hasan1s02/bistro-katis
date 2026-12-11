"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { useLang } from "@/lib/i18n";
import { Photo } from "./photo";

const INTERVAL_MS = 2000;

export type Slide = { src?: string; label: string };

/**
 * Venue photos the guest can swipe through. It moves on by itself every two
 * seconds, waits while a finger is on it, and has a pause button for people
 * who find moving pictures distracting.
 */
export function HeroCarousel({ slides, children }: { slides: Slide[]; children?: ReactNode }) {
  const { t } = useLang();
  const track = useRef<HTMLDivElement>(null);
  const [index, setIndex] = useState(0);
  const [touching, setTouching] = useState(false);
  const [paused, setPaused] = useState(false);
  const [hidden, setHidden] = useState(false);

  const goTo = (i: number) => {
    const el = track.current;
    if (!el) return;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    el.scrollTo({ left: i * el.clientWidth, behavior: reduce ? "auto" : "smooth" });
  };

  // Keep the dots in step with the photo actually on screen, swiped or not.
  const onScroll = () => {
    const el = track.current;
    if (!el || !el.clientWidth) return;
    const i = Math.round(el.scrollLeft / el.clientWidth);
    if (i !== index) setIndex(i);
  };

  // Every change of photo starts a fresh two-second wait.
  useEffect(() => {
    if (paused || touching || hidden || slides.length < 2) return;
    const id = window.setTimeout(() => goTo((index + 1) % slides.length), INTERVAL_MS);
    return () => window.clearTimeout(id);
  }, [index, paused, touching, hidden, slides.length]);

  useEffect(() => {
    const onVisibility = () => setHidden(document.hidden);
    document.addEventListener("visibilitychange", onVisibility);
    return () => document.removeEventListener("visibilitychange", onVisibility);
  }, []);

  return (
    <div className="relative size-full" aria-roledescription="carousel" aria-label={t.slideshow.region}>
      <div
        ref={track}
        onScroll={onScroll}
        onPointerDown={() => setTouching(true)}
        onPointerUp={() => setTouching(false)}
        onPointerCancel={() => setTouching(false)}
        onPointerLeave={() => setTouching(false)}
        onTouchStart={() => setTouching(true)}
        onTouchEnd={() => setTouching(false)}
        className="no-scrollbar flex size-full snap-x snap-mandatory overflow-x-auto overscroll-x-contain"
        aria-live={paused ? "polite" : "off"}
      >
        {slides.map((s, i) => (
          <div
            key={i}
            className="relative h-full w-full shrink-0 snap-center snap-always"
            role="group"
            aria-roledescription="slide"
            aria-label={`${s.label} · ${t.slideshow.slide.replace("{n}", String(i + 1)).replace("{total}", String(slides.length))}`}
          >
            <Photo
              kind="room"
              tone="brick"
              src={s.src}
              label={s.label}
              glyph={72}
              className="absolute inset-0 size-full"
            />
          </div>
        ))}
      </div>

      <div aria-hidden className="pointer-events-none absolute inset-x-0 bottom-0 h-[190px] bg-gradient-to-b from-black/0 to-black/80" />
      <div className="pointer-events-none absolute inset-0">{children}</div>

      {slides.length > 1 && (
        <div className="absolute right-3 top-3 flex items-center gap-1 rounded-full bg-black/35 py-1 pl-2.5 pr-1 backdrop-blur-sm">
          {slides.map((s, i) => (
            <button
              key={i}
              type="button"
              onClick={() => goTo(i)}
              aria-label={t.slideshow.slide.replace("{n}", String(i + 1)).replace("{total}", String(slides.length))}
              aria-current={i === index ? "true" : undefined}
              className="grid h-6 place-items-center px-0.5"
            >
              <span
                className={`block h-1.5 rounded-full transition-all duration-300 ${i === index ? "w-4 bg-white" : "w-1.5 bg-white/55"}`}
              />
            </button>
          ))}
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            aria-label={paused ? t.slideshow.play : t.slideshow.pause}
            className="ml-0.5 grid size-6 place-items-center rounded-full text-white hover:bg-white/15"
          >
            {paused ? (
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                <path d="M2 1l7 4-7 4z" fill="currentColor" />
              </svg>
            ) : (
              <svg width="10" height="10" viewBox="0 0 10 10" aria-hidden>
                <rect x="2" y="1" width="2" height="8" rx="0.5" fill="currentColor" />
                <rect x="6" y="1" width="2" height="8" rx="0.5" fill="currentColor" />
              </svg>
            )}
          </button>
        </div>
      )}
    </div>
  );
}
