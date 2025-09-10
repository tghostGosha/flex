import {ReactNode} from "react";

export interface IShortDescriptionCardProps {
  title?: string;
  text?: string;
  list?: string[];
  children?: ReactNode;
}