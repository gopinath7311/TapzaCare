# Tapza Care — React Native (0.78.1)

A calm, config-driven patient healthcare app built for Indian families on mid-range Android & iOS devices, using **React Native 0.78.1**, **strict TypeScript**, **Reanimated 3**, **Gesture Handler**, and a **mock server with runtime latency/failure switches**.

## How to Run

### Prerequisites
- **Node.js** >= 18 (`v22` tested)
- **Android**: JDK 17, Android SDK (`ANDROID_HOME`), Android Emulator or USB device
- **iOS**: macOS + Xcode 15+, Ruby (`>= 2.6.10`) + Bundler / CocoaPods

### 1. Install JavaScript dependencies
```bash
cd TapzaCare
npm install
```

### 2. Run on Android
```bash
npm run android
# or
npx react-native run-android
```

### 3. Run on iOS
First install CocoaPods (one-time per machine / Podfile update):
```bash
cd ios
bundle install
bundle exec pod install
cd ..
npm run ios
```

### 4. Run Tests, Typecheck & Lint
```bash
npx tsc --noEmit
npm test
npm run lint
```

---

## Folder Structure & Why

```text
src/
  types/          # Strict TypeScript contracts (LayoutConfig, Doctor, Slot, Prescription) + runtime validator
  theme/          # Spacing/radii/typography scale + ThemeContext deriving all UI colors from remote config
  i18n/           # English, Hindi (हिन्दी), and Telugu (తెలుగు) translations persisted in AsyncStorage
  mock/           # Normal Day, Diwali Festival, Pongal Festival, and Night Care configs + Hyderabad/Vijayawada doctors & stateful mock server
  services/       # AsyncStorage cache/persistence + API client with cached-config fallback
  state/          # AppStateContext: config lifecycle, optimistic booking + 409 rollback, offline queue sync, dose tracking
  components/
    icons/        # Crisp react-native-svg vector icons (no font linking issues, themed dynamically)
    common/       # SectionBackground (color/gradient/image), SkeletonLoader, StatusBanner, SuccessAnimation, SmartAvatar
    sections/     # Config-driven home sections + SectionRenderer (skips unknown types cleanly)
    booking/      # Gesture-driven BookingBottomSheet (Pan gesture + Reanimated spring)
  navigation/     # Config-driven Bottom Tabs + Native Stack + tapzacare:// deep links
  screens/        # Home, Bookings, DoctorDetail, Prescriptions, PrescriptionDetail, Profile (Mock Lab), AdminConfig
```

Why this structure:
- **Separation of config contract (`types/config.ts`) from rendering (`components/sections/`)**: A backend admin can reorder sections, swap themes (`Normal Day` ↔ `Diwali Festival` ↔ `Pongal Festival` ↔ `Night Care`), or ship unknown future section types without touching component code.
- **Theme derivation (`theme/ThemeContext.tsx`)**: Zero hard-coded hex values inside components. Semantic tokens (`border`, `successSoft`, `warningSoft`, `morningBg`, `onPrimary`, etc.) are computed dynamically from the remote `LayoutConfig.theme`.

---

## Key Features Implemented

1. **Zepto-Style Config-Driven Home (`HomeScreen`)**
   - Collapsible sticky header that shrinks as you scroll (`useAnimatedScrollHandler`).
   - Parallax `hero_banner`, `category_chips`, `quick_actions`, `service_grid` (₹ pricing + badges), `doctor_carousel`, and `offer_strip`.
   - Each section owns its own `color`, `gradient` (SVG multi-stop gradient), or `image` background and animates into view as you scroll.
   - Runtime switcher in header & Profile swaps **Normal Day**, **Diwali Festival**, **Pongal Festival**, and **Night Care (Dark)** with zero code changes.
   - Unknown section types are safely skipped (`null`) and never crash.

2. **Gesture-Driven Booking Flow (`BookingBottomSheet`)**
   - Pan gesture drag-to-dismiss / spring snap powered by `react-native-gesture-handler` + `react-native-reanimated`.
   - Date chips (`YYYY-MM-DD`) + `GET /slots` with shape-matched skeleton loader, natural empty-date state, and retryable error state.
   - Instant optimistic confirmation followed by `POST /bookings`: reconciles on `201`, rolls back cleanly on `409` conflict (try `Dr. Rameshwar Rao` today at `11:15`), or offers **Queue Offline** on network failure.
   - Custom Reanimated + SVG `SuccessAnimation`.

3. **Prescriptions & Daily Medicine Schedule (`PrescriptionsScreen`, `PrescriptionDetailScreen`)**
   - Realistic Hyderabad & Vijayawada clinic prescriptions grouped into **Morning**, **Afternoon**, and **Night** bands.
   - Accessible 48pt+ **Mark Taken / Taken** checkboxes persisted per date in `AsyncStorage`, plus daily reminder toggle.

4. **Resilience, i18n, Deep Links & Live Config Lab**
   - **Profile → Network & Resilience Controls** toggles `2.2s` slow latency, `GET /config` failure (falls back to cached config with retry banner), `GET /slots` failure, `POST /bookings` failure, and empty lists.
   - **English / हिन्दी / తెలుగు** i18n layer.
   - **In-App Live Config JSON Editor** (`AdminConfigScreen`) with a 1-tap `+ Unknown Section` safety test.
   - Deep links configured for `tapzacare://doctor/:doctorId` and `tapzacare://prescription/:prescriptionId`.

---

## What Was Cut / Deferred & Why
- **Native OS Push Notifications (`notifee` / local scheduled alarms)**: Kept reminder toggles persisted in state/AsyncStorage rather than adding platform alarm permissions/native notification channels so Android/iOS setup stays frictionless.
- **Lottie binary assets**: Implemented a custom vector + Reanimated celebration animation (`SuccessAnimation.tsx`) instead of `lottie-react-native` to keep bundle size lean and avoid extra native pod/gradle overhead while still delivering smooth 60fps UI-thread motion.
