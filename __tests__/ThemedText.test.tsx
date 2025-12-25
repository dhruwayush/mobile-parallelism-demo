import React from 'react';
import { render } from '@testing-library/react-native';

import { ThemedText } from '@/components/ThemedText';

// Mock useThemeColor to return a predictable value so tests are stable
jest.mock('@/hooks/useThemeColor', () => ({
  useThemeColor: jest.fn().mockReturnValue('#123456')
}));

describe('ThemedText', () => {
  it('renders the provided children', () => {
    const { getByText } = render(<ThemedText>Hello world</ThemedText>);

    expect(getByText('Hello world')).toBeTruthy();
  });

  it('applies the title style when type="title"', () => {
    const { getByText } = render(<ThemedText type="title">Title text</ThemedText>);

    const text = getByText('Title text');
    expect(text.props.style).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ color: '#123456' }),
        expect.objectContaining({
          fontSize: 32,
          fontWeight: 'bold',
          lineHeight: 32
        })
      ])
    );
  });
});