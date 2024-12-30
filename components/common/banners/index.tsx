import {} from './';
import { AppBanner } from './app-banner';
import { DashBanner } from './dash-banner';
import { Guid, Smile } from './footer-banners';
import HomeBanners from './home-banners';
import { PhoneBanner } from './phone-banner';
import TradeBanner from './trade-banner';

type Props = {};

const Banners = {
  Footer: {
    Smile,
    Guid,
  },
  Main: {
    HomeBanners,
    PhoneBanner,
    AppBanner,
    DashBanner,
  },
  Login: {
    TradeBanner,
  },
};

export default Banners;
