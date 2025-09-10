'use client'
import { FC } from 'react';
import {
  IPictureBlockProps
} from "./PictureBlock.types";
import styles from './PictureBlock.module.scss'


const PictureBlock: FC<IPictureBlockProps> = ({ desktop, tablet, mobile, alt }) => (
  <picture>
    <source media="(max-width: 960px)" srcSet={tablet} />
    <source media="(max-width: 767px)" srcSet={mobile} />
    <source srcSet={desktop} />
    <img src={desktop} alt={alt} />
  </picture>
);

export default PictureBlock;
