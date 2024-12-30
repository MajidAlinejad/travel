import ErrorBoundary from '@/providers/error-boundary';
import { IFormMessages } from '@/util/form-messages';
import { useTranslations } from 'next-intl';
import { ComponentPropsWithoutRef, forwardRef, useCallback } from 'react';
import { FieldValues } from 'react-hook-form';
import { cn } from '../utils';
import {
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  useFormField,
} from './form';

type Props<T extends FieldValues> = ComponentPropsWithoutRef<
  typeof FormField<T>
> & {
  label?: string;
  hasLable?: boolean;
};
const IvFormItem = <T extends FieldValues>({
  control,
  label,
  name,
  hasLable = true,
  render,
  ...props
}: Props<T>) => {
  return (
    <FormField
      control={control}
      name={name}
      render={props => (
        <FormItem className="w-full ">
          {hasLable && <FormLabel>{label ? label : name}</FormLabel>}
          <FormControl>{render(props)}</FormControl>
          <ErrorBoundary>
            <IvFormMessage />
          </ErrorBoundary>
        </FormItem>
      )}
      {...props}
    />
  );
};

export default IvFormItem;

export const IvFormMessage = forwardRef<
  HTMLParagraphElement,
  React.HTMLAttributes<HTMLParagraphElement>
>(({ className, children, ...props }, ref) => {
  const { error, formMessageId } = useFormField();

  const getBody = () => {
    if (Array.isArray(error)) {
      return String(error[0]?.message || error[1]?.message);
    } else {
      return error ? String(error?.message) : children;
    }
  };

  const body = getBody();
  const t = useTranslations('form.messages');
  const getError = useCallback(() => {
    if (error) {
      try {
        return JSON.parse(body as any) as IFormMessages;
      } catch (error) {
        return { key: 'unknownError', options: {} } as IFormMessages;
      }
    }
  }, [body]);

  const formMessage = getError();
  if (!body) {
    return null;
  }

  return (
    <p
      ref={ref}
      id={formMessageId}
      className={cn(
        'text-sm font-medium text-red-500 dark:text-red-900',
        className
      )}
      {...props}
    >
      {t(formMessage?.key as any, formMessage?.options as any)}
    </p>
  );
});
IvFormMessage.displayName = 'FormMessage';
