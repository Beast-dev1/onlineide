'use client';

import * as React from 'react';
import dynamic from 'next/dynamic';
import { useIde } from '@/contexts/IdeContext';

const MonacoEditor = dynamic(() => import('./MonacoEditor').then((m) => m.MonacoEditor), {
  ssr: false,
  loading: () => (
    <div className="flex h-full items-center justify-center bg-gray-900 text-gray-400">
      Loading editor…
    </div>
  ),
});

export default function EditorArea() {
  const {
    openFileIds,
    activeFileId,
    fileContents,
    dirtyFileIds,
    setFileContent,
    setActiveFileId,
    closeFile,
    saveFile,
    getNodeById,
  } = useIde();

  const handleSave = React.useCallback(() => {
    if (activeFileId) saveFile(activeFileId);
  }, [activeFileId, saveFile]);

  const activeNode = activeFileId ? getNodeById(activeFileId) : null;
  const activeFileName = activeNode?.type === 'file' ? activeNode.name : '';

  return (
    <section className="flex flex-1 flex-col overflow-hidden bg-white dark:bg-gray-950">
      <div className="flex h-9 min-h-9 items-center gap-0.5 border-b border-gray-200 bg-gray-50/80 dark:border-gray-800 dark:bg-gray-900/80">
        {openFileIds.map((id) => {
          const node = getNodeById(id);
          const name = node?.type === 'file' ? node.name : id;
          const isActive = id === activeFileId;
          const isDirty = dirtyFileIds.has(id);
          return (
            <button
              key={id}
              type="button"
              onClick={() => setActiveFileId(id)}
              className={`flex items-center gap-1.5 rounded-t px-3 py-1.5 text-xs transition-colors ${
                isActive
                  ? 'bg-white text-gray-900 dark:bg-gray-950 dark:text-gray-100'
                  : 'text-gray-600 hover:bg-gray-200/80 dark:text-gray-400 dark:hover:bg-gray-800/80'
              }`}
            >
              <span className="max-w-[120px] truncate">{name}</span>
              {isDirty && <span className="text-gray-400">•</span>}
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  closeFile(id);
                }}
                className="rounded p-0.5 hover:bg-gray-300 dark:hover:bg-gray-700"
                aria-label={`Close ${name}`}
              >
                <span className="text-gray-500 dark:text-gray-400">×</span>
              </button>
            </button>
          );
        })}
        {openFileIds.length === 0 && (
          <span className="px-2 py-1 text-xs text-gray-500 dark:text-gray-400">
            No file open
          </span>
        )}
      </div>
      <div className="flex-1 min-h-0 overflow-hidden">
        {activeFileId ? (
          <MonacoEditor
            value={fileContents[activeFileId] ?? ''}
            fileName={activeFileName}
            onChange={(value) => setFileContent(activeFileId, value)}
            onSave={handleSave}
            className="h-full w-full"
          />
        ) : (
          <div className="flex h-full items-center justify-center p-8 text-center">
            <p className="font-mono text-sm text-gray-500 dark:text-gray-400">
              Select a file from the explorer or add a new one to edit.
            </p>
          </div>
        )}
      </div>
    </section>
  );
}
