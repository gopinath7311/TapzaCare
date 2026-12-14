export type LanguageCode = 'en' | 'hi' | 'te';

export interface TranslationDictionary {
  appName: string;
  clinicLocationNormal: string;
  clinicLocationFestival: string;
  switchThemeNormal: string;
  switchThemeDiwali: string;
  switchThemePongal: string;
  switchThemeDark: string;
  homeGreetingPrefix: string;
  bookAppointment: string;
  selectDate: string;
  selectTimeSlot: string;
  confirmBooking: string;
  confirming: string;
  bookingConfirmedTitle: string;
  bookingConfirmedSubtitle: string;
  slotUnavailableError: string;
  networkBookingError: string;
  saveOfflineQueue: string;
  savedToOfflineQueue: string;
  syncQueuedBookings: string;
  queuedForSync: string;
  retry: string;
  done: string;
  viewBookings: string;
  noSlotsTitle: string;
  noSlotsSubtitle: string;
  loadingSlots: string;
  prescriptionsTitle: string;
  prescriptionsSubtitle: string;
  noPrescriptionsTitle: string;
  noPrescriptionsSubtitle: string;
  morning: string;
  afternoon: string;
  night: string;
  markTaken: string;
  taken: string;
  dosesCompletedToday: string;
  reminderEnabled: string;
  reminderDisabled: string;
  bookingsTitle: string;
  upcomingBookings: string;
  noBookingsTitle: string;
  noBookingsSubtitle: string;
  chooseDoctorToBook: string;
  profileTitle: string;
  languageTitle: string;
  themeSwitcherTitle: string;
  resilienceLabTitle: string;
  resilienceLabSubtitle: string;
  slowNetworkLabel: string;
  failConfigLabel: string;
  failSlotsLabel: string;
  failBookingLabel: string;
  emptyPrescriptionsLabel: string;
  emptySlotsLabel: string;
  cachedConfigBanner: string;
  configErrorTitle: string;
  configErrorSubtitle: string;
  openAdminEditor: string;
  today: string;
  tomorrow: string;
  consultationFee: string;
  speaks: string;
  nextSlot: string;
  tapToBook: string;
  daysLeft: string;
  tabHome: string;
  tabBookings: string;
  tabPrescriptions: string;
  tabProfile: string;
  familyMembersTitle: string;
}

export const TRANSLATIONS: Record<LanguageCode, TranslationDictionary> = {
  en: {
    appName: 'Tapza Care',
    clinicLocationNormal: 'Jubilee Hills Clinic · Hyderabad',
    clinicLocationFestival: 'Tapza Festive Care · Hyderabad & Vijayawada',
    switchThemeNormal: 'Normal Day',
    switchThemeDiwali: 'Diwali Festival',
    switchThemePongal: 'Pongal Festival',
    switchThemeDark: 'Night Care',
    homeGreetingPrefix: 'Namaste',
    bookAppointment: 'Book Visit',
    selectDate: 'Choose a date',
    selectTimeSlot: 'Pick a time slot',
    confirmBooking: 'Confirm Appointment',
    confirming: 'Confirming...',
    bookingConfirmedTitle: 'Appointment Confirmed!',
    bookingConfirmedSubtitle: 'Your clinic token & reminder are ready.',
    slotUnavailableError:
      'That slot was just booked by another patient (409). Please choose another time.',
    networkBookingError:
      'Unable to reach Tapza Clinic right now. You can retry or save offline.',
    saveOfflineQueue: 'Queue Offline',
    savedToOfflineQueue: 'Saved Offline — Sync Later',
    syncQueuedBookings: 'Sync Queued',
    queuedForSync: 'Queued offline · Will sync when online',
    retry: 'Retry',
    done: 'Done',
    viewBookings: 'View Bookings',
    noSlotsTitle: 'No slots available',
    noSlotsSubtitle: 'All slots for this date are filled. Try another day.',
    loadingSlots: 'Checking doctor availability...',
    prescriptionsTitle: 'Prescriptions & Reminders',
    prescriptionsSubtitle: 'Your clinic visits & daily medicine schedule',
    noPrescriptionsTitle: 'No prescriptions yet',
    noPrescriptionsSubtitle:
      'After your clinic visit, your digital prescription appears here.',
    morning: 'Morning',
    afternoon: 'Afternoon',
    night: 'Night',
    markTaken: 'Mark Taken',
    taken: 'Taken',
    dosesCompletedToday: 'doses taken today',
    reminderEnabled: 'Daily reminder ON',
    reminderDisabled: 'Daily reminder OFF',
    bookingsTitle: 'Bookings & Doctors',
    upcomingBookings: 'Your Appointments',
    noBookingsTitle: 'No appointments yet',
    noBookingsSubtitle: 'Pick any Tapza Clinic doctor below to book a slot.',
    chooseDoctorToBook: 'Book with Tapza Doctors',
    profileTitle: 'Patient Settings & Lab',
    languageTitle: 'Preferred Language',
    themeSwitcherTitle: 'Remote Config Theme (Live Switch)',
    resilienceLabTitle: 'Network & Resilience Controls',
    resilienceLabSubtitle:
      'Simulate slow networks, API failures, and empty states live.',
    slowNetworkLabel: 'Slow network latency (2.2s)',
    failConfigLabel: 'Force GET /config failure',
    failSlotsLabel: 'Force GET /slots failure',
    failBookingLabel: 'Force POST /bookings failure',
    emptyPrescriptionsLabel: 'Empty prescriptions list',
    emptySlotsLabel: 'Empty slots for date',
    cachedConfigBanner: 'Offline fallback · Showing last saved layout',
    configErrorTitle: 'Could not load clinic home',
    configErrorSubtitle:
      'No cached layout was available. Turn off config failure or retry.',
    openAdminEditor: 'Open Live Config JSON Editor',
    today: 'Today',
    tomorrow: 'Tomorrow',
    consultationFee: 'Visit Fee',
    speaks: 'Speaks',
    nextSlot: 'Next slot',
    tapToBook: 'Tap to book',
    daysLeft: 'days',
    tabHome: 'Home',
    tabBookings: 'Bookings',
    tabPrescriptions: 'Rx & Pills',
    tabProfile: 'Profile',
    familyMembersTitle: 'Family Profiles',
  },
  hi: {
    appName: 'तप्ज़ा केयर',
    clinicLocationNormal: 'जुबली हिल्स क्लिनिक · हैदराबाद',
    clinicLocationFestival: 'तप्ज़ा उत्सव केयर · हैदराबाद और विजयवाड़ा',
    switchThemeNormal: 'सामान्य दिन',
    switchThemeDiwali: 'दिवाली उत्सव',
    switchThemePongal: 'पोंगल उत्सव',
    switchThemeDark: 'नाइट केयर',
    homeGreetingPrefix: 'नमस्ते',
    bookAppointment: 'बुकिंग करें',
    selectDate: 'तारीख चुनें',
    selectTimeSlot: 'समय चुनें',
    confirmBooking: 'अपॉइंटमेंट पक्का करें',
    confirming: 'पक्का हो रहा है...',
    bookingConfirmedTitle: 'बुकिंग पक्की हो गई!',
    bookingConfirmedSubtitle: 'आपका क्लिनिक टोकन और रिमाइंडर तैयार है।',
    slotUnavailableError:
      'यह समय अभी किसी और ने बुक कर लिया (409)। कृपया दूसरा समय चुनें।',
    networkBookingError:
      'अभी क्लिनिक से संपर्क नहीं हो पा रहा है। आप फिर से कोशिश या ऑफलाइन सेव कर सकते हैं।',
    saveOfflineQueue: 'ऑफलाइन सेव करें',
    savedToOfflineQueue: 'ऑफलाइन सेव हुआ — बाद में सिंक करें',
    syncQueuedBookings: 'सिंक करें',
    queuedForSync: 'ऑफलाइन कतार में · ऑनलाइन होने पर सिंक होगा',
    retry: 'फिर से कोशिश करें',
    done: 'ठीक है',
    viewBookings: 'बुकिंग देखें',
    noSlotsTitle: 'कोई स्लॉट खाली नहीं है',
    noSlotsSubtitle: 'इस तारीख के सभी स्लॉट भर चुके हैं। कोई अन्य दिन चुनें।',
    loadingSlots: 'डॉक्टर की उपलब्धता देखी जा रही है...',
    prescriptionsTitle: 'पर्चे और दवा रिमाइंडर',
    prescriptionsSubtitle: 'आपके क्लिनिक पर्चे और रोज़ की दवा का समय',
    noPrescriptionsTitle: 'अभी कोई पर्चा नहीं है',
    noPrescriptionsSubtitle:
      'डॉक्टर से मिलने के बाद आपका डिजिटल पर्चा यहाँ दिखेगा।',
    morning: 'सुबह',
    afternoon: 'दोपहर',
    night: 'रात',
    markTaken: 'दवा ली',
    taken: 'ली गई',
    dosesCompletedToday: 'खुराक आज ली गईं',
    reminderEnabled: 'दैनिक रिमाइंडर चालू',
    reminderDisabled: 'दैनिक रिमाइंडर बंद',
    bookingsTitle: 'बुकिंग और डॉक्टर',
    upcomingBookings: 'आपकी बुकिंग',
    noBookingsTitle: 'अभी कोई बुकिंग नहीं है',
    noBookingsSubtitle: 'नीचे किसी भी तप्ज़ा डॉक्टर के साथ समय चुनें।',
    chooseDoctorToBook: 'तप्ज़ा डॉक्टर के साथ बुक करें',
    profileTitle: 'मरीज़ सेटिंग्स और टेस्ट लैब',
    languageTitle: 'पसंदीदा भाषा',
    themeSwitcherTitle: 'रिमोट कॉन्फ़िग थीम (तुरंत बदलें)',
    resilienceLabTitle: 'नेटवर्क और विफलता नियंत्रण',
    resilienceLabSubtitle:
      'धीमे नेटवर्क, एपीआई विफलता और खाली सूची का परीक्षण करें।',
    slowNetworkLabel: 'धीमा नेटवर्क (2.2 सेकंड)',
    failConfigLabel: 'GET /config विफल करें',
    failSlotsLabel: 'GET /slots विफल करें',
    failBookingLabel: 'POST /bookings विफल करें',
    emptyPrescriptionsLabel: 'पर्चों की सूची खाली दिखाएं',
    emptySlotsLabel: 'तारीख के स्लॉट खाली दिखाएं',
    cachedConfigBanner: 'ऑफलाइन बैकअप · पिछला सहेजा गया लेआउट दिख रहा है',
    configErrorTitle: 'क्लिनिक होम लोड नहीं हो सका',
    configErrorSubtitle:
      'कोई सहेजा गया लेआउट नहीं मिला। त्रुटि स्विच बंद करें या पुनः प्रयास करें।',
    openAdminEditor: 'लाइव कॉन्फ़िग JSON संपादक खोलें',
    today: 'आज',
    tomorrow: 'कल',
    consultationFee: 'परामर्श शुल्क',
    speaks: 'भाषाएँ',
    nextSlot: 'अगला समय',
    tapToBook: 'बुक करने के लिए दबाएं',
    daysLeft: 'दिन',
    tabHome: 'होम',
    tabBookings: 'बुकिंग',
    tabPrescriptions: 'दवाइयाँ',
    tabProfile: 'प्रोफ़ाइल',
    familyMembersTitle: 'परिवार के सदस्य',
  },
  te: {
    appName: 'తప్జా కేర్',
    clinicLocationNormal: 'జూబ్లీ హిల్స్ క్లినిక్ · హైదరాబాద్',
    clinicLocationFestival: 'తప్జా పండుగ కేర్ · హైదరాబాద్ & విజయవాడ',
    switchThemeNormal: 'సాధారణ రోజు',
    switchThemeDiwali: 'దీపావళి పండుగ',
    switchThemePongal: 'పొంగల్ పండుగ',
    switchThemeDark: 'నైట్ కేర్',
    homeGreetingPrefix: 'నమస్తే',
    bookAppointment: 'బుక్ చేయండి',
    selectDate: 'తేదీ ఎంచుకోండి',
    selectTimeSlot: 'సమయం ఎంచుకోండి',
    confirmBooking: 'అపాయింట్‌మెంట్ నిర్ధారించండి',
    confirming: 'నిర్ధారిస్తున్నాము...',
    bookingConfirmedTitle: 'బుకింగ్ ఖరారైంది!',
    bookingConfirmedSubtitle: 'మీ క్లినిక్ టోకెన్ మరియు రిమైండర్ సిద్ధంగా ఉన్నాయి.',
    slotUnavailableError:
      'ఈ సమయం ఇప్పుడే మరొకరు బుక్ చేశారు (409). దయచేసి వేరే సమయం ఎంచుకోండి.',
    networkBookingError:
      'ప్రస్తుతం క్లినిక్‌ను చేరుకోలేకపోతున్నాము. మళ్ళీ ప్రయత్నించండి లేదా ఆఫ్‌లైన్ సేవ్ చేయండి.',
    saveOfflineQueue: 'ఆఫ్‌లైన్ సేవ్ చేయండి',
    savedToOfflineQueue: 'ఆఫ్‌లైన్ సేవ్ అయింది — తర్వాత సింక్ చేయండి',
    syncQueuedBookings: 'సింక్ చేయండి',
    queuedForSync: 'ఆఫ్‌లైన్ క్యూ · ఆన్‌లైన్ అయినప్పుడు సింక్ అవుతుంది',
    retry: 'మళ్ళీ ప్రయత్నించండి',
    done: 'సరే',
    viewBookings: 'బుకింగ్‌లు చూడండి',
    noSlotsTitle: 'ఖాళీ స్లాట్లు లేవు',
    noSlotsSubtitle: 'ఈ తేదీకి అన్ని స్లాట్లు నిండిపోయాయి. మరొక రోజు ఎంచుకోండి.',
    loadingSlots: 'డాక్టర్ సమయాన్ని పరిశీలిస్తున్నాము...',
    prescriptionsTitle: 'మందుల చీటీలు & రిమైండర్లు',
    prescriptionsSubtitle: 'మీ క్లినిక్ చీటీలు మరియు రోజువారీ మందుల వేళలు',
    noPrescriptionsTitle: 'ఇంకా చీటీలు లేవు',
    noPrescriptionsSubtitle:
      'డాక్టర్‌ను కలిసిన తర్వాత మీ డిజిటల్ చీటీ ఇక్కడ కనిపిస్తుంది.',
    morning: 'ఉదయం',
    afternoon: 'మధ్యాహ్నం',
    night: 'రాత్రి',
    markTaken: 'వేసుకున్నాను',
    taken: 'వేసుకున్నాను',
    dosesCompletedToday: 'మోతాదులు ఈరోజు తీసుకున్నారు',
    reminderEnabled: 'రోజువారీ రిమైండర్ ఆన్',
    reminderDisabled: 'రోజువారీ రిమైండర్ ఆఫ్',
    bookingsTitle: 'బుకింగ్‌లు & డాక్టర్లు',
    upcomingBookings: 'మీ అపాయింట్‌మెంట్లు',
    noBookingsTitle: 'ఇంకా బుకింగ్‌లు లేవు',
    noBookingsSubtitle: 'బుక్ చేయడానికి క్రింది తప్జా డాక్టర్‌ను ఎంచుకోండి.',
    chooseDoctorToBook: 'తప్జా డాక్టర్లతో బుక్ చేయండి',
    profileTitle: 'రోగి సెట్టింగ్స్ & టెస్ట్ ల్యాబ్',
    languageTitle: 'మీ భాష',
    themeSwitcherTitle: 'రిమోట్ కాన్ఫిగ్ థీమ్ (తక్షణ మార్పు)',
    resilienceLabTitle: 'నెట్‌వర్క్ & లోప నియంత్రణలు',
    resilienceLabSubtitle:
      'నెమ్మదైన నెట్‌వర్క్, API లోపాలు మరియు ఖాళీ స్థితులను పరీక్షించండి.',
    slowNetworkLabel: 'నెమ్మదైన నెట్‌వర్క్ (2.2 సె)',
    failConfigLabel: 'GET /config లోపం చూపించు',
    failSlotsLabel: 'GET /slots లోపం చూపించు',
    failBookingLabel: 'POST /bookings లోపం చూపించు',
    emptyPrescriptionsLabel: 'ఖాళీ మందుల జాబితా',
    emptySlotsLabel: 'తేదీకి ఖాళీ స్లాట్లు లేవు',
    cachedConfigBanner: 'ఆఫ్‌లైన్ బ్యాకప్ · చివరి సేవ్ చేసిన లేఅవుట్',
    configErrorTitle: 'క్లినిక్ హోమ్ లోడ్ కాలేదు',
    configErrorSubtitle:
      'సేవ్ చేసిన లేఅవుట్ లేదు. లోప స్విచ్ ఆఫ్ చేసి మళ్ళీ ప్రయత్నించండి.',
    openAdminEditor: 'లైవ్ కాన్ఫిగ్ JSON ఎడిటర్ తెరవండి',
    today: 'ఈరోజు',
    tomorrow: 'రేపు',
    consultationFee: 'ఫీజు',
    speaks: 'భాషలు',
    nextSlot: 'తదుపరి స్లాట్',
    tapToBook: 'బుక్ చేయడానికి నొక్కండి',
    daysLeft: 'రోజులు',
    tabHome: 'హోమ్',
    tabBookings: 'బుకింగ్‌లు',
    tabPrescriptions: 'మందులు',
    tabProfile: 'ప్రొఫైల్',
    familyMembersTitle: 'కుటుంబ సభ్యులు',
  },
};

export const LANGUAGE_OPTIONS: ReadonlyArray<{
  code: LanguageCode;
  nativeLabel: string;
  englishLabel: string;
}> = [
  {code: 'en', nativeLabel: 'English', englishLabel: 'English'},
  {code: 'hi', nativeLabel: 'हिन्दी', englishLabel: 'Hindi'},
  {code: 'te', nativeLabel: 'తెలుగు', englishLabel: 'Telugu'},
];
