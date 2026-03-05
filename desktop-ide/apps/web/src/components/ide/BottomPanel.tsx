'use client';

import { useState } from 'react';
import { TabBar } from 'ui';

const BOTTOM_TABS = [
  { id: 'terminal', label: 'Terminal' },
  { id: 'output', label: 'Output' },
  { id: 'debug', label: 'Debug Console' },
];

export default function BottomPanel() {
  const [activeTab, setActiveTab] = useState('terminal');

  return (
    <section className="flex min-h-0 flex-1 flex-col border-t border-gray-200 bg-gray-50/90 dark:border-gray-800 dark:bg-gray-900/90">
      <TabBar
        tabs={BOTTOM_TABS}
        activeId={activeTab}
        onSelect={setActiveTab}
      />
      <div className="flex-1 overflow-auto p-2 font-mono text-xs text-gray-500 dark:text-gray-400">
        Terminal / Output — Phase 1.6
      </div>
    </section>
  );
}
