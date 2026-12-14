import React from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {useI18n} from '../../i18n/I18nContext';
import {SectionBackground} from '../common/SectionBackground';
import {GradientBox} from '../common/GradientBox';
import {AppIcon} from '../icons/AppIcon';
import {resolveImageSource} from '../../assets/images';

function getCategoryIcon(category) {
  switch (category) {
    case 'labs':
      return 'flask';
    case 'vaccines':
      return 'syringe';
    case 'pharmacy':
      return 'pill';
    case 'elder':
      return 'heart';
    default:
      return 'stethoscope';
  }
}

function TokenSlipVisual({tokenCode, theme}) {
  return (
    <View
      style={[
        styles.tokenSlip,
        {
          backgroundColor: theme.colors.surface,
          borderColor: theme.colors.border,
          borderRadius: theme.radii.sm,
        },
      ]}>
      <View
        style={[
          styles.tokenHeaderLine,
          {backgroundColor: theme.colors.skeletonBase},
        ]}
      />
      <Text
        style={[
          styles.tokenCode,
          {color: theme.colors.primary},
        ]}>
        {tokenCode ?? '#A127'}
      </Text>
      <View
        style={[
          styles.tokenSubLine,
          {backgroundColor: theme.colors.skeletonBase},
        ]}
      />
      <View
        style={[
          styles.tokenCheckBadge,
          {backgroundColor: theme.colors.primary},
        ]}>
        <AppIcon name="check" color={theme.colors.onPrimary} size={11} />
      </View>
    </View>
  );
}

export function ServiceGridSection({
  section,
  doctors,
  selectedFilter,
  onClearFilter,
  onBookService,
}) {
  const theme = useTheme();
  const {t} = useI18n();

  const allItems = section.items.filter(
    item =>
      typeof item === 'object' &&
      item !== null &&
      typeof item.id === 'string' &&
      typeof item.name === 'string',
  );

  if (allItems.length === 0) {
    return null;
  }

  const filteredItems = selectedFilter
    ? allItems.filter(i => i.category === selectedFilter)
    : allItems;
  const displayItems = filteredItems.length > 0 ? filteredItems : allItems;

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
      }}>
      <View style={[styles.headerRow, {marginBottom: theme.spacing.sm}]}>
        <View style={styles.titleWithIcon}>
          {section.titleIcon ? (
            <View
              style={[
                styles.titleIconBadge,
                {backgroundColor: theme.colors.primarySoft},
              ]}>
              <AppIcon
                name={section.titleIcon}
                color={theme.colors.primary}
                size={16}
              />
            </View>
          ) : null}
          {section.title ? (
            <Text
              numberOfLines={1}
              style={[
                styles.sectionTitle,
                theme.typography.subtitle,
                {color: theme.colors.textPrimary, flexShrink: 1},
              ]}>
              {section.title}
            </Text>
          ) : null}
        </View>

        {selectedFilter ? (
          <Pressable
            accessibilityRole="button"
            onPress={onClearFilter}
            style={[
              styles.clearChip,
              {
                backgroundColor: theme.colors.primarySoft,
                borderRadius: theme.radii.pill,
                paddingHorizontal: theme.spacing.sm,
                minHeight: 34,
              },
            ]}>
            <Text
              style={[
                theme.typography.caption,
                {color: theme.colors.primary, fontWeight: '700'},
              ]}>
              {filteredItems.length === 0
                ? 'Showing all'
                : `${selectedFilter} ×`}
            </Text>
          </Pressable>
        ) : (
          <Pressable
            accessibilityRole="button"
            onPress={() => {
              if (doctors[0]) {
                onBookService(doctors[0], displayItems[0]?.name ?? t.bookAppointment);
              }
            }}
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
        )}
      </View>

      <View style={[styles.grid, {gap: theme.spacing.sm}]}>
        {displayItems.map((service, idx) => {
          const matchedDoctor =
            doctors.find(d => d.id === service.doctorId) ?? doctors[0];

          if (service.variant === 'featured') {
            const toneKey = service.pastelTone ?? (idx % 2 === 0 ? 'mint' : 'lavender');
            const pastel =
              theme.colors.pastels[toneKey] ?? theme.colors.pastels.mint;
            const imgSrc = resolveImageSource(service.imageKey, service.imageUrl);

            return (
              <Pressable
                key={service.id}
                accessibilityRole="button"
                onPress={() => {
                  if (matchedDoctor) {
                    onBookService(matchedDoctor, service.name);
                  }
                }}
                style={({pressed}) => [
                  styles.featuredCardShell,
                  {
                    borderColor: theme.colors.border,
                    borderRadius: theme.radii.md,
                    opacity: pressed ? 0.9 : 1,
                  },
                ]}>
                <GradientBox
                  colors={[pastel.bgStart, pastel.bgEnd]}
                  style={[styles.featuredInner, {padding: theme.spacing.sm}]}>
                  <View style={styles.featuredLeft}>
                    <View
                      style={[
                        styles.featuredIconDot,
                        {backgroundColor: pastel.iconBg},
                      ]}>
                      <AppIcon
                        name={service.icon || getCategoryIcon(service.category)}
                        color={pastel.iconColor}
                        size={15}
                      />
                    </View>
                    <Text
                      numberOfLines={1}
                      style={[
                        styles.featuredTitle,
                        theme.typography.bodySmall,
                        {color: theme.colors.textPrimary, marginTop: 6},
                      ]}>
                      {service.name}
                    </Text>
                    {service.subtitle ? (
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.featuredSub,
                          {color: theme.colors.textSecondary},
                        ]}>
                        {service.subtitle}
                      </Text>
                    ) : null}

                    <View
                      style={[
                        styles.featuredCtaPill,
                        {
                          backgroundColor: pastel.ctaBg,
                          borderRadius: theme.radii.pill,
                          paddingHorizontal: theme.spacing.sm,
                          marginTop: theme.spacing.sm,
                        },
                      ]}>
                      <Text
                        numberOfLines={1}
                        style={[
                          styles.featuredCtaText,
                          {color: pastel.ctaText},
                        ]}>
                        {service.ctaLabel ?? t.bookAppointment}
                      </Text>
                      <AppIcon
                        name="chevron-right"
                        color={pastel.ctaText}
                        size={13}
                      />
                    </View>
                  </View>

                  <View style={styles.featuredRight} pointerEvents="none">
                    {imgSrc ? (
                      <Image
                        source={imgSrc}
                        style={styles.featuredVisualImage}
                        resizeMode="cover"
                      />
                    ) : (
                      <TokenSlipVisual
                        tokenCode={service.tokenCode}
                        theme={theme}
                      />
                    )}
                  </View>
                </GradientBox>
              </Pressable>
            );
          }

          return (
            <Pressable
              key={service.id}
              accessibilityRole="button"
              onPress={() => {
                if (matchedDoctor) {
                  onBookService(matchedDoctor, service.name);
                }
              }}
              style={({pressed}) => [
                styles.card,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderRadius: theme.radii.md,
                  padding: theme.spacing.sm,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}>
              <View style={styles.topRow}>
                <View
                  style={[
                    styles.artBox,
                    {
                      backgroundColor: theme.colors.primarySoft,
                      borderRadius: theme.radii.sm,
                    },
                  ]}>
                  <AppIcon
                    name={service.icon || getCategoryIcon(service.category)}
                    color={theme.colors.primary}
                    size={22}
                  />
                </View>
                {service.badge ? (
                  <View
                    style={[
                      styles.badge,
                      {
                        backgroundColor: theme.colors.accentSoft,
                        borderRadius: theme.radii.xs,
                        paddingHorizontal: theme.spacing.xs,
                        paddingVertical: 3,
                      },
                    ]}>
                    <Text
                      numberOfLines={1}
                      style={[styles.badgeText, {color: theme.colors.accent}]}>
                      {service.badge}
                    </Text>
                  </View>
                ) : null}
              </View>

              <Text
                numberOfLines={2}
                style={[
                  styles.name,
                  theme.typography.bodySmall,
                  {color: theme.colors.textPrimary, marginTop: theme.spacing.xs},
                ]}>
                {service.name}
              </Text>

              {service.durationLabel ? (
                <Text
                  numberOfLines={1}
                  style={[
                    theme.typography.caption,
                    {color: theme.colors.textSecondary, marginTop: 2},
                  ]}>
                  {service.durationLabel}
                </Text>
              ) : null}

              <View style={[styles.bottomRow, {marginTop: theme.spacing.sm}]}>
                {typeof service.priceInr === 'number' ? (
                  <View style={styles.priceGroup}>
                    <Text
                      style={[
                        styles.price,
                        theme.typography.body,
                        {color: theme.colors.textPrimary},
                      ]}>
                      ₹{service.priceInr}
                    </Text>
                    {service.originalPriceInr ? (
                      <Text
                        style={[
                          styles.mrp,
                          theme.typography.caption,
                          {color: theme.colors.textSecondary},
                        ]}>
                        ₹{service.originalPriceInr}
                      </Text>
                    ) : null}
                  </View>
                ) : (
                  <View />
                )}

                <View
                  style={[
                    styles.addPill,
                    {
                      backgroundColor: theme.colors.primary,
                      borderRadius: theme.radii.sm,
                      minHeight: 36,
                      paddingHorizontal: theme.spacing.sm,
                    },
                  ]}>
                  <Text
                    style={[
                      theme.typography.caption,
                      {color: theme.colors.onPrimary, fontWeight: '700'},
                    ]}>
                    {t.bookAppointment}
                  </Text>
                </View>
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
    gap: 8,
  },
  titleWithIcon: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    gap: 8,
  },
  titleIconBadge: {
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontWeight: '800',
    letterSpacing: -0.2,
  },
  seeAllBtn: {
    flexDirection: 'row',
    alignItems: 'center',
    gap: 4,
    paddingHorizontal: 4,
  },
  clearChip: {
    justifyContent: 'center',
    alignItems: 'center',
  },
  grid: {
    flexDirection: 'row',
    flexWrap: 'wrap',
    justifyContent: 'space-between',
  },
  featuredCardShell: {
    width: '48.2%',
    borderWidth: 1,
    overflow: 'hidden',
  },
  featuredInner: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 112,
  },
  featuredLeft: {
    flex: 1.25,
    paddingRight: 4,
  },
  featuredIconDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredTitle: {
    fontWeight: '800',
  },
  featuredSub: {
    fontSize: 11,
    marginTop: 2,
  },
  featuredCtaPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 28,
    paddingVertical: 4,
    gap: 2,
  },
  featuredCtaText: {
    fontSize: 11,
    fontWeight: '700',
  },
  featuredRight: {
    flex: 0.78,
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  featuredVisualImage: {
    width: 58,
    height: 82,
    borderRadius: 10,
  },
  tokenSlip: {
    width: 56,
    height: 76,
    borderWidth: 1,
    padding: 6,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tokenHeaderLine: {
    width: 28,
    height: 4,
    borderRadius: 2,
    marginBottom: 8,
  },
  tokenCode: {
    fontSize: 12,
    fontWeight: '900',
  },
  tokenSubLine: {
    width: 34,
    height: 4,
    borderRadius: 2,
    marginTop: 8,
  },
  tokenCheckBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 20,
    height: 20,
    borderRadius: 10,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card: {
    width: '48.2%',
    borderWidth: 1,
    justifyContent: 'space-between',
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
  },
  artBox: {
    width: 42,
    height: 42,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    flexShrink: 1,
  },
  badgeText: {
    fontSize: 10,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  name: {
    fontWeight: '700',
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 4,
  },
  price: {
    fontWeight: '800',
  },
  mrp: {
    textDecorationLine: 'line-through',
  },
  addPill: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});
