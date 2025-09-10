'use client';

import {FC, useState} from 'react';
import { useTranslations } from 'next-intl';
import Image from 'next/image';
import clsx from 'clsx';
import styles from './BigBanner.module.scss';
import Button from "@/components/ui/button/Button";
import ArrowIcon from "@/assets/img/icons/arrowRight.svg";
import ModalForm from "@/components/ui/modalForm/ModalForm";

const BigBanner: FC = () => {
  const t = useTranslations('BigBanner');
  const [isOpen, setIsOpen] = useState(false);

  // Проверка на наличие переводов
  if (!t('license_title')) {
    console.warn('BigBanner: Translations not loaded');
    return <div>Загрузка переводов...</div>;
  }
  const handleOpenModal = () => {
    setIsOpen(true);
  };
  return (
    <div className={ styles.bigBanner}>
      <div className={styles.bigBannerTop}>
        <div className={clsx('shop__container', styles.container)}>
          <div className={styles.topInner}>
            <div className={styles.license} id="license">
              <h2>{t('license_title')}</h2>
              <p className={styles.subText}>
                {t('license_description')}
              </p>
              <Button
                className={styles.button}
                aria-label={t('license_button')}
                onClick={handleOpenModal}
              >
                {t('license_button')}
                <ArrowIcon/>
              </Button>
            </div>
            <div
              className={ styles.development}
              id="development"
            >
              <h2>{t('development_title')}</h2>
              <p className={ styles.subText}>
                {t('development_description')}
              </p>
            </div>
            <div className={styles.imgWrapper}>
              <Image
                src="/iphone-banner.png"
                alt={t('development_title') || 'iPhone banner'}
                className={styles.bannerImage}
                width={300}
                height={400}
                loading="lazy"
              />
            </div>
          </div>
        </div>
      </div>
      <div className={styles.bigBannerBottom}>
        <div className={clsx('shop__container', styles.container)}>
          <div className={styles.awardsWrapper}>
            <div className={styles.awardsDescr}>
              <h2>{t('awards_title')}</h2>
              <span>
                {t('awards_rank')} <br /> {t('awards_rank_2')}
              </span>
              <p>{t('awards_description')}</p>
            </div>
          </div>
        </div>
      </div>
      <ModalForm isOpen={isOpen} onClose={() => setIsOpen(false)} />

    </div>
  );
};

export default BigBanner;