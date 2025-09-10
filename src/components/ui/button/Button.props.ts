// Определяем тип для варианта кнопки
import React, {ReactNode, SVGProps} from "react";

type ButtonVariant = 'primary' | 'secondary' | 'danger' | 'outline'; // Можно расширить при необходимости

// Определяем тип для иконки (SVG-компонент)
type IconComponent = React.ComponentType<SVGProps<SVGSVGElement>>;

// Пропсы компонента Button
export interface IButtonProps {
  as?: 'button' | 'link';
  href?: string;
  variant?: ButtonVariant;
  className?: string;
  children?: ReactNode;
  icon?: IconComponent;
  onClick?: (e: any) => void;
  [key: string]: any;
}