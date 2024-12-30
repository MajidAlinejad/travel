import { Edit2 } from 'lucide-react';
import { useTranslations } from 'next-intl';
import BetterLink from '../better-link';
import SuccessBadge from './badge';
import DashCard from './dash-card';
import ListItem from './list-item';

export default function DashInformationCard({
  email,
  emailVerified,
  phone,
  phoneVerified,
}: {
  phone: string;
  phoneVerified: boolean;
  email: string;
  emailVerified: boolean;
}) {
  const tc = useTranslations('common');

  return (
    <DashCard
      title={tc('accountInformation')}
      className="flex grow flex-col gap-4 p-2 px-4"
    >
      <ListItem
        title={tc('contactNumber')}
        value={
          <>
            <strong>{phone}</strong>
            {phoneVerified && <SuccessBadge>تایید شده</SuccessBadge>}
          </>
        }
      />
      <ListItem
        title={tc('email')}
        value={
          <>
            <strong>{email}</strong>
            {emailVerified && <SuccessBadge>تایید شده</SuccessBadge>}
          </>
        }
      />
      <BetterLink
        href={'./dashboard/information'}
        variant={'outline'}
        className="w-full"
        linkProps={{ className: 'mt-auto' }}
      >
        <Edit2 className="mx-2 h-4 w-4" />
        {tc('editPersonalInformation')}
      </BetterLink>
    </DashCard>
  );
}
