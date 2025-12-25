import { renderHook } from '@testing-library/react-native';

import { useThemeColor } from '@/hooks/useThemeColor';

// Mock the useColorScheme hook used inside useThemeColor
jest.mock('@/hooks/useColorScheme', () => ({
  useColorScheme: jest.fn()
}));

// Mock Colors so we don't depend on the actual implementation
jest.mock('@/constants/Colors', () => ({
  Colors: {
    light: { text: '#000000' },
    dark: { text: '#ffffff' }
  }
}));

describe('useThemeColor', () => {
  const mockedUseColorScheme = jest.requireMock('@/hooks/useColorScheme')
    .useColorScheme as jest.Mock;

  afterEach(() => {
    mockedUseColorScheme.mockReset();
  });

  it('returns the light color from props when theme is light', () => {
    mockedUseColorScheme.mockReturnValue('light');

    const { result } = renderHook(() =>
      useThemeColor({ light: '#111111', dark: '#222222' }, 'text')
    );

    expect(result.current).toBe('#111111');
  });

  it('returns the dark color from props when theme is dark', () => {
    mockedUseColorScheme.mockReturnValue('dark');

    const { result } = renderHook(() =>
      useThemeColor({ light: '#111111', dark: '#222222' }, 'text')
    );

    expect(result.current).toBe('#222222');
  });

  it('falls back to Colors when no color is provided in props', () => {
    mockedUseColorScheme.mockReturnValue('light');

    const { result } = renderHook(() => useThemeColor({}, 'text'));

    expect(result.current).toBe('#000000');
  });
});