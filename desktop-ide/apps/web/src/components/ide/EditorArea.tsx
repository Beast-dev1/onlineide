'use client';

import { Panel } from 'ui';

export default function EditorArea() {
  return (
    <section className="flex flex-1 flex-col overflow-hidden bg-white dark:bg-gray-950">
      <div className="flex h-9 min-h-9 items-center gap-1 border-b border-gray-200 bg-gray-50/80 px-2 dark:border-gray-800 dark:bg-gray-900/80">
        <span className="rounded px-2 py-1 text-xs text-gray-600 dark:text-gray-400">
          Untitled
        </span>
      </div>
      <Panel bodyClassName="p-4" className="flex-1 border-0 bg-white dark:bg-gray-950">
        <p className="font-mono text-sm text-gray-500 dark:text-gray-400">
          Code editor — Phase 1.5 (Monaco)
        </p>
      </Panel>
    </section>
  );
}
