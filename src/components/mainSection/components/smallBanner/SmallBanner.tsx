'use client';

import { FC, useState } from 'react';
import { useTranslations } from 'next-intl';
import clsx from 'clsx';
import styles from './SmallBanner.module.scss';
import Button from "@/components/ui/button/Button";
import ArrowIcon from "@/assets/img/icons/arrowRight.svg";
import ModalForm from "@/components/ui/modalForm/ModalForm";

interface SmallBannerProps {
  className?: string;
}

const SmallBanner: FC<SmallBannerProps> = ({ className }) => {
  const t = useTranslations('SmallBanner');
  const [isOpen, setIsOpen] = useState(false);
  // Проверка на наличие переводов
  if (!t('title')) {
    console.warn('SmallBanner: Translations not loaded');
    return <div>Загрузка переводов...</div>;
  }

  const handleOpenModal = () => {
    setIsOpen(true);
  };

  return (
    <div className={clsx(styles.smallBanner, className)}>
      <div className={clsx('shop__container', styles.container)}>
        <div className={styles.bannerLeft}>
          <h2>{t('title')}</h2>
          <p>{t('description')}</p>
          <Button
            className={styles.button}
            variant={'secondary'}
            onClick={handleOpenModal}
            aria-label={t('button') || 'Открыть форму для бронирования демо'}
          >
            {t('button')}
            <ArrowIcon />
          </Button>
        </div>
        <div className={clsx(styles.bannerRight)}>
          <img
            src="/iPhone.png"
            alt={'Забронировать демо'}
            className={styles.bannerImage}
            loading="lazy"
          />
        </div>
      </div>
      <ModalForm isOpen={isOpen} onClose={() => setIsOpen(false)} />

    </div>
  );
};

export default SmallBanner;