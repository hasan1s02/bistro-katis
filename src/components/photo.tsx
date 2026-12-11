import type { IconKind } from "@/data/menu";
import { FoodGlyph } from "./icons";

const basePath = process.env.NEXT_PUBLIC_BASE_PATH || "";

const tones = {
  warm: "from-[#EAD9C9] to-[#D9C0A9] text-[#7A5A40]",
  sand: "from-[#F1E6DB] to-[#E2CDB9] text-[#7A5A40]",
  brick: "from-[#D9B6A3] to-[#B98068] text-[#5E2F1F]",
  green: "from-[#DCE3CF] to-[#BFCBA9] text-[#4D5E35]",
  stone: "from-[#EDE9E4] to-[#DCD5CD] text-[#5E5750]",
} as const;

export type Tone = keyof typeof tones;

type Props = {
  kind: IconKind | "room" | "terrace" | "map" | "deco";
  label?: string;
  tone?: Tone;
  src?: string;
  alt?: string;
  className?: string;
  glyph?: number;
};

/**
 * A food or place picture. Until real photos are dropped into /public/fotos,
 * it draws a warm tile with a line drawing so the demo never shows grey boxes.
 */
export function Photo({ kind, label, tone = "warm", src, alt, className = "", glyph = 44 }: Props) {
  if (src) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- static export, no image optimizer
      <img src={`${basePath}/fotos/${src}`} alt={alt ?? label ?? ""} loading="lazy" className={`object-cover ${className}`} />
    );
  }
  return (
    <div
      role={label ? "img" : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={`${className.includes("absolute") ? "" : "relative"} flex items-center justify-center overflow-hidden bg-gradient-to-br ${tones[tone]} ${className}`}
    >
      <div className="absolute -right-6 -top-6 size-24 rounded-full bg-white/20" aria-hidden />
      <div className="absolute -bottom-8 -left-4 size-28 rounded-full bg-black/[0.04]" aria-hidden />
      <FoodGlyph kind={kind} size={glyph} className="relative opacity-70" />
    </div>
  );
}
