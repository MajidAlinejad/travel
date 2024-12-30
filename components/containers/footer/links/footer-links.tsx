import { Link } from '@/i18n/routing';
import { useTranslations } from 'next-intl';
import { AboutLink, ServiceLink, SocialLink, SupportLink } from './link';

type Props = {};

const links = [
  { title: 'ourServices', i18: 'ourServices', childrens: ServiceLink },
  {
    title: 'supportAndGuidance',
    i18: 'supportAndGuidance',
    childrens: SupportLink,
  },
  { title: 'aboutUs', i18: 'aboutUs', childrens: AboutLink },
  { title: 'socialNetworks', i18: 'socialNetworks', childrens: SocialLink },
];

export const FooterLinks = (props: Props) => {
  const t = useTranslations('components.containers.footer.links');
  return (
    <div className="grid grid-cols-4 gap-x-4 gap-y-6 max-lg:grid-cols-2">
      {links.map(link => (
        <div key={link.title} className="flex flex-col gap-2 text-link">
          <h6>{t(link.i18 as any)}</h6>
          {link.childrens.map(item => (
            <Link key={item.name} href={item.link} title={item.alt}>
              {t(item.i18 as any)}
            </Link>
          ))}
        </div>
      ))}
    </div>
  );
};
