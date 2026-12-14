/* eslint-env jest */
import 'react-native-gesture-handler/jestSetup';

jest.mock('@react-native-async-storage/async-storage', () =>
  require('@react-native-async-storage/async-storage/jest/async-storage-mock'),
);

jest.mock('react-native-reanimated', () => {
  const Reanimated = require('react-native-reanimated/mock');
  Reanimated.default.call = () => {};
  return {
    ...Reanimated,
    getUseOfValueInStyleWarning: () => '',
  };
});

jest.mock('react-native-safe-area-context', () => {
  return require('react-native-safe-area-context/jest/mock').default;
});

jest.mock('react-native-svg', () => {
  const React = require('react');
  const {View} = require('react-native');
  const createMock = name => ({children, ...props}) =>
    React.createElement(View, {accessibilityLabel: name, ...props}, children);
  return {
    __esModule: true,
    default: createMock('Svg'),
    Svg: createMock('Svg'),
    Path: createMock('Path'),
    Circle: createMock('Circle'),
    Rect: createMock('Rect'),
    Line: createMock('Line'),
    Polygon: createMock('Polygon'),
    Polyline: createMock('Polyline'),
    G: createMock('G'),
    Defs: createMock('Defs'),
    LinearGradient: createMock('LinearGradient'),
    Stop: createMock('Stop'),
  };
});
