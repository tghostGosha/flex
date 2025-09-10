import {ICaseBannerProps} from "@/components/case/caseBanner/CaseBanner.types";

export const BannerImg = {
  desktop: "/cases/vitame/cover.png",
  tablet: "/cases/vitame/cover-tablet.png",
  mobile: "/cases/vitame/cover-mobile.png",

}
export const BannerTags = [
  "Flutter", "UI/UX", "iOS", "Android"
]
export const BannerLinks:ICaseBannerProps["links"] = [
  {
    type: "appstore",
    url: "https://apps.apple.com/ru/app/vitame-%D0%B2%D0%B8%D1%82%D0%B0%D0%BC%D0%B8%D0%BD%D1%8B-%D0%B4%D0%BB%D1%8F-%D0%BC%D0%B5%D0%BD%D1%8F/id6479694522",
  },
  {
    type: "googleplay",
    url: "https://play.google.com/store/apps/details?id=pro.vitame.app",
  },
]