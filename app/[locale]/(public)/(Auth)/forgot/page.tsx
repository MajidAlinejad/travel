'use client';

import BetterLink from '@/components/common/better-link';
import CaptchaInput from '@/components/inputs/captcha-input';
import PhoneInput from '@/components/inputs/phone-input';
import { useRouter } from '@/i18n/routing';
import LoginWithSlide from '@/layouts/with-slide';
import { Button } from '@/lib/shad/button';
import IvTabs from '@/lib/shad/extends/tabs';
import { Form } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { Input } from '@/lib/shad/input';
import { ROUTES } from '@/next.routes.mjs';
import {
  ForgotSchemaWithMail,
  ForgotSchemaWithPhone,
} from '@/schemas/login/reset';
import style from '@/styles/login.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { ComponentProps, useMemo, useState } from 'react';
import { useForm } from 'react-hook-form';
import z from 'zod';
const Forgot = () => {
  const t = useTranslations('page.login');
  const { push } = useRouter();
  const [schema, setSchema] = useState(ForgotSchemaWithPhone);
  const form = useForm<z.infer<typeof schema>>({
    resolver: zodResolver(schema),
    defaultValues: {
      email: '',
      captcha: '',
      phone: '',
    },
  });

  const onSubmit = (data: any) => {
    push(ROUTES.forgotOtp);
  };

  const tabs = useMemo<ComponentProps<typeof IvTabs>['tabs']>(
    () => [
      {
        title: 'phone',
        content: (
          <IvFormItem
            control={form.control}
            name="phone"
            label={t('Phone')}
            render={({ field }) => (
              <PhoneInput placeholder={t('PhoneHint')} {...field} />
            )}
          />
        ),
        i18n: t('resetWithPhone'),
      },
      {
        title: 'email',
        content: (
          <IvFormItem
            control={form.control}
            name="email"
            label={t('email')}
            render={({ field }) => (
              <Input placeholder={t('email')} {...field} />
            )}
          />
        ),
        i18n: t('resetWithMail'),
      },
    ],
    []
  );

  const toggle = (value: 'phone' | 'email') => {
    if (value === 'email') {
      form.setValue('phone', '');
      setSchema(ForgotSchemaWithMail as any);
    } else {
      form.setValue('email', '');
      setSchema(ForgotSchemaWithPhone);
    }
  };
  return (
    <LoginWithSlide>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className={style.layout}>
            <h2
              className={style.header}
              dangerouslySetInnerHTML={{
                __html: t.markup('resetPass', {
                  important: chunks => `<b>${chunks}</b>`,
                }),
              }}
            />
            <span className={style.caption}>{t('resetPassCaption')}</span>
            <IvTabs
              tabs={tabs}
              onValueChange={(value: string) =>
                toggle(value as 'phone' | 'email')
              }
              defaultValue={tabs[0].title}
            />

            <IvFormItem
              control={form.control}
              name="captcha"
              label={t('captcha')}
              render={({ field }) => (
                <CaptchaInput placeholder={t('captchaHint')} {...field} />
              )}
            />

            <Button type="submit" variant={'default'} className="h-12">
              {t('login')}
            </Button>
            <div className={style.flexCenter}>
              <p className={style.garyText}>{t('alreadyHaveAccount')}</p>
              <BetterLink
                href={ROUTES.login}
                type="button"
                variant={'link'}
                className=" text-base-primary-5"
              >
                {t('login')}
              </BetterLink>
            </div>
          </div>
        </form>
      </Form>
    </LoginWithSlide>
  );
};

export default Forgot;
