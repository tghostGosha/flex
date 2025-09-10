import {useTranslations} from 'next-intl';
import type {Metadata} from "next";
import {getTranslations} from "next-intl/server";
import CaseBanner from "@/components/case/caseBanner/CaseBanner";
import styles from './page.module.scss';
import {
  BannerImg,
  BannerLinks,
  BannerTags
} from "@/app/[locale]/vitame/Banner.mocks";
import ShortDescription
  from "@/components/case/shortDescription/ShortDescription";
import TextBlock from "@/components/case/textBlock/TextBlock";
import ListBlock from "@/components/case/listBlock/ListBlock";

// Динамическая генерация metadata с переводами
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("VitamePage");

  return {
    title: t("meta.title"),
    description: t("meta.description"),
    keywords: t("meta.keywords"),
    openGraph: {
      title: t("meta.title"),
      description: t("meta.description"),
      url: "https://flex.shop/ru/vitame",
      siteName: "Flex.shop",
      locale: "ru_RU",
      type: "website",
    },
  };
}

export default function VitamePage() {
  const t = useTranslations('VitamePage');
  return (
    <>
      <CaseBanner
        images={BannerImg}
        tags={BannerTags}
        links={BannerLinks}
      />
      <section className={styles.short__description}>
        <div className={styles.case__container}>
          <div className={styles.short__description__inner}>
            <ShortDescription
              title={t('short_description.title')}
              text={t('short_description.description')}
            />
            <ShortDescription>
              <div>
                <h3>{t('short_description.what_we_did.title')}</h3>
                <p>{t('short_description.what_we_did.description')}</p>
              </div>
              <div>
                <h3>{t('short_description.format.title')}</h3>
                <p>{t('short_description.format.description')}</p>
              </div>
            </ShortDescription>
            <ShortDescription
              title={t('short_description.integrations.title')}
              list={[
                '1С',
                'ЮKassa',
                'SMS Центр',
                'Яндекс Метрика',
                'Firebase',
                'Программа лояльности',
              ]}
            />
            <ShortDescription
              title={t('short_description.industry.title')}
              text={t('short_description.industry.description')}
            />
          </div>

        </div>
      </section>
      <section className={styles.main}>
        <div className={styles.case__container}>
          <div className={styles.main__content}>
            <TextBlock title={t('main.task.title')}>
              {t('main.task.description')}
            </TextBlock>
            <TextBlock title={t('main.solution.title')}>
              {t('main.solution.description')}
            </TextBlock>
            <ListBlock
              items={
                [
                  {
                    text: t('main.base_modules.module_1'),
                    image: {
                      desktop: "/cases/vitame/img-1.png",
                      tablet: "/cases/vitame/img-1-tablet.png",
                      mobile: "/cases/vitame/img-1-mobile.png",
                      alt: "cover"
                    }
                  },
                  {
                    text: t('main.base_modules.module_2'),
                    image: {
                      desktop: "/cases/vitame/img-2.png",
                      tablet: "/cases/vitame/img-2-tablet.png",
                      mobile: "/cases/vitame/img-2-mobile.png",
                      alt: "cover"
                    }
                  },
                  {
                    text: t('main.base_modules.module_3'),
                    image: {
                      desktop: "/cases/vitame/img-3.png",
                      tablet: "/cases/vitame/img-3-tablet.png",
                      mobile: "/cases/vitame/img-3-mobile.png",
                      alt: "cover"
                    }

                  },
                  {
                    text: t('main.base_modules.module_4'),
                    image: {
                      desktop: "/cases/vitame/img-4.png",
                      tablet: "/cases/vitame/img-4-tablet.png",
                      mobile: "/cases/vitame/img-4-mobile.png",
                      alt: "cover"
                    }

                  },
                  {
                    text: t('main.base_modules.module_5'),
                    image: {
                      desktop: "/cases/vitame/img-5.png",
                      tablet: "/cases/vitame/img-5-tablet.png",
                      mobile: "/cases/vitame/img-5-mobile.png",
                      alt: "cover"
                    }

                  },
                  {
                    text: t('main.base_modules.module_6'),
                    image: {
                      desktop: "/cases/vitame/img-6.png",
                      tablet: "/cases/vitame/img-6-tablet.png",
                      mobile: "/cases/vitame/img-6-mobile.png",
                      alt: "cover"
                    }

                  },
                ]
              }
              title={t('main.base_modules.title')}
              withImages
            />
            <ListBlock
              items={
                [
                  {
                    text: t('main.custom_elements.item_1'),
                    image: {
                      desktop: "/cases/vitame/img-7.png",
                      tablet: "/cases/vitame/img-7-tablet.png",
                      mobile: "/cases/vitame/img-7-mobile.png",
                      alt: "cover"
                    }
                  },
                  {
                    text: t('main.custom_elements.item_2'),
                    image: {
                      desktop: "/cases/vitame/img-8.png",
                      tablet: "/cases/vitame/img-8-tablet.png",
                      mobile: "/cases/vitame/img-8-mobile.png",
                      alt: "cover"
                    }
                  },

                ]
              }
              title={t('main.custom_elements.title')}
              withImages
            />
            <TextBlock title={t('main.branding.title')}>
              {t('main.branding.description')}
            </TextBlock>
            <ListBlock
              title={t('main.results.title')}
              items={[
                {text: t('main.results.item_1')},
                {text: t('main.results.item_2')},
                {text: t('main.results.item_3')},
              ]}
            />

          </div>
        </div>
      </section>
    </>
  );
}
