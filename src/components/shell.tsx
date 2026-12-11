"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { site } from "@/data/site";
import { languages, useLang } from "@/lib/i18n";
import {
  IconBag,
  IconBurger,
  IconCalendar,
  IconChevron,
  IconClose,
  IconGlobe,
  IconMenu,
  IconPhone,
  IconPin,
} from "./icons";
import { StatusPill } from "./status";

function Logo() {
  return (
    <span
      aria-hidden
      className="flex size-9 items-center justify-center rounded-[10px] bg-brand text-[17px] font-extrabold text-white"
    >
      K
    </span>
  );
}

export function Header() {
  const { t, lang } = useLang();
  const [navOpen, setNavOpen] = useState(false);
  const short = languages.find((l) => l.code === lang)?.short ?? "DE";

  return (
    <>
      <header className="sticky top-0 z-30 flex h-16 items-center justify-between bg-white/95 pl-4 pr-2 shadow-[0_1px_0_rgba(0,0,0,0.05)] backdrop-blur-md">
        <Link href="/" className="flex items-center gap-2.5 text-ink no-underline">
          <Logo />
          <span className="text-lg font-extrabold tracking-[-0.02em]">{site.name}</span>
        </Link>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setNavOpen(true)}
            aria-label={t.switchLanguage}
            className="press flex h-11 items-center gap-1.5 rounded-full bg-surface px-3 text-[13px] font-bold text-ink"
          >
            <IconGlobe />
            {short}
          </button>
          <button
            type="button"
            onClick={() => setNavOpen(true)}
            aria-label={t.openMenu}
            aria-expanded={navOpen}
            className="press flex size-11 items-center justify-center rounded-full text-ink"
          >
            <IconBurger />
          </button>
        </div>
      </header>
      {navOpen && <NavOverlay onClose={() => setNavOpen(false)} />}
    </>
  );
}

function NavOverlay({ onClose }: { onClose: () => void }) {
  const { t, lang, setLang } = useLang();
  const pathname = usePathname();
  const closeRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    closeRef.current?.focus();
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panelRef.current) {
        const items = panelRef.current.querySelectorAll<HTMLElement>("a[href], button");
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

  const links = [
    { href: "/", label: t.navHome },
    { href: "/speisekarte/", label: t.navMenu },
    { href: "/ueber-uns/", label: t.navAbout },
    { href: "/kontakt/", label: t.navVisit },
  ];
  const norm = (p: string) => (p.endsWith("/") ? p : `${p}/`);

  return (
    <div className="fixed inset-0 z-40 bg-black/30 anim-fade">
      <div
        ref={panelRef}
        role="dialog"
        aria-modal="true"
        aria-label={t.navHome}
        className="anim-panel mx-auto flex h-dvh max-w-[560px] flex-col overflow-y-auto bg-white"
      >
        <div className="flex h-16 shrink-0 items-center justify-between pl-4 pr-2">
          <Link href="/" onClick={onClose} className="flex items-center gap-2.5 text-ink no-underline">
            <Logo />
            <span className="text-lg font-extrabold tracking-[-0.02em]">{site.name}</span>
          </Link>
          <button
            ref={closeRef}
            type="button"
            onClick={onClose}
            aria-label={t.closeMenu}
            className="press flex size-11 items-center justify-center rounded-full bg-surface text-ink"
          >
            <IconClose size={20} strokeWidth={2} />
          </button>
        </div>

        <nav aria-label={t.pages} className="flex flex-col gap-1 px-5 pt-[18px]">
          {links.map((l) => {
            const active = norm(pathname) === norm(l.href);
            return (
              <Link
                key={l.href}
                href={l.href}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`flex min-h-[60px] items-center justify-between text-[26px] font-extrabold tracking-[-0.025em] no-underline ${active ? "text-brand" : "text-ink"}`}
              >
                {l.label}
                <IconChevron size={22} className="text-muted" />
              </Link>
            );
          })}
        </nav>

        <div className="grid grid-cols-2 gap-2.5 px-5 pt-6">
          <Link
            href="/kontakt/#reservieren"
            onClick={onClose}
            className="press flex h-[52px] items-center justify-center gap-2 rounded-[14px] bg-surface text-[15px] font-bold text-ink no-underline"
          >
            <IconCalendar size={19} className="text-brand" />
            {t.reserve}
          </Link>
          <a
            href={site.woltHref}
            target="_blank"
            rel="noopener noreferrer"
            className="press flex h-[52px] items-center justify-center gap-2 rounded-[14px] bg-brand text-[15px] font-bold text-white no-underline"
          >
            <IconBag size={19} />
            Wolt
          </a>
        </div>

        <div className="px-5 pt-7">
          <div id="lang-label" className="text-[13px] font-bold text-muted">
            {t.language}
          </div>
          <div role="group" aria-labelledby="lang-label" className="mt-2.5 flex rounded-full bg-surface p-[3px]">
            {languages.map((l) => {
              const active = l.code === lang;
              return (
                <button
                  key={l.code}
                  type="button"
                  lang={l.code}
                  aria-pressed={active}
                  onClick={() => setLang(l.code)}
                  className={`h-11 flex-1 rounded-full text-sm transition-colors ${active ? "bg-white font-bold text-ink shadow-[0_1px_3px_rgba(0,0,0,0.12)]" : "font-semibold text-muted"}`}
                >
                  {l.label}
                </button>
              );
            })}
          </div>
        </div>

        <div className="mt-auto bg-surface p-5 pb-[calc(20px+env(safe-area-inset-bottom))] text-sm leading-relaxed text-body">
          <StatusPill variant="plain" />
          <div className="mt-1.5">
            {site.street}, {site.zip} {site.city} · {t.tel} {site.phoneDisplay}
          </div>
          <div className="mt-0.5 flex gap-4">
            <Link href="/impressum/" onClick={onClose} className="inline-flex min-h-11 items-center text-body">
              {t.imprint}
            </Link>
            <Link href="/datenschutz/" onClick={onClose} className="inline-flex min-h-11 items-center text-body">
              {t.privacy}
            </Link>
          </div>
        </div>
      </div>
    </div>
  );
}

export function Footer() {
  const { t } = useLang();
  return (
    <footer className="bg-ink px-5 pb-[26px] pt-9 text-sm text-[#D9D9D9]">
      <div className="text-[22px] font-extrabold tracking-[-0.02em] text-white">{site.name}</div>
      <p className="mt-1.5 leading-relaxed">{t.footerTagline}</p>
      <nav aria-label={t.pages} className="mt-[18px] grid grid-cols-2 gap-x-4">
        {[
          { href: "/", label: t.navHome },
          { href: "/speisekarte/", label: t.navMenu },
          { href: "/ueber-uns/", label: t.navAboutShort },
          { href: "/kontakt/", label: t.navVisit },
        ].map((l) => (
          <Link key={l.href} href={l.href} className="flex min-h-11 items-center text-base font-semibold text-white no-underline">
            {l.label}
          </Link>
        ))}
      </nav>
      <p className="mt-[18px] leading-[1.7]">
        {site.street}, {site.zip} {site.city}
        <br />
        {t.tel} {site.phoneDisplay}
      </p>
      <nav aria-label={t.legal} className="mt-2.5 flex flex-wrap">
        <Link href="/impressum/" className="inline-flex min-h-11 items-center pr-5 text-[#D9D9D9]">
          {t.imprint}
        </Link>
        <Link href="/datenschutz/" className="inline-flex min-h-11 items-center pr-5 text-[#D9D9D9]">
          {t.privacy}
        </Link>
      </nav>
      <p className="mt-1.5 text-xs text-[#A6A6A6]">
        © 2026 {site.name} · {t.deliveryNote}
      </p>
      <p className="mt-1 text-xs text-[#A6A6A6]">{t.demoNote}</p>
    </footer>
  );
}

export function BottomBar() {
  const { t } = useLang();
  const pathname = usePathname();
  const onMenu = pathname.startsWith("/speisekarte");
  const btn =
    "press flex h-[52px] items-center justify-center gap-2 rounded-[14px] text-[15px] font-bold no-underline";

  return (
    <nav
      aria-label={t.quickAccess}
      className="sticky bottom-0 z-20 grid grid-cols-3 gap-2 bg-white/95 px-3 pb-[calc(14px+env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-6px_20px_rgba(0,0,0,0.06)] backdrop-blur-md"
    >
      <Link
        href="/speisekarte/"
        aria-current={onMenu ? "page" : undefined}
        className={`${btn} bg-brand text-white hover:bg-brand-dark`}
      >
        <IconMenu />
        {t.menu}
      </Link>
      <a href={site.phoneHref} className={`${btn} bg-surface text-ink`}>
        <IconPhone size={18} strokeWidth={1.8} />
        {t.call}
      </a>
      <a href={site.mapsHref} target="_blank" rel="noopener noreferrer" className={`${btn} bg-surface text-ink`}>
        <IconPin size={18} strokeWidth={1.8} />
        {t.route}
      </a>
    </nav>
  );
}
