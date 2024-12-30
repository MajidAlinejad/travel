'use client';

import BetterLink from '@/components/common/better-link';
import IvOtpInput from '@/components/inputs/otp-input';
import { useRouter } from '@/i18n/routing';
import LoginWithSlide from '@/layouts/with-slide';
import { Button } from '@/lib/shad/button';
import { Form } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { ROUTES } from '@/next.routes.mjs';
import { OtpSchema } from '@/schemas/login/2fa';
import style from '@/styles/login.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import { useCountDown } from '@reactuses/core';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import z from 'zod';

const Otp = () => {
  const t = useTranslations('page.login');
  const { replace } = useRouter();
  const [_, __, second] = useCountDown(15);

  const form = useForm<z.infer<typeof OtpSchema>>({
    resolver: zodResolver(OtpSchema),
    defaultValues: {
      otp: '',
    },
  });

  const onSubmit = (data: any) => {
    replace(ROUTES.opt);
  };

  return (
    <LoginWithSlide>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className={style.layout}>
            <h2
              className={style.header}
              dangerouslySetInnerHTML={{
                __html: t.markup('loginToIvan', {
                  important: chunks => `<b>${chunks}</b>`,
                }),
              }}
            />
            <span className={style.caption}>{t('loginToIvanCaption')}</span>

            <IvFormItem
              control={form.control}
              name="otp"
              label={t('2FA_Title')}
              render={({ field: { ref, ...props } }) => (
                <IvOtpInput {...props} />
              )}
            />

            <div className={style.flexBeetween}>
              <p className={style.garyText}>{t('dontGetCode')}</p>
              <Button
                type="button"
                variant={'link'}
                disabled={+second !== 0}
                className="text-base-error disabled:text-base-natural-4"
              >
                {t('2FA_Resend')}{' '}
                {+second !== 0 && `( ${second} ${t('second')})`}
              </Button>
            </div>
            <Button type="submit" variant={'default'} className="h-12">
              {t('2FA_Submit')}
            </Button>
            <BetterLink
              href={ROUTES.login}
              type="button"
              variant={'outline'}
              className="h-12 w-full"
            >
              {t('loginWithPass')}
            </BetterLink>
          </div>
        </form>
      </Form>
    </LoginWithSlide>
  );
};

export default Otp;
