import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {AppIcon} from '../icons/AppIcon';
import {withAlpha} from '../../theme/tokens';

export function OfferStripSection({section, onNavigateTab}) {
  const theme = useTheme();
  const item = section.items[0];
  if (!item || typeof item.message !== 'string') {
    return null;
  }

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
      }}>
      <Pressable
        accessibilityRole="button"
        onPress={() => onNavigateTab?.(item.targetScreen ?? 'bookings')}
        style={({pressed}) => [
          styles.row,
          {
            minHeight: theme.accessibility.minTouchTarget,
            opacity: pressed ? 0.9 : 1,
          },
        ]}>
        <View style={[styles.left, {gap: theme.spacing.xs}]}>
          <AppIcon name="sparkles" color={theme.colors.onPrimary} size={18} />
          <Text
            style={[
              styles.message,
              theme.typography.bodySmall,
              {color: theme.colors.onPrimary},
            ]}>
            {item.message}
          </Text>
        </View>
        {item.ctaLabel ? (
          <View
            style={[
              styles.ctaBadge,
              {
                backgroundColor: withAlpha(theme.colors.onPrimary, 0.2),
                borderRadius: theme.radii.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xxs,
              },
            ]}>
            <Text
              style={[
                styles.ctaText,
                theme.typography.caption,
                {color: theme.colors.onPrimary},
              ]}>
              {item.ctaLabel}
            </Text>
          </View>
        ) : null}
      </Pressable>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  message: {
    flex: 1,
    fontWeight: '600',
  },
  ctaBadge: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctaText: {
    fontWeight: '700',
  },
});

