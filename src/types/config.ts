export type TabScreenKey = 'home' | 'bookings' | 'prescriptions' | 'profile';

export interface FestivalConfig {
  name: string;
  greeting: string;
  bannerImageUrl: string;
}

export interface RawThemeConfig {
  primary: string;
  secondary: string;
  background: string;
  surface: string;
  textPrimary: string;
  textSecondary: string;
  accent: string;
  isDark?: boolean;
  festival?: FestivalConfig;
}

export interface HeaderConfig {
  style?: 'overlay' | 'solid';
  showThemeToggle?: boolean;
  showLanguageToggle?: boolean;
  locationLabel?: string;
}

export interface TabConfig {
  id: string;
  label: string;
  icon: string;
  screen: TabScreenKey;
}

export type SectionBackgroundKind = 'color' | 'gradient' | 'image';

export interface SectionBackground {
  kind: SectionBackgroundKind;
  value: string;
}

export type KnownSectionType =
  | 'hero_banner'
  | 'category_chips'
  | 'quick_actions'
  | 'service_grid'
  | 'doctor_carousel'
  | 'offer_strip';

export type PastelTone = 'sky' | 'lavender' | 'mint' | 'peach';

export interface HeroBannerItem {
  id: string;
  title: string;
  subtitle: string;
  ctaLabel: string;
  imageUrl?: string;
  imageKey?: string;
  badgeText?: string;
  locationText?: string;
  targetScreen?: TabScreenKey;
  slideDotsCount?: number;
}

export interface CategoryChipItem {
  id: string;
  label: string;
  icon: string;
  filterKey?: string;
  pastelTone?: PastelTone;
}

export interface QuickActionItem {
  id: string;
  label: string;
  subtitle?: string;
  icon: string;
  action: 'book' | 'prescriptions' | 'reminders' | 'family';
  pastelTone?: PastelTone;
  visualKey?: 'stethoscope' | 'pills' | 'clock' | 'hearts';
}

export interface ServiceGridItem {
  id: string;
  name: string;
  category: string;
  priceInr?: number;
  originalPriceInr?: number;
  badge?: string;
  imageUrl?: string;
  imageKey?: string;
  durationLabel?: string;
  doctorId?: string;
  variant?: 'featured' | 'standard';
  subtitle?: string;
  ctaLabel?: string;
  icon?: string;
  pastelTone?: PastelTone;
  tokenCode?: string;
}

export interface DoctorCarouselItem {
  doctorId: string;
  nextAvailableSlot: string;
  highlightTag?: string;
}

export interface OfferStripItem {
  id: string;
  message: string;
  code?: string;
  ctaLabel?: string;
  targetScreen?: TabScreenKey;
  variant?: 'promo_card' | 'strip' | 'compact_banner';
  headlinePrefix?: string;
  headlineAccent?: string;
  subtitle?: string;
  imageKey?: string;
  imagePosition?: 'left' | 'right';
}

export interface SectionConfig {
  id: string;
  type: string;
  background: SectionBackground;
  title?: string;
  subtitle?: string;
  ctaLabel?: string;
  titleIcon?: string;
  columns?: 2 | 3;
  items: unknown[];
}

export interface LayoutConfig {
  version: number;
  theme: RawThemeConfig;
  header?: HeaderConfig;
  tabs: TabConfig[];
  sections: SectionConfig[];
}

export type ConfigPresetKey = 'normal' | 'diwali' | 'pongal' | 'dark';

const VALID_SCREENS: ReadonlySet<string> = new Set([
  'home',
  'bookings',
  'prescriptions',
  'profile',
]);

const VALID_BG_KINDS: ReadonlySet<string> = new Set([
  'color',
  'gradient',
  'image',
]);

const isRecord = (value: unknown): value is Record<string, unknown> =>
  typeof value === 'object' && value !== null && !Array.isArray(value);

const isNonEmptyString = (value: unknown): value is string =>
  typeof value === 'string' && value.trim().length > 0;

/**
 * Validates an untrusted remote/cached/edited LayoutConfig payload.
 * Returns a strongly typed LayoutConfig or throws a descriptive Error.
 * Unknown section types are preserved as-is so the renderer can safely skip them.
 */
export function validateLayoutConfig(input: unknown): LayoutConfig {
  if (!isRecord(input)) {
    throw new Error('Config must be a JSON object');
  }

  if (typeof input.version !== 'number' || !Number.isFinite(input.version)) {
    throw new Error('Config version must be a finite number');
  }

  if (!isRecord(input.theme)) {
    throw new Error('Config theme must be an object');
  }

  const requiredThemeKeys: Array<keyof Omit<RawThemeConfig, 'festival' | 'isDark'>> = [
    'primary',
    'secondary',
    'background',
    'surface',
    'textPrimary',
    'textSecondary',
    'accent',
  ];

  for (const key of requiredThemeKeys) {
    if (!isNonEmptyString(input.theme[key])) {
      throw new Error(`Config theme.${key} must be a non-empty string`);
    }
  }

  let festival: FestivalConfig | undefined;
  if (input.theme.festival !== undefined) {
    if (!isRecord(input.theme.festival)) {
      throw new Error('Config theme.festival must be an object when present');
    }
    if (
      !isNonEmptyString(input.theme.festival.name) ||
      !isNonEmptyString(input.theme.festival.greeting) ||
      typeof input.theme.festival.bannerImageUrl !== 'string'
    ) {
      throw new Error('Config theme.festival has invalid fields');
    }
    festival = {
      name: input.theme.festival.name,
      greeting: input.theme.festival.greeting,
      bannerImageUrl: input.theme.festival.bannerImageUrl,
    };
  }

  let header: HeaderConfig | undefined;
  if (isRecord(input.header)) {
    header = {
      style:
        input.header.style === 'overlay' || input.header.style === 'solid'
          ? input.header.style
          : undefined,
      showThemeToggle:
        typeof input.header.showThemeToggle === 'boolean'
          ? input.header.showThemeToggle
          : undefined,
      showLanguageToggle:
        typeof input.header.showLanguageToggle === 'boolean'
          ? input.header.showLanguageToggle
          : undefined,
      locationLabel:
        typeof input.header.locationLabel === 'string'
          ? input.header.locationLabel
          : undefined,
    };
  }

  if (!Array.isArray(input.tabs) || input.tabs.length === 0) {
    throw new Error('Config tabs must be a non-empty array');
  }

  const tabs: TabConfig[] = input.tabs.map((rawTab, index) => {
    if (!isRecord(rawTab)) {
      throw new Error(`Config tabs[${index}] must be an object`);
    }
    if (
      !isNonEmptyString(rawTab.id) ||
      !isNonEmptyString(rawTab.label) ||
      !isNonEmptyString(rawTab.icon) ||
      typeof rawTab.screen !== 'string' ||
      !VALID_SCREENS.has(rawTab.screen)
    ) {
      throw new Error(`Config tabs[${index}] is invalid`);
    }
    return {
      id: rawTab.id,
      label: rawTab.label,
      icon: rawTab.icon,
      screen: rawTab.screen as TabScreenKey,
    };
  });

  if (!Array.isArray(input.sections)) {
    throw new Error('Config sections must be an array');
  }

  const sections: SectionConfig[] = input.sections.map((rawSection, index) => {
    if (!isRecord(rawSection)) {
      throw new Error(`Config sections[${index}] must be an object`);
    }
    if (!isNonEmptyString(rawSection.id) || !isNonEmptyString(rawSection.type)) {
      throw new Error(`Config sections[${index}] must have id and type`);
    }
    if (
      !isRecord(rawSection.background) ||
      typeof rawSection.background.kind !== 'string' ||
      !VALID_BG_KINDS.has(rawSection.background.kind) ||
      !isNonEmptyString(rawSection.background.value)
    ) {
      throw new Error(`Config sections[${index}].background is invalid`);
    }
    if (!Array.isArray(rawSection.items)) {
      throw new Error(`Config sections[${index}].items must be an array`);
    }

    return {
      id: rawSection.id,
      type: rawSection.type,
      background: {
        kind: rawSection.background.kind as SectionBackgroundKind,
        value: rawSection.background.value,
      },
      title: typeof rawSection.title === 'string' ? rawSection.title : undefined,
      subtitle:
        typeof rawSection.subtitle === 'string'
          ? rawSection.subtitle
          : undefined,
      ctaLabel:
        typeof rawSection.ctaLabel === 'string'
          ? rawSection.ctaLabel
          : undefined,
      titleIcon:
        typeof rawSection.titleIcon === 'string'
          ? rawSection.titleIcon
          : undefined,
      columns:
        rawSection.columns === 2 || rawSection.columns === 3
          ? rawSection.columns
          : undefined,
      items: rawSection.items,
    };
  });

  return {
    version: input.version,
    theme: {
      primary: input.theme.primary as string,
      secondary: input.theme.secondary as string,
      background: input.theme.background as string,
      surface: input.theme.surface as string,
      textPrimary: input.theme.textPrimary as string,
      textSecondary: input.theme.textSecondary as string,
      accent: input.theme.accent as string,
      isDark: typeof input.theme.isDark === 'boolean' ? input.theme.isDark : undefined,
      festival,
    },
    header,
    tabs,
    sections,
  };
}
