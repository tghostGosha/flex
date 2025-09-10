'use client';

import React, { FC } from 'react';
import styles from './CaseBanner.module.scss';
import AppStoreIcon from '@/assets/img/icons/app-store.svg';
import GooglePlayIcon from '@/assets/img/icons/google-play.svg';

import Link from "next/link";
import {ICaseBannerProps} from "./CaseBanner.types";

const CaseBanner: FC<ICaseBannerProps> = ({ images, tags, links }) => {
  const renderIcon = (type: string) => {
    switch (type) {
      case 'appstore':
        return <AppStoreIcon />;
      case 'googleplay':
        return <GooglePlayIcon />;
      default:
        return null;
    }
  };

  return (
    <div className={ styles.case__banner}>
      <div className={styles.bannerContainer}>
        <picture>
          <source media="(max-width: 960px)" srcSet={images.tablet} />
          <source media="(max-width: 767px)" srcSet={images.mobile} />
          <source srcSet={images.desktop} />
          <img src={images.desktop} alt="cover" />
        </picture>

        <ul className={styles.tags}>
          {tags.map((tag, idx) => (
            <li key={idx}>{tag}</li>
          ))}
        </ul>

        <ul className={ styles.links}>
          {links.map((link, idx) => (
            <li key={idx}>
              <Link
                target="_blank"
                rel="noopener noreferrer"
                href={link.url}
                aria-label={link.type}
              >
                {renderIcon(link.type)}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default CaseBanner;
