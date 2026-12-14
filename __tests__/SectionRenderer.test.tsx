import React from 'react';
import {fireEvent, render} from '@testing-library/react-native';
import {I18nProvider} from '../src/i18n/I18nContext';
import {ThemeProvider} from '../src/theme/ThemeContext';
import {
  FESTIVAL_DIWALI_CONFIG,
  FESTIVAL_PONGAL_CONFIG,
  NORMAL_DAY_CONFIG,
} from '../src/mock/configs';
import {MOCK_DOCTORS} from '../src/mock/data';
import {SectionRenderer} from '../src/components/sections/SectionRenderer';
import {SectionConfig} from '../src/types/config';

function renderWithProviders(
  ui: React.ReactElement,
  rawTheme = NORMAL_DAY_CONFIG.theme,
) {
  return render(
    <I18nProvider>
      <ThemeProvider rawTheme={rawTheme}>{ui}</ThemeProvider>
    </I18nProvider>,
  );
}

describe('SectionRenderer', () => {
  it('renders a 2-column service_grid section with prices in rupees and triggers booking', () => {
    const serviceSection = NORMAL_DAY_CONFIG.sections.find(
      s => s.type === 'service_grid',
    );
    expect(serviceSection).toBeDefined();

    const onBookDoctor = jest.fn();
    const {getByText} = renderWithProviders(
      <SectionRenderer
        section={serviceSection!}
        doctors={MOCK_DOCTORS}
        selectedCategoryFilter={null}
        onSelectCategoryFilter={jest.fn()}
        onQuickAction={jest.fn()}
        onBookDoctor={onBookDoctor}
        onOpenDoctorDetail={jest.fn()}
      />,
    );

    expect(getByText('General Physician Consult')).toBeTruthy();
    expect(getByText('₹399')).toBeTruthy();

    fireEvent.press(getByText('General Physician Consult'));
    expect(onBookDoctor).toHaveBeenCalledWith(
      expect.objectContaining({id: 'doc_rameshwar'}),
      'General Physician Consult',
    );
  });

  it('renders Pongal hero, 3-column service_grid, and offer banners cleanly', () => {
    const pongalHero = FESTIVAL_PONGAL_CONFIG.sections.find(
      s => s.type === 'hero_banner',
    );
    const pongalServices = FESTIVAL_PONGAL_CONFIG.sections.find(
      s => s.type === 'service_grid',
    );
    const pongalTopBanner = FESTIVAL_PONGAL_CONFIG.sections.find(
      s => s.id === 'sec_promo_pongal_top',
    );
    const pongalOffer = FESTIVAL_PONGAL_CONFIG.sections.find(
      s => s.id === 'sec_offer_pongal',
    );
    expect(pongalHero).toBeDefined();
    expect(pongalServices).toBeDefined();
    expect(pongalTopBanner).toBeDefined();
    expect(pongalOffer).toBeDefined();

    const {getByText} = renderWithProviders(
      <>
        <SectionRenderer
          section={pongalHero!}
          doctors={MOCK_DOCTORS}
          selectedCategoryFilter={null}
          onSelectCategoryFilter={jest.fn()}
          onQuickAction={jest.fn()}
          onBookDoctor={jest.fn()}
          onOpenDoctorDetail={jest.fn()}
        />
        <SectionRenderer
          section={pongalTopBanner!}
          doctors={MOCK_DOCTORS}
          selectedCategoryFilter={null}
          onSelectCategoryFilter={jest.fn()}
          onQuickAction={jest.fn()}
          onBookDoctor={jest.fn()}
          onOpenDoctorDetail={jest.fn()}
        />
        <SectionRenderer
          section={pongalOffer!}
          doctors={MOCK_DOCTORS}
          selectedCategoryFilter={null}
          onSelectCategoryFilter={jest.fn()}
          onQuickAction={jest.fn()}
          onBookDoctor={jest.fn()}
          onOpenDoctorDetail={jest.fn()}
        />
        <SectionRenderer
          section={pongalServices!}
          doctors={MOCK_DOCTORS}
          selectedCategoryFilter={null}
          onSelectCategoryFilter={jest.fn()}
          onQuickAction={jest.fn()}
          onBookDoctor={jest.fn()}
          onOpenDoctorDetail={jest.fn()}
        />
      </>,
      FESTIVAL_PONGAL_CONFIG.theme,
    );

    expect(
      getByText('Harvest good health for your whole family'),
    ).toBeTruthy();
    expect(getByText('Pongal Care Offers')).toBeTruthy();
    expect(getByText('Parents Full Check')).toBeTruthy();
    expect(getByText('₹999')).toBeTruthy();
    expect(
      getByText(
        'Pongal Family Care Week · Flat ₹250 off Parent Health Checks · PONGAL250',
      ),
    ).toBeTruthy();
  });

  it('renders Diwali hero and offer_strip cleanly', () => {
    const diwaliHero = FESTIVAL_DIWALI_CONFIG.sections.find(
      s => s.type === 'hero_banner',
    );
    const diwaliOffer = FESTIVAL_DIWALI_CONFIG.sections.find(
      s => s.type === 'offer_strip',
    );
    expect(diwaliHero).toBeDefined();
    expect(diwaliOffer).toBeDefined();

    const {getByText} = renderWithProviders(
      <>
        <SectionRenderer
          section={diwaliOffer!}
          doctors={MOCK_DOCTORS}
          selectedCategoryFilter={null}
          onSelectCategoryFilter={jest.fn()}
          onQuickAction={jest.fn()}
          onBookDoctor={jest.fn()}
          onOpenDoctorDetail={jest.fn()}
        />
        <SectionRenderer
          section={diwaliHero!}
          doctors={MOCK_DOCTORS}
          selectedCategoryFilter={null}
          onSelectCategoryFilter={jest.fn()}
          onQuickAction={jest.fn()}
          onBookDoctor={jest.fn()}
          onOpenDoctorDetail={jest.fn()}
        />
      </>,
      FESTIVAL_DIWALI_CONFIG.theme,
    );

    expect(
      getByText('Trusted family doctors near you'),
    ).toBeTruthy();
    expect(getByText('Hyderabad')).toBeTruthy();
    expect(getByText('Diwali Care Offers')).toBeTruthy();
    expect(getByText('Health Checkup Packages from ₹499')).toBeTruthy();
  });

  it('renders nothing and does not crash for unknown section types', () => {
    const unknownSection: SectionConfig = {
      id: 'sec_unknown_1',
      type: 'brand_new_ai_widget',
      background: {kind: 'color', value: '#FFFFFF'},
      title: 'Hidden Unknown Widget',
      items: [{foo: 'bar'}],
    };

    const {queryByText, toJSON} = renderWithProviders(
      <SectionRenderer
        section={unknownSection}
        doctors={MOCK_DOCTORS}
        selectedCategoryFilter={null}
        onSelectCategoryFilter={jest.fn()}
        onQuickAction={jest.fn()}
        onBookDoctor={jest.fn()}
        onOpenDoctorDetail={jest.fn()}
      />,
    );

    expect(queryByText('Hidden Unknown Widget')).toBeNull();
    expect(toJSON()).toBeNull();
  });
});
