'use client'
import { FC } from 'react';
import {ITextBlockProps} from "./TextBlock.types";
import styles from './TextBlock.module.scss'


const TextBlock: FC<ITextBlockProps> = ({ title, children }) => {
  return (
    <div className={styles.text__block}>
      {title && <h3>{title}</h3>}
      <p>{children}</p>
    </div>
  );
};

export default TextBlock;
