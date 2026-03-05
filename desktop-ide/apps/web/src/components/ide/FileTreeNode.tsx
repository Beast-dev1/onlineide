'use client';

import * as React from 'react';
import type { FileTreeNode as Node } from '@/contexts/IdeContext';
import { Button } from 'ui';

type Props = {
  node: Node;
  depth: number;
  isSelected: boolean;
  isExpanded: boolean;
  onToggle: () => void;
  onSelect: () => void;
  onRename: (newName: string) => void;
  onDelete: () => void;
};

export function FileTreeNode({
  node,
  depth,
  isSelected,
  isExpanded,
  onToggle,
  onSelect,
  onRename,
  onDelete,
}: Props) {
  const [editing, setEditing] = React.useState(false);
  const [editValue, setEditValue] = React.useState(node.name);
  const inputRef = React.useRef<HTMLInputElement>(null);

  const isFolder = node.type === 'folder';

  React.useEffect(() => {
    if (editing && inputRef.current) {
      inputRef.current.focus();
      inputRef.current.select();
    }
  }, [editing]);

  React.useEffect(() => {
    setEditValue(node.name);
  }, [node.name]);

  const handleSubmitRename = () => {
    const v = editValue.trim();
    if (v && v !== node.name) onRename(v);
    setEditing(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleSubmitRename();
    if (e.key === 'Escape') {
      setEditing(false);
      setEditValue(node.name);
    }
  };

  const indent = depth * 14;

  return (
    <div className="group/file select-none">
      <div
        className={`flex items-center gap-0.5 rounded px-1 py-0.5 text-sm hover:bg-gray-200/80 dark:hover:bg-gray-700/80 ${
          isSelected ? 'bg-blue-100 dark:bg-blue-900/40' : ''
        }`}
        style={{ paddingLeft: indent + 4 }}
      >
        <button
          type="button"
          className="flex h-5 w-4 shrink-0 items-center justify-center text-gray-500 dark:text-gray-400"
          onClick={(e) => {
            e.stopPropagation();
            if (isFolder) onToggle();
          }}
          aria-label={isExpanded ? 'Collapse' : 'Expand'}
        >
          {isFolder ? (
            <span className="text-[10px]">{isExpanded ? '▼' : '▶'}</span>
          ) : (
            <span className="w-4" />
          )}
        </button>
        {editing ? (
          <input
            ref={inputRef}
            type="text"
            value={editValue}
            onChange={(e) => setEditValue(e.target.value)}
            onBlur={handleSubmitRename}
            onKeyDown={handleKeyDown}
            className="min-w-0 flex-1 rounded border border-gray-300 bg-white px-1 py-0 text-xs dark:border-gray-600 dark:bg-gray-800 dark:text-gray-100"
            onClick={(e) => e.stopPropagation()}
          />
        ) : (
          <>
            <span
              className="flex-1 truncate cursor-pointer text-gray-700 dark:text-gray-300"
              onClick={() => onSelect()}
              onDoubleClick={() => setEditing(true)}
            >
              {isFolder ? '📁' : '📄'} {node.name}
            </span>
            {node.id !== 'root' && (
              <Button
                variant="ghost"
                size="sm"
                className="opacity-0 group-hover/file:opacity-100 h-5 min-w-5 p-0 text-xs"
                onClick={(e) => {
                  e.stopPropagation();
                  onDelete();
                }}
                aria-label="Delete"
              >
                ×
              </Button>
            )}
          </>
        )}
      </div>
    </div>
  );
}
