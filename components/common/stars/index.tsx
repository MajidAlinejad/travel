import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { IC_StarFill } from 'ivan-icons';

type Props = {
  rate?: number;
  from: number;
  size?: number;
  till?: boolean;
};

const StarsRates = ({ from, rate = 0, size = 16, till = false }: Props) => {
  const locale = useCurrentLocale();
  return (
    <div className="flex flex-row-reverse items-center gap-2">
      <div className="flex flex-row-reverse items-center">
        {Array(from)
          .fill(1)
          .map((_, inx) =>
            inx <= rate ? (
              <IC_StarFill
                className="text-[#F7B502]"
                width={size}
                height={size}
                key={inx}
              />
            ) : (
              <IC_StarFill
                className="text-base-natural"
                width={size}
                height={size}
                key={inx}
              />
            )
          )}
      </div>
      <p className="mt-1  flex w-[25px] font-semibold">
        {Number(rate).toLocaleString(locale?.hrefLang).replace('٫', '.')}
        {till && (
          <>
            /
            <span className="opacity-35">
              {Number(from).toLocaleString(locale?.hrefLang).replace('٫', '.')}
            </span>
          </>
        )}
      </p>
    </div>
  );
};

export default StarsRates;
