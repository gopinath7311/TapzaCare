import React, {useId, useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  useAnimatedStyle,
} from 'react-native-reanimated';
import Svg, {Defs, LinearGradient, Rect, Stop} from 'react-native-svg';
import {useTheme} from '../../theme/ThemeContext';
import {resolveImageSource} from '../../assets/images';

export function SectionBackground({
  background,
  style,
  scrollY = undefined,
  parallax = false,
  children,
}) {
  const theme = useTheme();
  const gradientId = useId().replace(/:/g, '_');
  const scrimId = `${gradientId}_scrim`;
  const [imageFailed, setImageFailed] = useState(false);
  const {kind, value: bgValue} = background;

  const bgParallaxStyle = useAnimatedStyle(() => {
    if (!parallax || !scrollY) {
      return {};
    }
    return {
      transform: [
        {
          translateY: interpolate(
            scrollY.value,
            [-100, 0, 260],
            [-24, 0, 46],
            Extrapolation.CLAMP,
          ),
        },
        {
          scale: interpolate(
            scrollY.value,
            [-100, 0, 260],
            [1.14, 1.06, 1.0],
            Extrapolation.CLAMP,
          ),
        },
      ],
    };
  });

  if (kind === 'color') {
    return (
      <View style={[styles.container, {backgroundColor: bgValue}, style]}>
        {children}
      </View>
    );
  }

  if (kind === 'gradient') {
    const stops = bgValue
      .split(',')
      .map(s => s.trim())
      .filter(Boolean);
    const safeStops =
      stops.length >= 2
        ? stops
        : [theme.colors.primary, theme.colors.secondary];

    return (
      <View style={[styles.container, style]}>
        <View style={StyleSheet.absoluteFill} pointerEvents="none">
          <Svg width="100%" height="100%" preserveAspectRatio="none">
            <Defs>
              <LinearGradient
                id={gradientId}
                x1="0%"
                y1="0%"
                x2="100%"
                y2="100%">
                {safeStops.map((color, index) => (
                  <Stop
                    key={`${color}_${index}`}
                    offset={`${Math.round((index / (safeStops.length - 1)) * 100)}%`}
                    stopColor={color}
                  />
                ))}
              </LinearGradient>
            </Defs>
            <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
          </Svg>
        </View>
        {children}
      </View>
    );
  }

  const imageSource = resolveImageSource(bgValue, bgValue);

  return (
    <View
      style={[
        styles.container,
        {backgroundColor: theme.colors.secondary},
        style,
      ]}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              <Stop offset="0%" stopColor={theme.colors.secondary} />
              <Stop offset="100%" stopColor={theme.colors.primary} />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill={`url(#${gradientId})`} />
        </Svg>
        {!imageFailed && imageSource ? (
          <Animated.View style={[StyleSheet.absoluteFill, bgParallaxStyle]}>
            <Image
              source={imageSource}
              style={StyleSheet.absoluteFill}
              resizeMode="cover"
              onError={() => setImageFailed(true)}
            />
          </Animated.View>
        ) : null}
        {/* Directional scrim keeps left text crisp while letting right artwork glow */}
        <Svg
          style={StyleSheet.absoluteFill}
          width="100%"
          height="100%"
          preserveAspectRatio="none">
          <Defs>
            <LinearGradient id={scrimId} x1="0%" y1="0%" x2="100%" y2="0%">
              <Stop
                offset="0%"
                stopColor={theme.colors.secondary}
                stopOpacity={theme.isDark ? 0.68 : 0.48}
              />
              <Stop
                offset="58%"
                stopColor={theme.colors.secondary}
                stopOpacity={theme.isDark ? 0.36 : 0.16}
              />
              <Stop
                offset="100%"
                stopColor={theme.colors.secondary}
                stopOpacity={theme.isDark ? 0.2 : 0.04}
              />
            </LinearGradient>
          </Defs>
          <Rect width="100%" height="100%" fill={`url(#${scrimId})`} />
        </Svg>
      </View>
      {children}
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});
