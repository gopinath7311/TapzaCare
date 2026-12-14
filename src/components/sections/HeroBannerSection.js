import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import Svg, {Circle, Path} from 'react-native-svg';
import {useTheme} from '../../theme/ThemeContext';
import {useI18n} from '../../i18n/I18nContext';
import {SectionBackground} from '../common/SectionBackground';
import {AppIcon} from '../icons/AppIcon';
import {withAlpha} from '../../theme/tokens';

export function HeroBannerSection({section, scrollY, onNavigateTab}) {
  const theme = useTheme();
  const {t} = useI18n();

  const heroParallaxStyle = useAnimatedStyle(() => {
    const y = scrollY ? scrollY.value : 0;
    return {
      transform: [
        {
          translateY: interpolate(
            y,
            [-80, 0, 220],
            [-18, 0, 42],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(
            y,
            [-80, 0, 220],
            [1.06, 1, 0.96],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const rawItem = section.items[0];
  if (!rawItem || typeof rawItem.title !== 'string') {
    return null;
  }

  const textForeground = theme.colors.onPrimary;
  const textSubtle = withAlpha(textForeground, 0.86);
  const pillBg = withAlpha(textForeground, 0.18);

  return (
    <SectionBackground
      background={section.background}
      style={[
        styles.wrapper,
        {
          paddingHorizontal: theme.spacing.md,
          paddingTop: theme.spacing.lg,
          paddingBottom: theme.spacing.xl,
        },
      ]}>
      <Animated.View style={[styles.content, heroParallaxStyle]}>
        <View style={styles.decorRight} pointerEvents="none">
          <Svg width={132} height={132} viewBox="0 0 120 120" fill="none">
            <Circle
              cx="74"
              cy="46"
              r="42"
              fill={withAlpha(textForeground, 0.08)}
            />
            <Circle
              cx="88"
              cy="76"
              r="26"
              fill={withAlpha(theme.colors.accent, 0.16)}
            />
            <Path
              d="M68 38v16M60 46h16"
              stroke={withAlpha(textForeground, 0.28)}
              strokeWidth={4}
              strokeLinecap="round"
            />
          </Svg>
        </View>

        {theme.festival ? (
          <View
            style={[
              styles.festivalPill,
              {
                backgroundColor: theme.colors.accent,
                borderRadius: theme.radii.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xxs,
                marginBottom: theme.spacing.xs,
              },
            ]}>
            <AppIcon name="sparkles" color={theme.colors.onAccent} size={14} />
            <Text
              style={[
                styles.festivalText,
                theme.typography.caption,
                {color: theme.colors.onAccent, marginLeft: theme.spacing.xxs},
              ]}>
              {theme.festival.greeting}
            </Text>
          </View>
        ) : rawItem.badgeText ? (
          <View
            style={[
              styles.badgePill,
              {
                backgroundColor: pillBg,
                borderRadius: theme.radii.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xxs,
                marginBottom: theme.spacing.xs,
              },
            ]}>
            <Text
              style={[
                styles.badgeText,
                theme.typography.caption,
                {color: textForeground},
              ]}>
              {rawItem.badgeText}
            </Text>
          </View>
        ) : null}

        <Text
          style={[
            styles.greeting,
            theme.typography.bodySmall,
            {color: textSubtle, marginBottom: theme.spacing.xxs},
          ]}>
          {t.homeGreetingPrefix} · {t.appName}
        </Text>

        <Text
          style={[
            styles.title,
            theme.typography.headline,
            {color: textForeground, marginBottom: theme.spacing.xs},
          ]}>
          {rawItem.title}
        </Text>

        {rawItem.subtitle ? (
          <Text
            style={[
              styles.subtitle,
              theme.typography.bodySmall,
              {color: textSubtle, marginBottom: theme.spacing.md},
            ]}>
            {rawItem.subtitle}
          </Text>
        ) : null}

        {rawItem.ctaLabel ? (
          <Pressable
            accessibilityRole="button"
            onPress={() => onNavigateTab?.(rawItem.targetScreen ?? 'bookings')}
            style={({pressed}) => [
              styles.ctaButton,
              {
                backgroundColor: theme.colors.surface,
                borderRadius: theme.radii.pill,
                minHeight: theme.accessibility.minTouchTarget,
                paddingHorizontal: theme.spacing.lg,
                opacity: pressed ? 0.9 : 1,
              },
            ]}>
            <Text
              style={[
                styles.ctaText,
                theme.typography.bodySmall,
                {color: theme.colors.primary},
              ]}>
              {rawItem.ctaLabel}
            </Text>
            <AppIcon
              name="chevron-right"
              color={theme.colors.primary}
              size={18}
            />
          </Pressable>
        ) : null}
      </Animated.View>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  content: {
    position: 'relative',
  },
  decorRight: {
    position: 'absolute',
    right: -12,
    top: -10,
  },
  festivalPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
  },
  festivalText: {
    fontWeight: '700',
  },
  badgePill: {
    alignSelf: 'flex-start',
  },
  badgeText: {
    fontWeight: '700',
    letterSpacing: 0.4,
  },
  greeting: {
    fontWeight: '600',
  },
  title: {
    fontWeight: '800',
    maxWidth: '92%',
  },
  subtitle: {
    maxWidth: '94%',
  },
  ctaButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 6,
  },
  ctaText: {
    fontWeight: '700',
  },
});

