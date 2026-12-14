import AsyncStorage from '@react-native-async-storage/async-storage';
import {ConfigPresetKey, LayoutConfig, validateLayoutConfig} from '../types/config';
import {Booking} from '../types/clinic';
import {LanguageCode} from '../i18n/translations';

const KEYS = {
  CACHED_CONFIG: '@tapzacare/cached_config_v1',
  CONFIG_PRESET: '@tapzacare/config_preset_v1',
  LANGUAGE: '@tapzacare/language_v1',
  BOOKINGS: '@tapzacare/bookings_v1',
  TAKEN_DOSES: '@tapzacare/taken_doses_v1',
  REMINDERS: '@tapzacare/reminders_v1',
} as const;

export type TakenDosesMap = Record<string, Record<string, boolean>>;
export type RemindersMap = Record<string, boolean>;

export async function saveCachedConfig(config: LayoutConfig): Promise<void> {
  await AsyncStorage.setItem(KEYS.CACHED_CONFIG, JSON.stringify(config));
}

export async function loadCachedConfig(): Promise<LayoutConfig | null> {
  const raw = await AsyncStorage.getItem(KEYS.CACHED_CONFIG);
  if (!raw) {
    return null;
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return validateLayoutConfig(parsed);
  } catch {
    return null;
  }
}

export async function saveConfigPreset(preset: ConfigPresetKey): Promise<void> {
  await AsyncStorage.setItem(KEYS.CONFIG_PRESET, preset);
}

export async function loadConfigPreset(): Promise<ConfigPresetKey | null> {
  const value = await AsyncStorage.getItem(KEYS.CONFIG_PRESET);
  if (
    value === 'normal' ||
    value === 'diwali' ||
    value === 'pongal' ||
    value === 'dark'
  ) {
    return value;
  }
  if (value === 'festival') {
    return 'pongal';
  }
  return null;
}

export async function saveLanguagePreference(lang: LanguageCode): Promise<void> {
  await AsyncStorage.setItem(KEYS.LANGUAGE, lang);
}

export async function loadLanguagePreference(): Promise<LanguageCode | null> {
  const value = await AsyncStorage.getItem(KEYS.LANGUAGE);
  if (value === 'en' || value === 'hi' || value === 'te') {
    return value;
  }
  return null;
}

export async function saveBookingsToStorage(bookings: Booking[]): Promise<void> {
  await AsyncStorage.setItem(KEYS.BOOKINGS, JSON.stringify(bookings));
}

export async function loadBookingsFromStorage(): Promise<Booking[]> {
  const raw = await AsyncStorage.getItem(KEYS.BOOKINGS);
  if (!raw) {
    return [];
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed) ? (parsed as Booking[]) : [];
  } catch {
    return [];
  }
}

export async function saveTakenDoses(doses: TakenDosesMap): Promise<void> {
  await AsyncStorage.setItem(KEYS.TAKEN_DOSES, JSON.stringify(doses));
}

export async function loadTakenDoses(): Promise<TakenDosesMap> {
  const raw = await AsyncStorage.getItem(KEYS.TAKEN_DOSES);
  if (!raw) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null
      ? (parsed as TakenDosesMap)
      : {};
  } catch {
    return {};
  }
}

export async function saveRemindersMap(reminders: RemindersMap): Promise<void> {
  await AsyncStorage.setItem(KEYS.REMINDERS, JSON.stringify(reminders));
}

export async function loadRemindersMap(): Promise<RemindersMap> {
  const raw = await AsyncStorage.getItem(KEYS.REMINDERS);
  if (!raw) {
    return {};
  }
  try {
    const parsed: unknown = JSON.parse(raw);
    return typeof parsed === 'object' && parsed !== null
      ? (parsed as RemindersMap)
      : {};
  } catch {
    return {};
  }
}
