import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {GradientBox} from '../common/GradientBox';
import {AppIcon} from '../icons/AppIcon';
import {resolveImageSource} from '../../assets/images';
import {withAlpha} from '../../theme/tokens';

const DEFAULT_TONES = ['sky', 'lavender', 'mint', 'peach'];

const VISUAL_KEY_TO_ASSET = {
  stethoscope: 'qa-stethoscope',
  pills: 'qa-pills',
  clock: 'qa-clock',
  hearts: 'qa-hearts',
};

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
        paddingVertical: theme.spacing.xs,
      }}>
      <View style={[styles.headerRow, {marginBottom: theme.spacing.xs}]}>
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
          style={[styles.seeAllBtn, {minHeight: 34}]}>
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
          const artAssetKey = VISUAL_KEY_TO_ASSET[visualKey] ?? 'qa-stethoscope';
          const artSource = resolveImageSource(artAssetKey);
          const hasLineBreakOrSpace = /[\s\n]/.test(item.label.trim());

          return (
            <Pressable
              key={item.id}
              accessibilityRole="button"
              onPress={() => onActionPress(item.action)}
              style={({pressed}) => [
                styles.cardShadow,
                {
                  backgroundColor: theme.colors.surface,
                  borderRadius: theme.radii.md,
                  shadowColor: pastel.iconColor,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}>
              <View
                style={[
                  styles.cardShell,
                  {
                    borderRadius: theme.radii.md,
                    borderColor: withAlpha(pastel.iconColor, 0.22),
                  },
                ]}>
                <GradientBox
                  colors={[pastel.bgStart, pastel.bgEnd]}
                  style={styles.tile}>
                  <View style={styles.topContent}>
                    <View
                      style={[
                        styles.iconBadge,
                        {
                          backgroundColor: withAlpha(theme.colors.surface, 0.92),
                          borderColor: withAlpha(pastel.iconColor, 0.22),
                        },
                      ]}>
                      <AppIcon
                        name={item.icon || 'calendar'}
                        color={pastel.iconColor}
                        size={15}
                      />
                    </View>

                    <Text
                      numberOfLines={hasLineBreakOrSpace ? 2 : 1}
                      adjustsFontSizeToFit
                      minimumFontScale={0.68}
                      style={[
                        styles.tileLabel,
                        {color: theme.colors.textPrimary},
                      ]}>
                      {item.label}
                    </Text>
                  </View>

                  <View style={styles.bottomCornerRow}>
                    {artSource ? (
                      <Image
                        source={artSource}
                        style={styles.artImage}
                        resizeMode="contain"
                      />
                    ) : null}
                    <View
                      style={[
                        styles.arrowCircle,
                        {
                          backgroundColor: withAlpha(theme.colors.surface, 0.94),
                          borderColor: withAlpha(pastel.iconColor, 0.2),
                        },
                      ]}>
                      <AppIcon
                        name="arrow-right"
                        color={theme.colors.textPrimary}
                        size={11}
                      />
                    </View>
                  </View>
                </GradientBox>
              </View>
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
    alignItems: 'stretch',
    justifyContent: 'space-between',
  },
  cardShadow: {
    flex: 1,
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.12,
    shadowRadius: 8,
    elevation: 3,
  },
  cardShell: {
    flex: 1,
    borderWidth: 1,
    overflow: 'hidden',
  },
  tile: {
    flex: 1,
    minHeight: 100,
    paddingHorizontal: 8,
    paddingVertical: 8,
    justifyContent: 'space-between',
  },
  topContent: {
    gap: 5,
  },
  iconBadge: {
    width: 28,
    height: 28,
    borderRadius: 9,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  tileLabel: {
    fontSize: 10.5,
    lineHeight: 13,
    fontWeight: '700',
  },
  bottomCornerRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 4,
  },
  artImage: {
    width: 34,
    height: 34,
  },
  arrowCircle: {
    width: 21,
    height: 21,
    borderRadius: 11,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
});
