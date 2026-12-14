import type {ImageSourcePropType} from 'react-native';

export const LOCAL_IMAGE_ASSETS: Record<string, ImageSourcePropType> = {
  'hero-doctor': require('./hero-doctor.jpg'),
  'hero-doctor-cutout': require('./hero-doctor-cutout.png'),
  'promo-heart': require('./promo-heart.jpg'),
  'service-consult': require('./service-consult.jpg'),
  'service-lab': require('./service-lab.jpg'),
  'service-vaccine': require('./service-vaccine.jpg'),
  'pongal-hero-bg': require('./pongal-hero-bg.jpg'),
  'pongal-offer': require('./pongal-offer.jpg'),
  'pongal-family': require('./pongal-family.jpg'),
  'diwali-hero-bg': require('./diwali-hero-bg.jpg'),
  'diwali-offer': require('./diwali-offer.jpg'),
};

export function resolveImageSource(
  imageKey?: string,
  imageUrl?: string,
): ImageSourcePropType | null {
  if (imageKey && LOCAL_IMAGE_ASSETS[imageKey]) {
    return LOCAL_IMAGE_ASSETS[imageKey];
  }
  if (imageUrl) {
    return {uri: imageUrl};
  }
  return null;
}
