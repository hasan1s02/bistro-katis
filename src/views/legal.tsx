"use client";

import Link from "next/link";
import { useLang } from "@/lib/i18n";
import { IconBack } from "@/components/icons";

export type LegalSection = { heading: string; body: React.ReactNode };

/** Legal pages stay in German (that is the binding version); other languages get a short note. */
export function LegalView({ title, sections }: { title: string; sections: LegalSection[] }) {
  const { t, lang } = useLang();
  return (
    <article lang="de" className="px-5 pb-12 pt-4">
      <Link href="/" className="-ml-1 inline-flex min-h-11 items-center gap-1 text-[15px] font-bold no-underline">
        <IconBack />
        <span lang={lang}>{t.back}</span>
      </Link>
      <h1 className="mt-2 text-[34px] font-extrabold leading-[1.05] tracking-[-0.03em]">{title}</h1>
      <p className="mt-3 rounded-xl bg-tint px-3.5 py-3 text-sm leading-[1.55] text-[#7A1A14]">
        Muster mit Platzhaltern in [eckigen Klammern]. Bitte vervollständigen und vor dem Livegang rechtlich prüfen lassen.
      </p>
      {lang !== "de" && (
        <p lang={lang} className="mt-2.5 text-[13px] text-muted">
          {t.legalNote}
        </p>
      )}
      <div className="mt-7 flex flex-col gap-6">
        {sections.map((s) => (
          <section key={s.heading}>
            <h2 className="text-[17px] font-extrabold leading-snug">{s.heading}</h2>
            <div className="mt-1.5 text-[15px] leading-[1.65] text-body">{s.body}</div>
          </section>
        ))}
      </div>
    </article>
  );
}
