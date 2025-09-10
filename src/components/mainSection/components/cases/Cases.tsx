'use client';

import { FC } from 'react';
import { useTranslations } from 'next-intl';
import clsx from 'clsx';
import styles from './Cases.module.scss';
import {
  ICaseItem,
  ICasesProps
} from "@/components/mainSection/components/cases/Cases.props";
import Image from "next/image";



const Cases: FC<ICasesProps> = ({ className }) => {
  const t = useTranslations('Cases');

  // Проверка на наличие переводов
  if (!t('title')) {
    console.warn('Cases: Translations not loaded');
    return <div>Загрузка переводов...</div>;
  }

  const caseItems: ICaseItem[] = [
    {
      imgSrc: '/cases/general/cvetov.png',
      title: t('flowers_title'),
      description: t('flowers_description'),
      href: 'https://friflex.com/cases/flowers-ru/',
      target: '_blank',
    },
    {
      imgSrc: '/cases/general/vitame.png',
      title: t('vitami_title'),
      description: t('vitami_description'),
      href: '/vitame/',
      target: '_blank',
    },
    {
      imgSrc: '/cases/general/vegos.png',
      title: t('vegos_title'),
      description: t('vegos_description'),
      href: '/vegos/',
      target: '_blank',
    },
  ];

  return (
    <div className={clsx(styles.cases, className)} id="cases">
      <div className={clsx('shop__container', styles.container)}>
        <h2>{t('title')}</h2>
        <ul className={clsx('shop__cases-list', styles.casesList)}>
          {caseItems.map((item, index) => (
            <li key={index} className={styles.caseItem}>
              <a
                href={item.href}
                target={item.target}
                rel={item.target === '_blank' ? 'noopener noreferrer' : undefined}
                className={styles.caseLink}
              >
                <Image
                  width={381}
                  height={281}
                  src={item.imgSrc}
                  alt={item.title}
                  className={styles.caseImage}
                  loading="lazy"
                />
                <div className={clsx('case-description', styles.caseDescription)}>
                  <h3>{item.title}</h3>
                  <p>{item.description}</p>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default Cases;