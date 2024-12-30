import type { FC, PropsWithChildren } from 'react';

import DANA_FONT from '@/assets/fonts';
import { availableLocalesMap, defaultLocale } from '@/next.locales.mjs';
type RootProvider = {
  locale: string;
};
const RootProvider: FC<RootProvider & PropsWithChildren> = async ({
  children,
  locale,
}) => {
  const { langDir, hrefLang } = availableLocalesMap[locale] || defaultLocale;
  return (
    <html
      dir={langDir}
      lang={hrefLang}
      className={DANA_FONT.className}
      suppressHydrationWarning={true}
    >
      <body suppressHydrationWarning={true}>{children} </body>
    </html>
  );
};

export default RootProvider;
