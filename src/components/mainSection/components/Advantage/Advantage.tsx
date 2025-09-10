'use client';

import {FC, useState} from 'react';
import { useTranslations } from 'next-intl';
import clsx from 'clsx';
import styles from './Advantage.module.scss';
import ArrowIcon from '@/assets/img/icons/arrowRight.svg'
import Button from "@/components/ui/button/Button";
import {
  IAdvantageItem,
  IAdvantagesProps
} from "@/components/mainSection/components/Advantage/Advantage.types";
import ModalForm from "@/components/ui/modalForm/ModalForm";

const Advantages: FC<IAdvantagesProps> = ({ className }) => {
  const t = useTranslations('advantages');
  const [isOpen, setIsOpen] = useState(false);
  // Проверка на наличие переводов
  if (!t('title')) {
    return <div>Загрузка переводов...</div>;
  }
  const handleOpenModal = () => {
    setIsOpen(true);
  };
  const advantages = {
    title: t('title'),
    app_stores_title: t('app_stores_title'),
    app_stores_description: t('app_stores_description'),
    fixed_cost_title: t('fixed_cost_title'),
    fixed_cost_description: t('fixed_cost_description'),
    license_title: t('license_title'),
    license_description: t('license_description'),
    scalability_title: t('scalability_title'),
    scalability_description: t('scalability_description'),
    partners_title: t('partners_title'),
    partners_description: t('partners_description'),
    ecosystem_title: t('ecosystem_title'),
    ecosystem_description: t('ecosystem_description'),
    button: t('button'),
  };

  const advantageItems: IAdvantageItem[] = [
    {
      imgSrc: '/apps.png',
      imgAlt: t('app_stores_title') || 'магазин приложений',
      title: advantages.app_stores_title,
      description: advantages.app_stores_description,
    },
    {
      imgSrc: '/price.png',
      imgAlt: t('fixed_cost_title') || 'Фиксированная стоимость',
      title: advantages.fixed_cost_title,
      description: advantages.fixed_cost_description,
    },
    {
      imgSrc: '/license.png',
      imgAlt: t('license_title') || 'Лицензия на приложение',
      title: advantages.license_title,
      description: advantages.license_description,
    },
    {
      imgSrc: '/scalability.png',
      imgAlt: t('scalability_title') || 'Масштабируемость',
      title: advantages.scalability_title,
      description: advantages.scalability_description,
    },
    {
      imgSrc: '/infrastructure.png',
      imgAlt: t('partners_title') || 'Инфраструктура партнерских сервисов',
      title: advantages.partners_title,
      description: advantages.partners_description,
    },
    {
      imgSrc: '/eco-system.png',
      imgAlt: t('ecosystem_title') || 'Своя экосистема',
      title: advantages.ecosystem_title,
      description: advantages.ecosystem_description,
    },
  ];

  return (
    <div className={clsx('shop__container', styles.advantage, className)} id="advantage">
      <h2>{advantages.title}</h2>
      <ul className={clsx('shop__advantages-list', styles.advantagesList)}>
        {advantageItems.map((item, index) => (
          <li key={index} className={styles.advantageItem}>
            <img src={item.imgSrc} alt={item.imgAlt} className={styles.advantageImg} />
            <h4>{item.title}</h4>
            <span>{item.description}</span>
          </li>
        ))}
      </ul>
      <Button className={clsx( styles.button)} onClick={handleOpenModal} >
        {advantages.button}
        <ArrowIcon/>
      </Button>
      <ModalForm isOpen={isOpen} onClose={() => setIsOpen(false)} />

    </div>
  );
};

export default Advantages;