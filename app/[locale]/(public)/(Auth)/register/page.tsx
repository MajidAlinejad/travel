'use client';

import BetterLink from '@/components/common/better-link';
import LoginWithSlide from '@/layouts/with-slide';
import { Button } from '@/lib/shad/button';
import { Form } from '@/lib/shad/form';
import IvFormItem from '@/lib/shad/form-item';
import { Input } from '@/lib/shad/input';
import { ROUTES } from '@/next.routes.mjs';
import { RegisterSchema } from '@/schemas/login/register';
import style from '@/styles/login.module.scss';
import { FormMessages, IFormMessages } from '@/util/form-messages';
import FormValidators from '@/util/form-validators';
import { zodResolver } from '@hookform/resolvers/zod';
import { IC_CheckRingDuotone, IC_closeRingDuotone } from 'ivan-icons';
import { useTranslations } from 'next-intl';
import { useForm } from 'react-hook-form';
import z from 'zod';

const Register = () => {
  const t = useTranslations('page.login');
  const tform = useTranslations('form.messages');

  const form = useForm<z.infer<typeof RegisterSchema>>({
    resolver: zodResolver(RegisterSchema),
    defaultValues: {
      email: '',
      firstName: '',
      lastName: '',
      password: '',
      confirmPassword: '',
    },
  });

  const PasswordFieldValue = form.watch('password');

  const onSubmit = (data: any) => {
    console.log(data);
  };

  const passwordValidator = [
    {
      regex: FormValidators.regex.hasUpperCharRegex,
      i18: (JSON.parse(FormMessages.pass.hasUpperChar) as IFormMessages).key,
    },
    {
      regex: FormValidators.regex.isAtleast8CharRegex,
      i18: (JSON.parse(FormMessages.pass.isAtleast8Char) as IFormMessages).key,
    },
    {
      regex: FormValidators.regex.hasLowerCharRegex,
      i18: (JSON.parse(FormMessages.pass.hasLowerChar) as IFormMessages).key,
    },
    {
      regex: FormValidators.regex.hasNumberCharRegex,
      i18: (JSON.parse(FormMessages.pass.hasNumberChar) as IFormMessages).key,
    },
    {
      regex: FormValidators.regex.isIncludeSpecialCharRegex,
      i18: (JSON.parse(FormMessages.pass.isIncludeSpecialChar) as IFormMessages)
        .key,
    },
  ];

  return (
    <LoginWithSlide>
      <Form {...form}>
        <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-8">
          <div className={style.layout}>
            <h2
              className={style.header}
              dangerouslySetInnerHTML={{
                __html: t.markup('registerHeader', {
                  important: chunks => `<b>${chunks}</b>`,
                }),
              }}
            />
            <span className={style.caption}>{t('registerCaption')}</span>
            <div className=" flex gap-2">
              <IvFormItem
                control={form.control}
                name="firstName"
                label={t('name')}
                render={({ field }) => (
                  <Input placeholder={t('nameHint')} {...field} />
                )}
              />
              <IvFormItem
                control={form.control}
                name="lastName"
                label={t('lastName')}
                render={({ field }) => (
                  <Input placeholder={t('lastNameHint')} {...field} />
                )}
              />
            </div>

            <IvFormItem
              control={form.control}
              name="email"
              label={t('email')}
              render={({ field }) => (
                <Input placeholder={t('email')} {...field} />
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
            <div className={style.passwordValidator}>
              {passwordValidator.map(items => (
                <div key={items.i18} className={style.validatorItem}>
                  {items.regex.test(PasswordFieldValue) ? (
                    <IC_CheckRingDuotone className={style.success} />
                  ) : (
                    <IC_closeRingDuotone className={style.error} />
                  )}
                  <small>{tform(items.i18 as any)}</small>
                </div>
              ))}
            </div>

            <IvFormItem
              control={form.control}
              name="confirmPassword"
              label={t('password')}
              render={({ field, fieldState: { error } }) => {
                return (
                  <>
                    <Input
                      type="password"
                      placeholder={t('PassHint')}
                      autoComplete="on"
                      {...field}
                    />
                  </>
                );
              }}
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

export default Register;
