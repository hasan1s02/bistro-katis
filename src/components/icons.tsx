import type { IconKind } from "@/data/menu";

type P = { size?: number; className?: string; strokeWidth?: number };

const base = (size: number, className: string | undefined, sw: number) => ({
  width: size,
  height: size,
  viewBox: "0 0 24 24",
  fill: "none",
  stroke: "currentColor",
  strokeWidth: sw,
  strokeLinecap: "round" as const,
  strokeLinejoin: "round" as const,
  "aria-hidden": true,
  className,
});

export const IconGlobe = ({ size = 17, className, strokeWidth = 1.9 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18" />
  </svg>
);
export const IconBurger = ({ size = 22, className, strokeWidth = 2 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </svg>
);
export const IconClose = ({ size = 20, className, strokeWidth = 2.2 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M6 6l12 12M18 6L6 18" />
  </svg>
);
export const IconBag = ({ size = 20, className, strokeWidth = 2 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M6 7h12l1 13H5z" />
    <path d="M9 7a3 3 0 0 1 6 0" />
  </svg>
);
export const IconPhone = ({ size = 20, className, strokeWidth = 1.9 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
  </svg>
);
export const IconPin = ({ size = 20, className, strokeWidth = 1.9 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M12 21s7-6.2 7-12a7 7 0 0 0-14 0c0 5.8 7 12 7 12z" />
    <circle cx="12" cy="9" r="2.5" />
  </svg>
);
export const IconCalendar = ({ size = 20, className, strokeWidth = 1.9 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <rect x="3" y="5" width="18" height="16" rx="2" />
    <path d="M16 3v4M8 3v4M3 10h18" />
  </svg>
);
export const IconMenu = ({ size = 18, className, strokeWidth = 1.8 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M5 4h14v16H5z" />
    <path d="M9 8h6M9 12h6M9 16h4" />
  </svg>
);
export const IconClock = ({ size = 20, className, strokeWidth = 1.9 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <circle cx="12" cy="12" r="9" />
    <path d="M12 7v5l3 2" />
  </svg>
);
export const IconChevron = ({ size = 18, className, strokeWidth = 1.9 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M9 6l6 6-6 6" />
  </svg>
);
export const IconBack = ({ size = 18, className, strokeWidth = 1.9 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M15 6l-6 6 6 6" />
  </svg>
);
export const IconSearch = ({ size = 19, className, strokeWidth = 1.8 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <circle cx="11" cy="11" r="7" />
    <path d="M20 20l-3.5-3.5" />
  </svg>
);
export const IconChat = ({ size = 20, className, strokeWidth = 2 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <path d="M4 5h16v11H9l-5 4z" />
  </svg>
);
export const IconSun = ({ size = 22, className, strokeWidth = 1.9 }: P) => (
  <svg {...base(size, className, strokeWidth)}>
    <circle cx="12" cy="12" r="4" />
    <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
  </svg>
);
export const IconStar = ({ size = 16, className, fill = "currentColor" }: P & { fill?: string }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill={fill} aria-hidden className={className}>
    <path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
  </svg>
);

/** Line drawings used inside photo placeholders, one per kind of food or place. */
export function FoodGlyph({ kind, size = 44, className }: { kind: IconKind | "room" | "terrace" | "map" | "deco"; size?: number; className?: string }) {
  const p = base(size, className, 1.5);
  switch (kind) {
    case "salad":
      return (
        <svg {...p}>
          <path d="M3 11h18a9 9 0 0 1-18 0z" />
          <path d="M8 11c0-3 2-5 4-5M12 11c0-4 3-6 6-5-1 2-2 4-6 5M7 8c-2-1-3-3-2-4 2 0 3 2 3 4" />
        </svg>
      );
    case "doner":
      return (
        <svg {...p}>
          <path d="M12 2v20" />
          <path d="M8 5h8l-1 4h-6zM7.5 9h9l-1 5h-7zM8.5 14h7l-1.5 5h-4z" />
        </svg>
      );
    case "pide":
      return (
        <svg {...p}>
          <path d="M2 12c3-4 17-4 20 0-3 4-17 4-20 0z" />
          <path d="M6 12c3-1.6 9-1.6 12 0" />
          <circle cx="9" cy="12" r=".6" />
          <circle cx="13" cy="11.6" r=".6" />
          <circle cx="15.5" cy="12.4" r=".6" />
        </svg>
      );
    case "falafel":
      return (
        <svg {...p}>
          <circle cx="8" cy="13" r="3.5" />
          <circle cx="15.5" cy="13" r="3.5" />
          <circle cx="11.8" cy="7.5" r="3.5" />
          <path d="M3 19h18" />
        </svg>
      );
    case "dumpling":
      return (
        <svg {...p}>
          <path d="M3 15c0-5 4-8 9-8s9 3 9 8z" />
          <path d="M7 9.5l1 2M10.5 8l.5 2.5M14 8l-.5 2.5M17 9.5l-1 2" />
        </svg>
      );
    case "noodles":
      return (
        <svg {...p}>
          <path d="M3 12h18a9 9 0 0 1-18 0z" />
          <path d="M14 3l-4 9M19 4l-6 8" />
          <path d="M7 12c0-2 2-2 2-4M11 12c0-2 2-2 2-3" />
        </svg>
      );
    case "drink":
      return (
        <svg {...p}>
          <path d="M7 4h10l-1.5 16h-7z" />
          <path d="M7.5 9h9" />
        </svg>
      );
    case "room":
      return (
        <svg {...p}>
          <path d="M3 21V9l9-6 9 6v12" />
          <path d="M8 21v-5h8v5M6 13h12" />
        </svg>
      );
    case "terrace":
      return (
        <svg {...p}>
          <path d="M3 9h18L12 4z" />
          <path d="M12 9v12M7 21l1-6h8l1 6" />
        </svg>
      );
    case "deco":
      return (
        <svg {...p}>
          <path d="M12 3c1 3 4 3 4 7a4 4 0 0 1-8 0c0-4 3-4 4-7z" />
          <path d="M9 21h6M12 14v7" />
        </svg>
      );
    case "map":
      return (
        <svg {...p}>
          <path d="M3 6l6-2 6 2 6-2v14l-6 2-6-2-6 2z" />
          <path d="M9 4v14M15 6v14" />
        </svg>
      );
  }
}
