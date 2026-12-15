import React, {useState} from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import {useI18n} from '../i18n/I18nContext';
import {useAppState} from '../state/AppStateContext';
import {SmartAvatar} from '../components/common/SmartAvatar';
import {AppIcon} from '../components/icons/AppIcon';

export function BookingsScreen({onOpenDoctorDetail}) {
  const theme = useTheme();
  const {t} = useI18n();
  const insets = useSafeAreaInsets();
  const {bookings, doctors, openBookingSheet, syncOfflineBookings} =
    useAppState();
  const [syncing, setSyncing] = useState(false);
  const [syncMessage, setSyncMessage] = useState(null);

  const pendingCount = bookings.filter(b => b.status === 'pending_sync').length;

  const handleSync = async () => {
    setSyncing(true);
    setSyncMessage(null);
    const {synced, failed} = await syncOfflineBookings();
    setSyncing(false);
    setSyncMessage(`Synced ${synced}${failed > 0 ? `, ${failed} failed` : ''}`);
  };

  return (
    <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: Math.max(insets.top, theme.spacing.md),
            paddingBottom: theme.spacing.md,
            paddingHorizontal: theme.spacing.md,
            backgroundColor: theme.colors.surface,
            borderBottomColor: theme.colors.border,
          },
        ]}>
        <Text
          style={[
            theme.typography.headline,
            {color: theme.colors.textPrimary, fontWeight: '800'},
          ]}>
          {t.bookingsTitle}
        </Text>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: theme.spacing.md,
          paddingBottom: theme.spacing.xxl,
          gap: theme.spacing.md,
        }}>
        <View style={styles.sectionHeaderRow}>
          <Text
            style={[
              theme.typography.subtitle,
              {color: theme.colors.textPrimary, fontWeight: '700'},
            ]}>
            {t.upcomingBookings}
          </Text>

          {pendingCount > 0 ? (
            <Pressable
              accessibilityRole="button"
              disabled={syncing}
              onPress={handleSync}
              style={[
                styles.syncPill,
                {
                  backgroundColor: theme.colors.accent,
                  borderRadius: theme.radii.pill,
                  minHeight: theme.accessibility.minTouchTarget,
                  paddingHorizontal: theme.spacing.md,
                },
              ]}>
              <AppIcon name="refresh" color={theme.colors.onAccent} size={15} />
              <Text
                style={[
                  theme.typography.caption,
                  {
                    color: theme.colors.onAccent,
                    fontWeight: '700',
                    marginLeft: 6,
                  },
                ]}>
                {syncing
                  ? '...'
                  : `${t.syncQueuedBookings} (${pendingCount})`}
              </Text>
            </Pressable>
          ) : null}
        </View>

        {syncMessage ? (
          <Text
            style={[
              theme.typography.caption,
              {color: theme.colors.primary, fontWeight: '700'},
            ]}>
            {syncMessage}
          </Text>
        ) : null}

        {bookings.length === 0 ? (
          <View
            style={[
              styles.emptyCard,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.md,
                padding: theme.spacing.lg,
              },
            ]}>
            <AppIcon
              name="calendar"
              color={theme.colors.textSecondary}
              size={28}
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
              {t.noBookingsTitle}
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
              {t.noBookingsSubtitle}
            </Text>
          </View>
        ) : (
          <View style={{gap: theme.spacing.sm}}>
            {bookings.map(booking => {
              const isPending = booking.status === 'pending_sync';
              return (
                <View
                  key={booking.id}
                  style={[
                    styles.bookingCard,
                    {
                      backgroundColor: theme.colors.surface,
                      borderColor: isPending
                        ? theme.colors.warning
                        : theme.colors.border,
                      borderRadius: theme.radii.md,
                      padding: theme.spacing.md,
                    },
                  ]}>
                  <View style={styles.bookingTopRow}>
                    <View style={{flex: 1}}>
                      <Text
                        style={[
                          theme.typography.body,
                          {color: theme.colors.textPrimary, fontWeight: '700'},
                        ]}>
                        {booking.doctorName}
                      </Text>
                      <Text
                        style={[
                          theme.typography.caption,
                          {color: theme.colors.textSecondary, marginTop: 2},
                        ]}>
                        {booking.serviceName ?? booking.specialty}
                      </Text>
                    </View>
                    <View
                      style={[
                        styles.statusBadge,
                        {
                          backgroundColor: isPending
                            ? theme.colors.warningSoft
                            : theme.colors.successSoft,
                          borderRadius: theme.radii.pill,
                          paddingHorizontal: theme.spacing.sm,
                          paddingVertical: 4,
                        },
                      ]}>
                      <Text
                        style={[
                          theme.typography.caption,
                          {
                            color: isPending
                              ? theme.colors.warning
                              : theme.colors.success,
                            fontWeight: '800',
                          },
                        ]}>
                        {isPending ? 'QUEUED' : 'CONFIRMED'}
                      </Text>
                    </View>
                  </View>

                  <View
                    style={[
                      styles.bookingMetaRow,
                      {marginTop: theme.spacing.sm},
                    ]}>
                    <Text
                      style={[
                        theme.typography.bodySmall,
                        {color: theme.colors.primary, fontWeight: '700'},
                      ]}>
                      {booking.date} · {booking.startsAt}
                    </Text>
                    <Text
                      style={[
                        theme.typography.bodySmall,
                        {color: theme.colors.textPrimary, fontWeight: '800'},
                      ]}>
                      ₹{booking.feeInr}
                    </Text>
                  </View>

                  <Text
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.textSecondary, marginTop: 4},
                    ]}>
                    {booking.clinicName}
                  </Text>
                </View>
              );
            })}
          </View>
        )}

        <Text
          style={[
            theme.typography.subtitle,
            {
              color: theme.colors.textPrimary,
              fontWeight: '700',
              marginTop: theme.spacing.sm,
            },
          ]}>
          {t.chooseDoctorToBook}
        </Text>

        <View style={{gap: theme.spacing.sm}}>
          {doctors.map(doctor => (
            <Pressable
              key={doctor.id}
              accessibilityRole="button"
              onPress={() => onOpenDoctorDetail(doctor)}
              style={({pressed}) => [
                styles.doctorCard,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radii.md,
                  padding: theme.spacing.md,
                  opacity: pressed ? 0.92 : 1,
                },
              ]}>
              <View style={[styles.doctorRow, {gap: theme.spacing.sm}]}>
                <SmartAvatar
                  name={doctor.name}
                  imageKey={doctor.photoKey}
                  uri={doctor.photoUrl}
                  size={56}
                />
                <View style={{flex: 1}}>
                  <Text
                    style={[
                      theme.typography.body,
                      {color: theme.colors.textPrimary, fontWeight: '700'},
                    ]}>
                    {doctor.name}
                  </Text>
                  <Text
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.textSecondary, marginTop: 2},
                    ]}>
                    {doctor.specialty}
                  </Text>
                  <Text
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.textSecondary, marginTop: 2},
                    ]}>
                    {t.speaks}: {doctor.languages.join(', ')}
                  </Text>
                </View>
                <Text
                  style={[
                    theme.typography.body,
                    {color: theme.colors.primary, fontWeight: '800'},
                  ]}>
                  ₹{doctor.feeInr}
                </Text>
              </View>

              <Pressable
                accessibilityRole="button"
                onPress={() => openBookingSheet(doctor)}
                style={({pressed}) => [
                  styles.bookCta,
                  {
                    backgroundColor: theme.colors.primary,
                    borderRadius: theme.radii.sm,
                    minHeight: theme.accessibility.minTouchTarget,
                    marginTop: theme.spacing.sm,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}>
                <Text
                  style={[
                    theme.typography.bodySmall,
                    {color: theme.colors.onPrimary, fontWeight: '700'},
                  ]}>
                  {t.bookAppointment}
                </Text>
              </Pressable>
            </Pressable>
          ))}
        </View>
      </ScrollView>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  header: {
    borderBottomWidth: 1,
  },
  sectionHeaderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  syncPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
  },
  emptyCard: {
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingCard: {
    borderWidth: 1,
  },
  bookingTopRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 8,
  },
  statusBadge: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  bookingMetaRow: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  doctorCard: {
    borderWidth: 1,
  },
  doctorRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bookCta: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

