import React, {useEffect} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import Animated, {
  Easing,
  Extrapolation,
  interpolate,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import Svg, {Path} from 'react-native-svg';
import {useTheme} from '../../theme/ThemeContext';
import {useI18n} from '../../i18n/I18nContext';
import {SectionBackground} from '../common/SectionBackground';
import {AppIcon} from '../icons/AppIcon';
import {resolveImageSource} from '../../assets/images';
import {withAlpha} from '../../theme/tokens';

export function HeroBannerSection({
  section,
  scrollY = undefined,
  onNavigateTab = undefined,
  headerOffset = 0,
}) {
  const theme = useTheme();
  const {t} = useI18n();
  const floatAnim = useSharedValue(0);

  useEffect(() => {
    floatAnim.value = withRepeat(
      withSequence(
        withTiming(-6, {duration: 1900, easing: Easing.inOut(Easing.ease)}),
        withTiming(0, {duration: 1900, easing: Easing.inOut(Easing.ease)}),
      ),
      -1,
      false,
    );
  }, [floatAnim]);

  const heroParallaxStyle = useAnimatedStyle(() => {
    const y = scrollY ? scrollY.value : 0;
    return {
      transform: [
        {
          translateY: interpolate(
            y,
            [-80, 0, 220],
            [-14, 0, 34],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(
            y,
            [-80, 0, 220],
            [1.04, 1, 0.97],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  const floatingDecorStyle = useAnimatedStyle(() => ({
    transform: [{translateY: floatAnim.value}],
  }));

  const rawItem = section.items[0];
  if (!rawItem || typeof rawItem.title !== 'string') {
    return null;
  }

  const textForeground = theme.isDark
    ? theme.colors.textPrimary
    : theme.colors.onPrimary;
  const textSubtle = withAlpha(textForeground, 0.9);
  const pillBg = withAlpha(textForeground, 0.16);
  const sideImageSource = resolveImageSource(rawItem.imageKey, rawItem.imageUrl);
  const isCutout = rawItem.imageKey === 'hero-doctor-cutout';
  const hasImageBackground = section.background?.kind === 'image';
  const dotsCount = rawItem.slideDotsCount ?? 4;

  return (
    <SectionBackground
      background={section.background}
      scrollY={scrollY}
      parallax={hasImageBackground}
      style={[
        styles.wrapper,
        {
          paddingTop: headerOffset + theme.spacing.sm,
        },
      ]}>
      <Animated.View style={[styles.heroInner, heroParallaxStyle]}>
        {/* Decorative floating medical symbols when not using a full artwork image background */}
        {!hasImageBackground ? (
          <Animated.View
            pointerEvents="none"
            style={[styles.floatingSymbols, floatingDecorStyle]}>
            <View
              style={[
                styles.floatingHeartBadge,
                {backgroundColor: withAlpha(textForeground, 0.12)},
              ]}>
              <AppIcon
                name="heart-pulse"
                color={withAlpha(textForeground, 0.48)}
                size={34}
                strokeWidth={1.8}
              />
            </View>
            <Text
              style={[
                styles.plusSignTop,
                {color: withAlpha(textForeground, 0.25)},
              ]}>
              +
            </Text>
            <Text
              style={[
                styles.plusSignMid,
                {color: withAlpha(textForeground, 0.22)},
              ]}>
              +
            </Text>
          </Animated.View>
        ) : null}

        <View
          style={[
            styles.columnsRow,
            {
              paddingHorizontal: theme.spacing.md,
              minHeight: hasImageBackground && !sideImageSource ? 228 : undefined,
            },
          ]}>
          {/* Left copy + location chip + CTA */}
          <View
            style={[
              styles.leftColumn,
              !sideImageSource && hasImageBackground
                ? styles.leftColumnOverArtwork
                : null,
            ]}>
            {theme.festival ? (
              <View
                style={[
                  styles.festivalPill,
                  {
                    backgroundColor: theme.colors.accent,
                    borderRadius: theme.radii.pill,
                    paddingHorizontal: theme.spacing.sm,
                    paddingVertical: 5,
                    marginBottom: theme.spacing.xs,
                  },
                ]}>
                <AppIcon
                  name="sparkles"
                  color={theme.colors.onAccent}
                  size={13}
                />
                <Text
                  numberOfLines={1}
                  style={[
                    styles.festivalText,
                    theme.typography.caption,
                    {
                      color: theme.colors.onAccent,
                      marginLeft: 5,
                    },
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
                    borderColor: withAlpha(textForeground, 0.24),
                    borderRadius: theme.radii.pill,
                    paddingHorizontal: theme.spacing.sm,
                    paddingVertical: 5,
                    marginBottom: theme.spacing.xs,
                  },
                ]}>
                <AppIcon name="calendar" color={textForeground} size={13} />
                <Text
                  style={[
                    styles.badgeText,
                    {color: textForeground, marginLeft: 5},
                  ]}>
                  {rawItem.badgeText}
                </Text>
              </View>
            ) : null}

            <Text
              style={[
                styles.greeting,
                theme.typography.bodySmall,
                {color: textSubtle, marginBottom: 4},
              ]}>
              {t.homeGreetingPrefix} · {t.appName}
            </Text>

            <Text
              style={[
                styles.title,
                theme.typography.hero,
                {color: textForeground, marginBottom: theme.spacing.xs},
              ]}>
              {rawItem.title}
            </Text>

            {rawItem.subtitle ? (
              <Text
                style={[
                  styles.subtitle,
                  theme.typography.caption,
                  {color: textSubtle, marginBottom: theme.spacing.sm},
                ]}>
                {rawItem.subtitle}
              </Text>
            ) : null}

            {/* Blinkit/Zepto-style location pill + primary CTA row */}
            <View style={[styles.actionRow, {gap: theme.spacing.xs}]}>
              {rawItem.locationText ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() => onNavigateTab?.('profile')}
                  style={({pressed}) => [
                    styles.locationPill,
                    {
                      backgroundColor: theme.colors.surface,
                      borderRadius: theme.radii.pill,
                      minHeight: theme.accessibility.minTouchTarget,
                      paddingHorizontal: theme.spacing.sm,
                      opacity: pressed ? 0.9 : 1,
                    },
                  ]}>
                  <AppIcon
                    name="map-pin"
                    color={theme.colors.primary}
                    size={15}
                  />
                  <Text
                    numberOfLines={1}
                    style={[
                      styles.locationText,
                      theme.typography.caption,
                      {color: theme.colors.textPrimary},
                    ]}>
                    {rawItem.locationText}
                  </Text>
                  <AppIcon
                    name="chevron-down"
                    color={theme.colors.textSecondary}
                    size={14}
                  />
                </Pressable>
              ) : null}

              {rawItem.ctaLabel ? (
                <Pressable
                  accessibilityRole="button"
                  onPress={() =>
                    onNavigateTab?.(rawItem.targetScreen ?? 'bookings')
                  }
                  style={({pressed}) => [
                    styles.ctaButton,
                    {
                      backgroundColor: rawItem.locationText
                        ? withAlpha(theme.colors.surface, 0.2)
                        : theme.isDark
                        ? theme.colors.primary
                        : theme.colors.surface,
                      borderColor: rawItem.locationText
                        ? withAlpha(textForeground, 0.36)
                        : 'transparent',
                      borderWidth: rawItem.locationText ? 1 : 0,
                      borderRadius: theme.radii.pill,
                      minHeight: theme.accessibility.minTouchTarget,
                      paddingHorizontal: theme.spacing.md,
                      opacity: pressed ? 0.9 : 1,
                    },
                  ]}>
                  {!rawItem.locationText ? (
                    <AppIcon
                      name="calendar"
                      color={
                        theme.isDark
                          ? theme.colors.onPrimary
                          : theme.colors.primary
                      }
                      size={16}
                    />
                  ) : null}
                  <Text
                    style={[
                      styles.ctaText,
                      theme.typography.bodySmall,
                      {
                        color: rawItem.locationText
                          ? textForeground
                          : theme.isDark
                          ? theme.colors.onPrimary
                          : theme.colors.textPrimary,
                      },
                    ]}>
                    {rawItem.ctaLabel}
                  </Text>
                  <AppIcon
                    name="chevron-right"
                    color={
                      rawItem.locationText
                        ? textForeground
                        : theme.isDark
                        ? theme.colors.onPrimary
                        : theme.colors.textSecondary
                    }
                    size={16}
                  />
                </Pressable>
              ) : null}
            </View>
          </View>

          {/* Right visual (or breathing space for right-aligned hero background art) */}
          {sideImageSource ? (
            <View style={styles.rightColumn} pointerEvents="none">
              <View
                style={[
                  styles.doctorGlow,
                  {
                    backgroundColor: theme.festival
                      ? withAlpha(theme.colors.accent, 0.24)
                      : withAlpha(theme.colors.surface, 0.14),
                  },
                ]}
              />
              <Image
                source={sideImageSource}
                style={isCutout ? styles.doctorCutoutImage : styles.doctorImage}
                resizeMode={isCutout ? 'contain' : 'cover'}
              />
            </View>
          ) : hasImageBackground ? (
            <View style={styles.artworkSpacer} pointerEvents="none" />
          ) : null}
        </View>

        {/* Subtle pagination dots */}
        <View style={styles.dotsRow}>
          {Array.from({length: dotsCount}).map((_, i) => (
            <View
              key={`dot_${i}`}
              style={[
                styles.dot,
                {
                  width: i === 0 ? 16 : 6,
                  backgroundColor:
                    i === 0
                      ? textForeground
                      : withAlpha(textForeground, 0.42),
                },
              ]}
            />
          ))}
        </View>
      </Animated.View>

      {/* Flowing curved bottom edge */}
      <View style={styles.waveContainer} pointerEvents="none">
        <Svg
          width="100%"
          height={28}
          viewBox="0 0 390 28"
          preserveAspectRatio="none">
          <Path
            d="M0,4 C110,28 280,28 390,4 L390,28 L0,28 Z"
            fill={theme.colors.background}
          />
        </Svg>
      </View>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  wrapper: {
    width: '100%',
  },
  heroInner: {
    position: 'relative',
  },
  floatingSymbols: {
    position: 'absolute',
    top: 4,
    right: 120,
    zIndex: 1,
  },
  floatingHeartBadge: {
    width: 54,
    height: 54,
    borderRadius: 27,
    alignItems: 'center',
    justifyContent: 'center',
  },
  plusSignTop: {
    position: 'absolute',
    top: -12,
    right: -12,
    fontSize: 22,
    fontWeight: '700',
  },
  plusSignMid: {
    position: 'absolute',
    top: 48,
    left: -18,
    fontSize: 24,
    fontWeight: '700',
  },
  columnsRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
  },
  leftColumn: {
    flex: 1.18,
    paddingBottom: 14,
    zIndex: 2,
  },
  leftColumnOverArtwork: {
    flex: 1.35,
  },
  rightColumn: {
    flex: 0.88,
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
    marginLeft: 4,
  },
  artworkSpacer: {
    flex: 0.85,
  },
  doctorGlow: {
    position: 'absolute',
    width: 148,
    height: 148,
    borderRadius: 74,
    bottom: 24,
    right: 4,
  },
  doctorImage: {
    width: 158,
    height: 204,
    borderTopLeftRadius: 82,
    borderTopRightRadius: 24,
    borderBottomLeftRadius: 20,
    borderBottomRightRadius: 16,
  },
  doctorCutoutImage: {
    width: 166,
    height: 222,
    marginBottom: -10,
  },
  festivalPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    maxWidth: '100%',
  },
  festivalText: {
    fontWeight: '700',
    flexShrink: 1,
  },
  badgePill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  badgeText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  greeting: {
    fontWeight: '600',
  },
  title: {
    fontWeight: '800',
    letterSpacing: -0.4,
  },
  subtitle: {
    lineHeight: 18,
  },
  actionRow: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    alignItems: 'center',
  },
  locationPill: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  locationText: {
    fontWeight: '700',
  },
  ctaButton: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    gap: 5,
  },
  ctaText: {
    fontWeight: '700',
  },
  dotsRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    gap: 5,
    marginTop: 6,
    marginBottom: 4,
  },
  dot: {
    height: 6,
    borderRadius: 3,
  },
  waveContainer: {
    width: '100%',
    height: 26,
    marginTop: -2,
  },
});
