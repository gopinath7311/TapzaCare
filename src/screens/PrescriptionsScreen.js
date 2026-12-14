import React, {useMemo, useState} from 'react';
import {
  Pressable,
  RefreshControl,
  ScrollView,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import {useI18n} from '../i18n/I18nContext';
import {useAppState} from '../state/AppStateContext';
import {PrescriptionsSkeleton} from '../components/common/SkeletonLoader';
import {AppIcon} from '../components/icons/AppIcon';

export function PrescriptionsScreen({onOpenPrescription}) {
  const theme = useTheme();
  const {t} = useI18n();
  const insets = useSafeAreaInsets();
  const {
    prescriptions,
    prescriptionsLoading,
    prescriptionsError,
    reloadPrescriptions,
    isDoseTaken,
    reminders,
  } = useAppState();
  const [refreshing, setRefreshing] = useState(false);

  const onRefresh = async () => {
    setRefreshing(true);
    await reloadPrescriptions();
    setRefreshing(false);
  };

  const progressByRx = useMemo(() => {
    const map = {};
    for (const rx of prescriptions) {
      let total = 0;
      let taken = 0;
      for (const med of rx.medicines) {
        for (const timing of med.timing) {
          total += 1;
          if (isDoseTaken(rx.id, med.id, timing)) {
            taken += 1;
          }
        }
      }
      map[rx.id] = {taken, total};
    }
    return map;
  }, [isDoseTaken, prescriptions]);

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
          {t.prescriptionsTitle}
        </Text>
        <Text
          style={[
            theme.typography.caption,
            {color: theme.colors.textSecondary, marginTop: 2},
          ]}>
          {t.prescriptionsSubtitle}
        </Text>
      </View>

      {prescriptionsLoading && !refreshing ? (
        <ScrollView contentContainerStyle={{paddingTop: theme.spacing.md}}>
          <PrescriptionsSkeleton />
        </ScrollView>
      ) : prescriptionsError ? (
        <View style={[styles.centerState, {padding: theme.spacing.xl}]}>
          <AppIcon name="alert" color={theme.colors.error} size={34} />
          <Text
            style={[
              theme.typography.body,
              {
                color: theme.colors.textPrimary,
                fontWeight: '700',
                marginTop: theme.spacing.sm,
                textAlign: 'center',
              },
            ]}>
            {prescriptionsError}
          </Text>
          <Pressable
            accessibilityRole="button"
            onPress={reloadPrescriptions}
            style={[
              styles.retryBtn,
              {
                backgroundColor: theme.colors.primary,
                borderRadius: theme.radii.pill,
                minHeight: theme.accessibility.minTouchTarget,
                paddingHorizontal: theme.spacing.lg,
                marginTop: theme.spacing.md,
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
      ) : prescriptions.length === 0 ? (
        <ScrollView
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={[
            styles.centerState,
            {padding: theme.spacing.xl},
          ]}>
          <AppIcon
            name="file-text"
            color={theme.colors.textSecondary}
            size={38}
          />
          <Text
            style={[
              theme.typography.title,
              {
                color: theme.colors.textPrimary,
                fontWeight: '700',
                marginTop: theme.spacing.sm,
                textAlign: 'center',
              },
            ]}>
            {t.noPrescriptionsTitle}
          </Text>
          <Text
            style={[
              theme.typography.bodySmall,
              {
                color: theme.colors.textSecondary,
                textAlign: 'center',
                marginTop: 6,
              },
            ]}>
            {t.noPrescriptionsSubtitle}
          </Text>
        </ScrollView>
      ) : (
        <ScrollView
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl refreshing={refreshing} onRefresh={onRefresh} />
          }
          contentContainerStyle={{
            padding: theme.spacing.md,
            gap: theme.spacing.sm,
            paddingBottom: theme.spacing.xxl,
          }}>
          {prescriptions.map(rx => {
            const prog = progressByRx[rx.id] ?? {taken: 0, total: 0};
            const reminderOn = Boolean(reminders[rx.id]);

            return (
              <Pressable
                key={rx.id}
                accessibilityRole="button"
                onPress={() => onOpenPrescription(rx)}
                style={({pressed}) => [
                  styles.card,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                    borderRadius: theme.radii.md,
                    padding: theme.spacing.md,
                    opacity: pressed ? 0.92 : 1,
                  },
                ]}>
                <View style={styles.topRow}>
                  <View style={{flex: 1}}>
                    {rx.patientName ? (
                      <Text
                        style={[
                          theme.typography.caption,
                          {
                            color: theme.colors.primary,
                            fontWeight: '800',
                            marginBottom: 2,
                          },
                        ]}>
                        {rx.patientName}
                      </Text>
                    ) : null}
                    <Text
                      style={[
                        theme.typography.body,
                        {color: theme.colors.textPrimary, fontWeight: '700'},
                      ]}>
                      {rx.diagnosis ?? rx.doctorName}
                    </Text>
                    <Text
                      style={[
                        theme.typography.caption,
                        {color: theme.colors.textSecondary, marginTop: 2},
                      ]}>
                      {rx.doctorName} · {rx.clinicName}
                    </Text>
                  </View>
                  <AppIcon
                    name="chevron-right"
                    color={theme.colors.textSecondary}
                    size={20}
                  />
                </View>

                <View
                  style={[
                    styles.bottomRow,
                    {
                      borderTopColor: theme.colors.border,
                      marginTop: theme.spacing.sm,
                      paddingTop: theme.spacing.sm,
                    },
                  ]}>
                  <View
                    style={[
                      styles.pill,
                      {
                        backgroundColor:
                          prog.taken === prog.total && prog.total > 0
                            ? theme.colors.successSoft
                            : theme.colors.primarySoft,
                        borderRadius: theme.radii.pill,
                        paddingHorizontal: theme.spacing.sm,
                        paddingVertical: 4,
                      },
                    ]}>
                    <Text
                      style={[
                        theme.typography.caption,
                        {
                          color:
                            prog.taken === prog.total && prog.total > 0
                              ? theme.colors.success
                              : theme.colors.primary,
                          fontWeight: '700',
                        },
                      ]}>
                      {prog.taken}/{prog.total} {t.dosesCompletedToday}
                    </Text>
                  </View>

                  <View style={styles.metaRight}>
                    {reminderOn ? (
                      <AppIcon
                        name="bell"
                        color={theme.colors.accent}
                        size={16}
                      />
                    ) : null}
                    <Text
                      style={[
                        theme.typography.caption,
                        {color: theme.colors.textSecondary},
                      ]}>
                      {rx.issuedAt}
                    </Text>
                  </View>
                </View>
              </Pressable>
            );
          })}
        </ScrollView>
      )}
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
  centerState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  retryBtn: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    borderWidth: 1,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  bottomRow: {
    borderTopWidth: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  pill: {},
  metaRight: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
});

