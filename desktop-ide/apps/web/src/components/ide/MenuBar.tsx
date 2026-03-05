'use client';

import { MenuButton } from 'ui';

export default function MenuBar() {
  return (
    <header className="flex h-9 min-h-9 items-center gap-6 border-b border-gray-200 bg-gray-50/95 px-3 text-sm dark:border-gray-800 dark:bg-gray-900/95">
      <span className="font-semibold text-gray-700 dark:text-gray-300">
        Desktop IDE
      </span>
      <nav className="flex gap-4">
        <MenuButton>File</MenuButton>
        <MenuButton>Edit</MenuButton>
        <MenuButton>View</MenuButton>
        <MenuButton>Run</MenuButton>
        <MenuButton>Help</MenuButton>
      </nav>
    </header>
  );
}
