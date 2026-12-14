import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withDelay,
  withRepeat,
  withSequence,
  withSpring,
  withTiming,
} from 'react-native-reanimated';
import Svg, {Circle, Polyline} from 'react-native-svg';
import {useTheme} from '../../theme/ThemeContext';

export function SuccessAnimation() {
  const theme = useTheme();
  const badgeScale = useSharedValue(0.3);
  const badgeOpacity = useSharedValue(0);
  const ringScale = useSharedValue(0.7);
  const ringOpacity = useSharedValue(0.75);
  const dotOffset = useSharedValue(0);

  useEffect(() => {
    badgeOpacity.value = withTiming(1, {duration: 240});
    badgeScale.value = withSpring(1, {damping: 11, stiffness: 150});

    ringScale.value = withRepeat(
      withSequence(
        withTiming(0.85, {duration: 0}),
        withTiming(1.45, {duration: 1300, easing: Easing.out(Easing.cubic)}),
      ),
      -1,
      false,
    );

    ringOpacity.value = withRepeat(
      withSequence(
        withTiming(0.6, {duration: 0}),
        withTiming(0, {duration: 1300, easing: Easing.out(Easing.cubic)}),
      ),
      -1,
      false,
    );

    dotOffset.value = withDelay(
      140,
      withSpring(1, {damping: 12, stiffness: 130}),
    );
  }, [badgeOpacity, badgeScale, dotOffset, ringOpacity, ringScale]);

  const badgeStyle = useAnimatedStyle(() => ({
    opacity: badgeOpacity.value,
    transform: [{scale: badgeScale.value}],
  }));

  const ringStyle = useAnimatedStyle(() => ({
    opacity: ringOpacity.value,
    transform: [{scale: ringScale.value}],
  }));

  const dotsStyle = useAnimatedStyle(() => ({
    opacity: dotOffset.value,
    transform: [{scale: 0.7 + 0.3 * dotOffset.value}],
  }));

  return (
    <View style={styles.container}>
      <Animated.View
        style={[
          styles.pulseRing,
          {
            borderColor: theme.colors.success,
            backgroundColor: theme.colors.successSoft,
          },
          ringStyle,
        ]}
      />
      <Animated.View style={[styles.dotsLayer, dotsStyle]}>
        <View
          style={[
            styles.dot,
            styles.dotTopLeft,
            {backgroundColor: theme.colors.accent},
          ]}
        />
        <View
          style={[
            styles.dot,
            styles.dotTopRight,
            {backgroundColor: theme.colors.primary},
          ]}
        />
        <View
          style={[
            styles.dot,
            styles.dotBottomLeft,
            {backgroundColor: theme.colors.secondary},
          ]}
        />
        <View
          style={[
            styles.dot,
            styles.dotBottomRight,
            {backgroundColor: theme.colors.accent},
          ]}
        />
      </Animated.View>
      <Animated.View
        style={[
          styles.circle,
          {
            backgroundColor: theme.colors.success,
          },
          badgeStyle,
        ]}>
        <Svg width={44} height={44} viewBox="0 0 24 24" fill="none">
          <Circle
            cx="12"
            cy="12"
            r="10"
            stroke={theme.colors.onPrimary}
            strokeWidth={1.5}
            opacity={0.35}
          />
          <Polyline
            points="7.5 12.5 10.7 15.7 16.8 9.2"
            stroke={theme.colors.onPrimary}
            strokeWidth={2.6}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </Svg>
      </Animated.View>
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: 120,
    height: 120,
    alignItems: 'center',
    justifyContent: 'center',
    alignSelf: 'center',
  },
  pulseRing: {
    position: 'absolute',
    width: 84,
    height: 84,
    borderRadius: 42,
    borderWidth: 2,
  },
  circle: {
    width: 82,
    height: 82,
    borderRadius: 41,
    alignItems: 'center',
    justifyContent: 'center',
  },
  dotsLayer: {
    ...StyleSheet.absoluteFillObject,
  },
  dot: {
    position: 'absolute',
    width: 10,
    height: 10,
    borderRadius: 5,
  },
  dotTopLeft: {
    top: 12,
    left: 16,
  },
  dotTopRight: {
    top: 14,
    right: 12,
  },
  dotBottomLeft: {
    bottom: 14,
    left: 14,
  },
  dotBottomRight: {
    bottom: 12,
    right: 18,
  },
});

