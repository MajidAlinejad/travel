import { metaConfig } from '@/next.meta';
import { mediaStyles } from '@/util/configs/responsive';

export const metadata = metaConfig;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html suppressHydrationWarning={true}>
      <head suppressHydrationWarning>
        <meta name="google" content="notranslate" />
        <meta name="robots" content="noindex, nofollow" />
        <style
          key="fresnel-css"
          dangerouslySetInnerHTML={{ __html: mediaStyles }}
          type="text/css"
        />
      </head>
      <body suppressHydrationWarning={true}>{children}</body>
    </html>
  );
}
