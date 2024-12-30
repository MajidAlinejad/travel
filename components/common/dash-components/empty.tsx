import { ASSETS } from '@/next.image.mjs';
import BetterImage from '../fallback-image';

type Props = {
  string?: string;
};
const DashEmpty = ({ string }: Props) => {
  return (
    <div className="relative flex h-full w-full items-center justify-center">
      <BetterImage width={480} height={480} alt="empty" src={ASSETS.empty} />
      <h5 className="absolute bottom-32">{string}</h5>
    </div>
  );
};

export default DashEmpty;
