'use client';

import {FC} from 'react';
import clsx from 'clsx';
import styles from './MiniSlider.module.scss';
import {ITickerSliderProps} from "@/components/ui/miniSlider/MiniSlider.props";


const TickerSlider: FC<ITickerSliderProps> = ({
                                                images,
                                                ticker = 'ticker1',
                                                className = '',
                                                sliderInnerClass = '',
                                                slideClass = '',
                                                slideImgClass = '',
                                              }) => {
  return (
    <div className={clsx(styles.mini__slider, className)}>
      <div className={clsx(styles.mini__sliderInner, styles[ticker], sliderInnerClass)}>
        {images.map((image, index) => (
          <div
            key={`${image.src}-${index}`}
            className={clsx(styles.slide, slideClass)}
          >
            <image.src
              className={clsx(styles.slideImg, slideImgClass)}
              aria-label={image.alt}
            />

          </div>
        ))}
        {/* Дублируем изображения для бесшовной анимации */}
        {images.map((image, index) => (
          <div
            key={`${image.src}-${index}-duplicate`}
            className={clsx(styles.slide, slideClass)}
          >
            <image.src
              className={clsx(styles.slideImg, slideImgClass)}
              aria-label={image.alt}
            />
          </div>
        ))}
        {images.map((image, index) => (
          <div
            key={`${image.src}-${index}-duplicate`}
            className={clsx(styles.slide, slideClass)}
          >
            <image.src
              className={clsx(styles.slideImg, slideImgClass)}
              aria-label={image.alt}
            />
          </div>
        ))}

      </div>
    </div>
  );
};

export default TickerSlider;