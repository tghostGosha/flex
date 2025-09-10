'use client'
import { FC} from 'react';
import clsx from 'clsx';
import {IListBlockProps} from "./ListBlock.types";
import styles from './ListBlock.module.scss'
import PictureBlock from "@/components/case/pictureBlock/PictureBlock";


const ListBlock: FC<IListBlockProps> = ({ title, withImages, items }) => {
  return (
    <div className={styles.list__block}>
      {title && <h4>{title}</h4>}
      <ul className={clsx(styles.marker__list, { 'with-img': withImages })}>
        {items.map((item, idx) => (
          <li key={idx}>
            <p>{item.text}</p>
            {item.image && (
              <PictureBlock
                desktop={item.image.desktop}
                tablet={item.image.tablet}
                mobile={item.image.mobile}
                alt={item.image.alt}
              />
            )}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default ListBlock;
