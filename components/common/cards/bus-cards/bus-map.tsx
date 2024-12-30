import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import clsx from 'clsx';
import { useTranslations } from 'next-intl';
import { DetailedHTMLProps, HTMLAttributes, useMemo } from 'react';
import style from './seat.module.scss';
type Props = {
  value?: number[];
  onChange?: (value: number[]) => void;
  readonly?: boolean;
};

const BusMap = ({ onChange, value, readonly = false }: Props) => {
  const t = useTranslations('common');
  const seats = useMemo(
    () => Array.from({ length: 33 }).map((_, inx) => inx + 1),
    []
  );
  function toggleSeat(inx: number, selected: boolean): void {
    if (value && onChange) {
      if (selected) {
        onChange(value.filter(item => item !== inx));
      } else {
        onChange([...value, inx]);
      }
    }
  }

  return (
    <div className={style.root}>
      <div className="flex items-center justify-start">
        <span className="relative flex basis-1/4 gap-2 text-btn">
          <SeatBlock readonly type="selected" />
          {t('yourChoice')}
        </span>
        <span className="relative flex basis-1/4 gap-2 text-btn">
          <SeatBlock readonly />
          {t('selectable')}
        </span>
        <span className="relative flex basis-1/4 gap-2 text-btn">
          <SeatBlock readonly type="reserved" />
          {t('reserved')}
        </span>
        <span className="relative flex basis-1/4 gap-2 text-btn">
          <UnSeatBlock />
          {t('unselectable')}
        </span>
      </div>
      <div className={style.bus}>
        <p>جلوی اتوبوس</p>
        <section className={style.seat}>
          {seats.map(inx => (
            <div
              key={inx}
              className={clsx(
                'flex aspect-square h-[50px] w-full items-center justify-center sm:w-[50px]',
                inx % 3 === 0 && style.childc,
                inx % 3 === 1 && style.childa,
                inx % 3 === 2 && style.childb
              )}
            >
              <SeatBlock
                className={clsx(
                  'flex h-[40px] w-full items-center  justify-center text-link sm:w-[40px]'
                )}
                type={value?.includes(inx) ? 'selected' : undefined}
                onClick={() => toggleSeat(inx, !!value?.includes(inx))}
                index={inx}
              />
            </div>
          ))}
        </section>
      </div>
    </div>
  );
};

export default BusMap;

type ISeatBlock = {
  index?: number;
  type?: 'selected' | 'reserved' | 'disabled';
  readonly?: boolean;
} & DetailedHTMLProps<HTMLAttributes<HTMLButtonElement>, HTMLButtonElement>;
function SeatBlock({
  index,
  type,
  readonly = false,
  className = ' h-[25px] w-[25px]',
  ...props
}: ISeatBlock) {
  const { hrefLang } = useCurrentLocale();
  return (
    <button
      {...props}
      type="button"
      disabled={readonly || type === 'reserved' || type === 'disabled'}
      className={clsx(
        ' aspect-square rounded-md border  ',
        readonly
          ? 'hover:cursor-auto'
          : ' hover:cursor-pointer hover:border-base-primary-5 hover:bg-base-primary-1.5 ',
        !type && ' border-base-natural-1.5 bg-base-natural-0.5',
        type === 'selected' && ' border-base-primary-5 bg-base-primary-1.5',
        type === 'reserved' && ' border-base-natural-3 bg-base-natural-3',
        type === 'disabled' &&
          ' overflow-hidden border-base-natural-1.5 bg-base-natural-0.5 opacity-20',
        className
      )}
    >
      {index && Number(index).toLocaleString(hrefLang)}
    </button>
  );
}

function UnSeatBlock() {
  return (
    <span className=" flex  aspect-square h-[25px] w-[25px] overflow-hidden rounded-md border border-base-natural-1.5 bg-base-natural-0.5  ">
      <span className=" relative aspect-square h-full w-full rotate-45 scale-110 ">
        <i className="absolute left-0 h-full w-1/4 border-l border-slate-700" />
        <i className="absolute left-1/4 h-full w-1/4 border-l border-slate-700" />
        <i className="absolute left-2/4 h-full w-1/4 border-l border-slate-700" />
        <i className="absolute left-3/4 h-full w-1/4 border-l border-slate-700" />
        <i className=" absolute left-full h-full w-1/4 border-l border-slate-700" />
      </span>
    </span>
  );
}
