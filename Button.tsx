import React from 'react';
import { cn } from '../lib/utils';
import { motion } from 'framer-motion';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'secondary' | 'danger' | 'gold';
  isLoading?: boolean;
}

export const Button = ({ className, variant = 'primary', isLoading, children, ...props }: ButtonProps) => {
  const variants = {
    primary: "bg-gray-800 text-white shadow-[0_4px_0_rgb(31,41,55)] hover:shadow-[0_2px_0_rgb(31,41,55)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px]",
    secondary: "bg-white text-gray-800 border border-gray-200 shadow-[0_4px_0_rgb(229,231,235)] hover:shadow-[0_2px_0_rgb(229,231,235)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px]",
    danger: "bg-red-500 text-white shadow-[0_4px_0_rgb(185,28,28)] hover:shadow-[0_2px_0_rgb(185,28,28)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px]",
    gold: "bg-yellow-500 text-white shadow-[0_4px_0_rgb(180,83,9)] hover:shadow-[0_2px_0_rgb(180,83,9)] hover:translate-y-[2px] active:shadow-none active:translate-y-[4px]",
  };

  return (
    <motion.button
      whileTap={{ scale: 0.98 }}
      className={cn(
        "px-6 py-3 rounded-xl font-bold transition-all duration-100 flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none",
        variants[variant],
        className
      )}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {isLoading ? (
        <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      ) : children}
    </motion.button>
  );
};
