'use client';
import Combobox from '@/lib/shad/combo';
import IvFormItem from '@/lib/shad/form-item';
import { useTranslations } from 'next-intl';

type Props<T> = {
  label?: string;
  data: T[];
  valueIndex: keyof T;
  altIndex?: keyof T;
  LabelIndex: keyof T;
  name?: string;
};

const SourceSingleInput = <T,>({
  label,
  name = 'source',
  ...props
}: Props<T>) => {
  const t = useTranslations('common');

  return (
    <div className="relative flex h-full w-full items-stretch gap-2 lg:w-[200%] ">
      <IvFormItem
        hasLable={false}
        name={name}
        render={({ field }) => (
          <Combobox
            {...props}
            onValueChange={value => field.onChange(value)}
            value={field.value}
            label={label}
          />
        )}
      />
    </div>
  );
};

export default SourceSingleInput;
