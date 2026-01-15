import React from 'react';
import { ButtonVariant } from '../types';

interface ButtonProps extends React.ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: ButtonVariant;
  children: React.ReactNode;
  fullWidth?: boolean;
}

const Button: React.FC<ButtonProps> = ({ 
  variant = ButtonVariant.PRIMARY, 
  children, 
  fullWidth = false,
  className = '',
  ...props 
}) => {
  const baseStyles = "px-6 py-3 rounded-lg font-semibold transition-all duration-200 ease-in-out flex items-center justify-center gap-2 text-base active:scale-95";
  
  const variants = {
    // Solid Sky Blue
    [ButtonVariant.PRIMARY]: "bg-brand-blue text-white hover:bg-sky-700 shadow-md hover:shadow-lg border border-transparent",
    // Outline Sky Blue
    [ButtonVariant.SECONDARY]: "bg-white border-2 border-brand-blue text-brand-blue hover:bg-brand-sky",
    // Ghost Gray
    [ButtonVariant.GHOST]: "bg-transparent text-brand-gray hover:text-brand-blue"
  };

  const widthClass = fullWidth ? "w-full" : "w-auto";

  return (
    <button 
      className={`${baseStyles} ${variants[variant]} ${widthClass} ${className}`}
      {...props}
    >
      {children}
    </button>
  );
};

export default Button;