export const SPACING = {
  xxs: 4,
  xs: 8,
  sm: 12,
  md: 16,
  lg: 20,
  xl: 24,
  xxl: 32,
} as const;

export const RADII = {
  xs: 6,
  sm: 10,
  md: 14,
  lg: 20,
  xl: 28,
  pill: 999,
} as const;

export const TYPOGRAPHY = {
  caption: {fontSize: 12, lineHeight: 16},
  bodySmall: {fontSize: 14, lineHeight: 20},
  body: {fontSize: 16, lineHeight: 22},
  subtitle: {fontSize: 18, lineHeight: 24},
  title: {fontSize: 20, lineHeight: 26},
  headline: {fontSize: 24, lineHeight: 30},
  hero: {fontSize: 28, lineHeight: 34},
} as const;

export const ACCESSIBILITY = {
  minTouchTarget: 44,
} as const;

interface RgbColor {
  r: number;
  g: number;
  b: number;
}

export function parseHexColor(hex: string): RgbColor {
  const cleaned = hex.trim().replace('#', '');
  if (cleaned.length === 3) {
    const r = parseInt(cleaned[0] + cleaned[0], 16);
    const g = parseInt(cleaned[1] + cleaned[1], 16);
    const b = parseInt(cleaned[2] + cleaned[2], 16);
    return {
      r: Number.isNaN(r) ? 0 : r,
      g: Number.isNaN(g) ? 0 : g,
      b: Number.isNaN(b) ? 0 : b,
    };
  }
  const full = cleaned.slice(0, 6).padEnd(6, '0');
  const r = parseInt(full.slice(0, 2), 16);
  const g = parseInt(full.slice(2, 4), 16);
  const b = parseInt(full.slice(4, 6), 16);
  return {
    r: Number.isNaN(r) ? 0 : r,
    g: Number.isNaN(g) ? 0 : g,
    b: Number.isNaN(b) ? 0 : b,
  };
}

export function withAlpha(hex: string, alpha: number): string {
  const {r, g, b} = parseHexColor(hex);
  const clamped = Math.max(0, Math.min(1, alpha));
  return `rgba(${r}, ${g}, ${b}, ${clamped})`;
}

export function mixColors(hexA: string, hexB: string, weightB: number): string {
  const a = parseHexColor(hexA);
  const b = parseHexColor(hexB);
  const w = Math.max(0, Math.min(1, weightB));
  const r = Math.round(a.r * (1 - w) + b.r * w);
  const g = Math.round(a.g * (1 - w) + b.g * w);
  const bl = Math.round(a.b * (1 - w) + b.b * w);
  const toHex = (n: number) => n.toString(16).padStart(2, '0');
  return `#${toHex(r)}${toHex(g)}${toHex(bl)}`;
}

export function getRelativeLuminance(hex: string): number {
  const {r, g, b} = parseHexColor(hex);
  const transform = (channel: number) => {
    const srgb = channel / 255;
    return srgb <= 0.03928
      ? srgb / 12.92
      : Math.pow((srgb + 0.055) / 1.055, 2.4);
  };
  return 0.2126 * transform(r) + 0.7152 * transform(g) + 0.0722 * transform(b);
}

export function isDarkColor(hex: string): boolean {
  return getRelativeLuminance(hex) < 0.42;
}

export function pickReadableTextColor(
  backgroundHex: string,
  lightCandidate: string,
  darkCandidate: string,
): string {
  return isDarkColor(backgroundHex) ? lightCandidate : darkCandidate;
}
