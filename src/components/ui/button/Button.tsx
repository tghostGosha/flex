'use client';

import clsx from 'clsx';
import Link from 'next/link';
import {FC} from 'react';
import styles from './Button.module.scss';
import {IButtonProps} from "@/components/ui/button/Button.props";

const Button: FC<IButtonProps> = ({
                                    as = 'button',
                                    href,
                                    variant = 'primary',
                                    className = '',
                                    children,
                                    icon: Icon,
                                    onClick,
                                    ...props
                                  }) => {
  const buttonClasses = clsx(styles.button, styles[variant], className);

  if (as === 'link' && href) {
    return (
      <Link
        href={href}
        className={buttonClasses} {...props}>
        {children || 'Default Text'}
      </Link>
    );
  }

  return (
    <button
      className={buttonClasses}
      onClick={onClick} {...props}>
      {children}
      {Icon && <Icon
        className={styles.icon}
        width={16}
        height={16}
      />}
    </button>
  );
};

export default Button;
