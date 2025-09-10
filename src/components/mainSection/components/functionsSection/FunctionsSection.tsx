'use client';

import { FC } from 'react';
import { useTranslations } from 'next-intl';
import clsx from 'clsx';
import {
  IFunctionItem,
  IFunctionsProps
} from "@/components/mainSection/components/functionsSection/FunctionsSection.props";
import styles from './FunctionsSection.module.scss'


const Functions: FC<IFunctionsProps> = ({ className }) => {
  const t = useTranslations('functions');

  // Проверка на наличие переводов
  if (!t('title')) {
    console.warn('Functions: Translations not loaded');
    return <div>Загрузка переводов...</div>;
  }

  const functionItems: IFunctionItem[] = [
    {
      imgSrc: '/registration.png',
      title: t('registration_title'),
      tags: [
        t('registration_tags.auth'),
        t('registration_tags.history'),
        t('registration_tags.receipts'),
        t('registration_tags.bonuses'),
      ],
      description: t('registration_description'),
      className: 'functions-registration',
      imgWrapperClass: 'grey-background',
    },
    {
      imgSrc: '/main-page.png',
      title: t('main_page_title'),
      tags: [
        t('main_page_tags.news'),
        t('main_page_tags.banners'),
        t('main_page_tags.loyalty'),
        t('main_page_tags.catalog'),
        t('main_page_tags.discounts'),
      ],
      description: t('main_page_description'),
      className: 'functions-main-page',
      imgWrapperClass: 'pink-background',
    },
    {
      imgSrc: '/catalog.png',
      title: t('catalog_title'),
      tags: [
        t('catalog_tags.products'),
        t('catalog_tags.address'),
        t('catalog_tags.cost'),
      ],
      description: t('catalog_description'),
      className: 'functions-catalog',
      imgWrapperClass: 'pink-background',
    },
    {
      imgSrc: '/shop-cart.png',
      title: t('cart_title'),
      tags: [
        t('cart_tags.products'),
        t('cart_tags.address'),
        t('cart_tags.support'),
        t('cart_tags.cloudpayments'),
        t('cart_tags.sberbank'),
      ],
      description: t('cart_description'),
      className: 'functions-shop-cart',
      imgWrapperClass: 'grey-background',
    },
    {
      imgSrc: '/loyalty-program.png',
      title: t('loyalty_title'),
      tags: [
        t('loyalty_tags.manzana'),
        t('loyalty_tags.mindbox'),
      ],
      description: t('loyalty_description'),
      className: 'functions-loyalty-program',
      imgWrapperClass: 'grey-background',
    },
    {
      imgSrc: '/delivery.png',
      title: t('delivery_title'),
      tags: [
        t('delivery_tags.cdek'),
        t('delivery_tags.yandex'),
        t('delivery_tags.dostavista'),
        t('delivery_tags.boxberry'),
      ],
      description: t('delivery_description'),
      className: 'functions-delivery',
      imgWrapperClass: 'pink-background',
    },
    {
      imgSrc: '/analitics.png',
      title: t('analytics_title'),
      tags: [
        t('analytics_tags.crashlytics'),
        t('analytics_tags.yandex'),
        t('analytics_tags.appsflyer'),
        t('analytics_tags.appmetrica'),
        t('analytics_tags.google'),
      ],
      description: t('analytics_description'),
      className: 'functions-analitics',
      imgWrapperClass: 'pink-background',
    },
    {
      imgSrc: '/admin-panel.png',
      title: t('admin_panel_title'),
      tags: [
        t('admin_panel_tags.notifications'),
        t('admin_panel_tags.assortment'),
        t('admin_panel_tags.banners'),
        t('admin_panel_tags.editing'),
      ],
      description: t('admin_panel_description'),
      className: 'functions-admin-panel',
      imgWrapperClass: 'grey-background',
    },
  ];

  return (
    <div className={clsx('shop__container', styles.functions, className)} id="functions">
      <h2 className={styles.title}>{t('title')}</h2>
      <ul className={clsx('shop__functions-list', styles.functionsList)}>
        {functionItems.map((item, index) => (
          <li key={index} className={clsx('shop__functions-card', styles.functionsCard, item.className)}>
            <div className={clsx('functions__card-img-wrapper', styles.cardImgWrapper, item.imgWrapperClass)}>
              <img src={item.imgSrc} alt={item.title} className={styles.cardImg} loading="lazy" />
            </div>
            <div className={ styles.cardDescr}>
              <h3>{item.title}</h3>
              <div className={ styles.tagsWrapper}>
                {item.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className={styles.tag}>
                    {tag}
                  </span>
                ))}
              </div>
              <p className={ styles.subText}>
                {item.description}
              </p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Functions;