import * as React from 'react';

/** Placeholder icon component – use Iconify or SVGs in later phases. */
export interface IconProps {
  name: string;
  className?: string;
  size?: number;
}

export function Icon({ name, className = '', size = 16 }: IconProps) {
  return (
    <span
      className={`inline-block shrink-0 font-mono text-[10px] text-gray-400 dark:text-gray-500 ${className}`}
      style={{ width: size, height: size, lineHeight: `${size}px` }}
      title={name}
      aria-hidden
    >
      {name.slice(0, 1)}
    </span>
  );
}
