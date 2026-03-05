'use client';

import * as React from 'react';
import { useIde } from '@/contexts/IdeContext';
import type { FileTreeNode as Node } from '@/contexts/IdeContext';
import { FileTreeNode } from './FileTreeNode';
import { Button } from 'ui';

function TreeRecurse({
  node,
  depth,
  selectedFileId,
  expandedFolderIds,
  onToggle,
  onSelect,
  onRename,
  onDelete,
}: {
  node: Node;
  depth: number;
  selectedFileId: string | null;
  expandedFolderIds: Set<string>;
  onToggle: (id: string) => void;
  onSelect: (id: string) => void;
  onRename: (id: string, name: string) => void;
  onDelete: (id: string) => void;
}) {
  const isFolder = node.type === 'folder';
  const isExpanded = isFolder && expandedFolderIds.has(node.id);
  const isSelected = selectedFileId === node.id;

  return (
    <>
      <FileTreeNode
        node={node}
        depth={depth}
        isSelected={isSelected}
        isExpanded={isExpanded}
        onToggle={() => onToggle(node.id)}
        onSelect={() => (node.type === 'file' ? onSelect(node.id) : onToggle(node.id))}
        onRename={(newName) => onRename(node.id, newName)}
        onDelete={() => onDelete(node.id)}
      />
      {isFolder && isExpanded && node.children?.map((child) => (
        <TreeRecurse
          key={child.id}
          node={child}
          depth={depth + 1}
          selectedFileId={selectedFileId}
          expandedFolderIds={expandedFolderIds}
          onToggle={onToggle}
          onSelect={onSelect}
          onRename={onRename}
          onDelete={onDelete}
        />
      ))}
    </>
  );
}

export function FileTree() {
  const {
    fileTree,
    selectedFileId,
    setSelectedFileId,
    expandedFolderIds,
    setExpandedFolderIds,
    addNode,
    renameNode,
    deleteNode,
    openFile,
  } = useIde();

  const onToggle = React.useCallback((id: string) => {
    setExpandedFolderIds((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  }, [setExpandedFolderIds]);

  const onRename = React.useCallback((id: string, newName: string) => {
    renameNode(id, newName);
  }, [renameNode]);

  const root = fileTree;
  const children = root.children ?? [];

  const parentIdForNew = React.useMemo(() => {
    if (!selectedFileId) return root.id;
    const parent = getParentId(root, selectedFileId);
    return parent ?? root.id;
  }, [root, selectedFileId]);

  return (
    <div className="flex flex-col gap-1">
      <div className="flex items-center gap-1 border-b border-gray-200 pb-1 dark:border-gray-700">
        <Button
          variant="ghost"
          size="sm"
          onClick={() => addNode(parentIdForNew, 'new-file.txt', 'file')}
        >
          New File
        </Button>
        <Button
          variant="ghost"
          size="sm"
          onClick={() => {
            const added = addNode(parentIdForNew, 'new-folder', 'folder');
            if (added) setExpandedFolderIds((p) => new Set(p).add(added.id));
          }}
        >
          New Folder
        </Button>
      </div>
      <div className="min-h-0 flex-1 overflow-auto py-1">
        {children.map((node) => (
          <TreeRecurse
            key={node.id}
            node={node}
            depth={0}
            selectedFileId={selectedFileId}
            expandedFolderIds={expandedFolderIds}
            onToggle={onToggle}
            onSelect={(id) => {
              setSelectedFileId(id);
              openFile(id);
            }}
            onRename={onRename}
            onDelete={deleteNode}
          />
        ))}
      </div>
    </div>
  );
}

function getParentId(node: Node, childId: string): string | null {
  if (!node.children) return null;
  if (node.children.some((c) => c.id === childId)) return node.id;
  for (const c of node.children) {
    const found = getParentId(c, childId);
    if (found) return found;
  }
  return null;
}
