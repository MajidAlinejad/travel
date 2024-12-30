import SelectBox from '@/lib/shad/select-box';
import { Media } from '@/util/configs/responsive';
import { useTranslations } from 'next-intl';
import { ComponentProps } from 'react';
import PopOverInput from '../popover-input';
import InlineSort from './inline';

export type SortInput<T> = ComponentProps<typeof SelectBox<T>>;
const SortInput = <T,>(props: SortInput<T>) => {
  const t = useTranslations('common');
  return (
    <>
      <Media greaterThanOrEqual="lg">
        <InlineSort {...props}>{t('sortBy')}</InlineSort>
      </Media>
      <Media lessThan="lg">
        <PopOverInput {...props}>{t('sortBy')}</PopOverInput>
      </Media>
    </>
  );
};

export default SortInput;
