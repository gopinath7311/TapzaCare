import {
  Booking,
  BookingRequestPayload,
  Doctor,
  Prescription,
  Slot,
} from '../types/clinic';
import {LayoutConfig} from '../types/config';
import {mockTapzaServer} from '../mock/mockServer';
import {loadCachedConfig, saveCachedConfig} from './storage';

export interface ConfigFetchResult {
  config: LayoutConfig;
  fromCache: boolean;
  errorMessage?: string;
}

export async function fetchLayoutConfigWithFallback(): Promise<ConfigFetchResult> {
  try {
    const config = await mockTapzaServer.getConfig();
    await saveCachedConfig(config).catch(() => {});
    return {config, fromCache: false};
  } catch (error) {
    const message =
      error instanceof Error ? error.message : 'Failed to fetch layout config';
    const cached = await loadCachedConfig();
    if (cached) {
      return {
        config: cached,
        fromCache: true,
        errorMessage: message,
      };
    }
    throw error;
  }
}

export async function fetchDoctors(): Promise<Doctor[]> {
  return mockTapzaServer.getDoctors();
}

export function getSlotsSync(doctorId: string, date: string): Slot[] {
  return mockTapzaServer.getSlotsSync(doctorId, date);
}

export async function fetchSlots(doctorId: string, date: string): Promise<Slot[]> {
  return mockTapzaServer.getSlots(doctorId, date);
}

export async function submitBooking(
  payload: BookingRequestPayload,
  serviceName?: string,
): Promise<Booking> {
  return mockTapzaServer.createBooking(payload, serviceName);
}

export async function fetchPrescriptions(): Promise<Prescription[]> {
  return mockTapzaServer.getPrescriptions();
}
