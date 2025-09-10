import {ReactNode} from "react";


interface ListItem {
  text: string;
  image?: {
    desktop: string;
    tablet: string;
    mobile: string;
    alt: string;
  };
}

export interface IListBlockProps {
  title?: string;
  withImages?: boolean;
  items: ListItem[];
}
