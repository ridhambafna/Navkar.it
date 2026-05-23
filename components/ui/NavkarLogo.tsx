"use client";
/**
 * Official NAVKAR.IT logo — accurate SVG recreation.
 *
 * Structure (matches the provided brand image):
 *  • LEFT vertical stroke  — slim serif bar (left side, full height)
 *  • RIGHT vertical stroke — slim serif bar (right side, offset higher)
 *  • Two diagonal ribbon BANDS crossing from top-left to bottom-right
 *  • "NAVKAR.IT" in thin serif text visible in the white gap between the bands
 *
 * All strokes use the same currentColor so the text shows as the
 * same tone against the background inside the ribbon gap (matching
 * the exact look of the official image in both dark and light modes).
 */
import { useTheme } from "@/context/ThemeContext";

interface Props {
  height?: number;
  className?: string;
}

export default function NavkarLogo({ height = 40, className }: Props) {
  const { isDark } = useTheme();
  const c = isDark ? "#F5F5F7" : "#111111";   // single stroke/text color

  const w = Math.round(height * (380 / 420));  // maintain aspect ratio

  return (
    <svg
      width={w}
      height={height}
      viewBox="0 0 380 420"
      fill="none"
      className={className}
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* ── LEFT VERTICAL STROKE ── */}
      <rect x="30" y="90" width="20" height="318" fill={c} />
      {/* Left top serif — full horizontal bar */}
      <rect x="8"  y="74" width="64" height="16" fill={c} />
      {/* Left bottom serif — extends right */}
      <rect x="30" y="408" width="40" height="14" fill={c} />

      {/* ── RIGHT VERTICAL STROKE ── */}
      <rect x="328" y="14" width="20" height="295" fill={c} />
      {/* Right top serif — extends right only (bracket style) */}
      <rect x="328" y="14" width="44" height="14" fill={c} />
      {/* Right bottom serif — extends left */}
      <rect x="290" y="295" width="58" height="14" fill={c} />

      {/* ── UPPER RIBBON BAND ── */}
      {/*   Curves from upper-left (touching left serif) to upper-right  */}
      <path
        d="M8,74 C85,50 285,168 372,182 L372,214 C285,200 85,82 8,106 Z"
        fill={c}
      />

      {/* ── LOWER RIBBON BAND ── */}
      {/*   Curves from lower-left to lower-right (touches right serif)  */}
      <path
        d="M8,162 C85,138 285,254 372,268 L372,300 C285,286 85,170 8,194 Z"
        fill={c}
      />

      {/*
        ── NAVKAR.IT TEXT ──
        Sits in the white gap between the two bands.
        Rotated ~18° to follow the ribbon diagonal.
        Uses fill={c} so it renders as dark text on the
        visible background (cream / dark) inside the gap.
      */}
      <text
        x="190"
        y="194"
        textAnchor="middle"
        fill={c}
        fontFamily="Georgia, 'Times New Roman', serif"
        fontSize="25"
        letterSpacing="3.5"
        fontWeight="300"
        transform="rotate(18, 190, 194)"
      >
        NAVKAR.IT
      </text>
    </svg>
  );
}
