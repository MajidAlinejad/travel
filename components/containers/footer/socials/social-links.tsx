import Brands from '@/components/common/brand';
import { Button } from '@/lib/shad/button';
import { EXTERNAL } from '@/next.routes.mjs';
import Link from 'next/link';

type Props = {};

const Items = [
  {
    name: 'linkedIn',
    icon: <Brands.LinkedIn />,
    alt: 'linkedIn',
    link: EXTERNAL.linkedIn,
  },
  {
    name: 'telegram',
    icon: <Brands.Telegram />,
    alt: 'telegram',
    link: EXTERNAL.telegram,
  },
  {
    name: 'instagram',
    icon: <Brands.Instagram />,
    alt: 'instagram',
    link: EXTERNAL.instagram,
  },
  {
    name: 'facebook',
    icon: <Brands.Facebook />,
    alt: 'facebook',
    link: EXTERNAL.facebook,
  },
];

const SocialLinks = (props: Props) => {
  return (
    <div className="flex flex-row-reverse gap-2">
      {Items.map(brand => (
        <Link key={brand.name} href={brand.link} title={brand.name}>
          <Button
            variant={'outline'}
            className="flex aspect-square h-[50px] items-center justify-center bg-base-wall p-0 shadow-sm "
          >
            {brand.icon}
          </Button>
        </Link>
      ))}
    </div>
  );
};

export default SocialLinks;
