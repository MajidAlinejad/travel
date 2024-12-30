import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { defaultLocale } from '@/next.locales.mjs';
import '@testing-library/jest-dom';
import { renderHook } from '@testing-library/react';

jest.mock('next-intl', () => ({
  useLocale: () => 'fa',
}));

describe('useCurrentLocale', () => {
  it('should check for current Locale', () => {
    const { result } = renderHook(() => useCurrentLocale());
    expect(result.current).toBeDefined();
  });

  it('should return the true current Locale', () => {
    const { result } = renderHook(() => useCurrentLocale());
    expect(result.current).toEqual(defaultLocale);
  });
});
