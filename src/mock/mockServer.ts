import {
  Booking,
  BookingRequestPayload,
  Doctor,
  MockNetworkSettings,
  Prescription,
  Slot,
} from '../types/clinic';
import {ConfigPresetKey, LayoutConfig, validateLayoutConfig} from '../types/config';
import {CONFIG_PRESETS} from './configs';
import {BASE_SLOT_WINDOWS, MOCK_DOCTORS, MOCK_PRESCRIPTIONS} from './data';

export class MockHttpError extends Error {
  status: number;
  constructor(status: number, message: string) {
    super(message);
    this.name = 'MockHttpError';
    this.status = status;
  }
}

export function formatLocalDateISO(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function getUpcomingDates(count = 6): string[] {
  const result: string[] = [];
  const today = new Date();
  for (let i = 0; i < count; i += 1) {
    const next = new Date(today);
    next.setDate(today.getDate() + i);
    result.push(formatLocalDateISO(next));
  }
  return result;
}

class MockTapzaServer {
  private activePreset: ConfigPresetKey = 'normal';
  private customConfig: LayoutConfig | null = null;
  private bookedSlotIds = new Set<string>();
  private conflictTrapSlotIds = new Set<string>();
  private networkSettings: MockNetworkSettings = {
    slowLatency: false,
    failConfigFetch: false,
    failSlotsFetch: false,
    failBookingConfirm: false,
    emptyPrescriptions: false,
    emptySlots: false,
  };

  constructor() {
    this.seedPreTakenSlots();
  }

  private seedPreTakenSlots(): void {
    const today = formatLocalDateISO(new Date());
    // Seed realistic busy slots AND one 409 conflict demo slot ("10:30" on today for doc_rameshwar)
    // Wait: we mark "10:00" unavailable on GET, and keep "10:30" seeming available in UI until POST
    // ONLY if desired? Better: let's keep 10:00 visibly unavailable, and let 11:15 on today for doc_rameshwar
    // trigger a realistic race-condition 409 when someone books it (or let user simulate 409 too!).
    this.bookedSlotIds.add(`doc_rameshwar_${today}_10:00`);
    this.bookedSlotIds.add(`doc_lakshmi_${today}_09:30`);
    this.conflictTrapSlotIds.add(`doc_rameshwar_${today}_11:15`);
  }

  resetForTests(): void {
    this.activePreset = 'normal';
    this.customConfig = null;
    this.bookedSlotIds.clear();
    this.conflictTrapSlotIds.clear();
    this.networkSettings = {
      slowLatency: false,
      failConfigFetch: false,
      failSlotsFetch: false,
      failBookingConfirm: false,
      emptyPrescriptions: false,
      emptySlots: false,
    };
    this.seedPreTakenSlots();
  }

  setNetworkSettings(patch: Partial<MockNetworkSettings>): MockNetworkSettings {
    this.networkSettings = {...this.networkSettings, ...patch};
    return this.networkSettings;
  }

  getNetworkSettings(): MockNetworkSettings {
    return {...this.networkSettings};
  }

  setActivePreset(preset: ConfigPresetKey): void {
    this.activePreset = preset;
    this.customConfig = null;
  }

  getActivePreset(): ConfigPresetKey {
    return this.activePreset;
  }

  setCustomConfig(rawConfig: unknown): LayoutConfig {
    const validated = validateLayoutConfig(rawConfig);
    this.customConfig = validated;
    return validated;
  }

  clearCustomConfig(): void {
    this.customConfig = null;
  }

  private async simulateLatency(): Promise<void> {
    if (!this.networkSettings.slowLatency) {
      return;
    }
    await new Promise<void>(resolve => setTimeout(resolve, 2200));
  }

  /**
   * GET /config
   */
  async getConfig(): Promise<LayoutConfig> {
    await this.simulateLatency();
    if (this.networkSettings.failConfigFetch) {
      throw new MockHttpError(503, 'GET /config failed: clinic config service unavailable');
    }
    const source = this.customConfig ?? CONFIG_PRESETS[this.activePreset];
    return validateLayoutConfig(JSON.parse(JSON.stringify(source)));
  }

  /**
   * GET /doctors
   */
  async getDoctors(): Promise<Doctor[]> {
    await this.simulateLatency();
    return MOCK_DOCTORS.map(doc => ({...doc, languages: [...doc.languages]}));
  }

  /**
   * Synchronous slot lookup for instant local rendering when latency simulation is off.
   */
  getSlotsSync(doctorId: string, date: string): Slot[] {
    if (this.networkSettings.emptySlots) {
      return [];
    }

    const doctorExists = MOCK_DOCTORS.some(d => d.id === doctorId);
    if (!doctorExists) {
      return [];
    }

    // Make day index 3 (3 days from today) naturally empty so reviewers can see a natural empty day too!
    const upcoming = getUpcomingDates(6);
    if (date === upcoming[3]) {
      return [];
    }

    return BASE_SLOT_WINDOWS.map(win => {
      const slotId = `${doctorId}_${date}_${win.startsAt}`;
      return {
        id: slotId,
        doctorId,
        startsAt: win.startsAt,
        endsAt: win.endsAt,
        available: !this.bookedSlotIds.has(slotId),
      };
    });
  }

  /**
   * GET /slots?doctorId=&date=YYYY-MM-DD
   */
  async getSlots(doctorId: string, date: string): Promise<Slot[]> {
    await this.simulateLatency();
    if (this.networkSettings.failSlotsFetch) {
      throw new MockHttpError(502, 'GET /slots failed: unable to fetch clinic calendar');
    }
    return this.getSlotsSync(doctorId, date);
  }

  /**
   * POST /bookings { doctorId, slotId } -> Booking (201) | 409 if slot taken
   */
  async createBooking(
    payload: BookingRequestPayload,
    serviceName?: string,
  ): Promise<Booking> {
    await this.simulateLatency();

    if (this.networkSettings.failBookingConfirm) {
      throw new MockHttpError(
        503,
        'POST /bookings failed: network timeout while confirming slot',
      );
    }

    const {doctorId, slotId} = payload;
    const doctor = MOCK_DOCTORS.find(d => d.id === doctorId);
    if (!doctor) {
      throw new MockHttpError(404, 'Doctor not found');
    }

    if (this.bookedSlotIds.has(slotId) || this.conflictTrapSlotIds.has(slotId)) {
      // Once triggered, mark the trap slot visibly unavailable on subsequent GET /slots
      this.bookedSlotIds.add(slotId);
      this.conflictTrapSlotIds.delete(slotId);
      throw new MockHttpError(
        409,
        'Slot already booked by another patient (HTTP 409)',
      );
    }

    const parts = slotId.split('_');
    const startsAt = parts[parts.length - 1] ?? '10:00';
    const date = parts[parts.length - 2] ?? formatLocalDateISO(new Date());
    const matchedWindow = BASE_SLOT_WINDOWS.find(w => w.startsAt === startsAt);

    this.bookedSlotIds.add(slotId);

    return {
      id: `bk_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`,
      doctorId: doctor.id,
      slotId,
      doctorName: doctor.name,
      specialty: doctor.specialty,
      clinicName: doctor.clinicName ?? 'Tapza Clinic',
      date,
      startsAt,
      endsAt: matchedWindow?.endsAt ?? startsAt,
      feeInr: doctor.feeInr,
      status: 'confirmed',
      createdAt: new Date().toISOString(),
      serviceName,
    };
  }

  /**
   * GET /prescriptions
   */
  async getPrescriptions(): Promise<Prescription[]> {
    await this.simulateLatency();
    if (this.networkSettings.emptyPrescriptions) {
      return [];
    }
    return MOCK_PRESCRIPTIONS.map(rx => ({
      ...rx,
      medicines: rx.medicines.map(m => ({...m, timing: [...m.timing]})),
    }));
  }
}

export const mockTapzaServer = new MockTapzaServer();
