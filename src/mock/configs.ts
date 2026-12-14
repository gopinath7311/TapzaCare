import {ConfigPresetKey, LayoutConfig} from '../types/config';

export const NORMAL_DAY_CONFIG: LayoutConfig = {
  version: 1,
  theme: {
    primary: '#0D7A6F',
    secondary: '#1B4965',
    background: '#F4F7F6',
    surface: '#FFFFFF',
    textPrimary: '#132A2E',
    textSecondary: '#4E6569',
    accent: '#E07A2B',
    isDark: false,
  },
  tabs: [
    {id: 'tab_home', label: 'Home', icon: 'home', screen: 'home'},
    {id: 'tab_bookings', label: 'Bookings', icon: 'calendar', screen: 'bookings'},
    {
      id: 'tab_prescriptions',
      label: 'Rx & Pills',
      icon: 'pill',
      screen: 'prescriptions',
    },
    {id: 'tab_profile', label: 'Profile', icon: 'user', screen: 'profile'},
  ],
  sections: [
    {
      id: 'sec_hero_normal',
      type: 'hero_banner',
      background: {
        kind: 'gradient',
        value: '#0D7A6F,#15988B,#1B4965',
      },
      items: [
        {
          id: 'hero_1',
          badgeText: '15-MIN CLINIC SLOTS',
          title: 'Trusted family doctors near you',
          subtitle:
            'Book Jubilee Hills & Vijayawada clinics, track medicines, and order lab checks in seconds.',
          ctaLabel: 'Book a Doctor',
          targetScreen: 'bookings',
        },
      ],
    },
    {
      id: 'sec_categories_normal',
      type: 'category_chips',
      background: {
        kind: 'color',
        value: '#FFFFFF',
      },
      items: [
        {id: 'cat_consult', label: 'Consult', icon: 'stethoscope', filterKey: 'consult'},
        {id: 'cat_labs', label: 'Lab tests', icon: 'flask', filterKey: 'labs'},
        {id: 'cat_pharmacy', label: 'Pharmacy', icon: 'pill', filterKey: 'pharmacy'},
        {id: 'cat_vaccines', label: 'Vaccines', icon: 'syringe', filterKey: 'vaccines'},
        {id: 'cat_elder', label: 'Elder Care', icon: 'heart', filterKey: 'elder'},
      ],
    },
    {
      id: 'sec_quick_normal',
      type: 'quick_actions',
      title: 'Quick Care Actions',
      background: {
        kind: 'color',
        value: '#EBF4F2',
      },
      items: [
        {
          id: 'qa_book',
          label: 'Book',
          subtitle: 'Clinic visit',
          icon: 'calendar',
          action: 'book',
        },
        {
          id: 'qa_rx',
          label: 'Prescriptions',
          subtitle: 'WhatsApp Rx',
          icon: 'file-text',
          action: 'prescriptions',
        },
        {
          id: 'qa_rem',
          label: 'Reminders',
          subtitle: 'Morning/Night',
          icon: 'bell',
          action: 'reminders',
        },
        {
          id: 'qa_fam',
          label: 'Family',
          subtitle: 'Parents & kids',
          icon: 'users',
          action: 'family',
        },
      ],
    },
    {
      id: 'sec_services_normal',
      type: 'service_grid',
      title: 'Clinic Services · Instant Token',
      background: {
        kind: 'color',
        value: '#F4F7F6',
      },
      items: [
        {
          id: 'srv_gp',
          name: 'General Physician Consult',
          category: 'consult',
          priceInr: 399,
          originalPriceInr: 500,
          badge: 'POPULAR',
          durationLabel: '15 min',
          doctorId: 'doc_rameshwar',
        },
        {
          id: 'srv_sugar',
          name: 'Diabetes & HbA1c Check',
          category: 'labs',
          priceInr: 449,
          originalPriceInr: 650,
          badge: 'FASTING',
          durationLabel: 'Report in 4h',
          doctorId: 'doc_lakshmi',
        },
        {
          id: 'srv_cbc',
          name: 'Complete Fever Panel',
          category: 'labs',
          priceInr: 599,
          badge: 'HOME SAMPLE',
          durationLabel: 'Same day',
          doctorId: 'doc_rameshwar',
        },
        {
          id: 'srv_peds',
          name: 'Child Immunity & Vaccine',
          category: 'vaccines',
          priceInr: 550,
          durationLabel: '20 min',
          doctorId: 'doc_ananya',
        },
      ],
    },
    {
      id: 'sec_offer_normal',
      type: 'offer_strip',
      background: {
        kind: 'gradient',
        value: '#1B4965,#0D7A6F',
      },
      items: [
        {
          id: 'offer_1',
          message: 'Zero convenience fee on first senior-citizen checkup · Code: CARE60',
          code: 'CARE60',
          ctaLabel: 'Book Now',
          targetScreen: 'bookings',
        },
      ],
    },
    {
      id: 'sec_doctors_normal',
      type: 'doctor_carousel',
      title: 'Available Today at Tapza Clinics',
      background: {
        kind: 'gradient',
        value: '#E6F1EF,#F4F7F6',
      },
      items: [
        {
          doctorId: 'doc_rameshwar',
          nextAvailableSlot: 'Today, 05:30 PM',
          highlightTag: '18 yrs exp',
        },
        {
          doctorId: 'doc_lakshmi',
          nextAvailableSlot: 'Today, 06:00 PM',
          highlightTag: 'Senior Cardio',
        },
        {
          doctorId: 'doc_ananya',
          nextAvailableSlot: 'Tomorrow, 10:00 AM',
          highlightTag: 'Kids Friendly',
        },
        {
          doctorId: 'doc_karthik',
          nextAvailableSlot: 'Today, 07:15 PM',
          highlightTag: 'Ortho & Joint',
        },
      ],
    },
  ],
};

export const FESTIVAL_DIWALI_CONFIG: LayoutConfig = {
  version: 2,
  theme: {
    primary: '#B83B1D',
    secondary: '#7A2048',
    background: '#FFF8F0',
    surface: '#FFFFFF',
    textPrimary: '#2D1610',
    textSecondary: '#734B3E',
    accent: '#D9820B',
    isDark: false,
    festival: {
      name: 'Diwali Swasthya Utsav',
      greeting: 'Shubh Deepavali · Wishing your family bright health!',
      bannerImageUrl:
        'https://images.unsplash.com/photo-1574265935185-f5d79b31f7f0?auto=format&fit=crop&w=900&q=60',
    },
  },
  tabs: [
    {id: 'tab_home', label: 'Utsav Home', icon: 'sparkles', screen: 'home'},
    {
      id: 'tab_prescriptions',
      label: 'Rx & Pills',
      icon: 'pill',
      screen: 'prescriptions',
    },
    {id: 'tab_bookings', label: 'Bookings', icon: 'calendar', screen: 'bookings'},
    {id: 'tab_profile', label: 'Profile', icon: 'user', screen: 'profile'},
  ],
  sections: [
    {
      id: 'sec_offer_diwali',
      type: 'offer_strip',
      background: {
        kind: 'gradient',
        value: '#7A2048,#B83B1D',
      },
      items: [
        {
          id: 'offer_diwali_1',
          message: 'Diwali Family Care Week · Flat ₹200 off Parent Health Checks · DIWALI200',
          code: 'DIWALI200',
          ctaLabel: 'Claim',
          targetScreen: 'bookings',
        },
      ],
    },
    {
      id: 'sec_hero_diwali',
      type: 'hero_banner',
      background: {
        kind: 'image',
        value:
          'https://images.unsplash.com/photo-1574265935185-f5d79b31f7f0?auto=format&fit=crop&w=900&q=60',
      },
      items: [
        {
          id: 'hero_diwali',
          badgeText: 'DIWALI FAMILY SPECIAL',
          title: 'Gift parents a full-body health check',
          subtitle:
            'Festive evening clinics open till 9:30 PM across Hyderabad & Vijayawada.',
          ctaLabel: 'Book Festive Check',
          targetScreen: 'bookings',
        },
      ],
    },
    {
      id: 'sec_doctors_diwali',
      type: 'doctor_carousel',
      title: 'Evening Festival Clinic Doctors',
      background: {
        kind: 'gradient',
        value: '#FFF1DE,#FFF8F0',
      },
      items: [
        {
          doctorId: 'doc_lakshmi',
          nextAvailableSlot: 'Today, 06:00 PM',
          highlightTag: 'Parent Care',
        },
        {
          doctorId: 'doc_rameshwar',
          nextAvailableSlot: 'Today, 05:30 PM',
          highlightTag: 'Festive Walk-in',
        },
        {
          doctorId: 'doc_karthik',
          nextAvailableSlot: 'Today, 07:15 PM',
          highlightTag: 'Joint Relief',
        },
      ],
    },
    {
      id: 'sec_services_diwali',
      type: 'service_grid',
      title: 'Diwali Wellness Bundles',
      background: {
        kind: 'color',
        value: '#FCEBD5',
      },
      items: [
        {
          id: 'srv_diwali_parents',
          name: 'Parents Full Health Check',
          category: 'labs',
          priceInr: 999,
          originalPriceInr: 1499,
          badge: 'DIWALI OFFER',
          durationLabel: '42 tests',
          doctorId: 'doc_lakshmi',
        },
        {
          id: 'srv_diwali_lungs',
          name: 'Smoke & Respiratory Check',
          category: 'consult',
          priceInr: 349,
          originalPriceInr: 500,
          badge: 'FESTIVE CARE',
          durationLabel: '15 min',
          doctorId: 'doc_rameshwar',
        },
        {
          id: 'srv_diwali_sweets',
          name: 'Festive Sugar & Lipid Panel',
          category: 'labs',
          priceInr: 399,
          originalPriceInr: 599,
          badge: 'POPULAR',
          durationLabel: '3h report',
          doctorId: 'doc_lakshmi',
        },
        {
          id: 'srv_diwali_eye',
          name: 'Senior Joint & Bone Check',
          category: 'consult',
          priceInr: 499,
          durationLabel: '20 min',
          doctorId: 'doc_karthik',
        },
      ],
    },
    {
      id: 'sec_quick_diwali',
      type: 'quick_actions',
      title: 'Care Shortcuts',
      background: {
        kind: 'color',
        value: '#FFFFFF',
      },
      items: [
        {
          id: 'qa_rem',
          label: 'Reminders',
          subtitle: 'Never miss a pill',
          icon: 'bell',
          action: 'reminders',
        },
        {
          id: 'qa_book',
          label: 'Book',
          subtitle: 'Evening slot',
          icon: 'calendar',
          action: 'book',
        },
        {
          id: 'qa_rx',
          label: 'Prescriptions',
          subtitle: 'View Rx',
          icon: 'file-text',
          action: 'prescriptions',
        },
        {
          id: 'qa_fam',
          label: 'Family',
          subtitle: 'Parents care',
          icon: 'users',
          action: 'family',
        },
      ],
    },
    {
      id: 'sec_categories_diwali',
      type: 'category_chips',
      background: {
        kind: 'color',
        value: '#FFF8F0',
      },
      items: [
        {id: 'cat_elder', label: 'Parents Check', icon: 'heart', filterKey: 'elder'},
        {id: 'cat_labs', label: 'Lab tests', icon: 'flask', filterKey: 'labs'},
        {id: 'cat_consult', label: 'Consult', icon: 'stethoscope', filterKey: 'consult'},
        {id: 'cat_pharmacy', label: 'Pharmacy', icon: 'pill', filterKey: 'pharmacy'},
        {id: 'cat_vaccines', label: 'Vaccines', icon: 'syringe', filterKey: 'vaccines'},
      ],
    },
  ],
};

export const DARK_CARE_CONFIG: LayoutConfig = {
  version: 3,
  theme: {
    primary: '#2CC5B3',
    secondary: '#5DA9E9',
    background: '#0E171A',
    surface: '#162429',
    textPrimary: '#EEF6F5',
    textSecondary: '#A4BEBE',
    accent: '#F59E42',
    isDark: true,
  },
  tabs: [
    {id: 'tab_home', label: 'Home', icon: 'home', screen: 'home'},
    {id: 'tab_bookings', label: 'Bookings', icon: 'calendar', screen: 'bookings'},
    {
      id: 'tab_prescriptions',
      label: 'Rx & Pills',
      icon: 'pill',
      screen: 'prescriptions',
    },
    {id: 'tab_profile', label: 'Profile', icon: 'user', screen: 'profile'},
  ],
  sections: [
    {
      id: 'sec_hero_dark',
      type: 'hero_banner',
      background: {
        kind: 'gradient',
        value: '#133C42,#0E171A',
      },
      items: [
        {
          id: 'hero_dark_1',
          badgeText: 'NIGHT CARE MODE',
          title: 'Evening & night clinics ready',
          subtitle:
            'Gentle low-glare view for bedtime medicine checks and next-day clinic slots.',
          ctaLabel: 'Check Night Doses',
          targetScreen: 'prescriptions',
        },
      ],
    },
    {
      id: 'sec_quick_dark',
      type: 'quick_actions',
      title: 'Evening Essentials',
      background: {
        kind: 'color',
        value: '#132025',
      },
      items: [
        {
          id: 'qa_rem',
          label: 'Reminders',
          subtitle: 'Bedtime pills',
          icon: 'bell',
          action: 'reminders',
        },
        {
          id: 'qa_book',
          label: 'Book',
          subtitle: 'Tomorrow AM',
          icon: 'calendar',
          action: 'book',
        },
        {
          id: 'qa_rx',
          label: 'Prescriptions',
          subtitle: 'Saved Rx',
          icon: 'file-text',
          action: 'prescriptions',
        },
        {
          id: 'qa_fam',
          label: 'Family',
          subtitle: 'All members',
          icon: 'users',
          action: 'family',
        },
      ],
    },
    {
      id: 'sec_doctors_dark',
      type: 'doctor_carousel',
      title: 'Late Evening & Morning Slots',
      background: {
        kind: 'color',
        value: '#0E171A',
      },
      items: [
        {
          doctorId: 'doc_karthik',
          nextAvailableSlot: 'Today, 07:15 PM',
          highlightTag: 'Late clinic',
        },
        {
          doctorId: 'doc_rameshwar',
          nextAvailableSlot: 'Tomorrow, 09:30 AM',
          highlightTag: 'Morning token',
        },
        {
          doctorId: 'doc_ananya',
          nextAvailableSlot: 'Tomorrow, 10:00 AM',
          highlightTag: 'Pediatrician',
        },
      ],
    },
    {
      id: 'sec_services_dark',
      type: 'service_grid',
      title: 'Morning Home Sample Tests',
      background: {
        kind: 'color',
        value: '#121E22',
      },
      items: [
        {
          id: 'srv_dark_sugar',
          name: 'Fasting Blood Sugar',
          category: 'labs',
          priceInr: 199,
          badge: '6 AM PICKUP',
          durationLabel: 'Home visit',
          doctorId: 'doc_lakshmi',
        },
        {
          id: 'srv_dark_thyroid',
          name: 'Thyroid Profile (T3, T4, TSH)',
          category: 'labs',
          priceInr: 499,
          originalPriceInr: 700,
          badge: 'MORNING',
          durationLabel: 'Same day',
          doctorId: 'doc_rameshwar',
        },
      ],
    },
  ],
};

export const CONFIG_PRESETS: Record<ConfigPresetKey, LayoutConfig> = {
  normal: NORMAL_DAY_CONFIG,
  festival: FESTIVAL_DIWALI_CONFIG,
  dark: DARK_CARE_CONFIG,
};
