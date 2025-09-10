'use client'
import {FC} from 'react';
import clsx from 'clsx';
import styles from './ShortDescription.module.scss';
import {
  IShortDescriptionCardProps
} from "./ShortDescription.types";


const ShortDescription: FC<IShortDescriptionCardProps> = ({
    title,
    text,
    list,
    children
  }) => {
  return (
    <div className={ styles.card}>
      {title && <h3>{title}</h3>}
      {text && <p>{text}</p>}
      {list && (
        <ul>
          {list.map((item, idx) => (
            <li key={idx}>{item}</li>
          ))}
        </ul>
      )}
      {children}
    </div>
  );
};

export default ShortDescription;
