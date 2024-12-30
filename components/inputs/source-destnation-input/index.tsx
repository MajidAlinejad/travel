'use client';
import { Button } from '@/lib/shad/button';
import Combobox from '@/lib/shad/combo';
import IvFormItem from '@/lib/shad/form-item';
import { SourceAndDestnationSchema } from '@/schemas/search/common';
import clsx from 'clsx';
import { ArrowRightLeft } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useFormContext } from 'react-hook-form';
import { z } from 'zod';

type Props<T> = {
  label?: string;
  data: T[];
  valueIndex: keyof T;
  altIndex?: keyof T;
  LabelIndex: keyof T;
};

const SourceDestnationInput = <T,>({ label, ...props }: Props<T>) => {
  const t = useTranslations('common');
  const [isReverse, setIsReverse] = useState(false);
  const { getValues, setValue } =
    useFormContext<z.infer<typeof SourceAndDestnationSchema>>();
  function swap(): void {
    setIsReverse(prev => !prev);
    const source = getValues('source');
    const destnation = getValues('destnation');
    setValue('source', destnation);
    setValue('destnation', source);
  }

  return (
    <div className="relative flex h-full items-stretch gap-2 max-lg:w-full max-lg:flex-col lg:w-[200%]">
      <IvFormItem
        hasLable={false}
        name="source"
        render={({ field }) => (
          <Combobox
            {...props}
            onValueChange={value => field.onChange(value)}
            value={field.value}
            label={`${t('source')} (${label})`}
            className="border-none bg-base-zinc"
          />
        )}
      />

      <Button
        type="button"
        onClick={() => swap()}
        variant={'outline'}
        className={clsx(
          'absolute top-1/2 aspect-square h-[42px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-base-wall  p-0 transition-all duration-300 ease-out max-lg:left-11 lg:left-1/2',
          isReverse && 'rotate-180'
        )}
      >
        <ArrowRightLeft />
      </Button>
      <IvFormItem
        hasLable={false}
        name="destnation"
        render={({ field }) => (
          <Combobox
            // data={CITYS_LIST_MOCK}
            // LabelIndex={'name'}
            // valueIndex={'id'}
            {...props}
            // onValueChange={value => setDestnaition(value)}
            // value={destnaition}
            label={`${t('destination')} (${label})`}
            onValueChange={value => field.onChange(value)}
            value={field.value}
            className="border-none bg-base-zinc"
          />
        )}
      />
    </div>
  );
};

export default SourceDestnationInput;
