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

