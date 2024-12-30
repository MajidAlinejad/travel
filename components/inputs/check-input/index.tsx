import BetterImage from '@/components/common/fallback-image';
import { Checkbox } from '@/lib/shad/checkbox';
import { CheckedState } from '@radix-ui/react-checkbox';
import clsx from 'clsx';
import style from './check-input.module.scss';

export type CheckInput<T> = {
  value: T[];
  options: T[];
  valueIndex: keyof T;
  labelIndex: keyof T;
  onValueSelected: (value: T[]) => void;
  imageIndex: keyof T;
  descIndex: keyof T;
};

const CheckInput = <T,>({
  labelIndex,
  onValueSelected,
  options,
  value,
  valueIndex,
  descIndex,
  imageIndex,
}: CheckInput<T>) => {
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
        className={clsx(style.item, !isChecked && 'grayscale')}
        key={`${option?.[valueIndex]}`}
      >
        <BetterImage
          fill
          alt={`${option?.[valueIndex]}`}
          src={`${option?.[imageIndex]}`}
          className={style.image}
        />
        <label className={style.label}>
          <div>
            <span className={style.title}>{option[labelIndex] as string}</span>
            <span className={style.desc}>{option[descIndex] as string}</span>
          </div>
          <Checkbox
            checked={isChecked}
            onCheckedChange={checked => onSelect(option, checked)}
          />
        </label>
      </div>
    );
  }
};

export default CheckInput;
