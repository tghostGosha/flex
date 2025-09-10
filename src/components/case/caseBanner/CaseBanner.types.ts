export interface ICaseBannerProps {
  images: {
    desktop: string;
    tablet: string;
    mobile: string;
  };
  tags: string[];
  links: {
    type: 'appstore' | 'googleplay';
    url: string;
  }[];
}