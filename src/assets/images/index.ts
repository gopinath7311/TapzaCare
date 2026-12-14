import type {ImageSourcePropType} from 'react-native';

export const LOCAL_IMAGE_ASSETS: Record<string, ImageSourcePropType> = {
  'hero-doctor': require('./hero-doctor.jpg'),
  'promo-heart': require('./promo-heart.jpg'),
  'service-consult': require('./service-consult.jpg'),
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

