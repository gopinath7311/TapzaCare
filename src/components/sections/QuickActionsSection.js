import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {AppIcon} from '../icons/AppIcon';

export function QuickActionsSection({section, onActionPress}) {
  const theme = useTheme();
  const actions = section.items.filter(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.label === 'string',
  );

  if (actions.length === 0) {
    return null;
  }

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.md,
      }}>
      {section.title ? (
        <Text
          style={[
            styles.sectionTitle,
            theme.typography.subtitle,
            {color: theme.colors.textPrimary, marginBottom: theme.spacing.sm},
          ]}>
          {section.title}
        </Text>
      ) : null}

      <View style={[styles.row, {gap: theme.spacing.xs}]}>
        {actions.map(item => (
          <Pressable
            key={item.id}
            accessibilityRole="button"
            onPress={() => onActionPress(item.action)}
            style={({pressed}) => [
              styles.tile,
              {
                backgroundColor: theme.colors.surface,
                borderColor: theme.colors.border,
                borderRadius: theme.radii.md,
                padding: theme.spacing.sm,
                minHeight: 88,
                opacity: pressed ? 0.86 : 1,
              },
            ]}>
            <View
              style={[
                styles.iconBadge,
                {
                  backgroundColor: theme.colors.primarySoft,
                  borderRadius: theme.radii.sm,
                  marginBottom: theme.spacing.xs,
                },
              ]}>
              <AppIcon
                name={item.icon || 'calendar'}
                color={theme.colors.primary}
                size={20}
              />
            </View>
            <Text
              numberOfLines={2}
              style={[
                styles.tileLabel,
                theme.typography.caption,
                {color: theme.colors.textPrimary},
              ]}>
              {item.label}
            </Text>
            {item.subtitle ? (
              <Text
                numberOfLines={1}
                style={[
                  styles.tileSub,
                  {color: theme.colors.textSecondary, fontSize: 11, marginTop: 2},
                ]}>
                {item.subtitle}
              </Text>
            ) : null}
          </Pressable>
        ))}
      </View>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  sectionTitle: {
    fontWeight: '700',
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  tile: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
    borderWidth: 1,
  },
  iconBadge: {
    width: 40,
    height: 40,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLabel: {
    fontWeight: '700',
    textAlign: 'center',
  },
  tileSub: {
    textAlign: 'center',
  },
});

