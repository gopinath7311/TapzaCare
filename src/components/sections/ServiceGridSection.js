import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {useI18n} from '../../i18n/I18nContext';
import {SectionBackground} from '../common/SectionBackground';
import {AppIcon} from '../icons/AppIcon';

function getCategoryIcon(category) {
  switch (category) {
    case 'labs':
      return 'flask';
    case 'vaccines':
      return 'syringe';
    case 'pharmacy':
      return 'pill';
    case 'elder':
      return 'heart';
    default:
      return 'stethoscope';
  }
}

export function ServiceGridSection({
  section,
  doctors,
  selectedFilter,
  onClearFilter,
  onBookService,
}) {
  const theme = useTheme();
  const {t} = useI18n();

  const allItems = section.items.filter(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.name === 'string' &&
      typeof item.priceInr === 'number',
  );

  if (allItems.length === 0) {
    return null;
  }

  const filteredItems = selectedFilter
    ? allItems.filter(i => i.category === selectedFilter)
    : allItems;
  const displayItems = filteredItems.length > 0 ? filteredItems : allItems;

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.md,
      }}>
      <View style={[styles.headerRow, {marginBottom: theme.spacing.sm}]}>
        {section.title ? (
          <Text
            style={[
              styles.sectionTitle,
              theme.typography.subtitle,
              {color: theme.colors.textPrimary, flex: 1},
            ]}>
            {section.title}
          </Text>
        ) : null}

        {selectedFilter ? (
          <Pressable
            accessibilityRole="button"
            onPress={onClearFilter}
            style={[
              styles.clearChip,
              {
                backgroundColor: theme.colors.primarySoft,
                borderRadius: theme.radii.pill,
                paddingHorizontal: theme.spacing.sm,
                minHeight: 34,
              },
            ]}>
            <Text
              style={[
                theme.typography.caption,
                {color: theme.colors.primary, fontWeight: '700'},
              ]}>
              {filteredItems.length === 0
                ? 'Showing all'
                : `${selectedFilter} ×`}
            </Text>
          </Pressable>
        ) : null}
      </View>

      <View style={[styles.grid, {gap: theme.spacing.sm}]}>
        {displayItems.map(service => {
          const matchedDoctor =
            doctors.find(d => d.id === service.doctorId) ?? doctors[0];

          return (
            <Pressable
              key={service.id}
              accessibilityRole="button"
              onPress={() => {
                if (matchedDoctor) {
                  onBookService(matchedDoctor, service.name);
                }
              }}
              style={({pressed}) => [
                styles.card,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radii.md,
                  padding: theme.spacing.sm,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}>
              <View style={styles.topRow}>
                <View
                  style={[
                    styles.artBox,
                    {
                      backgroundColor: theme.colors.primarySoft,
                      borderRadius: theme.radii.sm,
                    },
                  ]}>
                  <AppIcon
                    name={getCategoryIcon(service.category)}
                    color={theme.colors.primary}
                    size={22}
                  />
                </View>
                {service.badge ? (
                  <View
                    style={[
                      styles.badge,
                      {
                        backgroundColor: theme.colors.accentSoft,
                        borderRadius: theme.radii.xs,
                        paddingHorizontal: theme.spacing.xs,
                        paddingVertical: 3,
                      },
                    ]}>
                    <Text
                      numberOfLines={1}
                      style={[styles.badgeText, {color: theme.colors.accent}]}>
                      {service.badge}
                    </Text>
                  </View>
                ) : null}
              </View>

              <Text
                numberOfLines={2}
                style={[
                  styles.name,
                  theme.typography.bodySmall,
                  {color: theme.colors.textPrimary, marginTop: theme.spacing.xs},
                ]}>
                {service.name}
              </Text>

              {service.durationLabel ? (
                <Text
                  numberOfLines={1}
                  style={[
                    theme.typography.caption,
                    {color: theme.colors.textSecondary, marginTop: 2},
                  ]}>
                  {service.durationLabel}
                </Text>
              ) : null}

              <View style={[styles.bottomRow, {marginTop: theme.spacing.sm}]}>
                <View style={styles.priceGroup}>
                  <Text
                    style={[
                      styles.price,
                      theme.typography.body,
                      {color: theme.colors.textPrimary},
                    ]}>
                    ₹{service.priceInr}
                  </Text>
                  {service.originalPriceInr ? (
                    <Text
                      style={[
                        styles.mrp,
                        theme.typography.caption,
                        {color: theme.colors.textSecondary},
                      ]}>
                      ₹{service.originalPriceInr}
                    </Text>
                  ) : null}
                </View>

                <View
                  style={[
                    styles.addPill,
                    {
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.radii.sm,
                      minHeight: 36,
                      paddingHorizontal: theme.spacing.sm,
                    },
                  ]}>
                  <Text
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.onPrimary, fontWeight: '700'},
                    ]}>
                    {t.bookAppointment}
                  </Text>
                </View>
              </View>
            </Pressable>
          );
        })}
      </View>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  sectionTitle: {
    fontWeight: '700',
  },
  clearChip: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  card: {
    width: '48%',
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
  },
  artBox: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    flexShrink: 1,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  name: {
    fontWeight: '700',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  price: {
    fontWeight: '800',
  },
  mrp: {
    textDecorationLine: 'line-through',
  },
  addPill: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

