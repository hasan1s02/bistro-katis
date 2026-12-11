"use client";

import type { Tag } from "@/data/menu";
import { useLang } from "@/lib/i18n";

export function Tags({ tags, size = "sm" }: { tags: Tag[]; size?: "sm" | "md" }) {
  const { t } = useLang();
  const pad = size === "sm" ? "px-[9px] py-[3px] text-xs" : "px-3 py-1.5 text-[13px]";
  return (
    <>
      {tags.map((tag) =>
        tag === "scharf" ? (
          <span key={tag} className={`rounded-full bg-tint font-bold text-brand ${pad}`}>
            {t.tags[tag]}
          </span>
        ) : (
          <span key={tag} className={`rounded-full bg-surface font-semibold text-body ${pad}`}>
            {t.tags[tag]}
          </span>
        ),
      )}
    </>
  );
}
