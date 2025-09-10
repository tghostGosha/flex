import React from "react";

export interface IInputProps {
  name: string;
  type: 'text' | 'email' | 'tel' | 'textarea';
  label?: string;
  required?: boolean;
  className?: string;
  style?: React.CSSProperties;
  placeholder?: string;
}