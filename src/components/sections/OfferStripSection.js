import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {GradientBox} from '../common/GradientBox';
import {AppIcon} from '../icons/AppIcon';
import {resolveImageSource} from '../../assets/images';
import {withAlpha} from '../../theme/tokens';

export function OfferStripSection({section, onNavigateTab = undefined}) {
  const theme = useTheme();
  const item = section.items[0];
  if (
    !item ||
    (typeof item.message !== 'string' && typeof item.headlinePrefix !== 'string')
  ) {
    return null;
  }

  if (item.variant === 'promo_card') {
    const mintPastel = theme.colors.pastels.mint;
    const promoImage = resolveImageSource(item.imageKey, item.imageUrl);

    return (
      <SectionBackground
        background={section.background}
        style={{
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.sm,
        }}>
        <Pressable
          accessibilityRole="button"
          onPress={() => onNavigateTab?.(item.targetScreen ?? 'prescriptions')}
          style={({pressed}) => [
            styles.promoShell,
            {
              borderColor: theme.colors.border,
              borderRadius: theme.radii.lg,
              opacity: pressed ? 0.92 : 1,
            },
          ]}>
          <GradientBox
            colors={[theme.colors.surface, mintPastel.bgStart]}
            style={[styles.promoInner, {padding: theme.spacing.md}]}>
            <View style={styles.promoCopy}>
              {item.headlinePrefix ? (
                <Text
                  style={[
                    styles.promoTitleDark,
                    theme.typography.title,
                    {color: theme.colors.textPrimary},
                  ]}>
                  {item.headlinePrefix}
                </Text>
              ) : null}
              {item.headlineAccent ? (
                <Text
                  style={[
                    styles.promoTitleAccent,
                    theme.typography.title,
                    {color: theme.colors.primary},
                  ]}>
                  {item.headlineAccent}
                </Text>
              ) : null}
              <Text
                style={[
                  styles.promoSubtitle,
                  theme.typography.caption,
                  {
                    color: theme.colors.textSecondary,
                    marginTop: 4,
                    marginBottom: theme.spacing.sm,
                  },
                ]}>
                {item.subtitle ?? item.message}
              </Text>

              {item.ctaLabel ? (
                <View
                  style={[
                    styles.promoCta,
                    {
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.radii.pill,
                      paddingHorizontal: theme.spacing.md,
                      minHeight: 36,
                    },
                  ]}>
                  <Text
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.onPrimary, fontWeight: '700'},
                    ]}>
                    {item.ctaLabel}
                  </Text>
                  <AppIcon
                    name="chevron-right"
                    color={theme.colors.onPrimary}
                    size={14}
                  />
                </View>
              ) : null}
            </View>

            {promoImage ? (
              <View style={styles.promoImageWrap} pointerEvents="none">
                <Image
                  source={promoImage}
                  style={styles.promoImage}
                  resizeMode="cover"
                />
              </View>
            ) : null}
          </GradientBox>
        </Pressable>
      </SectionBackground>
    );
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
  promoShell: {
    borderWidth: 1,
    overflow: 'hidden',
  },
  promoInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 118,
  },
  promoCopy: {
    flex: 1.25,
    paddingRight: 8,
  },
  promoTitleDark: {
    fontWeight: '800',
    lineHeight: 24,
  },
  promoTitleAccent: {
    fontWeight: '800',
    lineHeight: 24,
  },
  promoSubtitle: {
    fontWeight: '500',
  },
  promoCta: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  promoImageWrap: {
    flex: 0.85,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  promoImage: {
    width: 112,
    height: 98,
    borderRadius: 14,
  },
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
