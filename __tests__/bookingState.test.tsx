import React from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';
import {act, renderHook, waitFor} from '@testing-library/react-native';
import {AppStateProvider, useAppState} from '../src/state/AppStateContext';
import {MOCK_DOCTORS} from '../src/mock/data';
import {formatLocalDateISO, mockTapzaServer} from '../src/mock/mockServer';

const wrapper = ({children}: {children: React.ReactNode}) => (
  <AppStateProvider>{children}</AppStateProvider>
);

describe('AppStateContext booking & offline queue', () => {
  beforeEach(async () => {
    await AsyncStorage.clear();
    mockTapzaServer.resetForTests();
  });

  it('confirms a booking optimistically and reconciles with mock server', async () => {
    const {result} = renderHook(() => useAppState(), {wrapper});

    await waitFor(() => expect(result.current.configLoading).toBe(false));

    const doctor = MOCK_DOCTORS[0];
    const today = formatLocalDateISO(new Date());
    const slotId = `${doctor.id}_${today}_09:30`;

    let response: Awaited<
      ReturnType<typeof result.current.createOptimisticBooking>
    >;
    await act(async () => {
      response = await result.current.createOptimisticBooking({
        doctor,
        slotId,
        date: today,
        startsAt: '09:30',
        endsAt: '09:45',
      });
    });

    expect(response!.ok).toBe(true);
    expect(result.current.bookings).toHaveLength(1);
    expect(result.current.bookings[0].status).toBe('confirmed');
  });

  it('rolls back optimistic booking when server returns 409 slot conflict', async () => {
    const {result} = renderHook(() => useAppState(), {wrapper});

    await waitFor(() => expect(result.current.configLoading).toBe(false));

    const doctor = MOCK_DOCTORS[0];
    const today = formatLocalDateISO(new Date());
    // Seeded conflict trap slot in mockServer: doc_rameshwar_<today>_11:15
    const conflictSlotId = `${doctor.id}_${today}_11:15`;

    let response: Awaited<
      ReturnType<typeof result.current.createOptimisticBooking>
    >;
    await act(async () => {
      response = await result.current.createOptimisticBooking({
        doctor,
        slotId: conflictSlotId,
        date: today,
        startsAt: '11:15',
        endsAt: '11:30',
      });
    });

    expect(response!.ok).toBe(false);
    if (!response!.ok) {
      expect(response!.status).toBe(409);
    }
    expect(result.current.bookings).toHaveLength(0);
  });

  it('queues offline booking and syncs it once network recovers', async () => {
    const {result} = renderHook(() => useAppState(), {wrapper});

    await waitFor(() => expect(result.current.configLoading).toBe(false));

    const doctor = MOCK_DOCTORS[1];
    const today = formatLocalDateISO(new Date());
    const slotId = `${doctor.id}_${today}_17:30`;

    act(() => {
      result.current.queueOfflineBooking({
        doctor,
        slotId,
        date: today,
        startsAt: '17:30',
        endsAt: '17:45',
      });
    });

    expect(result.current.bookings).toHaveLength(1);
    expect(result.current.bookings[0].status).toBe('pending_sync');

    let syncSummary: {synced: number; failed: number} = {synced: 0, failed: 0};
    await act(async () => {
      syncSummary = await result.current.syncOfflineBookings();
    });

    expect(syncSummary).toEqual({synced: 1, failed: 0});
    expect(result.current.bookings[0].status).toBe('confirmed');
  });
});

