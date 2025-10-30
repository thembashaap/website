import React from 'react';

interface GradientSlideButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
}

export const GradientSlideButton: React.FC<GradientSlideButtonProps> = ({
  children,
  onClick,
  className = '',
}) => {
  return (
    <button
      onClick={onClick}
      className={`bg-brand-green hover:bg-brand-green-dark focus:outline-none focus:ring-4 focus:ring-green-300 font-semibold rounded-full text-white px-8 py-3 transition-all duration-300 ease-in-out transform hover:scale-105 ${className}`}
    >
      {children}
    </button>
  );
};
