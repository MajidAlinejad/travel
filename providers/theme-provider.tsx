'use client';

// import '@radix-ui/themes/styles.css';
//@prettier-ignore
import '@/styles/index.scss';
import { ThemeProvider as NextThemeProvider } from 'next-themes';
import type { FC, PropsWithChildren } from 'react';

import { THEME_STORAGE_KEY } from '@/next.constants.mjs';

const ThemeProvider: FC<PropsWithChildren> = ({ children }) => (
  <NextThemeProvider
    attribute="data-theme"
    defaultTheme="system"
    storageKey={THEME_STORAGE_KEY}
    enableSystem={false}
  >
    {children}
  </NextThemeProvider>
);

export default ThemeProvider;
