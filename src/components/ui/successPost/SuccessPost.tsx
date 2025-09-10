import {useTranslations} from "next-intl";
import styles from './SuccessPost.module.scss'
import Image from "next/image";
const SuccessPost =() =>{
  const t = useTranslations('SuccessModal');
  return (
    <div className={styles.success}>
      <Image
        src="/panda.gif"
        alt="success"
      />
      <p className="modal__info pop-up__info">
        {t('thank_you')} <br />{t('contact_soon')}
      </p>
    </div>
  )
}
export default SuccessPost