import BetterImage from '@/components/common/fallback-image';
import { Button } from '@/lib/shad/button';
import { Edit2 } from 'lucide-react';
import { useTranslations } from 'next-intl';

export function ProfileInfo({
  cover,
  profile,
  name,
  phone,
}: {
  name: string;
  phone: string;
  cover: string;
  profile: string;
}) {
  const t = useTranslations('common');
  return (
    <>
      <BetterImage
        alt="cover"
        src={cover}
        width={300}
        height={100}
        className="absolute left-0 top-0 -z-[0] h-[100px] w-full"
      />
      <div className="relative flex flex-col items-center justify-center gap-2 p-2 pt-[50px]">
        <BetterImage
          className="rounded-2xl border bg-white shadow-2xl"
          alt="profile"
          src={profile}
          width={96}
          height={96}
        />
        <h4>{name}</h4>
        <small>{phone}</small>
        <Button className="gap-2" variant={'outline'}>
          <Edit2 width={14} height={14} />
          {t('editPersonalInformation')}
        </Button>
      </div>
    </>
  );
}
