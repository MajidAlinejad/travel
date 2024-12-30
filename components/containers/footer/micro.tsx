import Banners from '@/components/common/banners';
import { Copyright } from './copyright/copyright';
import { Feeds } from './feeds/feeds';
import style from './footer.module.scss';
import { Licenses } from './licenses';
import SocialLinks from './socials/social-links';
type Props = {};

export const MicroFooter = (props: Props) => {
  return (
    <footer className={style.micro}>
      <section className={style.first}>
        <Banners.Footer.Guid />
        <hr />
        <div className={style.links}>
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
