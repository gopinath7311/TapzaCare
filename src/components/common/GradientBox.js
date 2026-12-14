import React, {useId} from 'react';
import {StyleSheet, View} from 'react-native';
import Svg, {Defs, LinearGradient, Rect, Stop} from 'react-native-svg';

export function GradientBox({colors, style, children}) {
  const gradientId = useId().replace(/:/g, '_');
  const safeColors = colors && colors.length >= 2 ? colors : ['#FFFFFF', '#F4F7F6'];

  return (
    <View style={[styles.container, style]}>
      <View style={StyleSheet.absoluteFill} pointerEvents="none">
        <Svg width="100%" height="100%" preserveAspectRatio="none">
          <Defs>
            <LinearGradient id={gradientId} x1="0%" y1="0%" x2="100%" y2="100%">
              {safeColors.map((color, idx) => (
                <Stop
                  key={`${color}_${idx}`}
                  offset={`${Math.round((idx / (safeColors.length - 1)) * 100)}%`}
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

const styles = StyleSheet.create({
  container: {
    overflow: 'hidden',
  },
});

