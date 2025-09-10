import styles from './MainSection.module.scss'
import Advantage from "@/components/mainSection/components/Advantage/Advantage";
import FunctionsSection
  from "@/components/mainSection/components/functionsSection/FunctionsSection";
import SmallBanner
  from "@/components/mainSection/components/smallBanner/SmallBanner";
import Cases from "@/components/mainSection/components/cases/Cases";
import Partners from "@/components/mainSection/components/partners/Partners";
import BigBanner from "@/components/mainSection/components/bigBanner/BigBanner";
import Questions from "@/components/mainSection/components/questions/Questions";

export default function ShopMain() {
  return (
    <section className={styles.shop__main}>
      <Advantage />
      <FunctionsSection />
      <SmallBanner />
      <Cases />
      <Partners/>
      <BigBanner/>
      <Questions/>
    </section>
  )

}