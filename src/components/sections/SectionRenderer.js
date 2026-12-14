import React, {useEffect} from 'react';
import Animated, {
  Easing,
  useAnimatedStyle,
  useSharedValue,
  withTiming,
} from 'react-native-reanimated';
import {HeroBannerSection} from './HeroBannerSection';
import {CategoryChipsSection} from './CategoryChipsSection';
import {QuickActionsSection} from './QuickActionsSection';
import {ServiceGridSection} from './ServiceGridSection';
import {DoctorCarouselSection} from './DoctorCarouselSection';
import {OfferStripSection} from './OfferStripSection';

const KNOWN_SECTIONS = new Set([
  'hero_banner',
  'category_chips',
  'quick_actions',
  'service_grid',
  'doctor_carousel',
  'offer_strip',
]);

export function SectionRenderer({
  section,
  doctors,
  scrollY = undefined,
  enteredViewport = true,
  onLayoutSection = undefined,
  selectedCategoryFilter,
  onSelectCategoryFilter,
  onNavigateTab = undefined,
  onQuickAction,
  onBookDoctor,
  onOpenDoctorDetail,
  headerOffset = 0,
}) {
  const progress = useSharedValue(enteredViewport ? 1 : 0);

  useEffect(() => {
    if (enteredViewport) {
      progress.value = withTiming(1, {
        duration: 360,
        easing: Easing.out(Easing.cubic),
      });
    }
  }, [enteredViewport, progress]);

  const animatedStyle = useAnimatedStyle(() => ({
    opacity: progress.value,
    transform: [{translateY: (1 - progress.value) * 18}],
  }));

  if (!KNOWN_SECTIONS.has(section.type)) {
    return null;
  }

  const handleLayout = event => {
    onLayoutSection?.(section.id, event.nativeEvent.layout.y);
  };

  let inner = null;
  switch (section.type) {
    case 'hero_banner':
      inner = (
        <HeroBannerSection
          section={section}
          scrollY={scrollY}
          onNavigateTab={onNavigateTab}
          headerOffset={headerOffset}
        />
      );
      break;
    case 'category_chips':
      inner = (
        <CategoryChipsSection
          section={section}
          selectedFilter={selectedCategoryFilter}
          onSelectFilter={onSelectFilterCompat(onSelectCategoryFilter)}
        />
      );
      break;
    case 'quick_actions':
      inner = (
        <QuickActionsSection
          section={section}
          onActionPress={onQuickAction}
        />
      );
      break;
    case 'service_grid':
      inner = (
        <ServiceGridSection
          section={section}
          doctors={doctors}
          selectedFilter={selectedCategoryFilter}
          onClearFilter={() => onSelectCategoryFilter(null)}
          onBookService={(doctor, serviceName) =>
            onBookDoctor(doctor, serviceName)
          }
        />
      );
      break;
    case 'doctor_carousel':
      inner = (
        <DoctorCarouselSection
          section={section}
          doctors={doctors}
          onBookDoctor={doctor => onBookDoctor(doctor)}
          onOpenDoctorDetail={onOpenDoctorDetail}
        />
      );
      break;
    case 'offer_strip':
      inner = (
        <OfferStripSection section={section} onNavigateTab={onNavigateTab} />
      );
      break;
    default:
      inner = null;
  }

  if (!inner) {
    return null;
  }

  return (
    <Animated.View onLayout={handleLayout} style={animatedStyle}>
      {inner}
    </Animated.View>
  );
}

function onSelectFilterCompat(fn) {
  return fn;
}
