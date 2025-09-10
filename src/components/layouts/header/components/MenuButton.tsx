'use client';

import clsx from 'clsx';
import styles from './MenuButton.module.scss';

interface MenuButtonProps {
  isMenuOpen: boolean;
  toggleMenu: () => void;
}

const MenuButton: React.FC<MenuButtonProps> = ({ isMenuOpen, toggleMenu }) => {
  return (
    <button
      className={clsx(styles.menuButton, isMenuOpen && styles.active)}
      onClick={toggleMenu}
    >
      <svg
        width="24"
        height="24"
        viewBox="0 0 24 24"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <rect
          className={styles.topBar}
          x="4"
          y="6"
          width="16"
          height="2"
          fill="currentColor"
        />
        <rect
          className={styles.bottomBar}
          x="4"
          y="16"
          width="16"
          height="2"
          fill="currentColor"
        />
      </svg>
    </button>
  );
};

export default MenuButton;