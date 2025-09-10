import {StaticImageData} from "next/image";
import {ComponentType, SVGProps} from "react";

export interface ImageItem {
  // src: string | StaticImageData ;
  src: ComponentType<SVGProps<SVGSVGElement>>;
  alt: string;

}

export interface ITickerSliderProps {
  images: ImageItem[];
  ticker?: 'ticker1' | 'ticker2';
  className?: string;
  sliderInnerClass?: string,
  slideClass?: string,
  slideImgClass?: string
}