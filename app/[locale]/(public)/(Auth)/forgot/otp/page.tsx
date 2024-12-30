'use client';

import Banners from '@/components/common/banners';
import BetterLink from '@/components/common/better-link';
import IvOtpInput from '@/components/inputs/otp-input';
import LoginWithSlide from '@/layouts/with-slide';
import { Button } from '@/lib/shad/button';
import { Form } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { ROUTES } from '@/next.routes.mjs';
import { OtpSchema } from '@/schemas/login/2fa';
import style from '@/styles/login.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import { IC_EditFill } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import z from 'zod';

const Otp = () => {
  const t = useTranslations('page.login');
  // const [_, __, second] = useCountDown(15);

  const form = useForm<z.infer<typeof OtpSchema>>({
    resolver: zodResolver(OtpSchema),
    defaultValues: {
      otp: '',
    },
  });

  const onSubmit = (data: any) => {};

  return (
    <LoginWithSlide>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className={style.layout}>
            <h2
              className={style.header}
              dangerouslySetInnerHTML={{
                __html: t.markup('enterOneTimeCode', {
                  important: chunks => `<b>${chunks}</b>`,
                }),
              }}
            />
            <span className={style.caption}>
              {t('enterOneTimeCodeCaption')}
            </span>
            <div className="flex flex-col items-start  justify-between md:flex-row md:items-center">
              <p>{t('yourPhone')} -</p>
              <div className="flex items-center ">
                <p className="text-base-natural-5">{t('phoneWasWrong')}</p>
                <BetterLink
                  href={ROUTES.forgotPassword}
                  variant={'link'}
                  className="flex items-center justify-center p-1 text-base-error"
                >
                  {t('edit')}
                  <IC_EditFill width={15} height={15} />
                </BetterLink>
              </div>
            </div>

            <IvFormItem
              control={form.control}
              name="otp"
              label={' '}
              render={({ field: { ref, ...props } }) => (
                <IvOtpInput {...props} />
              )}
            />

            {/* <div className={style.flexBeetween}>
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
            </div> */}
            <Button type="submit" variant={'default'} className="h-12">
              {t('sumbitPass')}
            </Button>
            <Banners.Login.TradeBanner />
          </div>
        </form>
      </Form>
    </LoginWithSlide>
  );
};

export default Otp;
