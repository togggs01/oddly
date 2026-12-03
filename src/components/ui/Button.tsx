'use client';

import { motion } from 'framer-motion';
import { ReactNode } from 'react';

interface ButtonProps {
  children: ReactNode;
  onClick?: () => void;
  variant?: 'primary' | 'secondary' | 'accent' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
  disabled?: boolean;
  type?: 'button' | 'submit' | 'reset';
  fullWidth?: boolean;
}

const variants = {
  primary: {
    background: '#171717',
    color: '#F8F8F6',
    border: 'none',
    hover: { background: '#333' },
  },
  secondary: {
    background: 'transparent',
    color: '#171717',
    border: '1px solid #171717',
    hover: { background: '#171717', color: '#F8F8F6' },
  },
  accent: {
    background: '#D9FF43',
    color: '#171717',
    border: 'none',
    hover: { background: '#c8f020' },
  },
  ghost: {
    background: 'transparent',
    color: '#777777',
    border: '1px solid #E7E7E3',
    hover: { background: '#F0F0EE' },
  },
};

const sizes = {
  sm: 'px-4 py-2 text-xs',
  md: 'px-5 py-2.5 text-sm',
  lg: 'px-7 py-3.5 text-sm',
};

export default function Button({
  children,
  onClick,
  variant = 'primary',
  size = 'md',
  className = '',
  disabled = false,
  type = 'button',
  fullWidth = false,
}: ButtonProps) {
  const v = variants[variant];

  return (
    <motion.button
      type={type}
      onClick={onClick}
      disabled={disabled}
      whileHover={disabled ? {} : { scale: 1.02 }}
      whileTap={disabled ? {} : { scale: 0.98 }}
      transition={{ duration: 0.15 }}
      className={`
        ${sizes[size]}
        ${fullWidth ? 'w-full' : ''}
        font-medium rounded-full tracking-tight
        transition-all duration-200 cursor-pointer
        disabled:opacity-40 disabled:cursor-not-allowed
        inline-flex items-center justify-center gap-2
        ${className}
      `}
      style={{
        background: v.background,
        color: v.color,
        border: v.border,
      }}
    >
      {children}
    </motion.button>
  );
}
