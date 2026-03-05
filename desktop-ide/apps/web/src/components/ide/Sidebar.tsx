'use client';

import { Panel } from 'ui';
import { FileTree } from './FileTree';

export default function Sidebar() {
  return (
    <aside className="flex w-56 flex-shrink-0 flex-col border-r border-gray-200 dark:border-gray-800">
      <Panel title="Explorer" bodyClassName="p-2 flex flex-col min-h-0">
        <FileTree />
      </Panel>
    </aside>
  );
}
