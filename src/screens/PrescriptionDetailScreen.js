import React, {useMemo} from 'react';
import {Pressable, ScrollView, StyleSheet, Switch, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import {useI18n} from '../i18n/I18nContext';
import {useAppState} from '../state/AppStateContext';
import {AppIcon} from '../components/icons/AppIcon';

const TIMING_ORDER = ['morning', 'afternoon', 'night'];

export function PrescriptionDetailScreen({prescriptionId, onGoBack}) {
  const theme = useTheme();
  const {t} = useI18n();
  const insets = useSafeAreaInsets();
  const {
    prescriptions,
    isDoseTaken,
    toggleDoseTaken,
    reminders,
    toggleReminder,
  } = useAppState();

  const prescription =
    prescriptions.find(rx => rx.id === prescriptionId) ?? prescriptions[0];

  const grouped = useMemo(() => {
    const map = {
      morning: [],
      afternoon: [],
      night: [],
    };
    if (!prescription) {
      return map;
    }
    for (const med of prescription.medicines) {
      for (const slot of med.timing) {
        map[slot].push(med);
      }
    }
    return map;
  }, [prescription]);

  if (!prescription) {
    return (
      <View
        style={[
          styles.centered,
          {backgroundColor: theme.colors.background, padding: theme.spacing.lg},
        ]}>
        <Text style={[theme.typography.body, {color: theme.colors.textPrimary}]}>
          Prescription not found
        </Text>
      </View>
    );
  }

  let totalDoses = 0;
  let takenCount = 0;
  for (const med of prescription.medicines) {
    for (const slot of med.timing) {
      totalDoses += 1;
      if (isDoseTaken(prescription.id, med.id, slot)) {
        takenCount += 1;
      }
    }
  }
  const progressPct =
    totalDoses > 0 ? Math.round((takenCount / totalDoses) * 100) : 0;
  const reminderActive = Boolean(reminders[prescription.id]);

  const getSlotStyle = timing => {
    switch (timing) {
      case 'morning':
        return {
          label: t.morning,
          icon: 'sun',
          bg: theme.colors.morningBg,
          accent: theme.colors.accent,
          timeWindow: '8:00 AM',
        };
      case 'afternoon':
        return {
          label: t.afternoon,
          icon: 'sunset',
          bg: theme.colors.afternoonBg,
          accent: theme.colors.primary,
          timeWindow: '1:30 PM',
        };
      default:
        return {
          label: t.night,
          icon: 'moon',
          bg: theme.colors.nightBg,
          accent: theme.colors.secondary,
          timeWindow: '9:00 PM',
        };
    }
  };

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
        <View style={{flex: 1}}>
          <Text
            numberOfLines={1}
            style={[
              theme.typography.subtitle,
              {color: theme.colors.textPrimary, fontWeight: '700'},
            ]}>
            {prescription.patientName ?? prescription.doctorName}
          </Text>
          <Text
            numberOfLines={1}
            style={[
              theme.typography.caption,
              {color: theme.colors.textSecondary},
            ]}>
            {prescription.clinicName}
          </Text>
        </View>
      </View>

      <ScrollView
        showsVerticalScrollIndicator={false}
        contentContainerStyle={{
          padding: theme.spacing.md,
          gap: theme.spacing.md,
          paddingBottom: theme.spacing.xxl,
        }}>
        <View
          style={[
            styles.summaryCard,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.md,
            },
          ]}>
          <Text
            style={[
              theme.typography.body,
              {color: theme.colors.textPrimary, fontWeight: '800'},
            ]}>
            {prescription.diagnosis ?? 'Clinic Prescription'}
          </Text>
          <Text
            style={[
              theme.typography.caption,
              {color: theme.colors.textSecondary, marginTop: 2},
            ]}>
            {prescription.doctorName} · Issued {prescription.issuedAt}
          </Text>

          <View style={[styles.progressMeta, {marginTop: theme.spacing.md}]}>
            <Text
              style={[
                theme.typography.bodySmall,
                {color: theme.colors.primary, fontWeight: '700'},
              ]}>
              {takenCount}/{totalDoses} {t.dosesCompletedToday}
            </Text>
            <Text
              style={[
                theme.typography.bodySmall,
                {color: theme.colors.primary, fontWeight: '800'},
              ]}>
              {progressPct}%
            </Text>
          </View>

          <View
            style={[
              styles.progressTrack,
              {
                backgroundColor: theme.colors.skeletonBase,
                borderRadius: theme.radii.pill,
                marginTop: theme.spacing.xs,
              },
            ]}>
            <View
              style={[
                styles.progressFill,
                {
                  width: `${progressPct}%`,
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.radii.pill,
                },
              ]}
            />
          </View>

          <View
            style={[
              styles.reminderRow,
              {
                borderTopColor: theme.colors.border,
                marginTop: theme.spacing.md,
                paddingTop: theme.spacing.sm,
              },
            ]}>
            <View style={styles.reminderLabelWrap}>
              <AppIcon name="bell" color={theme.colors.accent} size={18} />
              <Text
                style={[
                  theme.typography.bodySmall,
                  {
                    color: theme.colors.textPrimary,
                    fontWeight: '600',
                    marginLeft: 8,
                  },
                ]}>
                {reminderActive ? t.reminderEnabled : t.reminderDisabled}
              </Text>
            </View>
            <Switch
              value={reminderActive}
              onValueChange={() => toggleReminder(prescription.id)}
              trackColor={{
                false: theme.colors.border,
                true: theme.colors.primary,
              }}
              thumbColor={theme.colors.surface}
            />
          </View>
        </View>

        {TIMING_ORDER.map(timing => {
          const meds = grouped[timing];
          if (meds.length === 0) {
            return null;
          }
          const meta = getSlotStyle(timing);

          return (
            <View
              key={timing}
              style={[
                styles.bandCard,
                {
                  backgroundColor: meta.bg,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radii.lg,
                  padding: theme.spacing.md,
                  gap: theme.spacing.sm,
                },
              ]}>
              <View style={styles.bandHeader}>
                <View style={styles.bandTitleRow}>
                  <AppIcon name={meta.icon} color={meta.accent} size={20} />
                  <Text
                    style={[
                      theme.typography.subtitle,
                      {
                        color: theme.colors.textPrimary,
                        fontWeight: '800',
                        marginLeft: 8,
                      },
                    ]}>
                    {meta.label}
                  </Text>
                </View>
                <Text
                  style={[
                    theme.typography.caption,
                    {color: theme.colors.textSecondary, fontWeight: '700'},
                  ]}>
                  {meta.timeWindow}
                </Text>
              </View>

              {meds.map(med => {
                const taken = isDoseTaken(prescription.id, med.id, timing);
                return (
                  <View
                    key={`${timing}_${med.id}`}
                    style={[
                      styles.medRow,
                      {
                        backgroundColor: theme.colors.surface,
                        borderColor: taken
                          ? theme.colors.success
                          : theme.colors.border,
                        borderRadius: theme.radii.md,
                        padding: theme.spacing.sm,
                      },
                    ]}>
                    <View style={{flex: 1, paddingRight: theme.spacing.sm}}>
                      <Text
                        style={[
                          theme.typography.body,
                          {
                            color: theme.colors.textPrimary,
                            fontWeight: '700',
                            textDecorationLine: taken ? 'line-through' : 'none',
                          },
                        ]}>
                        {med.name}
                      </Text>
                      <Text
                        style={[
                          theme.typography.caption,
                          {color: theme.colors.textSecondary, marginTop: 2},
                        ]}>
                        {med.dose} · {med.days} {t.daysLeft}
                      </Text>
                      {med.instructions ? (
                        <Text
                          style={[
                            theme.typography.caption,
                            {color: theme.colors.primary, marginTop: 2},
                          ]}>
                          {med.instructions}
                        </Text>
                      ) : null}
                    </View>

                    <Pressable
                      accessibilityRole="checkbox"
                      accessibilityState={{checked: taken}}
                      onPress={() =>
                        toggleDoseTaken(prescription.id, med.id, timing)
                      }
                      style={({pressed}) => [
                        styles.doseButton,
                        {
                          minHeight: 48,
                          minWidth: 108,
                          borderRadius: theme.radii.sm,
                          paddingHorizontal: theme.spacing.sm,
                          backgroundColor: taken
                            ? theme.colors.success
                            : theme.colors.primarySoft,
                          borderColor: taken
                            ? theme.colors.success
                            : theme.colors.primary,
                          opacity: pressed ? 0.88 : 1,
                        },
                      ]}>
                      {taken ? (
                        <AppIcon
                          name="check"
                          color={theme.colors.onPrimary}
                          size={16}
                        />
                      ) : null}
                      <Text
                        style={[
                          theme.typography.caption,
                          {
                            color: taken
                              ? theme.colors.onPrimary
                              : theme.colors.primary,
                            fontWeight: '800',
                            marginLeft: taken ? 4 : 0,
                          },
                        ]}>
                        {taken ? t.taken : t.markTaken}
                      </Text>
                    </Pressable>
                  </View>
                );
              })}
            </View>
          );
        })}
      </ScrollView>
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
  summaryCard: {
    borderWidth: 1,
  },
  progressMeta: {
    flexDirection: 'row',
    justifyContent: 'space-between',
    alignItems: 'center',
  },
  progressTrack: {
    height: 8,
    overflow: 'hidden',
  },
  progressFill: {
    height: '100%',
  },
  reminderRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
  },
  reminderLabelWrap: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  bandCard: {
    borderWidth: 1,
  },
  bandHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  bandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  medRow: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  doseButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
});

