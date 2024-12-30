import BetterImage from '@/components/common/fallback-image';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Checkbox } from '@/lib/shad/checkbox';
import { CheckedState } from '@radix-ui/react-checkbox';
import clsx from 'clsx';
import { IC_StarFill } from 'ivan-icons';
import style from './check-input.module.scss';

export type AirInput<T> = {
  value: T[];
  options: T[];
  valueIndex: keyof T;
  labelIndex: keyof T;
  onValueSelected: (value: T[]) => void;
  imageIndex: keyof T;
  rateIndex: keyof T;
};

const AirInput = <T,>({
  labelIndex,
  onValueSelected,
  options,
  value,
  valueIndex,
  rateIndex,
  imageIndex,
}: AirInput<T>) => {
  const locale = useCurrentLocale();

  const onSelect = (option: T, state: CheckedState) => {
    if (state) {
      onValueSelected([...value, option]);
    } else {
      const filtered = value.filter(
        item => item[valueIndex] !== option[valueIndex]
      );
      onValueSelected(filtered);
    }
  };
  return (
    <div className={clsx(style.class)}>
      {options.map((option, inx) => Item(option))}
    </div>
  );

  function Item(option: T) {
    const isChecked = value.some(
      item => item[valueIndex] === option?.[valueIndex]
    );
    return (
      <div
        className={clsx(style.item, isChecked && 'bg-base-natural-0.5')}
        key={`${option?.[valueIndex]}`}
      >
        <label className={style.label}>
          <div className={style.logo}>
            <BetterImage
              width={22}
              height={22}
              alt={`${option?.[valueIndex]}`}
              src={`${option?.[imageIndex]}`}
              className={style.image}
            />
          </div>
          <small className={style.title}>{option[labelIndex] as string}</small>
          <span className={style.rate}>
            {Number(option[rateIndex]).toLocaleString(locale.hrefLang)}
            <IC_StarFill width={14} height={14} className="text-[#FFB803]" />
          </span>
          <Checkbox
            checked={isChecked}
            onCheckedChange={checked => onSelect(option, checked)}
          />
        </label>
      </div>
    );
  }
};

export default AirInput;
