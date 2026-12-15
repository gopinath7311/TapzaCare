import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import {useI18n} from '../i18n/I18nContext';
import {useAppState} from '../state/AppStateContext';
import {SmartAvatar} from '../components/common/SmartAvatar';
import {AppIcon} from '../components/icons/AppIcon';

export function DoctorDetailScreen({doctorId, onGoBack}) {
  const theme = useTheme();
  const {t} = useI18n();
  const insets = useSafeAreaInsets();
  const {doctors, openBookingSheet} = useAppState();

  const doctor = doctors.find(d => d.id === doctorId) ?? doctors[0];

  if (!doctor) {
    return (
      <View
        style={[
          styles.centered,
          {backgroundColor: theme.colors.background, padding: theme.spacing.lg},
        ]}>
        <Text style={[theme.typography.body, {color: theme.colors.textPrimary}]}>
          Doctor details unavailable
        </Text>
      </View>
    );
  }

  return (
    <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
      <View
        style={[
          styles.header,
          {
            paddingTop: Math.max(insets.top, theme.spacing.sm),
            paddingBottom: theme.spacing.sm,
            paddingHorizontal: theme.spacing.md,
            backgroundColor: theme.colors.surface,
            borderBottomColor: theme.colors.border,
          },
        ]}>
        <Pressable
          accessibilityRole="button"
          accessibilityLabel="Back"
          onPress={onGoBack}
          style={[
            styles.backBtn,
            {
              minWidth: theme.accessibility.minTouchTarget,
              minHeight: theme.accessibility.minTouchTarget,
            },
          ]}>
          <AppIcon
            name="chevron-left"
            color={theme.colors.textPrimary}
            size={24}
          />
        </Pressable>
        <Text
          numberOfLines={1}
          style={[
            theme.typography.subtitle,
            {color: theme.colors.textPrimary, fontWeight: '700', flex: 1},
          ]}>
          {doctor.name}
        </Text>
      </View>

      <ScrollView
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
          paddingBottom: theme.spacing.xxl,
        }}>
        <View
          style={[
            styles.heroCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.lg,
            },
          ]}>
          <View style={[styles.topRow, {gap: theme.spacing.md}]}>
            <SmartAvatar
              name={doctor.name}
              imageKey={doctor.photoKey}
              uri={doctor.photoUrl}
              size={74}
            />
            <View style={{flex: 1}}>
              <Text
                style={[
                  theme.typography.title,
                  {color: theme.colors.textPrimary, fontWeight: '800'},
                ]}>
                {doctor.name}
              </Text>
              <Text
                style={[
                  theme.typography.bodySmall,
                  {color: theme.colors.primary, fontWeight: '700', marginTop: 2},
                ]}>
                {doctor.specialty}
              </Text>
              <Text
                style={[
                  theme.typography.caption,
                  {color: theme.colors.textSecondary, marginTop: 4},
                ]}>
                {doctor.clinicName}
              </Text>
            </View>
          </View>

          <View
            style={[
              styles.statsRow,
              {
                borderTopColor: theme.colors.border,
                marginTop: theme.spacing.md,
                paddingTop: theme.spacing.md,
              },
            ]}>
            <View style={styles.statBox}>
              <Text
                style={[
                  theme.typography.caption,
                  {color: theme.colors.textSecondary},
                ]}>
                {t.consultationFee}
              </Text>
              <Text
                style={[
                  theme.typography.title,
                  {color: theme.colors.textPrimary, fontWeight: '800'},
                ]}>
                ₹{doctor.feeInr}
              </Text>
            </View>
            <View style={styles.statBox}>
              <Text
                style={[
                  theme.typography.caption,
                  {color: theme.colors.textSecondary},
                ]}>
                Experience
              </Text>
              <Text
                style={[
                  theme.typography.title,
                  {color: theme.colors.textPrimary, fontWeight: '800'},
                ]}>
                {doctor.experienceYears ?? 12}+ yrs
              </Text>
            </View>
            <View style={styles.statBox}>
              <Text
                style={[
                  theme.typography.caption,
                  {color: theme.colors.textSecondary},
                ]}>
                Rating
              </Text>
              <Text
                style={[
                  theme.typography.title,
                  {color: theme.colors.primary, fontWeight: '800'},
                ]}>
                {doctor.rating ?? 4.8} ★
              </Text>
            </View>
          </View>
        </View>

        <View
          style={[
            styles.infoCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.md,
              padding: theme.spacing.md,
            },
          ]}>
          <Text
            style={[
              theme.typography.bodySmall,
              {color: theme.colors.textSecondary, fontWeight: '600'},
            ]}>
            {t.speaks}
          </Text>
          <View
            style={[
              styles.langRow,
              {marginTop: theme.spacing.xs, gap: theme.spacing.xs},
            ]}>
            {doctor.languages.map(lang => (
              <View
                key={lang}
                style={[
                  styles.langChip,
                  {
                    backgroundColor: theme.colors.primarySoft,
                    borderRadius: theme.radii.pill,
                    paddingHorizontal: theme.spacing.sm,
                    paddingVertical: 6,
                  },
                ]}>
                <Text
                  style={[
                    theme.typography.caption,
                    {color: theme.colors.primary, fontWeight: '700'},
                  ]}>
                  {lang}
                </Text>
              </View>
            ))}
          </View>
        </View>
      </ScrollView>

      <View
        style={[
          styles.footer,
          {
            backgroundColor: theme.colors.surface,
            borderTopColor: theme.colors.border,
            padding: theme.spacing.md,
            paddingBottom: Math.max(insets.bottom, theme.spacing.md),
          },
        ]}>
        <Pressable
          accessibilityRole="button"
          onPress={() => openBookingSheet(doctor)}
          style={({pressed}) => [
            styles.bookBtn,
            {
              backgroundColor: theme.colors.primary,
              borderRadius: theme.radii.md,
              minHeight: 52,
              opacity: pressed ? 0.9 : 1,
            },
          ]}>
          <Text
            style={[
              theme.typography.body,
              {color: theme.colors.onPrimary, fontWeight: '800'},
            ]}>
            {t.bookAppointment} · ₹{doctor.feeInr}
          </Text>
        </Pressable>
      </View>
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  centered: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  header: {
    flexDirection: 'row',
    alignItems: 'center',
    borderBottomWidth: 1,
    gap: 6,
  },
  backBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  heroCard: {
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  statsRow: {
    flexDirection: 'row',
    borderTopWidth: 1,
    justifyContent: 'space-between',
  },
  statBox: {
    flex: 1,
  },
  infoCard: {
    borderWidth: 1,
  },
  langRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  langChip: {},
  footer: {
    borderTopWidth: 1,
  },
  bookBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

