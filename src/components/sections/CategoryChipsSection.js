import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {AppIcon} from '../icons/AppIcon';
import {withAlpha} from '../../theme/tokens';

const TONE_CYCLE = ['sky', 'lavender', 'mint', 'peach'];

export function CategoryChipsSection({
  section,
  selectedFilter,
  onSelectFilter,
}) {
  const theme = useTheme();
  const chips = section.items.filter(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.label === 'string',
  );

  if (chips.length === 0) {
    return null;
  }

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingTop: theme.spacing.xxs,
        paddingBottom: theme.spacing.xs,
      }}>
      <View
        style={[
          styles.cardContainer,
          {
            backgroundColor: withAlpha(
              theme.colors.surface,
              theme.isDark ? 0.88 : 0.94,
            ),
            borderColor: theme.colors.glassCardBorder,
            borderRadius: theme.radii.lg,
            shadowColor: theme.colors.shadow,
            paddingVertical: 10,
          },
        ]}>
        <ScrollView
          horizontal
          showsHorizontalScrollIndicator={false}
          contentContainerStyle={styles.scrollRow}>
          {chips.map((chip, index) => {
            const filterKey = chip.filterKey ?? chip.id;
            const isSelected = selectedFilter === filterKey;
            const toneKey =
              chip.pastelTone ?? TONE_CYCLE[index % TONE_CYCLE.length];
            const pastel =
              theme.colors.pastels[toneKey] ?? theme.colors.pastels.sky;

            return (
              <React.Fragment key={chip.id}>
                {index > 0 ? (
                  <View
                    style={[
                      styles.divider,
                      {backgroundColor: theme.colors.border},
                    ]}
                  />
                ) : null}
                <Pressable
                  accessibilityRole="button"
                  accessibilityState={{selected: isSelected}}
                  onPress={() => onSelectFilter(isSelected ? null : filterKey)}
                  style={({pressed}) => [
                    styles.scrollSlot,
                    {
                      minHeight: theme.accessibility.minTouchTarget,
                      opacity: pressed ? 0.85 : 1,
                    },
                  ]}>
                  <View
                    style={[
                      styles.iconCircle,
                      {
                        backgroundColor: isSelected
                          ? theme.colors.primary
                          : pastel.iconBg,
                        borderColor: isSelected
                          ? theme.colors.primary
                          : withAlpha(pastel.iconColor, 0.2),
                      },
                    ]}>
                    <AppIcon
                      name={chip.icon || 'stethoscope'}
                      color={
                        isSelected ? theme.colors.onPrimary : pastel.iconColor
                      }
                      size={20}
                    />
                  </View>
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.label,
                      theme.typography.caption,
                      {
                        color: isSelected
                          ? theme.colors.primary
                          : theme.colors.textPrimary,
                        marginTop: 5,
                      },
                    ]}>
                    {chip.label}
                  </Text>
                </Pressable>
              </React.Fragment>
            );
          })}
        </ScrollView>
      </View>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    borderWidth: 1,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.08,
    shadowRadius: 14,
    elevation: 4,
  },
  scrollRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  scrollSlot: {
    minWidth: 82,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 10,
    paddingVertical: 2,
  },
  divider: {
    width: 1,
    height: 40,
  },
  iconCircle: {
    width: 42,
    height: 42,
    borderRadius: 21,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  label: {
    fontWeight: '700',
    textAlign: 'center',
  },
});
