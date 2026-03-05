'use client';

import { Panel } from 'ui';

export default function Sidebar() {
  return (
    <aside className="flex w-56 flex-shrink-0 flex-col border-r border-gray-200 dark:border-gray-800">
      <Panel title="Explorer" bodyClassName="p-2">
        <div className="rounded px-2 py-1.5 text-sm text-gray-500 dark:text-gray-400">
          Files
        </div>
        <p className="mt-2 px-2 text-xs text-gray-400 dark:text-gray-500">
          File tree — Phase 1.4
        </p>
      </Panel>
    </aside>
  );
}
