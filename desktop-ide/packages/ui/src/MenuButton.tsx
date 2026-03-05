import * as React from 'react';

export interface MenuButtonProps
  extends Omit<React.ButtonHTMLAttributes<HTMLButtonElement>, 'className'> {
  children: React.ReactNode;
}

export function MenuButton({ children, ...props }: MenuButtonProps) {
  return (
    <button
      type="button"
      className="text-gray-600 hover:text-gray-900 dark:text-gray-400 dark:hover:text-gray-100 transition-colors"
      {...props}
    >
      {children}
    </button>
  );
}
