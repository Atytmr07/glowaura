"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * The line-art lotus — the site's signature element, recreated from the
 * Glowaura logo: layered outlined petals, single-weight stroke, NO fill,
 * with the bi-metallic gold → platinum gradient stroke.
 *
 * Petal groups (drawn one layer at a time on the hero):
 *   group 0 — centre petal
 *   group 1 — inner pair
 *   group 2 — middle pair
 *   group 3 — outer pair
 */

/** [path, groupIndex] — all petals converge at the base point (120,112). */
const PETALS: Array<[string, number]> = [
  // centre petal
  ["M120 18 C104 48 104 84 120 112 C136 84 136 48 120 18 Z", 0],
  // inner pair
  ["M120 112 C104 92 82 66 78 38 C102 54 116 84 120 112 Z", 1],
  ["M120 112 C136 92 158 66 162 38 C138 54 124 84 120 112 Z", 1],
  // middle pair
  ["M120 112 C96 100 60 86 42 60 C74 66 102 88 120 112 Z", 2],
  ["M120 112 C144 100 180 86 198 60 C166 66 138 88 120 112 Z", 2],
  // outer pair
  ["M120 112 C90 110 46 106 16 92 C52 90 92 100 120 112 Z", 3],
  ["M120 112 C150 110 194 106 224 92 C188 90 148 100 120 112 Z", 3],
];

const EASE = [0.22, 0.61, 0.36, 1] as const;

function BiMetalDefs({ id }: { id: string }) {
  return (
    <defs>
      <linearGradient id={id} x1="0%" y1="0%" x2="100%" y2="0%">
        <stop offset="0%" stopColor="#E5B84F" />
        <stop offset="45%" stopColor="#E6C476" />
        <stop offset="100%" stopColor="#E1E0DB" />
      </linearGradient>
    </defs>
  );
}

/**
 * The hero lotus: petals draw themselves open one layer at a time via
 * SVG pathLength (0 → 1), 0.18s stagger between petal groups, ~2s total.
 * With prefers-reduced-motion: a simple opacity fade instead.
 */
export function LotusDraw({
  className = "",
  gradientId = "lotus-draw-gradient",
}: {
  className?: string;
  gradientId?: string;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <svg
      viewBox="0 0 240 124"
      fill="none"
      className={className}
      role="img"
      aria-label="Glowaura lotus çiçeği çizimi"
    >
      <BiMetalDefs id={gradientId} />
      {PETALS.map(([d, group], i) =>
        reduceMotion ? (
          <motion.path
            key={i}
            d={d}
            stroke={`url(#${gradientId})`}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.9, delay: 0.2 + group * 0.18, ease: EASE }}
          />
        ) : (
          <motion.path
            key={i}
            d={d}
            stroke={`url(#${gradientId})`}
            strokeWidth="1.4"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0, opacity: 0 }}
            animate={{ pathLength: 1, opacity: 1 }}
            transition={{
              pathLength: {
                duration: 1.3,
                delay: 0.3 + group * 0.18,
                ease: EASE,
              },
              opacity: { duration: 0.3, delay: 0.3 + group * 0.18 },
            }}
          />
        )
      )}
    </svg>
  );
}

/** Static lotus outline — navbar mark, footer, watermarks. */
export function LotusStatic({
  className = "",
  gradientId = "lotus-static-gradient",
  strokeWidth = 1.4,
  monochrome,
}: {
  className?: string;
  gradientId?: string;
  strokeWidth?: number;
  /** pass a colour to bypass the gradient (e.g. faint watermarks) */
  monochrome?: string;
}) {
  return (
    <svg viewBox="0 0 240 124" fill="none" className={className} aria-hidden="true">
      {!monochrome && <BiMetalDefs id={gradientId} />}
      {PETALS.map(([d], i) => (
        <path
          key={i}
          d={d}
          stroke={monochrome ?? `url(#${gradientId})`}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      ))}
    </svg>
  );
}

/** Small centred lotus divider between sections: fade + gentle 0.92 → 1 scale. */
export function LotusDivider({ id }: { id: string }) {
  return (
    <div className="flex justify-center bg-ink py-14 md:py-20" aria-hidden="true">
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true, margin: "-80px" }}
        transition={{ duration: 0.9, ease: EASE }}
      >
        <LotusStatic gradientId={`divider-${id}`} className="h-7 w-14 opacity-70" />
      </motion.div>
    </div>
  );
}

/** Tiny lotus glyph used as the bullet before eyebrow labels. */
export function LotusGlyph({
  className = "h-3.5 w-7",
  gradientId,
  monochrome,
}: {
  className?: string;
  gradientId?: string;
  monochrome?: string;
}) {
  return (
    <LotusStatic
      className={className}
      gradientId={gradientId}
      monochrome={monochrome}
      strokeWidth={2}
    />
  );
}

/** Eyebrow label: lotus glyph + uppercase Figtree micro-type. */
export function Eyebrow({
  children,
  id,
  light = false,
}: {
  children: React.ReactNode;
  id: string;
  light?: boolean;
}) {
  return (
    <p
      className={`flex items-center justify-center gap-3 font-body text-[11px] font-medium uppercase tracking-eyebrow ${
        light ? "text-[#6B665E]" : "text-muted"
      }`}
    >
      <LotusGlyph gradientId={`eyebrow-${id}`} />
      <span>{children}</span>
    </p>
  );
}

/**
 * The thin circular ring from the logo, used as a frame around the two
 * practitioner portraits.
 */
export function RingFrame({
  children,
  gradientId = "ring-gradient",
}: {
  children: React.ReactNode;
  gradientId?: string;
}) {
  return (
    <div className="relative inline-flex items-center justify-center p-3">
      <svg
        viewBox="0 0 100 100"
        fill="none"
        className="absolute inset-0 h-full w-full"
        aria-hidden="true"
      >
        <BiMetalDefs id={gradientId} />
        <circle cx="50" cy="50" r="49" stroke={`url(#${gradientId})`} strokeWidth="0.5" />
      </svg>
      <div className="overflow-hidden rounded-full">{children}</div>
    </div>
  );
}

/** Shared slow reveal presets. */
export const revealContainer = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.14 } },
};

export const revealChild = {
  hidden: { opacity: 0, y: 24 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: EASE },
  },
};

export { EASE };
