'use client';

import { FC } from 'react';
import { useTranslations } from 'next-intl';
import LogoIcon from '@/assets/img/icons/footer-logo.svg';
import TelegramIcon from '@/assets/img/icons/footer-telegram.svg';
import WatsappIcon from '@/assets/img/icons/footer-whatsapp.svg';

import styles from './Footer.module.scss';

import Link from "next/link";

const Footer: FC = () => {
  const t = useTranslations('Footer');

  return (
    <footer className={styles.footer}>
      <div className={styles.footer__container}>
        <div className={styles.wrapper}>
          {/* Логотип */}
          <div className={styles.logo}>
            <Link className={styles.header__logo} href='https://friflex.com/'>
              <LogoIcon />
            </Link>

          </div>

          {/* Контакты */}
          <div className={styles.links}>
            <a
              className="footer-links__link"
              href="mailto:hello@friflex.com"
            >
              hello@friflex.com
            </a>
            <a
              className="footer-links__link"
              href="tel:+74951315496"
            >
              +7 (495) 131-54-96
            </a>
          </div>

          {/* Соцсети */}
          <div className={styles.socials}>
            <a
              className={styles.socials__link}
              target="_blank"
              rel="noopener noreferrer"
              href="https://t.me/friflex_com"
            >
              <TelegramIcon/>
            </a>
            <a
              className={styles.socials__link}
              target="_blank"
              rel="noopener noreferrer"
              href="#"
            >
             <WatsappIcon/>
            </a>
          </div>

          {/* Навигация */}
          <nav className={styles.nav}>
            <ul className={styles.nav__list}>
              <li className="footer__nav-list-item">
                <a href="#advantage">{t('menu_advantages')}</a>
              </li>
              <li className="footer__nav-list-item">
                <a href="#functions">{t('menu_functions')}</a>
              </li>
              <li className="footer__nav-list-item">
                <a href="#partners">{t('menu_partners')}</a>
              </li>
              <li className="footer__nav-list-item">
                <a href="#license">{t('menu_license')}</a>
              </li>
              <li className="footer__nav-list-item">
                <a href="#development">{t('menu_development')}</a>
              </li>
              {/*<li className="footer__nav-list-item">*/}
              {/*  <a href="#aboutUs">{t('menu_about')}</a>*/}
              {/*</li>*/}
            </ul>
          </nav>

          {/* Доп. инфо */}
          <div className={styles.additional}>
            <span className={styles.copyright}>
              {t('copyright')}
            </span>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href="https://friflex.com/privacy/"
            >
              {t('privacy')}
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
