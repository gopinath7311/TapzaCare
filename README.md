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

## Architecture Decisions

- **Config-driven rendering (`types/config.ts` → `SectionRenderer.js`)**: Every home section (`hero_banner`, `category_chips`, `quick_actions`, `service_grid`, `doctor_carousel`, `offer_strip`) is validated at runtime by `validateLayoutConfig` before rendering. Unknown section `type` strings safely return `null` so newer backend configs never crash older app builds.
- **Mathematically derived theme tokens (`theme/ThemeContext.tsx`)**: Components never import hard-coded hex colors. Surface contrast (`onPrimary`, `onAccent`), soft tinted chips (`primarySoft`, `successSoft`, `warningSoft`, `errorSoft`), and medicine schedule bands (`morningBg`, `afternoonBg`, `nightBg`) are computed from the remote `LayoutConfig.theme`.
- **Gesture & UI-thread motion (`BookingBottomSheet.js`)**: Built directly on `Gesture.Pan()` (`react-native-gesture-handler`) + Reanimated 3 (`withTiming` / `cancelAnimation`) rather than third-party bottom-sheet wrappers, with synchronous local slot initialization (`getSlotsSync`) when latency simulation is off and a safety close timer so the modal never hangs on interrupted gestures.
- **Stateful mock server + offline resilience (`mockServer.ts` + `AppStateContext.tsx`)**: Simulates `GET /config`, `GET /doctors`, `GET /slots`, `POST /bookings` (`201` / `409`), and `GET /prescriptions` with runtime switches for `2.2s` latency, endpoint failures, and empty states. Bookings update optimistically (`pending_sync` → `confirmed`), roll back cleanly on `409`, and queue offline via `AsyncStorage` when network calls fail.

---

## Download & Install APK (Android)

A standalone signed release APK (`app-release.apk`, JS bundle + assets embedded—no Metro server required) is attached to the GitHub Release:

1. Open [TapzaCare GitHub Releases](https://github.com/gopinath7311/TapzaCare/releases/latest) on your Android device (or download to your computer) and download **`app-release.apk`**.
2. **Install directly on Android**: Tap the downloaded `.apk` file and allow **Install from unknown sources** for your browser/file manager if prompted.
3. **Or install via ADB**:
   ```bash
   adb install -r app-release.apk
   ```

> To build the standalone APK locally from source:
> ```bash
> cd android && ./gradlew assembleRelease
> # Output: android/app/build/outputs/apk/release/app-release.apk
> ```

---

## Demo & Screenshots (`/docs`)

Screenshots and the 2–3 minute demo video (covering runtime theme switching, booking flow with forced failure/offline queue, and prescription reminders) live under `/docs`:

- **Screenshots (`docs/screenshots/`)**:
  - Normal Day theme: [`01-home-normal-hero.jpg`](docs/screenshots/01-home-normal-hero.jpg), [`02-home-normal-services.jpg`](docs/screenshots/02-home-normal-services.jpg), [`03-home-normal-doctors.jpg`](docs/screenshots/03-home-normal-doctors.jpg)
  - Diwali Festival theme: [`04-home-diwali-hero.jpg`](docs/screenshots/04-home-diwali-hero.jpg), [`05-home-diwali-doctors.jpg`](docs/screenshots/05-home-diwali-doctors.jpg)
  - Pongal Festival theme: [`06-home-pongal-hero.jpg`](docs/screenshots/06-home-pongal-hero.jpg), [`07-home-pongal-bundles.jpg`](docs/screenshots/07-home-pongal-bundles.jpg)
  - Night Care (Dark) theme: [`08-home-night-care-dark.jpg`](docs/screenshots/08-home-night-care-dark.jpg)
  - Booking & Prescriptions: [`09-booking-bottom-sheet.jpg`](docs/screenshots/09-booking-bottom-sheet.jpg), [`10-bookings-doctors-list.jpg`](docs/screenshots/10-bookings-doctors-list.jpg), [`11-prescription-schedule.jpg`](docs/screenshots/11-prescription-schedule.jpg)
- **Demo Video**: [`docs/demo-walkthrough.mp4`](docs/demo-walkthrough.mp4) (recorded on Android device)

---

## Honest Time Spent

**Total: ~9 hours**
- **~1.5 hrs** — Project setup (`RN 0.78.1`, Reanimated 3, Gesture Handler, Navigation, deep links, Jest/TS config) and strict config/clinic TypeScript contracts + `ThemeContext` token derivation.
- **~3.0 hrs** — Zepto-style home screen (`HomeScreen`, parallax `hero_banner`, `SectionBackground`, `service_grid`, `doctor_carousel`, `offer_strip`), runtime festival/dark themes, and EN/HI/TE i18n layer.
- **~2.5 hrs** — Gesture-driven `BookingBottomSheet`, stateful `MockTapzaServer` (`409` conflict, `2.2s` latency/failure lab), optimistic booking & offline queue, `PrescriptionsScreen` + `PrescriptionDetailScreen` dose tracker, and `AdminConfigScreen`.
- **~2.0 hrs** — Visual polish (custom SVG `SuccessAnimation`, Indian doctor portrait avatars, glassmorphic quick actions, Profile header wrapping fix, smooth non-hanging bottom sheet transitions), unit/component tests, release APK build, and documentation.

---

## What Was Cut / Deferred & Why
- **Native OS Push Notifications (`notifee` / local scheduled alarms)**: Kept reminder toggles persisted in state/AsyncStorage rather than adding platform alarm permissions/native notification channels so Android/iOS setup stays frictionless.
- **Lottie binary assets**: Implemented a custom vector + Reanimated celebration animation (`SuccessAnimation.tsx`) instead of `lottie-react-native` to keep bundle size lean and avoid extra native pod/gradle overhead while still delivering smooth 60fps UI-thread motion.
