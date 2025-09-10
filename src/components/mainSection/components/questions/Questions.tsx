'use client';

import { FC, useState } from 'react';
import { useTranslations } from 'next-intl';
import clsx from 'clsx';
import { useForm, FormProvider } from 'react-hook-form';
import styles from './Questions.module.scss';
import Form from "@/components/ui/form/Form";

import {IFormData} from "@/components/ui/form/Form.types";
import Modal from "@/components/ui/modal/Modal";
import SuccessPost from "@/components/ui/successPost/SuccessPost";

const Questions: FC = () => {
  const t = useTranslations('Form');
  const [isModalOpen, setIsModalOpen] = useState(false);

  const methods = useForm<IFormData>({
    defaultValues: {
      name: '',
      company: '',
      email: '',
      tel: '',
      textarea: '',
      check: 'flex-shop',
      _copyname: '',
      full_phone: '',
      countryCode: '',
      'smart-token': '',
    },
    mode: 'onChange',
  });

  const onSubmit = async (data: IFormData) => {
    console.log('Отправка данных формы:', data);

    // 🔹 Реальный запрос (пока закомментирован)
    /*
    try {
      const response = await fetch('/local/ajax/form-handler.php', {
        method: 'POST',
        body: JSON.stringify(data),
        headers: { 'Content-Type': 'application/json' },
      });

      if (response.ok) {
        setIsModalOpen(true);
        console.log('Форма успешно отправлена:', await response.text());
        methods.reset();
      } else {
        console.error('Ошибка отправки формы:', response.statusText);
      }
    } catch (error) {
      console.error('Ошибка при отправке формы:', error);
    }
    */

    // 🔹 Тестовый режим
    try {
      const mockResponse = await new Promise<{ ok: boolean }>((resolve) => {
        setTimeout(() => {
          resolve({ ok: true });
        }, 1000);
      });

      if (mockResponse.ok) {
        setIsModalOpen(true);
        console.log('Форма успешно отправлена (тест):', data);
        methods.reset();
      }
    } catch (error) {
      console.error('Ошибка при отправке формы (тест):', error);
    }
  };

  return (
    <div className={clsx('shop__questions', styles.questions)}>
      <div className={clsx('shop__container', styles.container)}>
        <h3>{t('title')}</h3>
        <FormProvider {...methods}>
          <Form onSubmit={onSubmit} captchaId="captcha-page"/>
        </FormProvider>
        <Modal
          isOpen={isModalOpen}
          onClose={() => setIsModalOpen(false)}
        >
          <SuccessPost/>
        </Modal>
      </div>
    </div>
  );
};

export default Questions;