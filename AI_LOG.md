# AI Engineering Log — Tapza Care

This log records the architecture decisions, prompts, and trade-offs made while building Tapza Care on React Native `0.78.1`.

## 1. Architecture & Dependency Decisions
- **Bare React Native `0.78.1` with New Architecture enabled**
  - *Decision*: Pinned `react-native@0.78.1` with `react@19.0.0`, `react-native-reanimated@3.17.5`, `react-native-gesture-handler@2.24.0`, `react-native-screens@4.9.2`, `react-native-safe-area-context@5.3.0`, `react-native-svg@15.11.2`, and `@react-native-async-storage/async-storage@2.1.2`.
  - *What was rejected*: Third-party bottom-sheet wrapper libraries and `react-native-linear-gradient` + `react-native-vector-icons` font-linking packages. On React 19 / RN 0.78 New Architecture, older ViewManager wrappers often cause peer-dependency or Paper-interop friction; building the bottom sheet directly on `Gesture.Pan()` + Reanimated and gradients/icons on `react-native-svg` gave full Fabric compatibility across Android & iOS.

## 2. Config-Driven Theme & Zero Hard-Coded Colours
- *Decision*: `ThemeContext` derives all semantic UI colors (`border`, `primarySoft`, `successSoft`, `warningSoft`, `errorSoft`, `morningBg`, `afternoonBg`, `nightBg`, `onPrimary`, `skeletonBase`) mathematically from the fetched `LayoutConfig.theme`.
- *What was rejected*: Creating a static `colors.ts` palette imported by screens. That would break runtime theme switching between Normal Day, Diwali Festival, and Night Care Dark configs.

## 3. Resilience, Optimistic Booking & Offline Queue
- *Decision*: Added a stateful `MockTapzaServer` supporting `GET /config`, `GET /doctors`, `GET /slots`, `POST /bookings` (`201` / `409`), and `GET /prescriptions` with runtime switches for `2.2s` latency, endpoint failures, and empty responses, plus `AsyncStorage` caching for the last good config and queued offline bookings.
- *What was rejected*: Stateless static JSON imports. Without mutable server state, testing `409` slot collisions, optimistic rollbacks, and offline queue reconciliation wouldn't behave realistically.

## 4. Prompts & Iterations That Shaped the App

### Prompt 1 — Architecture, Strict Types & Config-Driven Home
- **Goal**: Scaffold a React Native `0.78.1` TypeScript app with a Zepto-style config-driven home screen, derived theme tokens, and stateful mock endpoints (`GET /config`, `/doctors`, `/slots`, `POST /bookings` with `409`, `GET /prescriptions`).
- **What was kept**: Runtime config validation (`validateLayoutConfig`) that skips unknown section types cleanly, and `ThemeContext` deriving all UI/contrast tokens dynamically from `LayoutConfig.theme`.
- **What was rejected**:
  - Importing static `colors.ts` constants inside screens (rejected because runtime switches between Normal Day, Diwali, Pongal, and Night Care wouldn't re-theme derived states like soft badges or readable foregrounds).
  - Skipping runtime validation on `LayoutConfig` (rejected because the live Admin JSON Editor and remote configs could otherwise crash the app on malformed sections).

### Prompt 2 — Festival Themes, Assets & Indian Doctor Avatars
- **Goal**: Give the app an authentic Indian clinic feel (Hyderabad & Vijayawada clinics, rupee pricing, Hindi/Telugu i18n, festival banners, and Indian doctor portraits in booking avatars).
- **What was kept**: Bundled local portrait assets (`doctor-rameshwar.jpg`, `doctor-lakshmi.jpg`, `doctor-ananya.jpg`, `doctor-karthik.jpg`) resolved via `LOCAL_IMAGE_ASSETS` in `src/assets/images/index.ts`, with `SmartAvatar` falling back to `photoUrl` or initials if an image fails.
- **What was rejected**:
  - Relying solely on remote DiceBear initials URLs (`api.dicebear.com`) for doctor avatars (rejected because offline/slow-network mode wouldn't show real doctor faces and initials-only avatars felt generic).
  - Using `StyleSheet.absoluteFill` without explicit `width`/`height` inside `SmartAvatar` (rejected after testing on device showed bundled `require()` assets rendered at full `1024x1024` intrinsic size and clipped to the top-left studio background corner).

### Prompt 3 — Profile Layout & Modal Smoothness Fixes
- **Goal**: Fix the `"Remote Config Theme (Live Switch)"` header overflowing its card box on `ProfileScreen`, and fix `BookingBottomSheet` opening slowly and occasionally hanging on close.
- **What was kept**:
  - `flex: 1` on `cardHeaderTitle` and `flexShrink: 1` on pill/button labels in `ProfileScreen.js`.
  - Synchronous `getSlotsSync` initialization when `slowLatency` is off, `requestAnimationFrame`-aligned `withTiming` transitions, memoized `Gesture.Pan()`, and an unconditional `finishClose` + fallback timer so interrupted close animations can never hang the modal.
- **What was rejected**:
  - Gating `closeBookingSheet()` solely behind `withTiming(..., finished => { if (finished) ... })` with a JS-only lock ref (rejected because an interrupted pan gesture or animation cancellation leaves `finished === false` and traps the modal open).
  - Keeping the artificial `240ms` `setTimeout` on raw local data fetches (rejected because local mock slots don't need artificial lag unless the Profile Resilience Lab `slowLatency` toggle is enabled).

---

## 5. Verification & Ownership Notes
- Verified with `npx tsc --noEmit`, `npx eslint`, and Jest tests (`__tests__/configValidation.test.ts`, `__tests__/SectionRenderer.test.tsx`, `__tests__/bookingState.test.tsx`, `__tests__/App.test.tsx`).
- Built standalone `app-release.apk` (`./gradlew assembleRelease`) to verify JS bundling and asset packaging without Metro.

