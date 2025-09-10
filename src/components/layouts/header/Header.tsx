'use client';
import LogoIcon from '@/assets/img/icons/header__logo.svg';
import TelegramIcon from '@/assets/img/icons/telegram-icon.svg';
import WatsapIcon from '@/assets/img/icons/whatsapp-icon.svg';

import clsx from 'clsx';
import { useLocale, useTranslations } from 'next-intl';
import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import MenuButton from './components/MenuButton';
import styles from './Header.module.scss';
import Button from "../../ui/button/Button";
import ModalForm from "@/components/ui/modalForm/ModalForm";
import LanguageSelect from "@/components/ui/languageSelect/LanguageSelect";

export default function Header() {
	const t = useTranslations('Header');
	const router = useRouter();
	const pathname = usePathname();
	const currentLocale = useLocale();
	const [isMenuOpen, setIsMenuOpen] = useState(false);
	const [isOpen, setIsOpen] = useState(false);


	const handleOpenModal = () => {
		setIsOpen(true);
	};
	// const getLocalizedLink = (locale, path) => {
	// 	if (locale === 'ru') {
	// 		return path === '/' ? '/' : `/${path}`;
	// 	}
	// 	return path === '/' ? `/${locale}` : `/${locale}/${path}`;
	// };
	const toggleMenu = () => {
		setIsMenuOpen(prev => !prev);
	};
	return (
		<header className={styles.header}>
			<div className='container'>
				<div className={styles.header__inner}>
					<Link className={styles.header__logo} href='/'>
						<LogoIcon />
					</Link>
					<MenuButton isMenuOpen={isMenuOpen} toggleMenu={toggleMenu} />
					<div
						className={clsx(
							styles.header__menuWrap,
							isMenuOpen && styles.active
						)}
					>
						<nav className={styles.header__menu}>
							<ul>
								<li className='header-menu__item'>
									<Link
										className='header-menu__link'
										href='#advantage'
										data-localize-href
									>
										{t('menu_advantages')}
									</Link>
								</li>
								<li className='header-menu__item'>
									<Link
										className='header-menu__link'
										href='#functions'
										data-localize-href
									>
										{t('menu_functions')}
									</Link>
								</li>
								<li className='header-menu__item'>
									<Link
										className='header-menu__link'
										href='#cases'
										data-localize-href
									>
										{t('menu_cases')}
									</Link>
								</li>
								<li className='header-menu__item'>
									<Link
										className='header-menu__link'
										href='#partners'
										data-localize-href
									>
										{t('menu_partners')}
									</Link>
								</li>
								<li className='header-menu__item'>
									<Link
										className='header-menu__link'
										href='#license'
										data-localize-href
									>
										{t('menu_license')}
									</Link>
								</li>
								<li className='header-menu__item'>
									<Link
										className='header-menu__link'
										href='#development'
										data-localize-href
									>
										{t('menu_development')}
									</Link>
								</li>
								{/*<li className='header-menu__item'>*/}
								{/*	<Link*/}
								{/*		className='header-menu__link'*/}
								{/*		href='#aboutUs'*/}
								{/*		data-localize-href*/}
								{/*	>*/}
								{/*		{t('menu_about')}*/}
								{/*	</Link>*/}
								{/*</li>*/}
							</ul>
						</nav>
						<Button className={styles.header__menuWrapButton} onClick={handleOpenModal}>
							{t('button')}
						</Button>
						<div className={styles.header__menuMobileFooter}>
							<div className={styles.header__menuMobileSocials}>
								<Link
									target='_blank'
									href='#'
									className='header__menu-mobile-social'
								>
									<WatsapIcon />
								</Link>
								<Link
									target='_blank'
									href='#'
									className='header__menu-mobile-social'
								>
									<TelegramIcon />
								</Link>
							</div>
							<Link href='tel:+7(495)131-54-96'>+7 (495) 131-54-96</Link>
							<Link href='mailto:hello@friflex.com'>hello@friflex.com </Link>
						</div>
					</div>
					<LanguageSelect className={styles.header__lang} />
					<Button className={styles.header__button} onClick={handleOpenModal}>{t('button')}</Button>
					{/* <div className='language-switcher'>
						<button className='lang-ru' onclick="changeLanguage('ru')">
							Ru
						</button>
						<span>/</span>
						<button className='lang-en' onclick="changeLanguage('en')">
							En
						</button>
					</div> */}
				</div>
			</div>
			<ModalForm isOpen={isOpen} onClose={() => setIsOpen(false)} />

		</header>
	);
}
