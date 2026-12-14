import {
  DARK_CARE_CONFIG,
  FESTIVAL_DIWALI_CONFIG,
  FESTIVAL_PONGAL_CONFIG,
  NORMAL_DAY_CONFIG,
} from '../src/mock/configs';
import {mockTapzaServer} from '../src/mock/mockServer';
import {fetchLayoutConfigWithFallback} from '../src/services/apiClient';
import {validateLayoutConfig} from '../src/types/config';

describe('validateLayoutConfig & config resilience', () => {
  beforeEach(() => {
    mockTapzaServer.resetForTests();
  });

  it('validates all shipped presets cleanly', () => {
    expect(validateLayoutConfig(NORMAL_DAY_CONFIG).version).toBe(1);

    const diwali = validateLayoutConfig(FESTIVAL_DIWALI_CONFIG);
    expect(diwali.theme.festival?.name).toBe('Diwali Swasthya Utsav');
    expect(diwali.theme.festival?.bannerImageUrl).toBe('diwali-hero-bg');

    const pongal = validateLayoutConfig(FESTIVAL_PONGAL_CONFIG);
    expect(pongal.theme.festival?.name).toBe('Pongal Swasthya Utsav');
    expect(pongal.theme.festival?.bannerImageUrl).toBe('pongal-hero-bg');
    expect(
      pongal.sections.find(s => s.type === 'service_grid')?.columns,
    ).toBe(3);

    expect(validateLayoutConfig(DARK_CARE_CONFIG).theme.isDark).toBe(true);
  });

  it('changes colours, banner, section order, and items when switching between normal, diwali, and pongal', async () => {
    const normal = await mockTapzaServer.getConfig();

    mockTapzaServer.setActivePreset('diwali');
    const diwali = await mockTapzaServer.getConfig();

    mockTapzaServer.setActivePreset('pongal');
    const pongal = await mockTapzaServer.getConfig();

    expect(diwali.theme.primary).not.toBe(normal.theme.primary);
    expect(pongal.theme.primary).not.toBe(normal.theme.primary);
    expect(pongal.theme.primary).not.toBe(diwali.theme.primary);

    expect(diwali.sections.map(s => s.type)).not.toEqual(
      normal.sections.map(s => s.type),
    );
    expect(pongal.sections.map(s => s.type)).not.toEqual(
      diwali.sections.map(s => s.type),
    );

    expect(diwali.sections.find(s => s.type === 'hero_banner')?.background).toEqual({
      kind: 'image',
      value: 'diwali-hero-bg',
    });
    expect(pongal.sections.find(s => s.type === 'hero_banner')?.background).toEqual({
      kind: 'image',
      value: 'pongal-hero-bg',
    });
  });

  it('preserves unknown section types so the renderer can skip them safely', () => {
    const withUnknown = {
      ...NORMAL_DAY_CONFIG,
      sections: [
        {
          id: 'sec_unknown',
          type: 'future_promo_banner_v9',
          background: {kind: 'color', value: '#FFFFFF'},
          items: [{promo: 'test'}],
        },
        ...NORMAL_DAY_CONFIG.sections,
      ],
    };

    const validated = validateLayoutConfig(withUnknown);
    expect(validated.sections[0].type).toBe('future_promo_banner_v9');
  });

  it('rejects malformed config payloads with clear error messages', () => {
    expect(() => validateLayoutConfig(null)).toThrow(
      'Config must be a JSON object',
    );
    expect(() =>
      validateLayoutConfig({
        ...NORMAL_DAY_CONFIG,
        theme: {...NORMAL_DAY_CONFIG.theme, primary: ''},
      }),
    ).toThrow('Config theme.primary must be a non-empty string');
    expect(() =>
      validateLayoutConfig({
        ...NORMAL_DAY_CONFIG,
        tabs: [],
      }),
    ).toThrow('Config tabs must be a non-empty array');
  });

  it('caches last good config and falls back when GET /config fails', async () => {
    const liveResult = await fetchLayoutConfigWithFallback();
    expect(liveResult.fromCache).toBe(false);
    expect(liveResult.config.version).toBe(1);

    mockTapzaServer.setNetworkSettings({failConfigFetch: true});

    const cachedResult = await fetchLayoutConfigWithFallback();
    expect(cachedResult.fromCache).toBe(true);
    expect(cachedResult.config.version).toBe(1);
    expect(cachedResult.errorMessage).toContain('GET /config failed');
  });
});
