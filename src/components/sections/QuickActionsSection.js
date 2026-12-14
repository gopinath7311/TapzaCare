import React from 'react';
import {Pressable, StyleSheet, Text, View} from 'react-native';
import Svg, {Circle, Path, Rect} from 'react-native-svg';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {GradientBox} from '../common/GradientBox';
import {AppIcon} from '../icons/AppIcon';
import {withAlpha} from '../../theme/tokens';

const DEFAULT_TONES = ['sky', 'lavender', 'mint', 'peach'];

function QuickVisualAccent({visualKey, color, surfaceColor}) {
  const soft = withAlpha(color, 0.25);
  switch (visualKey) {
    case 'pills':
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
          <Rect
            x="6"
            y="18"
            width="20"
            height="10"
            rx="5"
            transform="rotate(-22 6 18)"
            fill={color}
            opacity={0.75}
          />
          <Rect
            x="20"
            y="24"
            width="18"
            height="9"
            rx="4.5"
            transform="rotate(14 20 24)"
            fill={surfaceColor}
          />
        </Svg>
      );
    case 'clock':
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
          <Circle cx="24" cy="24" r="13" fill={soft} />
          <Circle cx="24" cy="24" r="10" fill={surfaceColor} />
          <Path
            d="M24 18v6l4 2.5M14 13l3-3M34 13l-3-3"
            stroke={color}
            strokeWidth={2.2}
            strokeLinecap="round"
          />
        </Svg>
      );
    case 'hearts':
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
          <Path
            d="M26 36s-9-5.5-11-10.5C13.5 21.5 16.5 18 20 18c2 0 3.7 1.1 4.6 2.6.9-1.5 2.6-2.6 4.6-2.6 3.5 0 6.5 3.5 5 7.5-2 5-8.2 10.5-8.2 10.5z"
            fill={color}
            opacity={0.85}
          />
          <Circle cx="33" cy="14" r="4" fill={soft} />
        </Svg>
      );
    case 'stethoscope':
    default:
      return (
        <Svg width={44} height={44} viewBox="0 0 44 44" fill="none">
          <Path
            d="M12 10v8a7 7 0 0 0 14 0v-8M19 25v4a6 6 0 0 0 12 0v-3"
            stroke={color}
            strokeWidth={2.4}
            strokeLinecap="round"
          />
          <Circle cx="31" cy="22" r="3.5" fill={soft} stroke={color} strokeWidth={2} />
        </Svg>
      );
  }
}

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
        paddingVertical: theme.spacing.sm,
      }}>
      <View style={[styles.headerRow, {marginBottom: theme.spacing.sm}]}>
        {section.title ? (
          <Text
            numberOfLines={1}
            adjustsFontSizeToFit
            minimumFontScale={0.85}
            style={[
              styles.sectionTitle,
              {color: theme.colors.textPrimary, flex: 1},
            ]}>
            {section.title}
          </Text>
        ) : null}

        <Pressable
          accessibilityRole="button"
          onPress={() => onActionPress(actions[0]?.action ?? 'book')}
          style={[styles.seeAllBtn, {minHeight: 36}]}>
          <Text
            style={[
              theme.typography.caption,
              {color: theme.colors.primary, fontWeight: '700'},
            ]}>
            {section.ctaLabel ?? 'See All'}
          </Text>
          <AppIcon name="arrow-right" color={theme.colors.primary} size={14} />
        </Pressable>
      </View>

      <View style={[styles.row, {gap: theme.spacing.xs}]}>
        {actions.map((item, idx) => {
          const toneKey =
            item.pastelTone ?? DEFAULT_TONES[idx % DEFAULT_TONES.length];
          const pastel =
            theme.colors.pastels[toneKey] ?? theme.colors.pastels.sky;
          const visualKey =
            item.visualKey ??
            (item.action === 'prescriptions'
              ? 'pills'
              : item.action === 'reminders'
              ? 'clock'
              : item.action === 'family'
              ? 'hearts'
              : 'stethoscope');

          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              onPress={() => onActionPress(item.action)}
              style={({pressed}) => [
                styles.cardShell,
                {
                  borderRadius: theme.radii.md,
                  borderColor: theme.colors.border,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}>
              <GradientBox
                colors={[pastel.bgStart, pastel.bgEnd]}
                style={[styles.tile, {padding: theme.spacing.xs}]}>
                <View
                  style={[
                    styles.iconBadge,
                    {backgroundColor: theme.colors.surface},
                  ]}>
                  <AppIcon
                    name={item.icon || 'calendar'}
                    color={pastel.iconColor}
                    size={17}
                  />
                </View>

                <Text
                  numberOfLines={2}
                  adjustsFontSizeToFit
                  minimumFontScale={0.76}
                  style={[
                    styles.tileLabel,
                    {
                      color: theme.colors.textPrimary,
                      marginTop: 6,
                    },
                  ]}>
                  {item.label}
                </Text>

                <View style={styles.bottomCornerRow}>
                  <View style={styles.visualWrap} pointerEvents="none">
                    <QuickVisualAccent
                      visualKey={visualKey}
                      color={pastel.iconColor}
                      surfaceColor={theme.colors.surface}
                    />
                  </View>
                  <View
                    style={[
                      styles.arrowCircle,
                      {backgroundColor: theme.colors.surface},
                    ]}>
                    <AppIcon
                      name="arrow-right"
                      color={theme.colors.textPrimary}
                      size={12}
                    />
                  </View>
                </View>
              </GradientBox>
            </Pressable>
          );
        })}
      </View>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  headerRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
  },
  sectionTitle: {
    fontSize: 17,
    lineHeight: 22,
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 4,
  },
  row: {
    flexDirection: 'row',
    justifyContent: 'space-between',
  },
  cardShell: {
    flex: 1,
    borderWidth: 1,
    overflow: 'hidden',
  },
  tile: {
    minHeight: 120,
    justifyContent: 'space-between',
  },
  iconBadge: {
    width: 32,
    height: 32,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLabel: {
    fontSize: 11,
    lineHeight: 14,
    fontWeight: '700',
  },
  bottomCornerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  visualWrap: {
    marginLeft: -4,
    marginBottom: -4,
  },
  arrowCircle: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
