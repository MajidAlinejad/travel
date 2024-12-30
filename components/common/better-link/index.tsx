import { Link } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { ComponentPropsWithoutRef } from 'react';
import { UrlObject } from 'url';

type Props = ComponentPropsWithoutRef<typeof Button> & {
  href: string | UrlObject;
  title?: string | undefined;
  linkProps?: Omit<ComponentPropsWithoutRef<typeof Link>, 'href'>;
};

const BetterLink = ({ href, title, linkProps, ...props }: Props) => {
  return (
    <Link {...linkProps} {...{ href, title }}>
      <Button {...props} />
    </Link>
  );
};

export default BetterLink;
