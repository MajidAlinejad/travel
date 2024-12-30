'use client';

import BetterLink from '@/components/common/better-link';
import CaptchaInput from '@/components/inputs/captcha-input';
import PhoneInput from '@/components/inputs/phone-input';
import { useRouter } from '@/i18n/routing';
import LoginWithSlide from '@/layouts/with-slide';
import { Button } from '@/lib/shad/button';
import { Form } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { Input } from '@/lib/shad/input';
import { ROUTES } from '@/next.routes.mjs';
import { LoginSchema } from '@/schemas/login/login';
import style from '@/styles/login.module.scss';
import { zodResolver } from '@hookform/resolvers/zod';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import z from 'zod';

const Login = () => {
  const t = useTranslations('page.login');
  const { push } = useRouter();

  const form = useForm<z.infer<typeof LoginSchema>>({
    resolver: zodResolver(LoginSchema),
    defaultValues: {
      captcha: '',
      password: '',
      phone: '',
    },
  });

  const onSubmit = (data: any) => {
    push(ROUTES.opt);
  };

  return (
    <LoginWithSlide>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className={style.layout}>
            <h2
              className={style.header}
              dangerouslySetInnerHTML={{
                __html: t.markup('loginHeader', {
                  important: chunks => `<b>${chunks}</b>`,
                }),
              }}
            />
            <span className={style.caption}>{t('loginCaption')}</span>
            <IvFormItem
              control={form.control}
              name="phone"
              label={t('Phone')}
              render={({ field }) => (
                <PhoneInput placeholder={t('PhoneHint')} {...field} />
              )}
            />
            <IvFormItem
              control={form.control}
              name="password"
              label={t('password')}
              render={({ field }) => (
                <Input
                  type="password"
                  placeholder={t('PassHint')}
                  autoComplete="on"
                  {...field}
                />
              )}
            />
            <IvFormItem
              control={form.control}
              name="captcha"
              label={t('captcha')}
              render={({ field }) => (
                <CaptchaInput placeholder={t('captchaHint')} {...field} />
              )}
            />
            <div className={style.flexBeetween}>
              <p className={style.garyText}>{t('forgotPassword')}</p>

              <BetterLink
                href={ROUTES.forgotPassword}
                type="button"
                variant={'link'}
                className="text-base-error"
              >
                {t('changePassword')}
              </BetterLink>
            </div>
            <Button type="submit" variant={'default'} className="h-12">
              {t('login')}
            </Button>
            <div className={style.flexCenter}>
              <p className={style.garyText}>{t('dontHaveAccount')}</p>
              <BetterLink
                href={ROUTES.register}
                type="button"
                variant={'link'}
                className=" text-base-primary-5"
              >
                {t('register')}
              </BetterLink>
            </div>
          </div>
        </form>
      </Form>
    </LoginWithSlide>
  );
};

export default Login;
