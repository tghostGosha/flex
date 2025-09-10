'use client'
import styles from './Partners.module.scss'
import {useTranslations} from "next-intl";
import Button from "@/components/ui/button/Button";
import clsx from "clsx";
import MiniSlider from "@/components/ui/miniSlider/MiniSlider";
import {
  partnersBottom,
  partnersTop
} from "@/components/mainSection/components/partners/Partners.mocks";
import ArrowIcon from "@/assets/img/icons/arrowRight.svg";
import {useState} from "react";
import ModalForm from "@/components/ui/modalForm/ModalForm";

export default function Partners() {
  const t = useTranslations('Partners');
  const [isOpen, setIsOpen] = useState(false);
  const handleOpenModal = () => {
    setIsOpen(true);
  };
// Проверка на наличие переводов
  if (!t('title')) {
    console.warn('Cases: Translations not loaded');
    return <div>Загрузка переводов...</div>;
  }
  return (
    <div className={styles.shop__partners}>
      <div className={clsx('shop__container', styles.container)}>
        <h2>{t('title')}</h2>
        <p>{t('description')}</p>


      </div>
      <MiniSlider
        images={partnersTop}
        ticker="ticker1"
        className={styles.partnersSlider}
        sliderInnerClass={styles.partnersTickerTop}
        slideClass={styles.partnersSlide}
      />
      <MiniSlider
        images={partnersBottom}
        ticker="ticker2"
        className={styles.partnersSlider}
        sliderInnerClass={styles.partnersTickerBottom}
        slideClass={styles.partnersSlide}
      />
      <div className={clsx('shop__container', styles.container)}>
        <Button className={styles.button} onClick={handleOpenModal}>
          {t('button')}
          <ArrowIcon/>
        </Button>
        <ModalForm isOpen={isOpen} onClose={() => setIsOpen(false)} />

      </div>
    </div>
  )
}