'use client';
import { USER_DATA } from '@/components/__mocks__/user';
import { AddressInput } from '@/components/inputs/address-input';
import {
  BirthCountryInput,
  BirthDayInput,
} from '@/components/inputs/births-input';
import { GenderInput } from '@/components/inputs/gender-input';
import { MailInput } from '@/components/inputs/mail-input';
import { LastNameInput, NameInput } from '@/components/inputs/names-input';
import { NationalInput } from '@/components/inputs/national-input';
import {
  PassportCountryInput,
  PassportExpireInput,
  PassportNoInput,
} from '@/components/inputs/passport-input';
import { PhoneFormInput } from '@/components/inputs/phone-input';
import ShebaInput from '@/components/inputs/sheba-input';
import { Button } from '@/lib/shad/button';
import { Form } from '@/lib/shad/form';
import { Switch } from '@/lib/shad/switch';
import { UserSchemas } from '@/schemas/dashboard';
import date, { FORMATS } from '@/util/configs/date';
import { onDebug } from '@/util/debug';
import { zodResolver } from '@hookform/resolvers/zod';
import { User2Icon } from 'lucide-react';
import { useTranslations } from 'next-intl';
import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';

const user = USER_DATA;
const Dashboard = () => {
  const t = useTranslations('common');
  const [IsForeign, setIsForeign] = useState(false);

  const { wallet } = user;
  const { tours } = user;

  const form = useForm<z.infer<typeof UserSchemas>>({
    resolver: zodResolver(UserSchemas),
    defaultValues: user
      ? {
          ...(user as any),
          birthday: date(user.birthdate).format(FORMATS.simple),
          name: user.firstname,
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

  const onFormError = (data: any) => {
    onDebug(data);
  };

  const onCheckForeign = (value: boolean) => {
    form.clearErrors();
    setIsForeign(value);
  };

  return (
    <main className="flex h-full flex-col gap-3 px-4 ">
      <h4>{t('editPersonalInformation')}</h4>
      <Form {...form}>
        <form
          onSubmit={form.handleSubmit(onSubmit, onFormError)}
          className="space-y-8 p-4"
        >
          <h6>
            <User2Icon className="-mb-0.5 me-2 inline h-4 w-4 align-baseline" />
            اطلاعات کاربری
          </h6>
          <div className=" grid grid-cols-1  gap-x-2  gap-y-4 border-b border-dashed pb-4 last:border-0 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            <PhoneFormInput name={`phone`} />
            <MailInput name={`email`} />
          </div>
          <h6>
            <User2Icon className="-mb-0.5 me-2 inline h-4 w-4 align-baseline" />
            اطلاعات شخصی
          </h6>
          <small>اطلاعات مسافران باید کاملا منطبق با مدارک شناسایی باشد.</small>
          <div className=" grid grid-cols-1  gap-x-2  gap-y-4 pb-4 last:border-0 sm:grid-cols-2  md:grid-cols-3 lg:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
            <NameInput name={`name`} />
            <LastNameInput name={`lastname`} />
            <GenderInput name={`gender`} />
            <BirthDayInput name={`birthday`} />
          </div>
          <AddressInput name={`address`} />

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
                کد ملی برای مسافرین ایرانی که قصد سفر های داخل ایران را دارند
                مورد نیاز است.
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
                اطلاعات پاسپورت برای مسافرین ایرانی که قصد سفر های خارجی را
                دارند و همچنین مسافرین غیرایرانی که قصد استفاده از هر نوع خدماتی
                را داشته باشند مورد نیاز است.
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

          <h6>
            <User2Icon className="-mb-0.5 me-2 inline h-4 w-4 align-baseline" />
            اطلاعات شخصی
          </h6>
          <small>اطلاعات مسافران باید کاملا منطبق با مدارک شناسایی باشد.</small>

          <ShebaInput name="sheba" />

          <footer className="flex w-full justify-end gap-2">
            <Button variant={'outline'} type="button">
              {t('cancel')}
            </Button>
            <Button>{t('submit')}</Button>
          </footer>
        </form>
      </Form>
    </main>
  );
};

export default Dashboard;
