import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {AppIcon} from '../icons/AppIcon';

export function StatusBanner({tone, message, actionLabel, onAction, icon}) {
  const theme = useTheme();

  const bg =
    tone === 'error'
      ? theme.colors.errorSoft
      : tone === 'warning'
      ? theme.colors.warningSoft
      : theme.colors.primarySoft;

  const fg =
    tone === 'error'
      ? theme.colors.error
      : tone === 'warning'
      ? theme.colors.warning
      : theme.colors.primary;

  const resolvedIcon =
    icon ??
    (tone === 'error' ? 'alert' : tone === 'warning' ? 'wifi-off' : 'sparkles');

  return (
    <View
      style={[
        styles.banner,
        {
          backgroundColor: bg,
          borderColor: fg,
          borderRadius: theme.radii.md,
          paddingHorizontal: theme.spacing.sm,
          paddingVertical: theme.spacing.xs,
          marginHorizontal: theme.spacing.md,
          marginTop: theme.spacing.xs,
        },
      ]}>
      <AppIcon name={resolvedIcon} color={fg} size={18} />
      <Text
        style={[
          styles.message,
          theme.typography.bodySmall,
          {color: theme.colors.textPrimary, marginHorizontal: theme.spacing.xs},
        ]}>
        {message}
      </Text>
      {actionLabel && onAction ? (
        <Pressable
          onPress={onAction}
          accessibilityRole="button"
          style={({pressed}) => [
            styles.actionButton,
            {
              backgroundColor: fg,
              borderRadius: theme.radii.pill,
              minHeight: theme.accessibility.minTouchTarget,
              paddingHorizontal: theme.spacing.sm,
              opacity: pressed ? 0.85 : 1,
            },
          ]}>
          <Text
            style={[
              styles.actionText,
              theme.typography.caption,
              {color: theme.colors.onPrimary},
            ]}>
            {actionLabel}
          </Text>
        </Pressable>
      ) : null}
    </View>
  );
}

const styles = StyleSheet.create({
  banner: {
    flexDirection: 'row',
    alignItems: 'center',
    borderWidth: 1,
  },
  message: {
    flex: 1,
    fontWeight: '500',
  },
  actionButton: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  actionText: {
    fontWeight: '700',
  },
});

