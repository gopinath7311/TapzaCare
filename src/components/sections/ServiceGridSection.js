import React, {useState} from 'react';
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

function ServiceThumbnail({service, numColumns, theme}) {
  const [failed, setFailed] = useState(false);
  const imgSrc = resolveImageSource(service.imageKey, service.imageUrl);
  const isCompact = numColumns === 3;
  const computedDiscount =
    !service.badge &&
    typeof service.priceInr === 'number' &&
    typeof service.originalPriceInr === 'number' &&
    service.originalPriceInr > service.priceInr
      ? `${Math.round(
          ((service.originalPriceInr - service.priceInr) /
            service.originalPriceInr) *
            100,
        )}% OFF`
      : null;
  const displayBadge = service.badge ?? computedDiscount;

  if (imgSrc && !failed) {
    return (
      <View
        style={[
          styles.imageWrap,
          {
            height: isCompact ? 76 : 98,
            borderRadius: theme.radii.sm,
            backgroundColor: theme.colors.surfaceMuted,
          },
        ]}>
        <Image
          source={imgSrc}
          style={styles.cardImage}
          resizeMode="cover"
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
          size={20}
        />
      </View>
      {displayBadge ? (
        <View
          style={[
            styles.badge,
            {
              backgroundColor: theme.colors.accentSoft,
              borderRadius: theme.radii.xs,
              paddingHorizontal: 6,
              paddingVertical: 3,
            },
          ]}>
          <Text
            numberOfLines={1}
            style={[styles.badgeText, {color: theme.colors.accent}]}>
            {displayBadge}
          </Text>
        </View>
      ) : null}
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
  const isCompact = numColumns === 3;
  const filteredItems = selectedFilter
    ? allItems.filter(i => i.category === selectedFilter)
    : allItems;
  const displayItems = filteredItems.length > 0 ? filteredItems : allItems;
  const rows = chunkRows(displayItems, numColumns);

  const renderCard = (service, indexInGrid) => {
    const matchedDoctor =
      doctors.find(d => d.id === service.doctorId) ?? doctors[0];

    if (service.variant === 'featured' && numColumns === 2) {
      const toneKey =
        service.pastelTone ?? (indexInGrid % 2 === 0 ? 'mint' : 'lavender');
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
            <View style={styles.featuredTop}>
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
                adjustsFontSizeToFit
                minimumFontScale={0.85}
                style={[
                  styles.featuredTitle,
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
            </View>

            <View style={styles.featuredBottomRow}>
              <View
                style={[
                  styles.featuredCtaPill,
                  {
                    backgroundColor: pastel.ctaBg,
                    borderRadius: theme.radii.pill,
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
                  size={12}
                />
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
            shadowColor: theme.colors.shadow,
            padding: isCompact ? theme.spacing.xs : theme.spacing.sm,
            opacity: pressed ? 0.88 : 1,
          },
        ]}>
        <View>
          <ServiceThumbnail
            service={service}
            numColumns={numColumns}
            theme={theme}
          />

          <Text
            numberOfLines={2}
            style={[
              styles.name,
              isCompact ? styles.nameCompact : theme.typography.bodySmall,
              {color: theme.colors.textPrimary, marginTop: theme.spacing.xs},
            ]}>
            {service.name}
          </Text>

          {service.durationLabel ? (
            <Text
              numberOfLines={1}
              style={[
                isCompact ? styles.durationCompact : theme.typography.caption,
                {color: theme.colors.textSecondary, marginTop: 2},
              ]}>
              {service.durationLabel}
            </Text>
          ) : null}
        </View>

        <View
          style={[
            styles.bottomRow,
            isCompact ? styles.bottomRowCompact : null,
            {marginTop: theme.spacing.xs},
          ]}>
          {typeof service.priceInr === 'number' ? (
            <View style={styles.priceGroup}>
              <Text
                style={[
                  styles.price,
                  isCompact ? styles.priceCompact : theme.typography.bodySmall,
                  {color: theme.colors.textPrimary},
                ]}>
                ₹{service.priceInr}
              </Text>
              {service.originalPriceInr && !isCompact ? (
                <Text
                  style={[
                    styles.mrp,
                    {color: theme.colors.textSecondary, fontSize: 11},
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
                minHeight: isCompact ? 28 : 34,
                paddingHorizontal: isCompact ? 8 : 10,
              },
            ]}>
            <Text
              numberOfLines={1}
              style={[
                isCompact ? styles.addPillTextCompact : styles.addPillText,
                {color: theme.colors.onPrimary},
              ]}>
              {isCompact ? '+' : t.bookAppointment}
            </Text>
          </View>
        </View>
      </Pressable>
    );
  };

  return (
    <SectionBackground
      background={section.background}
      style={{
        paddingHorizontal: theme.spacing.md,
        paddingVertical: theme.spacing.md,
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
                onBookService(
                  doctors[0],
                  displayItems[0]?.name ?? t.bookAppointment,
                );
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
    width: 28,
    height: 28,
    borderRadius: 14,
    alignItems: 'center',
    justifyContent: 'center',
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
  },
  featuredInner: {
    flex: 1,
    justifyContent: 'space-between',
    minHeight: 132,
  },
  featuredTop: {
    width: '100%',
  },
  featuredIconDot: {
    width: 26,
    height: 26,
    borderRadius: 13,
    alignItems: 'center',
    justifyContent: 'center',
  },
  featuredTitle: {
    fontSize: 14,
    lineHeight: 18,
    fontWeight: '800',
  },
  featuredSub: {
    fontSize: 11,
    lineHeight: 15,
    marginTop: 1,
  },
  featuredBottomRow: {
    flexDirection: 'row',
    alignItems: 'flex-end',
    justifyContent: 'space-between',
    marginTop: 8,
    gap: 4,
  },
  featuredCtaPill: {
    flexDirection: 'row',
    alignItems: 'center',
    minHeight: 30,
    paddingHorizontal: 9,
    paddingVertical: 4,
    gap: 2,
  },
  featuredCtaText: {
    fontSize: 11,
    fontWeight: '700',
  },
  featuredRight: {
    alignItems: 'flex-end',
    justifyContent: 'flex-end',
  },
  featuredVisualImage: {
    width: 44,
    height: 54,
    borderRadius: 8,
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
  card: {
    flex: 1,
    borderWidth: 1,
    justifyContent: 'space-between',
    shadowOffset: {width: 0, height: 4},
    shadowOpacity: 0.05,
    shadowRadius: 8,
    elevation: 2,
  },
  imageWrap: {
    width: '100%',
    overflow: 'hidden',
    position: 'relative',
  },
  cardImage: {
    width: '100%',
    height: '100%',
  },
  floatingBadge: {
    position: 'absolute',
    top: 6,
    left: 6,
    paddingHorizontal: 6,
    paddingVertical: 2,
    maxWidth: '88%',
  },
  floatingBadgeText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.2,
  },
  topRow: {
    flexDirection: 'row',
    alignItems: 'flex-start',
    justifyContent: 'space-between',
    gap: 6,
  },
  artBox: {
    width: 38,
    height: 38,
    alignItems: 'center',
    justifyContent: 'center',
  },
  badge: {
    flexShrink: 1,
  },
  badgeText: {
    fontSize: 9,
    fontWeight: '800',
    letterSpacing: 0.3,
  },
  name: {
    fontWeight: '700',
  },
  nameCompact: {
    fontSize: 12,
    lineHeight: 15,
    fontWeight: '700',
  },
  durationCompact: {
    fontSize: 10,
    lineHeight: 13,
  },
  bottomRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 6,
  },
  bottomRowCompact: {
    gap: 4,
  },
  priceGroup: {
    flexDirection: 'row',
    alignItems: 'baseline',
    gap: 3,
    flexShrink: 1,
  },
  price: {
    fontWeight: '800',
  },
  priceCompact: {
    fontSize: 13,
    lineHeight: 17,
    fontWeight: '800',
  },
  mrp: {
    textDecorationLine: 'line-through',
  },
  addPill: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  addPillText: {
    fontSize: 11,
    fontWeight: '700',
  },
  addPillTextCompact: {
    fontSize: 14,
    fontWeight: '800',
  },
});
