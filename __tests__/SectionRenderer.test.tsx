import React from 'react';
import {fireEvent, render} from '@testing-library/react-native';
import {I18nProvider} from '../src/i18n/I18nContext';
import {ThemeProvider} from '../src/theme/ThemeContext';
import {NORMAL_DAY_CONFIG} from '../src/mock/configs';
import {MOCK_DOCTORS} from '../src/mock/data';
import {SectionRenderer} from '../src/components/sections/SectionRenderer';
import {SectionConfig} from '../src/types/config';

function renderWithProviders(ui: React.ReactElement) {
  return render(
    <I18nProvider>
      <ThemeProvider rawTheme={NORMAL_DAY_CONFIG.theme}>{ui}</ThemeProvider>
    </I18nProvider>,
  );
}

describe('SectionRenderer', () => {
  it('renders a service_grid section with prices in rupees and triggers booking', () => {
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

