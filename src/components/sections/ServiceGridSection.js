import React, {useState} from 'react';
import {Image, Pressable, StyleSheet, Text, View} from 'react-native';
import {useTheme} from '../../theme/ThemeContext';
import {useI18n} from '../../i18n/I18nContext';
import {SectionBackground} from '../common/SectionBackground';
import {GradientBox} from '../common/GradientBox';
import {AppIcon} from '../icons/AppIcon';
import {resolveImageSource} from '../../assets/images';
import {withAlpha} from '../../theme/tokens';

const CUTOUT_KEYS = new Set([
  'service-consult-cutout',
  'service-lab-cutout',
  'service-token',
  'promo-heart-cutout',
]);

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
      <Text style={[styles.tokenCode, {color: theme.colors.primary}]}>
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
        <AppIcon name="check" color={theme.colors.onPrimary} size={10} />
      </View>
    </View>
  );
}

function getComputedBadge(service) {
  if (service.badge) {
    return service.badge;
  }
  if (
    typeof service.priceInr === 'number' &&
    typeof service.originalPriceInr === 'number' &&
    service.originalPriceInr > service.priceInr
  ) {
    return `${Math.round(
      ((service.originalPriceInr - service.priceInr) /
        service.originalPriceInr) *
        100,
    )}% OFF`;
  }
  return null;
}

function CompactThumb({service, pastel, theme, size = 54}) {
  const [failed, setFailed] = useState(false);
  const imgSrc = resolveImageSource(service.imageKey, service.imageUrl);
  const isCutout = service.imageKey ? CUTOUT_KEYS.has(service.imageKey) : false;

  if (imgSrc && !failed) {
    return (
      <View
        style={[
          styles.compactThumbBox,
          {
            width: size,
            height: size,
            borderRadius: theme.radii.sm,
            backgroundColor: isCutout ? pastel.iconBg : theme.colors.surfaceMuted,
          },
        ]}>
        <Image
          source={imgSrc}
          style={styles.cardImage}
          resizeMode={isCutout ? 'contain' : 'cover'}
          onError={() => setFailed(true)}
        />
      </View>
    );
  }

  return (
    <View
      style={[
        styles.compactThumbBox,
        {
          width: size,
          height: size,
          borderRadius: theme.radii.sm,
          backgroundColor: pastel.iconBg,
        },
      ]}>
      <AppIcon
        name={service.icon || getCategoryIcon(service.category)}
        color={pastel.iconColor}
        size={22}
      />
    </View>
  );
}

function GridThumb3Col({service, pastel, theme}) {
  const [failed, setFailed] = useState(false);
  const imgSrc = resolveImageSource(service.imageKey, service.imageUrl);
  const isCutout = service.imageKey ? CUTOUT_KEYS.has(service.imageKey) : false;
  const displayBadge = getComputedBadge(service);

  if (imgSrc && !failed) {
    return (
      <View
        style={[
          styles.imageWrap3Col,
          {
            borderRadius: theme.radii.sm,
            backgroundColor: isCutout ? pastel.iconBg : theme.colors.surfaceMuted,
          },
        ]}>
        <Image
          source={imgSrc}
          style={styles.cardImage}
          resizeMode={isCutout ? 'contain' : 'cover'}
          onError={() => setFailed(true)}
        />
        {displayBadge ? (
          <View
            style={[
              styles.floatingBadge,
              {
                backgroundColor: theme.colors.accent,
                borderRadius: theme.radii.xs,
              },
            ]}>
            <Text
              numberOfLines={1}
              style={[styles.floatingBadgeText, {color: theme.colors.onAccent}]}>
              {displayBadge}
            </Text>
          </View>
        ) : null}
      </View>
    );
  }

  return (
    <View
      style={[
        styles.imageWrap3Col,
        {
          borderRadius: theme.radii.sm,
          backgroundColor: pastel.iconBg,
          alignItems: 'center',
          justifyContent: 'center',
        },
      ]}>
      <AppIcon
        name={service.icon || getCategoryIcon(service.category)}
        color={pastel.iconColor}
        size={22}
      />
    </View>
  );
}

function chunkRows(items, columns = 2) {
  const rows = [];
  for (let i = 0; i < items.length; i += columns) {
    rows.push(items.slice(i, i + columns));
  }
  return rows;
}

const TONE_CYCLE = ['mint', 'lavender', 'sky', 'peach'];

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

  const numColumns = section.columns === 3 ? 3 : 2;
  const isCompact3Col = numColumns === 3;
  const filteredItems = selectedFilter
    ? allItems.filter(i => i.category === selectedFilter)
    : allItems;
  const displayItems = filteredItems.length > 0 ? filteredItems : allItems;
  const rows = chunkRows(displayItems, numColumns);

  const renderCard = (service, indexInGrid) => {
    const matchedDoctor =
      doctors.find(d => d.id === service.doctorId) ?? doctors[0];
    const toneKey =
      service.pastelTone ?? TONE_CYCLE[indexInGrid % TONE_CYCLE.length];
    const pastel =
      theme.colors.pastels[toneKey] ?? theme.colors.pastels.mint;

    if (service.variant === 'featured' && numColumns === 2) {
      const imgSrc = resolveImageSource(service.imageKey, service.imageUrl);
      const isCutout = service.imageKey
        ? CUTOUT_KEYS.has(service.imageKey)
        : false;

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
              borderColor: withAlpha(pastel.iconColor, 0.24),
              borderRadius: theme.radii.md,
              shadowColor: pastel.iconColor,
              opacity: pressed ? 0.9 : 1,
            },
          ]}>
          <GradientBox
            colors={[pastel.bgStart, pastel.bgEnd]}
            style={styles.featuredInner}>
            <View style={styles.featuredLeftCol}>
              <View
                style={[
                  styles.featuredIconDot,
                  {backgroundColor: withAlpha(theme.colors.surface, 0.85)},
                ]}>
                <AppIcon
                  name={service.icon || getCategoryIcon(service.category)}
                  color={pastel.iconColor}
                  size={14}
                />
              </View>
              <Text
                numberOfLines={1}
                adjustsFontSizeToFit
                minimumFontScale={0.85}
                style={[
                  styles.featuredTitle,
                  {color: theme.colors.textPrimary, marginTop: 4},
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
                    marginTop: 7,
                  },
                ]}>
                <Text
                  numberOfLines={1}
                  style={[styles.featuredCtaText, {color: pastel.ctaText}]}>
                  {service.ctaLabel ?? t.bookAppointment}
                </Text>
                <AppIcon
                  name="chevron-right"
                  color={pastel.ctaText}
                  size={12}
                />
              </View>
            </View>

            <View style={styles.featuredRight} pointerEvents="none">
              {imgSrc ? (
                <Image
                  source={imgSrc}
                  style={styles.featuredVisualImage}
                  resizeMode={isCutout ? 'contain' : 'cover'}
                />
              ) : (
                <TokenSlipVisual tokenCode={service.tokenCode} theme={theme} />
              )}
            </View>
          </GradientBox>
        </Pressable>
      );
    }

    if (isCompact3Col) {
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
            styles.card3Col,
            {
              backgroundColor: withAlpha(
                theme.colors.surface,
                theme.isDark ? 0.92 : 0.96,
              ),
              borderColor: theme.colors.glassCardBorder,
              borderRadius: theme.radii.md,
              shadowColor: theme.colors.shadow,
              opacity: pressed ? 0.88 : 1,
            },
          ]}>
          <View>
            <GridThumb3Col service={service} pastel={pastel} theme={theme} />
            <Text
              numberOfLines={2}
              style={[
                styles.nameCompact,
                {color: theme.colors.textPrimary, marginTop: 6},
              ]}>
              {service.name}
            </Text>
          </View>

          <View style={[styles.bottomRowCompact, {marginTop: 6}]}>
            {typeof service.priceInr === 'number' ? (
              <Text
                style={[
                  styles.priceCompact,
                  {color: theme.colors.textPrimary},
                ]}>
                ₹{service.priceInr}
              </Text>
            ) : (
              <View />
            )}
            <View
              style={[
                styles.addPillCompact,
                {
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.radii.sm,
                },
              ]}>
              <Text
                style={[
                  styles.addPillTextCompact,
                  {color: theme.colors.onPrimary},
                ]}>
                +
              </Text>
            </View>
          </View>
        </Pressable>
      );
    }

    // 2-column compact horizontal glass service card (matches reference mockups)
    const displayBadge = getComputedBadge(service);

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
          styles.compactCard2Col,
          {
            borderColor: theme.colors.glassCardBorder,
            borderRadius: theme.radii.md,
            shadowColor: theme.colors.shadow,
            opacity: pressed ? 0.88 : 1,
          },
        ]}>
        <GradientBox
          colors={[
            withAlpha(theme.colors.surface, theme.isDark ? 0.92 : 0.98),
            pastel.bgEnd,
          ]}
          style={styles.compactCard2ColInner}>
          <CompactThumb service={service} pastel={pastel} theme={theme} />

          <View style={styles.compactCardBody}>
            {displayBadge ? (
              <Text
                numberOfLines={1}
                style={[styles.inlineBadgeText, {color: theme.colors.accent}]}>
                {displayBadge}
              </Text>
            ) : null}

            <Text
              numberOfLines={2}
              style={[styles.compactName, {color: theme.colors.textPrimary}]}>
              {service.name}
            </Text>

            <View style={styles.compactBottomRow}>
              {typeof service.priceInr === 'number' ? (
                <View style={styles.priceGroup}>
                  <Text
                    style={[
                      styles.compactPrice,
                      {color: theme.colors.textPrimary},
                    ]}>
                    ₹{service.priceInr}
                  </Text>
                  {service.originalPriceInr ? (
                    <Text
                      style={[
                        styles.mrp,
                        {color: theme.colors.textSecondary, fontSize: 10},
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
                  styles.arrowMiniBtn,
                  {
                    backgroundColor: theme.colors.surface,
                    borderColor: theme.colors.border,
                  },
                ]}>
                <AppIcon
                  name="arrow-right"
                  color={theme.colors.primary}
                  size={12}
                />
              </View>
            </View>
          </View>
        </GradientBox>
      </Pressable>
    );
  };

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.sm,
      }}>
      <View style={[styles.headerRow, {marginBottom: theme.spacing.xs}]}>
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
                size={15}
              />
            </View>
          ) : null}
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
                minHeight: 32,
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
                onBookService(
                  doctors[0],
                  displayItems[0]?.name ?? t.bookAppointment,
                );
              }
            }}
            style={[styles.seeAllBtn, {minHeight: 34}]}>
            <Text
              style={[
                theme.typography.caption,
                {color: theme.colors.primary, fontWeight: '700'},
              ]}>
              {section.ctaLabel ?? 'See All'}
            </Text>
            <AppIcon
              name="arrow-right"
              color={theme.colors.primary}
              size={14}
            />
          </Pressable>
        )}
      </View>

      <View style={[styles.rowsList, {gap: theme.spacing.xs}]}>
        {rows.map((rowItems, rowIndex) => (
          <View
            key={`row_${rowIndex}`}
            style={[styles.gridRow, {gap: theme.spacing.xs}]}>
            {rowItems.map((service, colIndex) =>
              renderCard(service, rowIndex * numColumns + colIndex),
            )}
            {Array.from({length: numColumns - rowItems.length}).map((_, idx) => (
              <View key={`empty_${rowIndex}_${idx}`} style={styles.emptyCol} />
            ))}
          </View>
        ))}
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
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  sectionTitle: {
    fontSize: 16.5,
    lineHeight: 21,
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
  rowsList: {
    width: '100%',
  },
  gridRow: {
    flexDirection: 'row',
    alignItems: 'stretch',
  },
  emptyCol: {
    flex: 1,
  },
  featuredCardShell: {
    flex: 1,
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: {width: 0, height: 5},
    shadowOpacity: 0.1,
    shadowRadius: 10,
    elevation: 3,
  },
  featuredInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    minHeight: 104,
    padding: 10,
    gap: 4,
  },
  featuredLeftCol: {
    flex: 1.2,
    justifyContent: 'space-between',
  },
  featuredIconDot: {
    width: 24,
    height: 24,
    borderRadius: 12,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredTitle: {
    fontSize: 13.5,
    lineHeight: 17,
    fontWeight: '800',
  },
  featuredSub: {
    fontSize: 10.5,
    lineHeight: 14,
    marginTop: 1,
  },
  featuredCtaPill: {
    alignSelf: 'flex-start',
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 28,
    paddingHorizontal: 9,
    paddingVertical: 3,
    gap: 2,
  },
  featuredCtaText: {
    fontSize: 10.5,
    fontWeight: '700',
  },
  featuredRight: {
    alignItems: 'flex-end',
    justifyContent: 'center',
  },
  featuredVisualImage: {
    width: 56,
    height: 76,
  },
  tokenSlip: {
    width: 42,
    height: 52,
    borderWidth: 1,
    padding: 4,
    justifyContent: 'center',
    alignItems: 'center',
    position: 'relative',
  },
  tokenHeaderLine: {
    width: 22,
    height: 3,
    borderRadius: 2,
    marginBottom: 5,
  },
  tokenCode: {
    fontSize: 10,
    fontWeight: '900',
  },
  tokenSubLine: {
    width: 26,
    height: 3,
    borderRadius: 2,
    marginTop: 5,
  },
  tokenCheckBadge: {
    position: 'absolute',
    right: -4,
    bottom: -4,
    width: 16,
    height: 16,
    borderRadius: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  compactCard2Col: {
    flex: 1,
    borderWidth: 1,
    overflow: 'hidden',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  compactCard2ColInner: {
    flex: 1,
    flexDirection: 'row',
    alignItems: 'center',
    padding: 8,
    gap: 8,
    minHeight: 80,
  },
  compactThumbBox: {
    overflow: 'hidden',
    alignItems: 'center',
    justifyContent: 'center',
    padding: 3,
  },
  compactCardBody: {
    flex: 1,
    justifyContent: 'space-between',
    gap: 3,
  },
  inlineBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  compactName: {
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '700',
  },
  compactBottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    marginTop: 2,
  },
  compactPrice: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '800',
  },
  arrowMiniBtn: {
    width: 24,
    height: 24,
    borderRadius: 12,
    borderWidth: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  card3Col: {
    flex: 1,
    borderWidth: 1,
    padding: 7,
    justifyContent: 'space-between',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.06,
    shadowRadius: 8,
    elevation: 2,
  },
  imageWrap3Col: {
    width: '100%',
    height: 58,
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  floatingBadge: {
    position: 'absolute',
    top: 4,
    left: 4,
    paddingHorizontal: 5,
    paddingVertical: 2,
    maxWidth: '90%',
  },
  floatingBadgeText: {
    fontSize: 8.5,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  nameCompact: {
    fontSize: 11.5,
    lineHeight: 14,
    fontWeight: '700',
  },
  bottomRowCompact: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 4,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
    flexShrink: 1,
  },
  priceCompact: {
    fontSize: 13,
    lineHeight: 17,
    fontWeight: '800',
  },
  mrp: {
    textDecorationLine: 'line-through',
  },
  addPillCompact: {
    minHeight: 24,
    paddingHorizontal: 8,
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPillTextCompact: {
    fontSize: 13,
    fontWeight: '800',
  },
});
