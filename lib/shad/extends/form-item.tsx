import ErrorBoundary from '@/providers/error-boundary';
import { ComponentPropsWithoutRef } from 'react';
import { FieldValues } from 'react-hook-form';
import { FormField as FF, FormControl, FormItem, FormLabel } from '../form';
import { IvFormMessage } from '../form-item';

type Props<T extends FieldValues> = ComponentPropsWithoutRef<typeof FF<T>> & {
  label?: string;
  hasLable?: boolean;
};

const FormField = <T extends FieldValues>({
  control,
  label,
  name,
  hasLable = true,
  render,
  ...props
}: Props<T>) => {
  return (
    <FF
      control={control}
      name={name}
      render={props => (
        <FormItem className="w-full " ringError={false}>
          {hasLable && <FormLabel>{label ? label : name}</FormLabel>}
          <FormControl className="rounded-md ring-base-error aria-[invalid=true]:ring-1 ">
            {render(props)}
          </FormControl>
          <ErrorBoundary>
            <IvFormMessage />
          </ErrorBoundary>
        </FormItem>
      )}
    />
  );
};

export default FormField;
