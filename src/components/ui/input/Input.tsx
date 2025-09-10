'use client';

import React, { FC } from 'react';
import clsx from 'clsx';
import styles from './Input.module.scss';
import { IInputProps } from '@/components/ui/input/Input.types';
import { useTranslations } from 'next-intl';
import { UseFormRegisterReturn } from 'react-hook-form';
import { useFormContext } from 'react-hook-form';
interface ExtendedInputProps extends IInputProps {
  register?: UseFormRegisterReturn;
}

const Input: FC<ExtendedInputProps> = ({ name, type, label, required, className, style, placeholder, register }) => {
  const t = useTranslations('Form');
  const { formState: { errors } } = useFormContext();
  const isError = !!errors[name];

  return (
    <label className={clsx(styles.input__wrapper, className, isError && styles.errorBorder)}>
      <input
        id={`${name}-${type}`}
        type={type as React.InputHTMLAttributes<HTMLInputElement>['type']}
        className={clsx(styles.input, isError && styles.errorBorder)}
        style={style}
        placeholder={' '}
        {...register}
      />
      {label && <span className={clsx(styles.data__label, styles.dataLabel)}>{label}</span>}
      {isError && (
        <span className={clsx('error', styles.error)}>
          {typeof errors[name]?.message === 'string' ? errors[name]?.message : null}
        </span>
      )}
    </label>
  );
};

export default Input;