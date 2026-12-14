import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {AppIcon} from '../icons/AppIcon';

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
      style={{paddingVertical: theme.spacing.sm}}>
      <ScrollView
        horizontal
        showsHorizontalScrollIndicator={false}
        contentContainerStyle={[
          styles.scrollContent,
          {paddingHorizontal: theme.spacing.md, gap: theme.spacing.xs},
        ]}>
        {chips.map(chip => {
          const filterKey = chip.filterKey ?? chip.id;
          const isSelected = selectedFilter === filterKey;

          return (
            <Pressable
              key={chip.id}
              accessibilityRole="button"
              accessibilityState={{selected: isSelected}}
              onPress={() => onSelectFilter(isSelected ? null : filterKey)}
              style={({pressed}) => [
                styles.chip,
                {
                  minHeight: theme.accessibility.minTouchTarget,
                  borderRadius: theme.radii.pill,
                  paddingHorizontal: theme.spacing.md,
                  backgroundColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.surfaceMuted,
                  borderColor: isSelected
                    ? theme.colors.primary
                    : theme.colors.border,
                  opacity: pressed ? 0.85 : 1,
                },
              ]}>
              <AppIcon
                name={chip.icon || 'stethoscope'}
                color={
                  isSelected ? theme.colors.onPrimary : theme.colors.primary
                }
                size={17}
              />
              <Text
                style={[
                  styles.label,
                  theme.typography.bodySmall,
                  {
                    color: isSelected
                      ? theme.colors.onPrimary
                      : theme.colors.textPrimary,
                    marginLeft: theme.spacing.xs,
                  },
                ]}>
                {chip.label}
              </Text>
            </Pressable>
          );
        })}
      </ScrollView>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  scrollContent: {
    alignItems: 'center',
  },
  chip: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  label: {
    fontWeight: '600',
  },
});

