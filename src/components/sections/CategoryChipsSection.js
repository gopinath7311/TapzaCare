import React from 'react';
import {Pressable, ScrollView, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {AppIcon} from '../icons/AppIcon';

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

  const isFourShortcuts = chips.length <= 4;

  const renderItem = (chip, index) => {
    const filterKey = chip.filterKey ?? chip.id;
    const isSelected = selectedFilter === filterKey;
    const toneKey = chip.pastelTone ?? TONE_CYCLE[index % TONE_CYCLE.length];
    const pastel = theme.colors.pastels[toneKey] ?? theme.colors.pastels.sky;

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
            isFourShortcuts ? styles.evenSlot : styles.scrollSlot,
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
                  : 'transparent',
              },
            ]}>
            <AppIcon
              name={chip.icon || 'stethoscope'}
              color={isSelected ? theme.colors.onPrimary : pastel.iconColor}
              size={22}
            />
          </View>
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            style={[
              styles.label,
              theme.typography.caption,
              {
                color: isSelected
                  ? theme.colors.primary
                  : theme.colors.textPrimary,
                marginTop: 6,
              },
            ]}>
            {chip.label}
          </Text>
        </Pressable>
      </React.Fragment>
    );
  };

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingTop: theme.spacing.xxs,
        paddingBottom: theme.spacing.sm,
      }}>
      <View
        style={[
          styles.cardContainer,
          {
            backgroundColor: theme.colors.surface,
            borderColor: theme.colors.border,
            borderRadius: theme.radii.lg,
            shadowColor: theme.colors.shadow,
            paddingVertical: theme.spacing.sm,
            paddingHorizontal: theme.spacing.xxs,
          },
        ]}>
        {isFourShortcuts ? (
          <View style={styles.evenRow}>
            {chips.map((chip, idx) => renderItem(chip, idx))}
          </View>
        ) : (
          <ScrollView
            horizontal
            showsHorizontalScrollIndicator={false}
            contentContainerStyle={styles.scrollRow}>
            {chips.map((chip, idx) => renderItem(chip, idx))}
          </ScrollView>
        )}
      </View>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  cardContainer: {
    borderWidth: 1,
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.06,
    shadowRadius: 14,
    elevation: 3,
  },
  evenRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  scrollRow: {
    flexDirection: 'row',
    alignItems: 'center',
    paddingHorizontal: 6,
  },
  evenSlot: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 4,
    paddingVertical: 4,
  },
  scrollSlot: {
    minWidth: 82,
    alignItems: 'center',
    justifyContent: 'center',
    paddingHorizontal: 8,
    paddingVertical: 4,
  },
  divider: {
    width: 1,
    height: 44,
  },
  iconCircle: {
    width: 46,
    height: 46,
    borderRadius: 23,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  label: {
    fontWeight: '700',
    textAlign: 'center',
  },
});
