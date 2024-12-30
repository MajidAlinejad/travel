import { Media } from '@/util/configs/responsive';
import { MegaFooter } from './mega';
import { MicroFooter } from './micro';

type Props = {
  item?: unknown;
};

const Footers = {
  MegaFooter,
  MicroFooter,
};

const Footer = ({}: Props) => {
  return (
    <div>
      <Media greaterThanOrEqual="md">
        <Footers.MegaFooter />
      </Media>
      <Media lessThan="md">
        <Footers.MicroFooter />
      </Media>
    </div>
  );
};

export default Footer;
