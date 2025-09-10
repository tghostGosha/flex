'use client'
import styles from './ShopBanner.module.scss'
import {useTranslations} from "next-intl";

import ArrowIcon from '@/assets/img/icons/arrowRight.svg'
import Button from "@/components/ui/button/Button";
import VideoComponent from "@/components/ui/video/VideoComponent";
import MiniSlider from "@/components/ui/miniSlider/MiniSlider";
import {
  Portfolio_bottom,
  Portfolio_top
} from "@/components/ui/miniSlider/MiniSlider.mocks";
import TypedText from "@/components/ui/typedText/TypedText";
import ModalForm from "@/components/ui/modalForm/ModalForm";
import {useState} from "react";

export default function ShopBanner() {
  const t = useTranslations('banner');
  const [isOpen, setIsOpen] = useState(false);
  const handleOpenModal = () => {
    setIsOpen(true);
  };
  return (
    <>
      <section className={styles.shop__banner}>
        <div className={styles.shop__container}>
          <div className={styles.shop__bannerInner}>
            <div className={styles.shop__bannerInfo}>
              <div className={styles.shop__bannerContainer}>
                <h1>{t('title')}<span>{t('title_color')}</span></h1>
                <TypedText className={styles.customTypedText}/>
              </div>

              <Button onClick={handleOpenModal} className={styles.btnShop}>{t('button')} <ArrowIcon />
              </Button>
              <VideoComponent
                className={styles.shop__bannerImages}
                src="/mockup.webm"
                type="video/webm"
              />
            </div>
          </div>
        </div>

      </section>
      <div className={styles.wrap}>
        <MiniSlider images={Portfolio_top} ticker="ticker1"/>
        <MiniSlider images={Portfolio_bottom} ticker="ticker2"/>
      </div>
      <ModalForm isOpen={isOpen} onClose={() => setIsOpen(false)} />
    </>

  )
}

