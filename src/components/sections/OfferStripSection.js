import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {SectionBackground} from '../common/SectionBackground';
import {GradientBox} from '../common/GradientBox';
import {AppIcon} from '../icons/AppIcon';
import {resolveImageSource} from '../../assets/images';
import {withAlpha} from '../../theme/tokens';

export function OfferStripSection({section, onNavigateTab = undefined}) {
  const theme = useTheme();
  const item = section.items[0];
  if (
    !item ||
    (typeof item.message !== 'string' && typeof item.headlinePrefix !== 'string')
  ) {
    return null;
  }

  if (item.variant === 'compact_banner') {
    const bannerPastel = theme.festival
      ? theme.colors.pastels.peach
      : theme.colors.pastels.mint;
    const bannerImage = resolveImageSource(item.imageKey, item.imageUrl);

    return (
      <SectionBackground
        background={section.background}
        style={{
          paddingHorizontal: theme.spacing.md,
          paddingTop: theme.spacing.xxs,
          paddingBottom: theme.spacing.sm,
        }}>
        <Pressable
          accessibilityRole="button"
          onPress={() => onNavigateTab?.(item.targetScreen ?? 'bookings')}
          style={({pressed}) => [
            styles.compactShell,
            {
              borderColor: withAlpha(theme.colors.accent, 0.28),
              borderRadius: theme.radii.md,
              shadowColor: theme.colors.shadow,
              opacity: pressed ? 0.92 : 1,
            },
          ]}>
          <GradientBox
            colors={[theme.colors.surface, bannerPastel.bgStart]}
            style={styles.compactInner}>
            {bannerImage ? (
              <Image
                source={bannerImage}
                style={styles.compactLeftImage}
                resizeMode="cover"
              />
            ) : null}

            <View style={styles.compactCopy}>
              {item.headlinePrefix ? (
                <Text
                  numberOfLines={1}
                  style={[
                    styles.compactTitle,
                    {color: theme.colors.primary},
                  ]}>
                  {item.headlinePrefix}
                </Text>
              ) : null}
              <Text
                numberOfLines={2}
                style={[
                  styles.compactSubtitle,
                  {color: theme.colors.textSecondary},
                ]}>
                {item.subtitle ?? item.message}
              </Text>
            </View>

            {item.ctaLabel ? (
              <View
                style={[
                  styles.compactCta,
                  {
                    backgroundColor: theme.colors.primary,
                    borderRadius: theme.radii.pill,
                  },
                ]}>
                <Text
                  numberOfLines={1}
                  style={[
                    styles.compactCtaText,
                    {color: theme.colors.onPrimary},
                  ]}>
                  {item.ctaLabel}
                </Text>
                <AppIcon
                  name="arrow-right"
                  color={theme.colors.onPrimary}
                  size={13}
                />
              </View>
            ) : null}
          </GradientBox>
        </Pressable>
      </SectionBackground>
    );
  }

  if (item.variant === 'promo_card') {
    const promoPastel = theme.festival
      ? theme.colors.pastels.peach
      : theme.colors.pastels.mint;
    const promoImage = resolveImageSource(item.imageKey, item.imageUrl);
    const isCutout = item.imageKey === 'promo-heart-cutout';
    const imageOnLeft =
      item.imagePosition === 'left' ||
      (item.imagePosition === undefined && Boolean(theme.festival));

    const imageBlock = promoImage ? (
      <View
        style={[
          styles.promoImageWrap,
          imageOnLeft ? styles.promoImageLeft : styles.promoImageRight,
        ]}
        pointerEvents="none">
        <Image
          source={promoImage}
          style={isCutout ? styles.promoCutoutImage : styles.promoImage}
          resizeMode={isCutout ? 'contain' : 'cover'}
        />
      </View>
    ) : null;

    return (
      <SectionBackground
        background={section.background}
        style={{
          paddingHorizontal: theme.spacing.md,
          paddingVertical: theme.spacing.xs,
        }}>
        <Pressable
          accessibilityRole="button"
          onPress={() => onNavigateTab?.(item.targetScreen ?? 'prescriptions')}
          style={({pressed}) => [
            styles.promoShell,
            {
              borderColor: theme.colors.glassCardBorder,
              borderRadius: theme.radii.lg,
              shadowColor: promoPastel.iconColor,
              opacity: pressed ? 0.92 : 1,
            },
          ]}>
          <GradientBox
            colors={[theme.colors.surface, promoPastel.bgStart]}
            style={[styles.promoInner, {paddingHorizontal: theme.spacing.md, paddingVertical: 10}]}>
            {imageOnLeft ? imageBlock : null}

            <View
              style={[
                styles.promoCopy,
                imageOnLeft ? styles.promoCopyRight : styles.promoCopyLeft,
              ]}>
              {item.headlinePrefix ? (
                <Text
                  style={[
                    styles.promoTitleDark,
                    theme.typography.subtitle,
                    {color: theme.colors.textPrimary},
                  ]}>
                  {item.headlinePrefix}
                </Text>
              ) : null}
              {item.headlineAccent ? (
                <Text
                  style={[
                    styles.promoTitleAccent,
                    theme.typography.title,
                    {color: theme.colors.primary},
                  ]}>
                  {item.headlineAccent}
                </Text>
              ) : null}
              <Text
                numberOfLines={2}
                style={[
                  styles.promoSubtitle,
                  theme.typography.caption,
                  {
                    color: theme.colors.textSecondary,
                    marginTop: 2,
                    marginBottom: theme.spacing.xs,
                  },
                ]}>
                {item.subtitle ?? item.message}
              </Text>

              <View style={[styles.promoFooterRow, {gap: theme.spacing.xs}]}>
                {item.ctaLabel ? (
                  <View
                    style={[
                      styles.promoCta,
                      {
                        backgroundColor: theme.colors.primary,
                        borderRadius: theme.radii.pill,
                        paddingHorizontal: theme.spacing.sm,
                        minHeight: 32,
                      },
                    ]}>
                    <Text
                      style={[
                        theme.typography.caption,
                        {color: theme.colors.onPrimary, fontWeight: '700'},
                      ]}>
                      {item.ctaLabel}
                    </Text>
                    <AppIcon
                      name="chevron-right"
                      color={theme.colors.onPrimary}
                      size={14}
                    />
                  </View>
                ) : null}

                {item.code ? (
                  <View
                    style={[
                      styles.codePill,
                      {
                        backgroundColor: theme.colors.accentSoft,
                        borderColor: withAlpha(theme.colors.accent, 0.45),
                        borderRadius: theme.radii.xs,
                      },
                    ]}>
                    <Text
                      style={[
                        styles.codeText,
                        {color: theme.colors.accent},
                      ]}>
                      {item.code}
                    </Text>
                  </View>
                ) : null}
              </View>
            </View>

            {!imageOnLeft ? imageBlock : null}
          </GradientBox>
        </Pressable>
      </SectionBackground>
    );
  }

  const stripThumb = resolveImageSource(item.imageKey, item.imageUrl);
  const stripForeground = theme.isDark
    ? theme.colors.textPrimary
    : theme.colors.onPrimary;

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.xs,
      }}>
      <Pressable
        accessibilityRole="button"
        onPress={() => onNavigateTab?.(item.targetScreen ?? 'bookings')}
        style={({pressed}) => [
          styles.row,
          {
            minHeight: theme.accessibility.minTouchTarget,
            opacity: pressed ? 0.9 : 1,
          },
        ]}>
        <View style={[styles.left, {gap: theme.spacing.xs}]}>
          {stripThumb ? (
            <Image
              source={stripThumb}
              style={styles.stripThumb}
              resizeMode="cover"
            />
          ) : (
            <AppIcon name="sparkles" color={stripForeground} size={18} />
          )}
          <Text
            style={[
              styles.message,
              theme.typography.bodySmall,
              {color: stripForeground},
            ]}>
            {item.message}
          </Text>
        </View>
        {item.ctaLabel ? (
          <View
            style={[
              styles.ctaBadge,
              {
                backgroundColor: withAlpha(stripForeground, 0.2),
                borderRadius: theme.radii.pill,
                paddingHorizontal: theme.spacing.sm,
                paddingVertical: theme.spacing.xxs,
              },
            ]}>
            <Text
              style={[
                styles.ctaText,
                theme.typography.caption,
                {color: stripForeground},
              ]}>
              {item.ctaLabel}
            </Text>
          </View>
        ) : null}
      </Pressable>
    </SectionBackground>
  );
}

const styles = StyleSheet.create({
  compactShell: {
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.08,
    shadowRadius: 10,
    elevation: 3,
  },
  compactInner: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 74,
    paddingRight: 10,
    gap: 10,
  },
  compactLeftImage: {
    width: 80,
    height: 74,
  },
  compactCopy: {
    flex: 1,
    justifyContent: 'center',
  },
  compactTitle: {
    fontSize: 15,
    lineHeight: 19,
    fontWeight: '800',
  },
  compactSubtitle: {
    fontSize: 11.5,
    lineHeight: 15,
    fontWeight: '600',
    marginTop: 2,
  },
  compactCta: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 34,
    paddingHorizontal: 12,
    gap: 4,
  },
  compactCtaText: {
    fontSize: 12,
    fontWeight: '700',
  },
  promoShell: {
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: {width: 0, height: 6},
    shadowOpacity: 0.08,
    shadowRadius: 12,
    elevation: 3,
  },
  promoInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 92,
    gap: 10,
  },
  promoCopy: {
    flex: 1.35,
  },
  promoCopyLeft: {
    paddingLeft: 4,
  },
  promoCopyRight: {
    paddingRight: 2,
  },
  promoTitleDark: {
    fontWeight: '800',
    lineHeight: 22,
  },
  promoTitleAccent: {
    fontWeight: '900',
    lineHeight: 24,
  },
  promoSubtitle: {
    fontWeight: '500',
  },
  promoFooterRow: {
    flexDirection: 'row',
    alignItems: 'center',
    flexWrap: 'wrap',
  },
  promoCta: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 3,
  },
  codePill: {
    borderWidth: 1,
    borderStyle: 'dashed',
    paddingHorizontal: 8,
    paddingVertical: 5,
  },
  codeText: {
    fontSize: 11,
    fontWeight: '800',
    letterSpacing: 0.4,
  },
  promoImageWrap: {
    justifyContent: 'center',
  },
  promoImageLeft: {
    alignItems: 'flex-start',
  },
  promoImageRight: {
    alignItems: 'flex-end',
  },
  promoImage: {
    width: 104,
    height: 82,
    borderRadius: 12,
  },
  promoCutoutImage: {
    width: 112,
    height: 84,
  },
  stripThumb: {
    width: 30,
    height: 30,
    borderRadius: 8,
  },
  row: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 10,
  },
  left: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
  },
  message: {
    flex: 1,
    fontWeight: '600',
  },
  ctaBadge: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  ctaText: {
    fontWeight: '700',
  },
});
