import React, {createContext, useContext, useMemo} from 'react';
import {FestivalConfig, RawThemeConfig} from '../types/config';
import {NORMAL_DAY_CONFIG} from '../mock/configs';
import {
  ACCESSIBILITY,
  RADII,
  SPACING,
  TYPOGRAPHY,
  isDarkColor,
  mixColors,
  pickReadableTextColor,
  withAlpha,
} from './tokens';

export interface AppTheme {
  colors: {
    primary: string;
    secondary: string;
    background: string;
    surface: string;
    surfaceMuted: string;
    textPrimary: string;
    textSecondary: string;
    accent: string;
    onPrimary: string;
    onSecondary: string;
    onAccent: string;
    border: string;
    primarySoft: string;
    accentSoft: string;
    secondarySoft: string;
    success: string;
    successSoft: string;
    warning: string;
    warningSoft: string;
    error: string;
    errorSoft: string;
    overlay: string;
    scrim: string;
    skeletonBase: string;
    skeletonHighlight: string;
    shadow: string;
    morningBg: string;
    afternoonBg: string;
    nightBg: string;
  };
  isDark: boolean;
  festival?: FestivalConfig;
  spacing: typeof SPACING;
  radii: typeof RADII;
  typography: typeof TYPOGRAPHY;
  accessibility: typeof ACCESSIBILITY;
}

export function buildThemeFromConfig(raw: RawThemeConfig): AppTheme {
  const dark = raw.isDark ?? isDarkColor(raw.background);
  const lightText = dark ? raw.textPrimary : raw.surface;
  const darkText = dark ? raw.background : raw.textPrimary;

  const successBase = mixColors(raw.primary, raw.secondary, 0.2);
  const warningBase = raw.accent;
  const errorBase = mixColors(raw.accent, raw.secondary, 0.35);

  return {
    colors: {
      primary: raw.primary,
      secondary: raw.secondary,
      background: raw.background,
      surface: raw.surface,
      surfaceMuted: mixColors(raw.surface, raw.background, 0.55),
      textPrimary: raw.textPrimary,
      textSecondary: raw.textSecondary,
      accent: raw.accent,
      onPrimary: pickReadableTextColor(raw.primary, lightText, darkText),
      onSecondary: pickReadableTextColor(raw.secondary, lightText, darkText),
      onAccent: pickReadableTextColor(raw.accent, lightText, darkText),
      border: withAlpha(raw.textPrimary, dark ? 0.16 : 0.1),
      primarySoft: withAlpha(raw.primary, dark ? 0.2 : 0.11),
      accentSoft: withAlpha(raw.accent, dark ? 0.22 : 0.13),
      secondarySoft: withAlpha(raw.secondary, dark ? 0.22 : 0.11),
      success: successBase,
      successSoft: withAlpha(successBase, dark ? 0.22 : 0.12),
      warning: warningBase,
      warningSoft: withAlpha(warningBase, dark ? 0.22 : 0.14),
      error: errorBase,
      errorSoft: withAlpha(errorBase, dark ? 0.24 : 0.13),
      overlay: withAlpha(raw.textPrimary, dark ? 0.65 : 0.45),
      scrim: withAlpha(raw.secondary, dark ? 0.72 : 0.56),
      skeletonBase: withAlpha(raw.textPrimary, dark ? 0.12 : 0.08),
      skeletonHighlight: withAlpha(raw.surface, dark ? 0.22 : 0.65),
      shadow: raw.textPrimary,
      morningBg: withAlpha(raw.accent, dark ? 0.18 : 0.1),
      afternoonBg: withAlpha(raw.primary, dark ? 0.18 : 0.1),
      nightBg: withAlpha(raw.secondary, dark ? 0.22 : 0.11),
    },
    isDark: dark,
    festival: raw.festival,
    spacing: SPACING,
    radii: RADII,
    typography: TYPOGRAPHY,
    accessibility: ACCESSIBILITY,
  };
}

const DEFAULT_THEME = buildThemeFromConfig(NORMAL_DAY_CONFIG.theme);

const ThemeContext = createContext<AppTheme>(DEFAULT_THEME);

export function ThemeProvider({
  rawTheme,
  children,
}: {
  rawTheme: RawThemeConfig;
  children: React.ReactNode;
}): React.JSX.Element {
  const theme = useMemo(() => buildThemeFromConfig(rawTheme), [rawTheme]);
  return <ThemeContext.Provider value={theme}>{children}</ThemeContext.Provider>;
}

export function useTheme(): AppTheme {
  return useContext(ThemeContext);
}
