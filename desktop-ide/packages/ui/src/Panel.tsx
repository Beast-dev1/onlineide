import * as React from 'react';

export interface PanelProps {
  title?: string;
  children: React.ReactNode;
  className?: string;
  headerClassName?: string;
  bodyClassName?: string;
}

export function Panel({
  title,
  children,
  className = '',
  headerClassName = '',
  bodyClassName = '',
}: PanelProps) {
  return (
    <section
      className={`flex flex-col overflow-hidden border-gray-200 bg-gray-50/80 dark:border-gray-800 dark:bg-gray-900/80 ${className}`}
    >
      {title != null && (
        <div
          className={`flex min-h-9 items-center border-b border-gray-200 px-3 text-xs font-medium uppercase tracking-wider text-gray-500 dark:border-gray-800 dark:text-gray-400 ${headerClassName}`}
        >
          {title}
        </div>
      )}
      <div className={`flex-1 min-h-0 overflow-auto ${bodyClassName}`}>
        {children}
      </div>
    </section>
  );
}
