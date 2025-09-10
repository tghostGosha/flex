'use client';

import { useEffect, useRef, ReactNode } from 'react';
import { createPortal } from 'react-dom';
import styles from './Modal.module.scss';
import CloseIcon from '@/assets/img/icons/close.svg'
interface ModalProps {
	isOpen: boolean;
	onClose: () => void;
	children: ReactNode;
}

const Modal = ({ isOpen, onClose, children }: ModalProps) => {
	const modalRef = useRef<HTMLDivElement | null>(null);

	useEffect(() => {
		const handleEscape = (e: KeyboardEvent) => {
			if (e.key === 'Escape') {
				onClose();
			}
		};

		const handleClickOutside = (e: MouseEvent) => {
			if (modalRef.current && !modalRef.current.contains(e.target as Node)) {
				onClose();
			}
		};

		if (isOpen) {
			document.addEventListener('keydown', handleEscape);
			document.addEventListener('mousedown', handleClickOutside);
			document.body.style.overflow = 'hidden !Important'; // Блокируем прокрутку
		}

		return () => {
			document.removeEventListener('keydown', handleEscape);
			document.removeEventListener('mousedown', handleClickOutside);
			document.body.style.overflow = 'auto'; // Разблокируем прокрутку
		};
	}, [isOpen, onClose]);

	if (!isOpen) return null;

	const modalRoot = document.getElementById('modal-root');
	if (!modalRoot) return null;

	return createPortal(
		<div className={styles.overlay}>
			<div className={styles.modal} ref={modalRef}>
				<button className={styles.closeButton} onClick={onClose}>
					<CloseIcon/>
				</button>
				<div className={styles.content}>{children}</div>
			</div>
		</div>,
		modalRoot
	);
};

export default Modal;
