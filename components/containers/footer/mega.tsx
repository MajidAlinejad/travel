import Banners from '@/components/common/banners';
import { Copyright } from './copyright/copyright';
import { Feeds } from './feeds/feeds';
import style from './footer.module.scss';
import { Licenses } from './licenses';
import { FooterLinks } from './links/footer-links';
import SocialLinks from './socials/social-links';
type Props = {};

export const MegaFooter = (props: Props) => {
  return (
    <footer className={style.mega}>
      <section className={style.first}>
        <div className={style.banners}>
          <Banners.Footer.Smile />
          <Banners.Footer.Guid />
        </div>
        <hr />
        <div className={style.links}>
          <section>
            <FooterLinks />
          </section>
          <section className="flex flex-col">
            <Feeds />
            <Licenses />
          </section>
        </div>
      </section>
      <section className={style.last}>
        <Copyright />
        <SocialLinks />
      </section>
    </footer>
  );
};
