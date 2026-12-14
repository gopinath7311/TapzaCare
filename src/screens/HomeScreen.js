import React, {useCallback, useMemo, useState} from 'react';
import {
  Dimensions,
  Pressable,
  RefreshControl,
  StyleSheet,
  Text,
  View,
} from 'react-native';
import Animated, {
  Extrapolation,
  interpolate,
  runOnJS,
  useAnimatedScrollHandler,
  useAnimatedStyle,
  useSharedValue,
} from 'react-native-reanimated';
import {useSafeAreaInsets} from 'react-native-safe-area-context';
import {useTheme} from '../theme/ThemeContext';
import {useI18n} from '../i18n/I18nContext';
import {useAppState} from '../state/AppStateContext';
import {AppIcon} from '../components/icons/AppIcon';
import {HomeSkeleton} from '../components/common/SkeletonLoader';
import {StatusBanner} from '../components/common/StatusBanner';
import {SectionRenderer} from '../components/sections/SectionRenderer';
import {withAlpha} from '../theme/tokens';

const VIEWPORT_HEIGHT = Dimensions.get('window').height;

export function HomeScreen({onNavigateTab, onOpenDoctorDetail}) {
  const theme = useTheme();
  const {t, language, setLanguage} = useI18n();
  const insets = useSafeAreaInsets();
  const {
    config,
    configLoading,
    configError,
    configFromCache,
    activePreset,
    doctors,
    selectedCategoryFilter,
    setSelectedCategoryFilter,
    openBookingSheet,
    reloadConfig,
    switchPreset,
  } = useAppState();

  const scrollY = useSharedValue(0);
  const [sectionPositions, setSectionPositions] = useState({});
  const [visibleBoundary, setVisibleBoundary] = useState(VIEWPORT_HEIGHT + 120);
  const [refreshing, setRefreshing] = useState(false);

  const updateBoundary = useCallback(offsetY => {
    setVisibleBoundary(prev => Math.max(prev, offsetY + VIEWPORT_HEIGHT + 80));
  }, []);

  const scrollHandler = useAnimatedScrollHandler({
    onScroll: event => {
      scrollY.value = event.contentOffset.y;
      runOnJS(updateBoundary)(event.contentOffset.y);
    },
  });

  const handleMomentumOrEnd = e => {
    updateBoundary(e.nativeEvent.contentOffset.y);
  };

  const handleLayoutSection = useCallback((sectionId, y) => {
    setSectionPositions(prev => {
      if (prev[sectionId] === y) {
        return prev;
      }
      return {...prev, [sectionId]: y};
    });
  }, []);

  const headerContainerStyle = useAnimatedStyle(() => {
    const padBottom = interpolate(
      scrollY.value,
      [0, 90],
      [14, 8],
      Extrapolation.CLAMP,
    );
    return {
      paddingBottom: padBottom,
    };
  });

  const subtitleAnimatedStyle = useAnimatedStyle(() => ({
    opacity: interpolate(scrollY.value, [0, 56], [1, 0], Extrapolation.CLAMP),
    height: interpolate(scrollY.value, [0, 56], [20, 0], Extrapolation.CLAMP),
  }));

  const handleQuickAction = useCallback(
    action => {
      switch (action) {
        case 'book':
          onNavigateTab('bookings');
          break;
        case 'prescriptions':
        case 'reminders':
          onNavigateTab('prescriptions');
          break;
        case 'family':
          onNavigateTab('profile');
          break;
      }
    },
    [onNavigateTab],
  );

  const cyclePreset = () => {
    const order = ['normal', 'festival', 'dark'];
    const idx = order.indexOf(activePreset);
    const next = order[(idx + 1) % order.length];
    switchPreset(next).catch(() => {});
  };

  const cycleLanguage = () => {
    const order = ['en', 'hi', 'te'];
    const idx = order.indexOf(language);
    setLanguage(order[(idx + 1) % order.length]);
  };

  const languageBadge =
    language === 'en' ? 'EN' : language === 'hi' ? 'हि' : 'తె';

  const presetLabel =
    activePreset === 'festival'
      ? t.switchThemeFestival
      : activePreset === 'dark'
      ? t.switchThemeDark
      : t.switchThemeNormal;

  const onRefresh = async () => {
    setRefreshing(true);
    await reloadConfig();
    setRefreshing(false);
  };

  const showFatalConfigError = Boolean(
    configError && !configFromCache && !configLoading,
  );

  const clinicSubtitle = useMemo(
    () => (theme.festival ? t.clinicLocationFestival : t.clinicLocationNormal),
    [theme.festival, t.clinicLocationFestival, t.clinicLocationNormal],
  );

  return (
    <View style={[styles.screen, {backgroundColor: theme.colors.background}]}>
      <Animated.View
        style={[
          styles.stickyHeader,
          {
            paddingTop: Math.max(insets.top, theme.spacing.sm),
            paddingHorizontal: theme.spacing.md,
            backgroundColor: theme.colors.primary,
            borderBottomColor: withAlpha(theme.colors.onPrimary, 0.14),
          },
          headerContainerStyle,
        ]}>
        <View style={styles.headerTopRow}>
          <View style={styles.brandBlock}>
            <View style={styles.brandTitleRow}>
              <AppIcon
                name={theme.festival ? 'sparkles' : 'map-pin'}
                color={theme.colors.onPrimary}
                size={18}
              />
              <Text
                numberOfLines={1}
                style={[
                  styles.brandName,
                  theme.typography.title,
                  {color: theme.colors.onPrimary, marginLeft: 6},
                ]}>
                {t.appName}
              </Text>
            </View>
            <Animated.View style={[styles.subtitleWrap, subtitleAnimatedStyle]}>
              <Text
                numberOfLines={1}
                style={[
                  theme.typography.caption,
                  {color: withAlpha(theme.colors.onPrimary, 0.88)},
                ]}>
                {clinicSubtitle}
              </Text>
            </Animated.View>
          </View>

          <View style={[styles.headerPills, {gap: theme.spacing.xs}]}>
            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Switch remote config theme"
              onPress={cyclePreset}
              style={({pressed}) => [
                styles.headerPill,
                {
                  minHeight: theme.accessibility.minTouchTarget,
                  borderRadius: theme.radii.pill,
                  paddingHorizontal: theme.spacing.sm,
                  backgroundColor: withAlpha(theme.colors.onPrimary, 0.18),
                  opacity: pressed ? 0.85 : 1,
                },
              ]}>
              <AppIcon
                name={
                  activePreset === 'festival'
                    ? 'sparkles'
                    : activePreset === 'dark'
                    ? 'moon'
                    : 'sun'
                }
                color={theme.colors.onPrimary}
                size={15}
              />
              <Text
                numberOfLines={1}
                style={[
                  theme.typography.caption,
                  {
                    color: theme.colors.onPrimary,
                    fontWeight: '700',
                    marginLeft: 5,
                  },
                ]}>
                {presetLabel}
              </Text>
            </Pressable>

            <Pressable
              accessibilityRole="button"
              accessibilityLabel="Switch language"
              onPress={cycleLanguage}
              style={({pressed}) => [
                styles.langPill,
                {
                  minWidth: theme.accessibility.minTouchTarget,
                  minHeight: theme.accessibility.minTouchTarget,
                  borderRadius: theme.radii.pill,
                  backgroundColor: theme.colors.surface,
                  opacity: pressed ? 0.88 : 1,
                },
              ]}>
              <Text
                style={[
                  theme.typography.caption,
                  {color: theme.colors.primary, fontWeight: '800'},
                ]}>
                {languageBadge}
              </Text>
            </Pressable>
          </View>
        </View>
      </Animated.View>

      {configFromCache ? (
        <StatusBanner
          tone="warning"
          message={t.cachedConfigBanner}
          actionLabel={t.retry}
          onAction={reloadConfig}
        />
      ) : null}

      {configLoading && !refreshing ? (
        <Animated.ScrollView showsVerticalScrollIndicator={false}>
          <HomeSkeleton />
        </Animated.ScrollView>
      ) : showFatalConfigError ? (
        <View
          style={[
            styles.errorState,
            {padding: theme.spacing.xl, gap: theme.spacing.sm},
          ]}>
          <AppIcon name="wifi-off" color={theme.colors.error} size={36} />
          <Text
            style={[
              theme.typography.title,
              {
                color: theme.colors.textPrimary,
                fontWeight: '800',
                textAlign: 'center',
              },
            ]}>
            {t.configErrorTitle}
          </Text>
          <Text
            style={[
              theme.typography.bodySmall,
              {color: theme.colors.textSecondary, textAlign: 'center'},
            ]}>
            {t.configErrorSubtitle}
          </Text>
          <View
            style={{
              flexDirection: 'row',
              gap: theme.spacing.sm,
              marginTop: theme.spacing.sm,
            }}>
            <Pressable
              accessibilityRole="button"
              onPress={reloadConfig}
              style={[
                styles.errorCta,
                {
                  backgroundColor: theme.colors.primary,
                  borderRadius: theme.radii.pill,
                  minHeight: theme.accessibility.minTouchTarget,
                  paddingHorizontal: theme.spacing.lg,
                },
              ]}>
              <Text
                style={[
                  theme.typography.bodySmall,
                  {color: theme.colors.onPrimary, fontWeight: '700'},
                ]}>
                {t.retry}
              </Text>
            </Pressable>
            <Pressable
              accessibilityRole="button"
              onPress={() => onNavigateTab('profile')}
              style={[
                styles.errorCta,
                {
                  backgroundColor: theme.colors.surface,
                  borderColor: theme.colors.border,
                  borderWidth: 1,
                  borderRadius: theme.radii.pill,
                  minHeight: theme.accessibility.minTouchTarget,
                  paddingHorizontal: theme.spacing.lg,
                },
              ]}>
              <Text
                style={[
                  theme.typography.bodySmall,
                  {color: theme.colors.textPrimary, fontWeight: '700'},
                ]}>
                {t.tabProfile}
              </Text>
            </Pressable>
          </View>
        </View>
      ) : (
        <Animated.ScrollView
          onScroll={scrollHandler}
          onMomentumScrollEnd={handleMomentumOrEnd}
          onScrollEndDrag={handleMomentumOrEnd}
          scrollEventThrottle={16}
          showsVerticalScrollIndicator={false}
          refreshControl={
            <RefreshControl
              refreshing={refreshing}
              onRefresh={onRefresh}
              tintColor={theme.colors.primary}
            />
          }
          contentContainerStyle={{paddingBottom: theme.spacing.xxl}}>
          {config.sections.map((section, index) => {
            const sectionY = sectionPositions[section.id];
            const enteredViewport =
              index < 3 ||
              sectionY === undefined ||
              sectionY <= visibleBoundary;

            return (
              <SectionRenderer
                key={`${config.version}_${section.id}`}
                section={section}
                doctors={doctors}
                scrollY={scrollY}
                enteredViewport={enteredViewport}
                onLayoutSection={handleLayoutSection}
                selectedCategoryFilter={selectedCategoryFilter}
                onSelectCategoryFilter={setSelectedCategoryFilter}
                onNavigateTab={onNavigateTab}
                onQuickAction={handleQuickAction}
                onBookDoctor={(doctor, serviceName) =>
                  openBookingSheet(doctor, serviceName)
                }
                onOpenDoctorDetail={onOpenDoctorDetail}
              />
            );
          })}
        </Animated.ScrollView>
      )}
    </View>
  );
}

const styles = StyleSheet.create({
  screen: {
    flex: 1,
  },
  stickyHeader: {
    borderBottomWidth: 1,
  },
  headerTopRow: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'space-between',
    gap: 8,
  },
  brandBlock: {
    flex: 1,
  },
  brandTitleRow: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  brandName: {
    fontWeight: '800',
  },
  subtitleWrap: {
    overflow: 'hidden',
    justifyContent: 'center',
  },
  headerPills: {
    flexDirection: 'row',
    alignItems: 'center',
  },
  headerPill: {
    flexDirection: 'row',
    alignItems: 'center',
    justifyContent: 'center',
    maxWidth: 150,
  },
  langPill: {
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorState: {
    flex: 1,
    alignItems: 'center',
    justifyContent: 'center',
  },
  errorCta: {
    alignItems: 'center',
    justifyContent: 'center',
  },
});

