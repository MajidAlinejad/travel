import {
  BirthCountryInput,
  BirthDayInput,
} from '@/components/inputs/births-input';
import { GenderInput } from '@/components/inputs/gender-input';
import { LastNameInput, NameInput } from '@/components/inputs/names-input';
import { NationalInput } from '@/components/inputs/national-input';
import {
  PassportCountryInput,
  PassportExpireInput,
  PassportNoInput,
} from '@/components/inputs/passport-input';
import { Button } from '@/lib/shad/button';
import { Form } from '@/lib/shad/form';
import { Switch } from '@/lib/shad/switch';
import { PersonSchema } from '@/schemas/dashboard';
import date, { FORMATS } from '@/util/configs/date';
import { onDebug } from '@/util/debug';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { row } from './page';

type Props = {
  user?: row;
};

const UserInformation = ({ user }: Props) => {
  const t = useTranslations('common');
  const [IsForeign, setIsForeign] = useState(false);
  const form = useForm<z.infer<typeof PersonSchema>>({
    resolver: zodResolver(PersonSchema),
    defaultValues: user
      ? {
          ...(user as any),
          birthday: date(user.birthdate).format(FORMATS.simple),
        }
      : {
          name: '',
          lastname: '',
          birthday: date().format(FORMATS.simple),
        },
  });

  const onSubmit = (data: any) => {
    onDebug(data);
  };

  const onCheckForeign = (value: boolean) => {
    form.clearErrors();
    setIsForeign(value);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8 p-4">
        <h5>افزودن مسافر جدید</h5>
        <h6>اطلاعات عمومی</h6>
        <small>اطلاعات مسافران باید کاملا منطبق با مدارک شناسایی باشد.</small>
        <div className=" grid grid-cols-1  gap-x-2  gap-y-4 border-b border-dashed pb-4 last:border-0 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
          <NameInput name={`name`} />
          <LastNameInput name={`lastname`} />
          <GenderInput name={`gender`} />
          <BirthDayInput name={`birthday`} />
        </div>

        <div className="col-span-full  row-span-1 flex justify-between">
          <label className=" flex items-center justify-start gap-2 text-h6 font-h6 hover:cursor-pointer">
            {t('foreign')}
            <Switch checked={IsForeign} onCheckedChange={onCheckForeign} />
          </label>
        </div>

        {!IsForeign && (
          <>
            <h6>کد ملی</h6>
            <small>
              کد ملی برای مسافرین ایرانی که قصد سفر های داخل ایران را دارند مورد
              نیاز است.
            </small>
            <div className=" grid grid-cols-1  gap-x-2  gap-y-4 border-b border-dashed pb-4 last:border-0 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              <NationalInput name={`nationalCode`} />
            </div>
          </>
        )}

        {IsForeign && (
          <>
            <h6>اطلاعات پاسپورت</h6>
            <small>
              اطلاعات پاسپورت برای مسافرین ایرانی که قصد سفر های خارجی را دارند
              و همچنین مسافرین غیرایرانی که قصد استفاده از هر نوع خدماتی را
              داشته باشند مورد نیاز است.
            </small>
            <div className=" grid grid-cols-1  gap-x-2  gap-y-4 border-b border-dashed pb-4 last:border-0 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
              <>
                <PassportNoInput name={`passportNo`} />
                <PassportCountryInput name={`passportCountry`} />
                <BirthCountryInput name={`birthCountry`} />
                <PassportExpireInput name={`passportExpire`} />
              </>
            </div>
          </>
        )}

        <footer className="flex w-full justify-end gap-2">
          <Button variant={'outline'} type="button">
            {t('cancel')}
          </Button>
          <Button>{t('submit')}</Button>
        </footer>
      </form>
    </Form>
  );
};

export default UserInformation;
