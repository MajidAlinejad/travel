'use client';
import { availableLocales, defaultLocale } from '@/next.locales.mjs';
import { LocaleConfig } from '@/types';
import { useLocale } from 'next-intl';
import { useEffect, useState } from 'react';

const useCurrentLocale = () => {
  const locale = useLocale();
  const [curr, setCurr] = useState<LocaleConfig>(defaultLocale);
  useEffect(() => {
    const currentLocale = availableLocales.find(
      locales => locales.code === locale
    );
    setCurr(currentLocale as LocaleConfig);
  }, [locale]);

  return curr;
};

export default useCurrentLocale;
