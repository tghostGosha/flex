'use client';

import { FC, useEffect, useRef } from 'react';
import Typed from 'typed.js';
import clsx from 'clsx';
import styles from './TypedText.module.scss';

const stringsRu = ['аренда', 'одежда', 'еда', 'цветы'];

interface TypedTextProps {
  className?: string;
  typeSpeed?: number;
  backSpeed?: number;
  loop?: boolean;
}

const TypedText: FC<TypedTextProps> = ({
                                         className,
                                         typeSpeed = 120,
                                         backSpeed = 80,
                                         loop = true,
                                       }) => {
  const contentRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!contentRef.current) {
      return;
    }

    const typed = new Typed(contentRef.current, {
      strings: stringsRu,
      typeSpeed,
      backSpeed,
      loop,
    });

    return () => {
      typed.destroy();
    };
  }, [typeSpeed, backSpeed, loop]);

  return (
    <div className={styles.text__animation}>
      <div
        id="typed-content"
        ref={contentRef}
        className={clsx(styles.typedText, className)}
        data-testid="typed-text"
      >
        {stringsRu[0]}
      </div>
    </div>

  );
};

export default TypedText;