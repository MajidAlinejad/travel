import Bus from '@/assets/icons/bus.png';
import Hotel from '@/assets/icons/hotel.png';
import Plane from '@/assets/icons/plane.png';
import Tour from '@/assets/icons/tour.png';
import Train from '@/assets/icons/train.png';
import Villa from '@/assets/icons/villa.png';
import { Link } from '@/i18n/routing';
import { Button } from '@/lib/shad/button';
import { ROUTES } from '@/next.routes.mjs';
import { useTranslations } from 'next-intl';
import Image from 'next/image';

type Props = {};

const MiniSearch = (props: Props) => {
  const t = useTranslations('common');
  const items = [
    { name: 'flight', i18: 'flight', link: ROUTES.tour, icon: Plane },
    { name: 'train', i18: 'train', link: ROUTES.tour, icon: Train },
    { name: 'bus', i18: 'bus', link: ROUTES.tour, icon: Bus },
    { name: 'hotel', i18: 'hotel', link: ROUTES.tour, icon: Hotel },
    { name: 'tour', i18: 'tour', link: ROUTES.tour, icon: Tour },
    { name: 'villa', i18: 'villa', link: ROUTES.tour, icon: Villa },
  ];
  return (
    <>
      {items.map(item => (
        <Link key={item.name} href={item.link} className="w-full">
          <Button variant={'outline'} className="w-full justify-start gap-2">
            <Image
              src={item.icon}
              width={24}
              height={24}
              quality={80}
              alt={t(item.i18 as any)}
            />
            {t(item.i18 as any)}
          </Button>
        </Link>
      ))}
    </>
  );
};

export default MiniSearch;
