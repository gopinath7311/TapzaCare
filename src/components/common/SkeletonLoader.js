import React, {useEffect} from 'react';
import {StyleSheet, View} from 'react-native';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withRepeat,
  withSequence,
  withTiming,
} from 'react-native-reanimated';
import {useTheme} from '../../theme/ThemeContext';

export function SkeletonBlock({width, height, borderRadius, style}) {
  const theme = useTheme();
  const opacity = useSharedValue(0.45);

  useEffect(() => {
    opacity.value = withRepeat(
      withSequence(
        withTiming(1, {duration: 700, easing: Easing.inOut(Easing.ease)}),
        withTiming(0.45, {duration: 700, easing: Easing.inOut(Easing.ease)}),
      ),
      -1,
      false,
    );
  }, [opacity]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: opacity.value,
  }));

  return (
    <Animated.View
      style={[
        {
          width,
          height,
          borderRadius: borderRadius ?? theme.radii.sm,
          backgroundColor: theme.colors.skeletonBase,
        },
        animatedStyle,
        style,
      ]}
    />
  );
}

export function HomeSkeleton() {
  const theme = useTheme();

  return (
    <View
      style={[styles.container, {padding: theme.spacing.md, gap: theme.spacing.lg}]}>
      <SkeletonBlock width="100%" height={176} borderRadius={theme.radii.lg} />
      <View style={styles.row}>
        <SkeletonBlock width={94} height={44} borderRadius={theme.radii.pill} />
        <SkeletonBlock width={104} height={44} borderRadius={theme.radii.pill} />
        <SkeletonBlock width={96} height={44} borderRadius={theme.radii.pill} />
        <SkeletonBlock width={88} height={44} borderRadius={theme.radii.pill} />
      </View>
      <View style={styles.rowSpread}>
        <SkeletonBlock width="22%" height={84} borderRadius={theme.radii.md} />
        <SkeletonBlock width="22%" height={84} borderRadius={theme.radii.md} />
        <SkeletonBlock width="22%" height={84} borderRadius={theme.radii.md} />
        <SkeletonBlock width="22%" height={84} borderRadius={theme.radii.md} />
      </View>
      <View style={styles.grid}>
        <SkeletonBlock width="48%" height={138} borderRadius={theme.radii.md} />
        <SkeletonBlock width="48%" height={138} borderRadius={theme.radii.md} />
        <SkeletonBlock width="48%" height={138} borderRadius={theme.radii.md} />
        <SkeletonBlock width="48%" height={138} borderRadius={theme.radii.md} />
      </View>
      <View style={styles.row}>
        <SkeletonBlock width={240} height={132} borderRadius={theme.radii.md} />
        <SkeletonBlock width={240} height={132} borderRadius={theme.radii.md} />
      </View>
    </View>
  );
}

export function SlotsSkeleton() {
  const theme = useTheme();
  return (
    <View style={[styles.grid, {gap: theme.spacing.sm}]}>
      <SkeletonBlock width="30%" height={48} borderRadius={theme.radii.sm} />
      <SkeletonBlock width="30%" height={48} borderRadius={theme.radii.sm} />
      <SkeletonBlock width="30%" height={48} borderRadius={theme.radii.sm} />
      <SkeletonBlock width="30%" height={48} borderRadius={theme.radii.sm} />
      <SkeletonBlock width="30%" height={48} borderRadius={theme.radii.sm} />
      <SkeletonBlock width="30%" height={48} borderRadius={theme.radii.sm} />
    </View>
  );
}

export function PrescriptionsSkeleton() {
  const theme = useTheme();
  return (
    <View style={{gap: theme.spacing.sm, paddingHorizontal: theme.spacing.md}}>
      <SkeletonBlock width="100%" height={118} borderRadius={theme.radii.md} />
      <SkeletonBlock width="100%" height={118} borderRadius={theme.radii.md} />
      <SkeletonBlock width="100%" height={118} borderRadius={theme.radii.md} />
    </View>
  );
}

const styles = StyleSheet.create({
  container: {
    width: '100%',
  },
  row: {
    flexDirection: 'row',
    gap: 10,
  },
  rowSpread: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
    gap: 12,
  },
});

