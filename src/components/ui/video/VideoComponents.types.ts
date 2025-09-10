export interface IVideoComponentProps {
  src: string;
  poster?: string; // Проп для изображения-заглушки
  alt?: string;
  className?: string;
  autoPlay?: boolean;
  loop?: boolean;
  muted?: boolean;
  type?: string
}