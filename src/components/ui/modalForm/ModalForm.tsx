import {useState} from "react";
import Form from "@/components/ui/form/Form";
import {FormProvider, useForm} from "react-hook-form";
import {IFormData} from "@/components/ui/form/Form.types";
import Modal from "@/components/ui/modal/Modal";
import {useTranslations} from "next-intl";
import styles from './ModalForm.module.scss'
interface ModalFormProps {
  isOpen: boolean;
  onClose: () => void;
}
const ModalForm =({ isOpen, onClose }: ModalFormProps)=> {
  const t = useTranslations('Form');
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
    },
    mode: 'onChange',
  });

  const [success, setSuccess] = useState(false);

  const onSubmit = async (data: IFormData) => {
    // Закомментированный вызов с реальным URL
    /*
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(data),
      });
      if (response.ok) {
        setIsModalOpen(true);
        console.log('Форма успешно отправлена:', data);
        methods.reset();
      } else {
        console.error('Ошибка отправки формы:', response.statusText);
      }
    } catch (error) {
      console.error('Ошибка при отправке формы:', error);
    }
    */

    // Тестовый вызов
    try {
      console.log('Отправка данных формы:', data);
      const mockResponse = await new Promise<{ ok: boolean }>((resolve) => {
        setTimeout(() => {
          resolve({ ok: true });
        }, 1000); // Имитация задержки сети
      });

      if (mockResponse.ok) {
        setSuccess(true);
        console.log('Форма успешно отправлена:', data);
        methods.reset();
      } else {
        console.error('Ошибка отправки формы (имитация)');
      }
    } catch (error) {
      console.error('Ошибка при отправке формы (имитация):', error);
    }
  };

  return(
    <Modal isOpen={isOpen} onClose={onClose}>
      {success ? (
        <p>✅ Успешно!</p>
      ) : (
        <>
          <h3 className={styles.title}>{t('title')}</h3>
          <FormProvider {...methods}>
            <Form onSubmit={onSubmit} captchaId="captcha-modal" />
          </FormProvider>
        </>

      )}
    </Modal>

  )
}
export default ModalForm