import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from 'react';
import {
  Booking,
  Doctor,
  DoseTiming,
  MockNetworkSettings,
  Prescription,
} from '../types/clinic';
import {ConfigPresetKey, LayoutConfig} from '../types/config';
import {NORMAL_DAY_CONFIG} from '../mock/configs';
import {formatLocalDateISO, mockTapzaServer} from '../mock/mockServer';
import {
  fetchDoctors,
  fetchLayoutConfigWithFallback,
  fetchPrescriptions,
  submitBooking,
} from '../services/apiClient';
import {
  loadBookingsFromStorage,
  loadConfigPreset,
  loadRemindersMap,
  loadTakenDoses,
  RemindersMap,
  saveBookingsToStorage,
  saveCachedConfig,
  saveConfigPreset,
  saveRemindersMap,
  saveTakenDoses,
  TakenDosesMap,
} from '../services/storage';

export interface ActiveBookingTarget {
  doctor: Doctor;
  serviceName?: string;
}

interface AppStateContextValue {
  config: LayoutConfig;
  configLoading: boolean;
  configError: string | null;
  configFromCache: boolean;
  activePreset: ConfigPresetKey;
  doctors: Doctor[];
  doctorsLoading: boolean;
  prescriptions: Prescription[];
  prescriptionsLoading: boolean;
  prescriptionsError: string | null;
  bookings: Booking[];
  networkSettings: MockNetworkSettings;
  takenDoses: TakenDosesMap;
  reminders: RemindersMap;
  bookingTarget: ActiveBookingTarget | null;
  selectedCategoryFilter: string | null;
  setSelectedCategoryFilter: (filter: string | null) => void;
  openBookingSheet: (doctor: Doctor, serviceName?: string) => void;
  closeBookingSheet: () => void;
  switchPreset: (preset: ConfigPresetKey) => Promise<void>;
  applyCustomConfig: (rawJson: unknown) => Promise<void>;
  reloadConfig: () => Promise<void>;
  reloadPrescriptions: () => Promise<void>;
  updateNetworkSettings: (patch: Partial<MockNetworkSettings>) => void;
  createOptimisticBooking: (params: {
    doctor: Doctor;
    slotId: string;
    date: string;
    startsAt: string;
    endsAt: string;
    serviceName?: string;
  }) => Promise<{ok: true; booking: Booking} | {ok: false; status: number; message: string}>;
  queueOfflineBooking: (params: {
    doctor: Doctor;
    slotId: string;
    date: string;
    startsAt: string;
    endsAt: string;
    serviceName?: string;
  }) => Booking;
  syncOfflineBookings: () => Promise<{synced: number; failed: number}>;
  toggleDoseTaken: (
    prescriptionId: string,
    medicineId: string,
    timing: DoseTiming,
    date?: string,
  ) => void;
  isDoseTaken: (
    prescriptionId: string,
    medicineId: string,
    timing: DoseTiming,
    date?: string,
  ) => boolean;
  toggleReminder: (prescriptionId: string) => void;
}

const AppStateContext = createContext<AppStateContextValue | null>(null);

export function makeDoseKey(
  prescriptionId: string,
  medicineId: string,
  timing: DoseTiming,
): string {
  return `${prescriptionId}__${medicineId}__${timing}`;
}

export function AppStateProvider({
  children,
}: {
  children: React.ReactNode;
}): React.JSX.Element {
  const [config, setConfig] = useState<LayoutConfig>(NORMAL_DAY_CONFIG);
  const [configLoading, setConfigLoading] = useState<boolean>(true);
  const [configError, setConfigError] = useState<string | null>(null);
  const [configFromCache, setConfigFromCache] = useState<boolean>(false);
  const [activePreset, setActivePreset] = useState<ConfigPresetKey>('normal');

  const [doctors, setDoctors] = useState<Doctor[]>([]);
  const [doctorsLoading, setDoctorsLoading] = useState<boolean>(true);

  const [prescriptions, setPrescriptions] = useState<Prescription[]>([]);
  const [prescriptionsLoading, setPrescriptionsLoading] = useState<boolean>(true);
  const [prescriptionsError, setPrescriptionsError] = useState<string | null>(null);

  const [bookings, setBookings] = useState<Booking[]>([]);
  const [takenDoses, setTakenDoses] = useState<TakenDosesMap>({});
  const [reminders, setReminders] = useState<RemindersMap>({});
  const [networkSettings, setNetworkSettings] = useState<MockNetworkSettings>(() =>
    mockTapzaServer.getNetworkSettings(),
  );
  const [bookingTarget, setBookingTarget] = useState<ActiveBookingTarget | null>(
    null,
  );
  const [selectedCategoryFilter, setSelectedCategoryFilter] = useState<string | null>(
    null,
  );

  const reloadConfig = useCallback(async () => {
    setConfigLoading(true);
    setConfigError(null);
    try {
      const result = await fetchLayoutConfigWithFallback();
      setConfig(result.config);
      setConfigFromCache(result.fromCache);
      setConfigError(result.errorMessage ?? null);
    } catch (err) {
      setConfigFromCache(false);
      setConfigError(
        err instanceof Error ? err.message : 'Unable to fetch remote config',
      );
    } finally {
      setConfigLoading(false);
    }
  }, []);

  const reloadDoctors = useCallback(async () => {
    setDoctorsLoading(true);
    try {
      const list = await fetchDoctors();
      setDoctors(list);
    } finally {
      setDoctorsLoading(false);
    }
  }, []);

  const reloadPrescriptions = useCallback(async () => {
    setPrescriptionsLoading(true);
    setPrescriptionsError(null);
    try {
      const list = await fetchPrescriptions();
      setPrescriptions(list);
    } catch (err) {
      setPrescriptionsError(
        err instanceof Error ? err.message : 'Failed to load prescriptions',
      );
    } finally {
      setPrescriptionsLoading(false);
    }
  }, []);

  useEffect(() => {
    let mounted = true;

    async function bootstrap() {
      const [savedPreset, savedBookings, savedDoses, savedReminders] =
        await Promise.all([
          loadConfigPreset().catch(() => null),
          loadBookingsFromStorage().catch(() => []),
          loadTakenDoses().catch(() => ({})),
          loadRemindersMap().catch(() => ({})),
        ]);

      if (!mounted) {
        return;
      }

      if (savedPreset) {
        mockTapzaServer.setActivePreset(savedPreset);
        setActivePreset(savedPreset);
      }

      setBookings(savedBookings);
      setTakenDoses(savedDoses);
      setReminders(savedReminders);

      await Promise.all([reloadConfig(), reloadDoctors(), reloadPrescriptions()]);
    }

    bootstrap();
    return () => {
      mounted = false;
    };
  }, [reloadConfig, reloadDoctors, reloadPrescriptions]);

  const switchPreset = useCallback(
    async (preset: ConfigPresetKey) => {
      mockTapzaServer.setActivePreset(preset);
      setActivePreset(preset);
      await saveConfigPreset(preset).catch(() => {});
      await reloadConfig();
    },
    [reloadConfig],
  );

  const applyCustomConfig = useCallback(async (rawJson: unknown) => {
    const validated = mockTapzaServer.setCustomConfig(rawJson);
    setConfig(validated);
    setConfigFromCache(false);
    setConfigError(null);
    await saveCachedConfig(validated).catch(() => {});
  }, []);

  const updateNetworkSettings = useCallback(
    (patch: Partial<MockNetworkSettings>) => {
      const updated = mockTapzaServer.setNetworkSettings(patch);
      setNetworkSettings(updated);
    },
    [],
  );

  const openBookingSheet = useCallback((doctor: Doctor, serviceName?: string) => {
    setBookingTarget({doctor, serviceName});
  }, []);

  const closeBookingSheet = useCallback(() => {
    setBookingTarget(null);
  }, []);

  const createOptimisticBooking = useCallback(
    async ({
      doctor,
      slotId,
      date,
      startsAt,
      endsAt,
      serviceName,
    }: {
      doctor: Doctor;
      slotId: string;
      date: string;
      startsAt: string;
      endsAt: string;
      serviceName?: string;
    }) => {
      const tempId = `opt_${Date.now()}`;
      const optimisticBooking: Booking = {
        id: tempId,
        doctorId: doctor.id,
        slotId,
        doctorName: doctor.name,
        specialty: doctor.specialty,
        clinicName: doctor.clinicName ?? 'Tapza Clinic',
        date,
        startsAt,
        endsAt,
        feeInr: doctor.feeInr,
        status: 'confirmed',
        createdAt: new Date().toISOString(),
        serviceName,
      };

      setBookings(prev => [optimisticBooking, ...prev]);

      try {
        const reconciled = await submitBooking(
          {doctorId: doctor.id, slotId},
          serviceName,
        );
        setBookings(prev => {
          const next = prev.map(item => (item.id === tempId ? reconciled : item));
          saveBookingsToStorage(next).catch(() => {});
          return next;
        });
        return {ok: true as const, booking: reconciled};
      } catch (err) {
        // Roll back optimistic item on server conflict or network failure
        setBookings(prev => {
          const next = prev.filter(item => item.id !== tempId);
          saveBookingsToStorage(next).catch(() => {});
          return next;
        });
        const status =
          typeof err === 'object' &&
          err !== null &&
          'status' in err &&
          typeof (err as {status: unknown}).status === 'number'
            ? (err as {status: number}).status
            : 500;
        const message =
          err instanceof Error ? err.message : 'Unable to confirm booking';
        return {ok: false as const, status, message};
      }
    },
    [],
  );

  const queueOfflineBooking = useCallback(
    ({
      doctor,
      slotId,
      date,
      startsAt,
      endsAt,
      serviceName,
    }: {
      doctor: Doctor;
      slotId: string;
      date: string;
      startsAt: string;
      endsAt: string;
      serviceName?: string;
    }): Booking => {
      const queued: Booking = {
        id: `queued_${Date.now()}`,
        doctorId: doctor.id,
        slotId,
        doctorName: doctor.name,
        specialty: doctor.specialty,
        clinicName: doctor.clinicName ?? 'Tapza Clinic',
        date,
        startsAt,
        endsAt,
        feeInr: doctor.feeInr,
        status: 'pending_sync',
        createdAt: new Date().toISOString(),
        serviceName,
      };
      setBookings(prev => {
        const next = [queued, ...prev];
        saveBookingsToStorage(next).catch(() => {});
        return next;
      });
      return queued;
    },
    [],
  );

  const syncOfflineBookings = useCallback(async () => {
    const pending = bookings.filter(b => b.status === 'pending_sync');
    let synced = 0;
    let failed = 0;

    let current = [...bookings];
    for (const item of pending) {
      try {
        const confirmed = await submitBooking(
          {doctorId: item.doctorId, slotId: item.slotId},
          item.serviceName,
        );
        current = current.map(b => (b.id === item.id ? confirmed : b));
        synced += 1;
      } catch {
        failed += 1;
      }
    }

    setBookings(current);
    await saveBookingsToStorage(current).catch(() => {});
    return {synced, failed};
  }, [bookings]);

  const toggleDoseTaken = useCallback(
    (
      prescriptionId: string,
      medicineId: string,
      timing: DoseTiming,
      date = formatLocalDateISO(new Date()),
    ) => {
      const key = makeDoseKey(prescriptionId, medicineId, timing);
      setTakenDoses(prev => {
        const dayMap = prev[date] ?? {};
        const nextDayMap = {...dayMap, [key]: !dayMap[key]};
        const next = {...prev, [date]: nextDayMap};
        saveTakenDoses(next).catch(() => {});
        return next;
      });
    },
    [],
  );

  const isDoseTaken = useCallback(
    (
      prescriptionId: string,
      medicineId: string,
      timing: DoseTiming,
      date = formatLocalDateISO(new Date()),
    ) => {
      const key = makeDoseKey(prescriptionId, medicineId, timing);
      return Boolean(takenDoses[date]?.[key]);
    },
    [takenDoses],
  );

  const toggleReminder = useCallback((prescriptionId: string) => {
    setReminders(prev => {
      const next = {...prev, [prescriptionId]: !prev[prescriptionId]};
      saveRemindersMap(next).catch(() => {});
      return next;
    });
  }, []);

  const value = useMemo<AppStateContextValue>(
    () => ({
      config,
      configLoading,
      configError,
      configFromCache,
      activePreset,
      doctors,
      doctorsLoading,
      prescriptions,
      prescriptionsLoading,
      prescriptionsError,
      bookings,
      networkSettings,
      takenDoses,
      reminders,
      bookingTarget,
      selectedCategoryFilter,
      setSelectedCategoryFilter,
      openBookingSheet,
      closeBookingSheet,
      switchPreset,
      applyCustomConfig,
      reloadConfig,
      reloadPrescriptions,
      updateNetworkSettings,
      createOptimisticBooking,
      queueOfflineBooking,
      syncOfflineBookings,
      toggleDoseTaken,
      isDoseTaken,
      toggleReminder,
    }),
    [
      config,
      configLoading,
      configError,
      configFromCache,
      activePreset,
      doctors,
      doctorsLoading,
      prescriptions,
      prescriptionsLoading,
      prescriptionsError,
      bookings,
      networkSettings,
      takenDoses,
      reminders,
      bookingTarget,
      selectedCategoryFilter,
      openBookingSheet,
      closeBookingSheet,
      switchPreset,
      applyCustomConfig,
      reloadConfig,
      reloadPrescriptions,
      updateNetworkSettings,
      createOptimisticBooking,
      queueOfflineBooking,
      syncOfflineBookings,
      toggleDoseTaken,
      isDoseTaken,
      toggleReminder,
    ],
  );

  return (
    <AppStateContext.Provider value={value}>{children}</AppStateContext.Provider>
  );
}

export function useAppState(): AppStateContextValue {
  const ctx = useContext(AppStateContext);
  if (!ctx) {
    throw new Error('useAppState must be used within AppStateProvider');
  }
  return ctx;
}
