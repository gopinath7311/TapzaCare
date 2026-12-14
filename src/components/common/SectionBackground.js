import React, {useId, useState} from 'react';
import {Image, StyleSheet, View} from 'react-native';
import Svg, {Defs, LinearGradient, Rect, Stop} from 'react-native-svg';
import {useTheme} from '../../theme/ThemeContext';

export function SectionBackground({background, style, children}) {
  const theme = useTheme();
  const gradientId = useId().replace(/:/g, '_');
  const [imageFailed, setImageFailed] = useState(false);
  const {kind, value: bgValue} = background;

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
        {!imageFailed && bgValue ? (
          <Image
            source={{uri: bgValue}}
            style={StyleSheet.absoluteFill}
            resizeMode="cover"
            onError={() => setImageFailed(true)}
          />
        ) : null}
        <View
          style={[
            StyleSheet.absoluteFill,
            {backgroundColor: theme.colors.scrim},
          ]}
        />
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

