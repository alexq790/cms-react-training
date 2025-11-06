'use client';
import React from 'react';
import styles from './Button.module.css';

type ButtonProps = React.ButtonHTMLAttributes<HTMLButtonElement> & {
  variant?: 'solid' | 'ghost';
};

const Button: React.FC<ButtonProps> = ({ variant = 'solid', className, ...props }) => {
  const cls = [styles.button, variant === 'ghost' ? styles.ghost : '', className || '']
    .filter(Boolean)
    .join(' ');
  return <button className={cls} {...props} />;
};

export default Button;