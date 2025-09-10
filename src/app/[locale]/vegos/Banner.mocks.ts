import {ICaseBannerProps} from "@/components/case/caseBanner/CaseBanner.types";

export const BannerImg = {
  desktop: "/cases/vegos/cover.png",
  tablet: "/cases/vegos/cover-tablet.png",
  mobile: "/cases/vegos/cover-mobile.png",

}
export const BannerTags = [
  "Flutter", "UI/UX", "iOS", "Android"
]
export const BannerLinks:ICaseBannerProps["links"] = [
  {
    type: "appstore",
    url: "https://apps.apple.com/us/app/vegos-m/id6739206836",
  },
  {
    type: "googleplay",
    url: "https://play.google.com/store/apps/details?id=com.vegosm.ru",
  },
]