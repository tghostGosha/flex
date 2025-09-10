'use client';

import clsx from 'clsx';
import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { useEffect, useRef, useState } from 'react';
import styles from './LanguageSelect.module.scss';

interface LanguageSelectProps {
	className?: string;
}

const languages = [
	{ code: 'ru', label: 'Ru' },
	{ code: 'en', label: 'En' },
];

const defaultLocale = 'ru';

const LanguageSelect: React.FC<LanguageSelectProps> = ({ className = '' }) => {
	const router = useRouter();
	const pathname = usePathname();
	const currentLocale = useLocale();
	const [isOpen, setIsOpen] = useState(false);
	const selectRef = useRef<HTMLDivElement>(null);

	const handleToggle = () => setIsOpen(prev => !prev);

	const handleSelect = (newLocale: string) => {
		if (newLocale === currentLocale) {
			console.log(`Язык не изменился: текущий язык - ${currentLocale}`);
			return;
		}

		console.log(`Переключение языка с ${currentLocale} на ${newLocale}`);

		// Разбираем текущий путь
		const pathSegments = pathname.split('/').filter(Boolean); // ['vegos', ...]
		const firstSegment = pathSegments[0];

		let newPath = '';

		if (newLocale === defaultLocale) {
			// дефолтный язык без префикса
			newPath = firstSegment === currentLocale ? '/' + pathSegments.slice(1).join('/') : pathname;
		} else {
			// для новых локалей добавляем префикс
			if (firstSegment === currentLocale) {
				newPath = `/${newLocale}/${pathSegments.slice(1).join('/')}`;
			} else {
				newPath = `/${newLocale}${pathname === '/' ? '' : pathname}`;
			}
		}

		// Убираем двойные слэши
		newPath = newPath.replace(/\/+/g, '/');
		console.log(`Текущий путь: ${pathname}, Новый путь: ${newPath}`);

		router.push(newPath);
		setIsOpen(false);
	};

	useEffect(() => {
		const handleClickOutside = (e: MouseEvent) => {
			if (selectRef.current && !selectRef.current.contains(e.target as Node)) {
				setIsOpen(false);
			}
		};
		document.addEventListener('mousedown', handleClickOutside);
		return () => document.removeEventListener('mousedown', handleClickOutside);
	}, []);

	return (
		<div className={clsx(styles.selectWrapper, className)} ref={selectRef}>
			<button className={styles.selectButton} onClick={handleToggle}>
				<span>{languages.find(lang => lang.code === currentLocale)?.label}</span>
			</button>
			<ul className={`${styles.dropdown} ${isOpen ? styles.open : ''}`}>
				{languages.map(lang => (
					<li key={lang.code}>
						<button
							className={`${styles.option} ${
								currentLocale === lang.code ? styles.selected : ''
							}`}
							onClick={() => handleSelect(lang.code)}
						>
							{lang.label}
						</button>
					</li>
				))}
			</ul>
		</div>
	);
};

export default LanguageSelect;