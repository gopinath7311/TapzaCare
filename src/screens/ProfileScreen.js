import React from 'react';
import {Pressable, ScrollView, StyleSheet, Switch, Text, View} from 'react-native';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import {useI18n} from '../i18n/I18nContext';
import {LANGUAGE_OPTIONS} from '../i18n/translations';
import {useAppState} from '../state/AppStateContext';
import {AppIcon} from '../components/icons/AppIcon';

const FAMILY_PROFILES = [
  {id: 'fam_1', name: 'Srinivas Rao', relation: 'Father · 66 yrs', city: 'Hyderabad'},
  {id: 'fam_2', name: 'Padmavathi Devi', relation: 'Mother · 61 yrs', city: 'Vijayawada'},
  {id: 'fam_3', name: 'Aarav', relation: 'Son · 7 yrs', city: 'Hyderabad'},
];

export function ProfileScreen({onOpenAdminEditor}) {
  const theme = useTheme();
  const {t, language, setLanguage} = useI18n();
  const insets = useSafeAreaInsets();
  const {
    activePreset,
    switchPreset,
    networkSettings,
    updateNetworkSettings,
    reloadConfig,
    reloadPrescriptions,
  } = useAppState();

  const presetOptions = [
    {key: 'normal', label: t.switchThemeNormal, icon: 'sun'},
    {key: 'diwali', label: t.switchThemeDiwali, icon: 'sparkles'},
    {key: 'pongal', label: t.switchThemePongal, icon: 'sparkles'},
    {key: 'dark', label: t.switchThemeDark, icon: 'moon'},
  ];

  const networkSwitches = [
    {key: 'slowLatency', label: t.slowNetworkLabel},
    {
      key: 'failConfigFetch',
      label: t.failConfigLabel,
      onAfterToggle: () => reloadConfig(),
    },
    {key: 'failSlotsFetch', label: t.failSlotsLabel},
    {key: 'failBookingConfirm', label: t.failBookingLabel},
    {
      key: 'emptyPrescriptions',
      label: t.emptyPrescriptionsLabel,
      onAfterToggle: () => reloadPrescriptions(),
    },
    {key: 'emptySlots', label: t.emptySlotsLabel},
  ];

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
          {t.profileTitle}
        </Text>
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
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.md,
              gap: theme.spacing.sm,
            },
          ]}>
          <View style={styles.cardHeader}>
            <AppIcon name="sparkles" color={theme.colors.primary} size={20} />
            <Text
              style={[
                styles.cardHeaderTitle,
                theme.typography.subtitle,
                {color: theme.colors.textPrimary, fontWeight: '700'},
              ]}>
              {t.themeSwitcherTitle}
            </Text>
          </View>

          <View style={[styles.pillGrid, {gap: theme.spacing.xs}]}>
            {presetOptions.map(opt => {
              const selected = activePreset === opt.key;
              return (
                <Pressable
                  key={opt.key}
                  accessibilityRole="button"
                  accessibilityState={{selected}}
                  onPress={() => switchPreset(opt.key)}
                  style={[
                    styles.choicePill,
                    {
                      minHeight: theme.accessibility.minTouchTarget,
                      borderRadius: theme.radii.md,
                      paddingHorizontal: theme.spacing.sm,
                      backgroundColor: selected
                        ? theme.colors.primary
                        : theme.colors.surfaceMuted,
                      borderColor: selected
                        ? theme.colors.primary
                        : theme.colors.border,
                    },
                  ]}>
                  <AppIcon
                    name={opt.icon}
                    color={
                      selected ? theme.colors.onPrimary : theme.colors.primary
                    }
                    size={16}
                  />
                  <Text
                    style={[
                      styles.pillLabel,
                      theme.typography.caption,
                      {
                        color: selected
                          ? theme.colors.onPrimary
                          : theme.colors.textPrimary,
                        fontWeight: '700',
                        marginLeft: 6,
                      },
                    ]}>
                    {opt.label}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.md,
              gap: theme.spacing.sm,
            },
          ]}>
          <Text
            style={[
              theme.typography.subtitle,
              {color: theme.colors.textPrimary, fontWeight: '700'},
            ]}>
            {t.languageTitle}
          </Text>

          <View style={[styles.pillGrid, {gap: theme.spacing.xs}]}>
            {LANGUAGE_OPTIONS.map(opt => {
              const selected = language === opt.code;
              return (
                <Pressable
                  key={opt.code}
                  accessibilityRole="button"
                  accessibilityState={{selected}}
                  onPress={() => setLanguage(opt.code)}
                  style={[
                    styles.choicePill,
                    {
                      minHeight: theme.accessibility.minTouchTarget,
                      borderRadius: theme.radii.md,
                      paddingHorizontal: theme.spacing.md,
                      backgroundColor: selected
                        ? theme.colors.primary
                        : theme.colors.surfaceMuted,
                      borderColor: selected
                        ? theme.colors.primary
                        : theme.colors.border,
                    },
                  ]}>
                  <Text
                    style={[
                      styles.pillLabel,
                      theme.typography.bodySmall,
                      {
                        color: selected
                          ? theme.colors.onPrimary
                          : theme.colors.textPrimary,
                        fontWeight: '700',
                      },
                    ]}>
                    {opt.nativeLabel}
                  </Text>
                </Pressable>
              );
            })}
          </View>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.md,
              gap: theme.spacing.xs,
            },
          ]}>
          <View style={styles.cardHeader}>
            <AppIcon name="sliders" color={theme.colors.accent} size={20} />
            <Text
              style={[
                styles.cardHeaderTitle,
                theme.typography.subtitle,
                {color: theme.colors.textPrimary, fontWeight: '700'},
              ]}>
              {t.resilienceLabTitle}
            </Text>
          </View>
          <Text
            style={[
              theme.typography.caption,
              {color: theme.colors.textSecondary, marginBottom: theme.spacing.xs},
            ]}>
            {t.resilienceLabSubtitle}
          </Text>

          {networkSwitches.map(item => (
            <View
              key={item.key}
              style={[
                styles.switchRow,
                {
                  borderTopColor: theme.colors.border,
                  minHeight: theme.accessibility.minTouchTarget,
                },
              ]}>
              <Text
                style={[
                  theme.typography.bodySmall,
                  {color: theme.colors.textPrimary, flex: 1, paddingRight: 8},
                ]}>
                {item.label}
              </Text>
              <Switch
                value={networkSettings[item.key]}
                onValueChange={val => {
                  updateNetworkSettings({[item.key]: val});
                  item.onAfterToggle?.();
                }}
                trackColor={{
                  false: theme.colors.border,
                  true: theme.colors.accent,
                }}
                thumbColor={theme.colors.surface}
              />
            </View>
          ))}

          <Pressable
            accessibilityRole="button"
            onPress={onOpenAdminEditor}
            style={({pressed}) => [
              styles.adminButton,
              {
                backgroundColor: theme.colors.primarySoft,
                borderColor: theme.colors.primary,
                borderRadius: theme.radii.md,
                minHeight: 48,
                paddingHorizontal: theme.spacing.sm,
                marginTop: theme.spacing.sm,
                opacity: pressed ? 0.88 : 1,
              },
            ]}>
            <AppIcon name="shield" color={theme.colors.primary} size={18} />
            <Text
              style={[
                styles.pillLabel,
                theme.typography.bodySmall,
                {
                  color: theme.colors.primary,
                  fontWeight: '700',
                  marginLeft: 8,
                },
              ]}>
              {t.openAdminEditor}
            </Text>
          </Pressable>
        </View>

        <View
          style={[
            styles.card,
            {
              backgroundColor: theme.colors.surface,
              borderColor: theme.colors.border,
              borderRadius: theme.radii.lg,
              padding: theme.spacing.md,
              gap: theme.spacing.xs,
            },
          ]}>
          <View style={styles.cardHeader}>
            <AppIcon name="users" color={theme.colors.secondary} size={20} />
            <Text
              style={[
                styles.cardHeaderTitle,
                theme.typography.subtitle,
                {color: theme.colors.textPrimary, fontWeight: '700'},
              ]}>
              {t.familyMembersTitle}
            </Text>
          </View>
          {FAMILY_PROFILES.map(member => (
            <View
              key={member.id}
              style={[
                styles.familyRow,
                {
                  backgroundColor: theme.colors.surfaceMuted,
                  borderRadius: theme.radii.sm,
                  padding: theme.spacing.sm,
                },
              ]}>
              <Text
                style={[
                  theme.typography.bodySmall,
                  {color: theme.colors.textPrimary, fontWeight: '700'},
                ]}>
                {member.name}
              </Text>
              <Text
                style={[
                  theme.typography.caption,
                  {color: theme.colors.textSecondary},
                ]}>
                {member.relation} · {member.city}
              </Text>
            </View>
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
  card: {
    borderWidth: 1,
  },
  cardHeader: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  cardHeaderTitle: {
    flex: 1,
  },
  pillGrid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
  },
  choicePill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
    maxWidth: '100%',
  },
  pillLabel: {
    flexShrink: 1,
  },
  switchRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    borderTopWidth: 1,
    paddingVertical: 6,
  },
  adminButton: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  familyRow: {},
});

