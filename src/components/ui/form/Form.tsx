'use client';

import React, { FC, useEffect, useRef } from 'react';
import { useTranslations } from 'next-intl';
import { useFormContext, Controller } from 'react-hook-form';
import clsx from 'clsx';
import PhoneInput, { CountryData } from 'react-phone-input-2';
import 'react-phone-input-2/lib/style.css';
import { parsePhoneNumberFromString } from 'libphonenumber-js';
import Input from '../input/Input';
import styles from './Form.module.scss';
import ArrowIcon from "@/assets/img/icons/arrowRight.svg";
import Button from "@/components/ui/button/Button";
import Script from "next/script";

interface FormProps {
  onSubmit: (data: any) => void;
  captchaId: string; // id контейнера капчи
}

const Form: FC<FormProps> = ({ onSubmit, captchaId }) => {
  const t = useTranslations('Form');
  const {
    handleSubmit,
    control,
    setValue,
    formState: { errors },
    register
  } = useFormContext();

  const prevCountry = useRef<string>('ru');

  return (
    <>
      {/* Подключаем скрипт SmartCaptcha */}
      <Script
        src="https://smartcaptcha.yandexcloud.net/captcha.js"
        strategy="afterInteractive"
      />

      <form
        className={clsx('brief', styles.form)}
        id="form-contact"
        onSubmit={handleSubmit(onSubmit)}
        noValidate
      >
        <input type="hidden" name="check" value="flex-shop" />

        {/* Honeypot */}
        <input
          id="spamCheck"
          type="text"
          {...register('_copyname', {
            validate: (value) => !value?.trim() || 'Спам-бот обнаружен',
          })}
          style={{ opacity: 0, position: 'absolute', top: 0, left: '-5000px' }}
        />

        {/* Имя */}
        <Input
          name="name"
          type="text"
          label={t('name_label')}
          required
          className={clsx('wrapper-name', styles.inputWrapper)}
          register={register('name', {
            required: t('required') || 'Имя обязательно',
            minLength: { value: 2, message: 'Имя должно содержать минимум 2 символа' },
          })}
        />

        {/* Компания */}
        <Input
          name="company"
          type="text"
          label={t('company_label')}
          required
          className={clsx('wrapper-company', styles.inputWrapper)}
          register={register('company', {
            required: t('required') || 'Компания обязательна',
            minLength: { value: 2, message: 'Компания должна содержать минимум 2 символа' },
          })}
        />

        {/* Email */}
        <Input
          name="email"
          type="email"
          label={t('email_label')}
          required
          className={clsx('wrapper-email', styles.inputWrapper)}
          register={register('email', {
            required: t('required') || 'Email обязателен',
            pattern: {
              value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
              message: 'Некорректный email',
            },
          })}
        />

        {/* Телефон */}
        <label className={clsx('wrapper-phone', styles.inputWrapper, errors.tel && styles.errorBorder)}>
          <Controller
            name="tel"
            control={control}
            rules={{
              required: t('phone_required') || 'Телефон обязателен',
              validate: (value: string) => {
                if (!value) return true;
                const digits = value.replace(/\D/g, '');
                const normalized = digits ? `+${digits}` : '';
                const phoneNumber = normalized ? parsePhoneNumberFromString(normalized) : null;

                if (!phoneNumber) return t('phone_invalid') || 'Некорректный номер телефона';
                if (phoneNumber.country === 'RU' && phoneNumber.nationalNumber.length !== 10)
                  return t('phone_invalid') || 'Номер телефона должен содержать ровно 10 цифр';
                if (!phoneNumber.isValid()) return t('phone_invalid') || 'Некорректный номер телефона для выбранной страны';
                return true;
              },
            }}
            render={({ field }) => (
              <PhoneInput
                country={'ru'}
                preferredCountries={['ru', 'us', 'gb']}
                enableSearch={false}
                countryCodeEditable={false}
                inputProps={{
                  id: 'tel-phone',
                  className: clsx(styles.input, errors.tel && styles.errorBorder),
                  placeholder: t('phone_label') || '',
                  style: { paddingLeft: '72px' },
                  autoComplete: 'tel',
                  inputMode: 'numeric',
                  onKeyPress: (e: KeyboardEvent) => {
                    if (!/^[0-9]$/.test(e.key)) e.preventDefault();
                  },
                }}
                value={field.value || ''}
                onChange={(phone, countryData: CountryData) => {
                  const newCountry = countryData?.countryCode?.toUpperCase();
                  if (newCountry && newCountry !== prevCountry.current) {
                    prevCountry.current = newCountry;
                    field.onChange('');
                    setValue('tel', '', { shouldValidate: true });
                    setValue('full_phone', '', { shouldValidate: false });
                    setValue('countryCode', countryData?.dialCode || '', { shouldValidate: false });
                    return;
                  }

                  const digits = (phone || '').replace(/\D/g, '');
                  field.onChange(digits);
                  setValue('countryCode', countryData?.dialCode || '', { shouldValidate: false });
                  setValue('full_phone', digits ? `+${digits}` : '', { shouldValidate: false });
                }}
              />
            )}
          />
          {errors.tel && <span className={clsx('error', styles.error)}>{errors.tel.message as string}</span>}
        </label>

        <input type="hidden" {...register('full_phone')} />
        <input type="hidden" {...register('countryCode')} />

        {/* Текстовое поле */}
        <Input
          name="textarea"
          type="text"
          label={t('textarea_label')}
          className={clsx(styles.inputWrapper)}
          register={register('textarea')}
        />

        {/* SmartCaptcha через Controller */}
        <Controller
          name="smart-token"
          control={control}
          rules={{ required: 'Captcha обязательна' }}
          
          render={({ field, fieldState }) => {
            // eslint-disable-next-line react-hooks/rules-of-hooks
            useEffect(() => {
              const container = document.getElementById(captchaId);
              if (!container || !(window as any).smartCaptcha) return;

              container.innerHTML = '';
              (window as any).smartCaptcha.render(captchaId, {
                sitekey: "ysc1_xv9npnuy2ZaUmMQPH3baO1pDKk5kzpY8RHWHp94F9d70cef0",
                callback: (token: string) => {
                  field.onChange(token); // RHF узнает значение
                },
                "expired-callback": () => {
                  field.onChange(''); // очищаем токен
                }
              });
            }, [captchaId]);

            return (
              <>
                <div id={captchaId} style={{ height: '100px' }} data-sitekey="ysc1_xv9npnuy2ZaUmMQPH3baO1pDKk5kzpY8RHWHp94F9d70cef0" />
                {fieldState.error && <span className={clsx('error', styles.error)}>{fieldState.error.message}</span>}
              </>
            );
          }}
        />

        <Button type="submit" className={styles.submitButton}>
          {t('submit')}
          <ArrowIcon />
        </Button>

        <a
          href="https://friflex.com/privacy/"
          target="_blank"
          className={clsx(styles.confident, styles.policyLink)}
        >
          {t('consent')}
          <span className={clsx('black', styles.black)}>{t('consent_data')}</span> {t('consent_2')}
          <span className={clsx('black', styles.black)}>{t('consent_privacy')}</span>
        </a>
      </form>
    </>
  );
};

export default Form;
