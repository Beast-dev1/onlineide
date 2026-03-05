'use client';

import * as React from 'react';
import { Button } from './Button';

export interface TabItem {
  id: string;
  label: string;
}

export interface TabBarProps {
  tabs: TabItem[];
  activeId: string;
  onSelect: (id: string) => void;
  className?: string;
}

export function TabBar({ tabs, activeId, onSelect, className = '' }: TabBarProps) {
  return (
    <div
      className={`flex h-8 items-center gap-1 border-b border-gray-200 px-2 dark:border-gray-800 ${className}`}
    >
      {tabs.map((tab) => (
        <Button
          key={tab.id}
          variant="ghost"
          size="sm"
          active={activeId === tab.id}
          onClick={() => onSelect(tab.id)}
        >
          {tab.label}
        </Button>
      ))}
    </div>
  );
}
