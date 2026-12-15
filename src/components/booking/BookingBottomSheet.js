import React, {useCallback, useEffect, useMemo, useRef, useState} from 'react';
import {
  BackHandler,
  Pressable,
  ScrollView,
  StyleSheet,
  Text,
  useWindowDimensions,
  View,
} from 'react-native';
import {Gesture, GestureDetector} from 'react-native-gesture-handler';
import Animated, {
  Easing,
  cancelAnimation,
  runOnJS,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../../theme/ThemeContext';
import {useI18n} from '../../i18n/I18nContext';
import {useAppState} from '../../state/AppStateContext';
import {fetchSlots, getSlotsSync} from '../../services/apiClient';
import {getUpcomingDates} from '../../mock/mockServer';
import {SmartAvatar} from '../common/SmartAvatar';
import {SlotsSkeleton} from '../common/SkeletonLoader';
import {SuccessAnimation} from '../common/SuccessAnimation';
import {AppIcon} from '../icons/AppIcon';

const OPEN_DURATION_MS = 210;
const CLOSE_DURATION_MS = 160;

const WEEKDAYS = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];
const MONTHS = [
  'Jan',
  'Feb',
  'Mar',
  'Apr',
  'May',
  'Jun',
  'Jul',
  'Aug',
  'Sep',
  'Oct',
  'Nov',
  'Dec',
];

function formatDateChip(isoDate, index, todayLabel, tomorrowLabel) {
  const [y, m, d] = isoDate.split('-').map(Number);
  const dt = new Date(y, (m ?? 1) - 1, d ?? 1);
  const weekday = WEEKDAYS[dt.getDay()] ?? '';
  const dayNum = `${String(dt.getDate()).padStart(2, '0')} ${MONTHS[dt.getMonth()] ?? ''}`;
  if (index === 0) {
    return {top: todayLabel, bottom: dayNum};
  }
  if (index === 1) {
    return {top: tomorrowLabel, bottom: dayNum};
  }
  return {top: weekday, bottom: dayNum};
}

export function BookingBottomSheet({onNavigateToBookings}) {
  const {bookingTarget, closeBookingSheet} = useAppState();

  if (!bookingTarget) {
    return null;
  }

  return (
    <BookingBottomSheetContent
      key={`${bookingTarget.doctor.id}_${bookingTarget.serviceName ?? ''}`}
      bookingTarget={bookingTarget}
      closeBookingSheet={closeBookingSheet}
      onNavigateToBookings={onNavigateToBookings}
    />
  );
}

function BookingBottomSheetContent({
  bookingTarget,
  closeBookingSheet,
  onNavigateToBookings,
}) {
  const theme = useTheme();
  const {t} = useI18n();
  const insets = useSafeAreaInsets();
  const {height: windowHeight} = useWindowDimensions();
  const sheetHeight = Math.min(windowHeight * 0.88, 680);
  const {createOptimisticBooking, networkSettings, queueOfflineBooking} =
    useAppState();

  const {doctor, serviceName} = bookingTarget;
  const dates = useMemo(() => getUpcomingDates(6), []);
  const firstDate = dates[0] ?? '';
  const shouldFetchAsync =
    networkSettings.slowLatency || networkSettings.failSlotsFetch;

  const [selectedDate, setSelectedDate] = useState(firstDate);
  const [slots, setSlots] = useState(() =>
    shouldFetchAsync ? [] : getSlotsSync(doctor.id, firstDate),
  );
  const [slotsLoading, setSlotsLoading] = useState(shouldFetchAsync);
  const [slotsError, setSlotsError] = useState(null);
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [submitting, setSubmitting] = useState(false);
  const [bookingError, setBookingError] = useState(null);
  const [confirmedBooking, setConfirmedBooking] = useState(null);
  const [queuedBooking, setQueuedBooking] = useState(null);

  const translateY = useSharedValue(sheetHeight);
  const backdropOpacity = useSharedValue(0);
  const dragStartY = useSharedValue(0);
  const isClosingShared = useSharedValue(false);
  const isClosingRef = useRef(false);
  const closeTimerRef = useRef(null);
  const isMountedRef = useRef(true);

  const finishClose = useCallback(() => {
    if (closeTimerRef.current) {
      clearTimeout(closeTimerRef.current);
      closeTimerRef.current = null;
    }
    if (isMountedRef.current) {
      closeBookingSheet();
    }
  }, [closeBookingSheet]);

  const animateClose = useCallback(() => {
    if (isClosingRef.current) {
      return;
    }
    isClosingRef.current = true;
    isClosingShared.value = true;
    cancelAnimation(backdropOpacity);
    cancelAnimation(translateY);
    backdropOpacity.value = withTiming(0, {
      duration: CLOSE_DURATION_MS,
      easing: Easing.in(Easing.quad),
    });
    translateY.value = withTiming(
      sheetHeight,
      {duration: CLOSE_DURATION_MS, easing: Easing.in(Easing.cubic)},
      () => {
        runOnJS(finishClose)();
      },
    );
    closeTimerRef.current = setTimeout(finishClose, CLOSE_DURATION_MS + 45);
  }, [
    backdropOpacity,
    finishClose,
    isClosingShared,
    sheetHeight,
    translateY,
  ]);

  const loadSlotsForDate = useCallback(
    async (doctorId, date) => {
      setSlotsError(null);
      setSelectedSlot(null);
      if (!networkSettings.slowLatency && !networkSettings.failSlotsFetch) {
        setSlotsLoading(false);
        setSlots(getSlotsSync(doctorId, date));
        return;
      }
      setSlotsLoading(true);
      try {
        const result = await fetchSlots(doctorId, date);
        if (isMountedRef.current) {
          setSlots(result);
        }
      } catch (err) {
        if (isMountedRef.current) {
          setSlotsError(
            err instanceof Error ? err.message : 'Could not load slots',
          );
        }
      } finally {
        if (isMountedRef.current) {
          setSlotsLoading(false);
        }
      }
    },
    [networkSettings.failSlotsFetch, networkSettings.slowLatency],
  );

  useEffect(() => {
    isMountedRef.current = true;
    const rafId = requestAnimationFrame(() => {
      if (isClosingRef.current) {
        return;
      }
      cancelAnimation(backdropOpacity);
      cancelAnimation(translateY);
      backdropOpacity.value = withTiming(1, {
        duration: OPEN_DURATION_MS,
        easing: Easing.out(Easing.quad),
      });
      translateY.value = withTiming(0, {
        duration: OPEN_DURATION_MS,
        easing: Easing.out(Easing.cubic),
      });
    });

    if (shouldFetchAsync) {
      loadSlotsForDate(doctor.id, firstDate);
    }

    const backSub = BackHandler.addEventListener('hardwareBackPress', () => {
      animateClose();
      return true;
    });

    return () => {
      isMountedRef.current = false;
      cancelAnimationFrame(rafId);
      cancelAnimation(backdropOpacity);
      cancelAnimation(translateY);
      if (closeTimerRef.current) {
        clearTimeout(closeTimerRef.current);
        closeTimerRef.current = null;
      }
      backSub.remove();
    };
  }, [
    animateClose,
    backdropOpacity,
    doctor.id,
    firstDate,
    loadSlotsForDate,
    shouldFetchAsync,
    translateY,
  ]);

  const panGesture = useMemo(
    () =>
      Gesture.Pan()
        .activeOffsetY(6)
        .onStart(() => {
          if (isClosingShared.value) {
            return;
          }
          cancelAnimation(translateY);
          dragStartY.value = translateY.value;
        })
        .onUpdate(event => {
          if (isClosingShared.value) {
            return;
          }
          const next = dragStartY.value + event.translationY;
          translateY.value = Math.max(-24, next);
        })
        .onEnd(event => {
          if (isClosingShared.value) {
            return;
          }
          if (event.translationY > 100 || event.velocityY > 600) {
            isClosingShared.value = true;
            cancelAnimation(backdropOpacity);
            cancelAnimation(translateY);
            backdropOpacity.value = withTiming(0, {
              duration: CLOSE_DURATION_MS,
              easing: Easing.in(Easing.quad),
            });
            translateY.value = withTiming(
              sheetHeight,
              {duration: CLOSE_DURATION_MS, easing: Easing.in(Easing.cubic)},
              () => {
                runOnJS(finishClose)();
              },
            );
          } else {
            translateY.value = withTiming(0, {
              duration: 150,
              easing: Easing.out(Easing.cubic),
            });
          }
        }),
    [
      backdropOpacity,
      dragStartY,
      finishClose,
      isClosingShared,
      sheetHeight,
      translateY,
    ],
  );

  const backdropAnimatedStyle = useAnimatedStyle(() => ({
    opacity: backdropOpacity.value,
  }));

  const sheetAnimatedStyle = useAnimatedStyle(() => ({
    transform: [{translateY: translateY.value}],
  }));

  const handleConfirm = async () => {
    if (!selectedSlot || submitting) {
      return;
    }
    setSubmitting(true);
    setBookingError(null);

    const result = await createOptimisticBooking({
      doctor,
      slotId: selectedSlot.id,
      date: selectedDate,
      startsAt: selectedSlot.startsAt,
      endsAt: selectedSlot.endsAt,
      serviceName,
    });

    setSubmitting(false);

    if (result.ok) {
      setConfirmedBooking(result.booking);
      return;
    }

    if (result.status === 409) {
      setBookingError({
        status: 409,
        message: t.slotUnavailableError,
      });
      loadSlotsForDate(doctor.id, selectedDate);
    } else {
      setBookingError({
        status: result.status,
        message: t.networkBookingError,
      });
    }
  };

  const handleQueueOffline = () => {
    if (!selectedSlot) {
      return;
    }
    const queued = queueOfflineBooking({
      doctor,
      slotId: selectedSlot.id,
      date: selectedDate,
      startsAt: selectedSlot.startsAt,
      endsAt: selectedSlot.endsAt,
      serviceName,
    });
    setBookingError(null);
    setQueuedBooking(queued);
  };

  const finishedBooking = confirmedBooking ?? queuedBooking;

  return (
    <View style={styles.modalRoot} pointerEvents="box-none">
      <Animated.View
        style={[
          styles.backdrop,
          {backgroundColor: theme.colors.overlay},
          backdropAnimatedStyle,
        ]}>
        <Pressable
          accessibilityLabel="Close booking sheet"
          onPress={animateClose}
          style={StyleSheet.absoluteFill}
        />
      </Animated.View>

      <Animated.View
        style={[
          styles.sheet,
          {
            height: sheetHeight,
            backgroundColor: theme.colors.surface,
            borderTopLeftRadius: theme.radii.xl,
            borderTopRightRadius: theme.radii.xl,
            paddingBottom: Math.max(insets.bottom, theme.spacing.md),
          },
          sheetAnimatedStyle,
        ]}>
          <GestureDetector gesture={panGesture}>
            <View style={[styles.handleArea, {paddingVertical: theme.spacing.sm}]}>
              <View
                style={[
                  styles.handleBar,
                  {
                    backgroundColor: theme.colors.border,
                    borderRadius: theme.radii.pill,
                  },
                ]}
              />
            </View>
          </GestureDetector>

          {finishedBooking ? (
            <View
              style={[
                styles.successContainer,
                {paddingHorizontal: theme.spacing.lg},
              ]}>
              <SuccessAnimation />
              <Text
                style={[
                  styles.successTitle,
                  theme.typography.headline,
                  {color: theme.colors.textPrimary, marginTop: theme.spacing.md},
                ]}>
                {queuedBooking ? t.savedToOfflineQueue : t.bookingConfirmedTitle}
              </Text>
              <Text
                style={[
                  styles.successSubtitle,
                  theme.typography.bodySmall,
                  {
                    color: theme.colors.textSecondary,
                    marginTop: theme.spacing.xs,
                  },
                ]}>
                {queuedBooking ? t.queuedForSync : t.bookingConfirmedSubtitle}
              </Text>

              <View
                style={[
                  styles.summaryCard,
                  {
                    backgroundColor: theme.colors.surfaceMuted,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radii.md,
                    padding: theme.spacing.md,
                    marginTop: theme.spacing.lg,
                  },
                ]}>
                <Text
                  style={[
                    theme.typography.body,
                    {color: theme.colors.textPrimary, fontWeight: '700'},
                  ]}>
                  {finishedBooking.doctorName}
                </Text>
                {finishedBooking.serviceName ? (
                  <Text
                    style={[
                      theme.typography.bodySmall,
                      {color: theme.colors.primary, fontWeight: '600', marginTop: 2},
                    ]}>
                    {finishedBooking.serviceName}
                  </Text>
                ) : null}
                <Text
                  style={[
                    theme.typography.bodySmall,
                    {color: theme.colors.textSecondary, marginTop: 4},
                  ]}>
                  {finishedBooking.clinicName}
                </Text>
                <Text
                  style={[
                    theme.typography.body,
                    {
                      color: theme.colors.primary,
                      fontWeight: '800',
                      marginTop: theme.spacing.xs,
                    },
                  ]}>
                  {finishedBooking.date} · {finishedBooking.startsAt} –{' '}
                  {finishedBooking.endsAt} · ₹{finishedBooking.feeInr}
                </Text>
              </View>

              <View
                style={[
                  styles.successActions,
                  {marginTop: theme.spacing.xl, gap: theme.spacing.sm},
                ]}>
                <Pressable
                  accessibilityRole="button"
                  onPress={() => {
                    animateClose();
                    onNavigateToBookings();
                  }}
                  style={({pressed}) => [
                    styles.primaryBtn,
                    {
                      flex: 1,
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.radii.md,
                      minHeight: 48,
                      opacity: pressed ? 0.9 : 1,
                    },
                  ]}>
                  <Text
                    style={[
                      theme.typography.bodySmall,
                      {color: theme.colors.onPrimary, fontWeight: '700'},
                    ]}>
                    {t.viewBookings}
                  </Text>
                </Pressable>
                <Pressable
                  accessibilityRole="button"
                  onPress={animateClose}
                  style={({pressed}) => [
                    styles.secondaryBtn,
                    {
                      flex: 1,
                      borderColor: theme.colors.border,
                      backgroundColor: theme.colors.surfaceMuted,
                      borderRadius: theme.radii.md,
                      minHeight: 48,
                      opacity: pressed ? 0.9 : 1,
                    },
                  ]}>
                  <Text
                    style={[
                      theme.typography.bodySmall,
                      {color: theme.colors.textPrimary, fontWeight: '700'},
                    ]}>
                    {t.done}
                  </Text>
                </Pressable>
              </View>
            </View>
          ) : (
            <ScrollView
              showsVerticalScrollIndicator={false}
              contentContainerStyle={{
                paddingHorizontal: theme.spacing.md,
                paddingBottom: theme.spacing.lg,
              }}>
              <View
                style={[
                  styles.doctorHeader,
                  {
                    backgroundColor: theme.colors.surfaceMuted,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radii.md,
                    padding: theme.spacing.sm,
                    gap: theme.spacing.sm,
                  },
                ]}>
                <SmartAvatar
                  name={doctor.name}
                  imageKey={doctor.photoKey}
                  uri={doctor.photoUrl}
                  size={52}
                />
                <View style={styles.doctorMeta}>
                  {serviceName ? (
                    <Text
                      numberOfLines={1}
                      style={[
                        theme.typography.caption,
                        {color: theme.colors.accent, fontWeight: '800'},
                      ]}>
                      {serviceName}
                    </Text>
                  ) : null}
                  <Text
                    style={[
                      theme.typography.body,
                      {color: theme.colors.textPrimary, fontWeight: '700'},
                    ]}>
                    {doctor.name}
                  </Text>
                  <Text
                    numberOfLines={1}
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.textSecondary},
                    ]}>
                    {doctor.specialty}
                  </Text>
                </View>
                <View style={styles.feeCol}>
                  <Text
                    style={[
                      theme.typography.body,
                      {color: theme.colors.primary, fontWeight: '800'},
                    ]}>
                    ₹{doctor.feeInr}
                  </Text>
                </View>
              </View>

              <Text
                style={[
                  styles.sectionLabel,
                  theme.typography.bodySmall,
                  {
                    color: theme.colors.textPrimary,
                    marginTop: theme.spacing.md,
                    marginBottom: theme.spacing.xs,
                  },
                ]}>
                {t.selectDate}
              </Text>

              <ScrollView
                horizontal
                showsHorizontalScrollIndicator={false}
                contentContainerStyle={{gap: theme.spacing.xs}}>
                {dates.map((isoDate, idx) => {
                  const chip = formatDateChip(isoDate, idx, t.today, t.tomorrow);
                  const active = isoDate === selectedDate;
                  return (
                    <Pressable
                      key={isoDate}
                      accessibilityRole="button"
                      accessibilityState={{selected: active}}
                      onPress={() => {
                        setSelectedDate(isoDate);
                        setBookingError(null);
                        loadSlotsForDate(doctor.id, isoDate);
                      }}
                      style={[
                        styles.dateChip,
                        {
                          minWidth: 76,
                          minHeight: 54,
                          borderRadius: theme.radii.md,
                          paddingHorizontal: theme.spacing.sm,
                          backgroundColor: active
                            ? theme.colors.primary
                            : theme.colors.surfaceMuted,
                          borderColor: active
                            ? theme.colors.primary
                            : theme.colors.border,
                        },
                      ]}>
                      <Text
                        style={[
                          theme.typography.caption,
                          {
                            color: active
                              ? theme.colors.onPrimary
                              : theme.colors.textSecondary,
                            fontWeight: '700',
                          },
                        ]}>
                        {chip.top}
                      </Text>
                      <Text
                        style={[
                          theme.typography.bodySmall,
                          {
                            color: active
                              ? theme.colors.onPrimary
                              : theme.colors.textPrimary,
                            fontWeight: '700',
                          },
                        ]}>
                        {chip.bottom}
                      </Text>
                    </Pressable>
                  );
                })}
              </ScrollView>

              <Text
                style={[
                  styles.sectionLabel,
                  theme.typography.bodySmall,
                  {
                    color: theme.colors.textPrimary,
                    marginTop: theme.spacing.md,
                    marginBottom: theme.spacing.xs,
                  },
                ]}>
                {t.selectTimeSlot}
              </Text>

              {slotsLoading ? (
                <View style={{marginTop: theme.spacing.xs}}>
                  <SlotsSkeleton />
                </View>
              ) : slotsError ? (
                <View
                  style={[
                    styles.stateCard,
                    {
                      backgroundColor: theme.colors.errorSoft,
                      borderColor: theme.colors.error,
                      borderRadius: theme.radii.md,
                      padding: theme.spacing.md,
                    },
                  ]}>
                  <AppIcon name="alert" color={theme.colors.error} size={22} />
                  <Text
                    style={[
                      theme.typography.bodySmall,
                      {
                        color: theme.colors.textPrimary,
                        textAlign: 'center',
                        marginTop: theme.spacing.xs,
                      },
                    ]}>
                    {slotsError}
                  </Text>
                  <Pressable
                    accessibilityRole="button"
                    onPress={() => loadSlotsForDate(doctor.id, selectedDate)}
                    style={[
                      styles.retryBtn,
                      {
                        backgroundColor: theme.colors.error,
                        borderRadius: theme.radii.pill,
                        minHeight: theme.accessibility.minTouchTarget,
                        paddingHorizontal: theme.spacing.lg,
                        marginTop: theme.spacing.sm,
                      },
                    ]}>
                    <Text
                      style={[
                        theme.typography.bodySmall,
                        {color: theme.colors.onPrimary, fontWeight: '700'},
                      ]}>
                      {t.retry}
                    </Text>
                  </Pressable>
                </View>
              ) : slots.length === 0 ? (
                <View
                  style={[
                    styles.stateCard,
                    {
                      backgroundColor: theme.colors.surfaceMuted,
                      borderColor: theme.colors.border,
                      borderRadius: theme.radii.md,
                      padding: theme.spacing.lg,
                    },
                  ]}>
                  <AppIcon
                    name="calendar"
                    color={theme.colors.textSecondary}
                    size={26}
                  />
                  <Text
                    style={[
                      theme.typography.body,
                      {
                        color: theme.colors.textPrimary,
                        fontWeight: '700',
                        marginTop: theme.spacing.xs,
                      },
                    ]}>
                    {t.noSlotsTitle}
                  </Text>
                  <Text
                    style={[
                      theme.typography.bodySmall,
                      {
                        color: theme.colors.textSecondary,
                        textAlign: 'center',
                        marginTop: 4,
                      },
                    ]}>
                    {t.noSlotsSubtitle}
                  </Text>
                </View>
              ) : (
                <View style={[styles.slotGrid, {gap: theme.spacing.xs}]}>
                  {slots.map(slot => {
                    const isSelected = selectedSlot?.id === slot.id;
                    const disabled = !slot.available;
                    return (
                      <Pressable
                        key={slot.id}
                        disabled={disabled}
                        accessibilityRole="button"
                        accessibilityState={{
                          disabled,
                          selected: isSelected,
                        }}
                        onPress={() => {
                          setSelectedSlot(slot);
                          setBookingError(null);
                        }}
                        style={[
                          styles.slotPill,
                          {
                            minHeight: theme.accessibility.minTouchTarget,
                            borderRadius: theme.radii.sm,
                            backgroundColor: disabled
                              ? theme.colors.surfaceMuted
                              : isSelected
                              ? theme.colors.primary
                              : theme.colors.surface,
                            borderColor: disabled
                              ? theme.colors.border
                              : isSelected
                              ? theme.colors.primary
                              : theme.colors.border,
                            opacity: disabled ? 0.5 : 1,
                          },
                        ]}>
                        <Text
                          style={[
                            theme.typography.bodySmall,
                            {
                              color: isSelected
                                ? theme.colors.onPrimary
                                : theme.colors.textPrimary,
                              fontWeight: isSelected ? '800' : '600',
                              textDecorationLine: disabled
                                ? 'line-through'
                                : 'none',
                            },
                          ]}>
                          {slot.startsAt}
                        </Text>
                      </Pressable>
                    );
                  })}
                </View>
              )}

              {bookingError ? (
                <View
                  style={[
                    styles.errorBox,
                    {
                      backgroundColor: theme.colors.errorSoft,
                      borderColor: theme.colors.error,
                      borderRadius: theme.radii.md,
                      padding: theme.spacing.sm,
                      marginTop: theme.spacing.md,
                    },
                  ]}>
                  <Text
                    style={[
                      theme.typography.bodySmall,
                      {color: theme.colors.textPrimary, fontWeight: '600'},
                    ]}>
                    {bookingError.message}
                  </Text>
                  {bookingError.status !== 409 && selectedSlot ? (
                    <Pressable
                      accessibilityRole="button"
                      onPress={handleQueueOffline}
                      style={[
                        styles.offlineQueueBtn,
                        {
                          backgroundColor: theme.colors.accent,
                          borderRadius: theme.radii.sm,
                          minHeight: theme.accessibility.minTouchTarget,
                          marginTop: theme.spacing.xs,
                          paddingHorizontal: theme.spacing.md,
                        },
                      ]}>
                      <Text
                        style={[
                          theme.typography.bodySmall,
                          {color: theme.colors.onAccent, fontWeight: '700'},
                        ]}>
                        {t.saveOfflineQueue}
                      </Text>
                    </Pressable>
                  ) : null}
                </View>
              ) : null}

              <Pressable
                accessibilityRole="button"
                disabled={!selectedSlot || submitting}
                onPress={handleConfirm}
                style={({pressed}) => [
                  styles.confirmCta,
                  {
                    backgroundColor:
                      !selectedSlot || submitting
                        ? theme.colors.skeletonBase
                        : theme.colors.primary,
                    borderRadius: theme.radii.md,
                    minHeight: 52,
                    marginTop: theme.spacing.lg,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}>
                <Text
                  style={[
                    theme.typography.body,
                    {
                      color:
                        !selectedSlot || submitting
                          ? theme.colors.textSecondary
                          : theme.colors.onPrimary,
                      fontWeight: '800',
                    },
                  ]}>
                  {submitting
                    ? t.confirming
                    : selectedSlot
                    ? `${t.confirmBooking} · ${selectedSlot.startsAt}`
                    : t.selectTimeSlot}
                </Text>
              </Pressable>
            </ScrollView>
          )}
        </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  modalRoot: {
    ...StyleSheet.absoluteFillObject,
    justifyContent: 'flex-end',
    zIndex: 999,
    elevation: 24,
  },
  backdrop: {
    ...StyleSheet.absoluteFillObject,
  },
  sheet: {
    width: '100%',
    overflow: 'hidden',
  },
  handleArea: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  handleBar: {
    width: 44,
    height: 5,
  },
  doctorHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  doctorMeta: {
    flex: 1,
  },
  feeCol: {
    alignItems: 'flex-end',
  },
  sectionLabel: {
    fontWeight: '700',
  },
  dateChip: {
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  slotGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  slotPill: {
    width: '31.5%',
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  stateCard: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorBox: {
    borderWidth: 1,
  },
  offlineQueueBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  confirmCta: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  successContainer: {
    flex: 1,
    justifyContent: 'center',
  },
  successTitle: {
    fontWeight: '800',
    textAlign: 'center',
  },
  successSubtitle: {
    textAlign: 'center',
  },
  summaryCard: {
    borderWidth: 1,
  },
  successActions: {
    flexDirection: 'row',
  },
  primaryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  secondaryBtn: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});

