import type {ImageSourcePropType} from 'react-native';

export const LOCAL_IMAGE_ASSETS: Record<string, ImageSourcePropType> = {
  'hero-doctor': require('./hero-doctor.jpg'),
  'hero-doctor-cutout': require('./hero-doctor-cutout.png'),
  'promo-heart': require('./promo-heart.jpg'),
  'promo-heart-cutout': require('./promo-heart-cutout.png'),
  'service-consult': require('./service-consult.jpg'),
  'service-consult-cutout': require('./service-consult-cutout.png'),
  'service-lab': require('./service-lab.jpg'),
  'service-lab-cutout': require('./service-lab-cutout.png'),
  'service-vaccine': require('./service-vaccine.jpg'),
  'service-token': require('./service-token.png'),
  'qa-stethoscope': require('./qa-stethoscope.png'),
  'qa-pills': require('./qa-pills.png'),
  'qa-clock': require('./qa-clock.png'),
  'qa-hearts': require('./qa-hearts.png'),
  'pongal-hero-bg': require('./pongal-hero-bg.jpg'),
  'pongal-offer': require('./pongal-offer.jpg'),
  'pongal-family': require('./pongal-family.jpg'),
  'diwali-hero-bg': require('./diwali-hero-bg.jpg'),
  'diwali-offer': require('./diwali-offer.jpg'),
  'doctor-rameshwar': require('./doctor-rameshwar.jpg'),
  'doctor-lakshmi': require('./doctor-lakshmi.jpg'),
  'doctor-ananya': require('./doctor-ananya.jpg'),
  'doctor-karthik': require('./doctor-karthik.jpg'),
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
