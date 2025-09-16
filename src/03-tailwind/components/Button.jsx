import React from 'react';

export const Button = ({ children, onClick, variant = 'solid', disabled = false, ariaLabel }) => {
  const baseStyles = 'px-4 py-2 rounded-lg font-semibold text-base border-2 w-full transition-all duration-200 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-primary';
  const variantStyles = {
    solid: 'bg-primary dark:bg-primary-dark text-white border-primary dark:border-primary-dark hover:opacity-80',
    outline: 'bg-transparent border-primary dark:border-primary-dark text-primary dark:text-primary-dark hover:bg-primary hover:dark:bg-primary-dark hover:text-white',
    ghost: 'bg-transparent border-transparent text-primary dark:text-primary-dark hover:bg-primary/10',
  };
  const disabledStyles = 'disabled:opacity-50 disabled:cursor-not-allowed';

  return (
    <button className={`${baseStyles} ${variantStyles[variant]} ${disabledStyles}`} onClick={onClick} disabled={disabled} aria-label={ariaLabel}>
      {children}
    </button>
  );
};