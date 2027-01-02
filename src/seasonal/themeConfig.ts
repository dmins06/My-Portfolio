export type SeasonalTheme = 'default' | 'tet-2027';

export const TET_2027_PALETTE = {
  deepBurgundy: '#4A0D18',
  imperialRed: '#821F2D',
  tetRed: '#B52A32',
  maiBlossomYellow: '#F5C542',
  antiqueGold: '#C9A45C',
  warmIvory: '#F7EFE8',
  darkInk: '#171313',
} as const;

export const DEFAULT_ASSETS = {
  plate: '/hero-plate.jpg',
  cut: '/hero-cut.png',
} as const;

export const TET_2027_ASSETS = {
  plate: '/seasonal/tet-2027/hero-plate-tet.webp',
  cut: '/seasonal/tet-2027/hero-cut-tet.webp',
} as const;

export const TET_2027_GREETING = {
  en: {
    eyebrow: 'DIMINN. — TẾT 2027',
    tagline: 'Rooted in tradition. Built for the future.',
    wish: 'Chúc Mừng Năm Mới',
  },
  vi: {
    eyebrow: 'DIMINN. — TẾT ĐINH MÙI 2027',
    tagline: 'Gìn giữ bản sắc. Kiến tạo tương lai.',
    wish: 'Chúc Mừng Năm Mới',
  },
} as const;

const VALID_THEMES: ReadonlySet<string> = new Set<SeasonalTheme>(['default', 'tet-2027']);

function normalizeTheme(value: string | null | undefined): SeasonalTheme | null {
  if (!value) return null;
  const trimmed = value.trim().toLowerCase();
  return VALID_THEMES.has(trimmed) ? (trimmed as SeasonalTheme) : null;
}

/**
 * Resolves the active seasonal theme.
 * Priority:
 * 1. URL query parameter `?theme=default` or `?theme=tet-2027` (for instant QA / preview)
 * 2. Vite environment variable `VITE_SEASONAL_THEME`
 * 3. Fallback to `'tet-2027'` on the seasonal edition branch
 */
export function resolveSeasonalTheme(): SeasonalTheme {
  if (typeof window !== 'undefined') {
    const urlTheme = normalizeTheme(new URLSearchParams(window.location.search).get('theme'));
    if (urlTheme) return urlTheme;
  }

  const envTheme = normalizeTheme(import.meta.env.VITE_SEASONAL_THEME);
  if (envTheme) return envTheme;

  return 'tet-2027';
}

export function isTet2027Theme(theme: SeasonalTheme): boolean {
  return theme === 'tet-2027';
}
