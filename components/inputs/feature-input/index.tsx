import BetterImage from '@/components/common/fallback-image';
import useCurrentLocale from '@/hooks/client-hooks/useCurrentLocale';
import { Checkbox } from '@/lib/shad/checkbox';
import { CheckedState } from '@radix-ui/react-checkbox';
import clsx from 'clsx';
import style from './check-input.module.scss';

export type FeatureInput<T> = {
  value: T[];
  options: T[];
  valueIndex: keyof T;
  labelIndex: keyof T;
  onValueSelected: (value: T[]) => void;
  imageIndex: keyof T;
};

const FeatureInput = <T,>({
  labelIndex,
  onValueSelected,
  options,
  value,
  valueIndex,
  imageIndex,
}: FeatureInput<T>) => {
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
        className={clsx(
          style.item,
          isChecked ? 'border-base-primary-4' : 'border-base-natural-0.5'
        )}
        key={`${option?.[valueIndex]}`}
      >
        <label className={style.label}>
          <BetterImage
            width={22}
            height={22}
            alt={`${option?.[valueIndex]}`}
            src={`${option?.[imageIndex]}`}
            className={style.image}
          />
          <small className={style.title}>{option[labelIndex] as string}</small>

          <Checkbox
            className="scale-75"
            checked={isChecked}
            onCheckedChange={checked => onSelect(option, checked)}
          />
        </label>
      </div>
    );
  }
};

export default FeatureInput;
