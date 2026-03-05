'use client';

import * as React from 'react';

export type FileTreeNodeType = 'file' | 'folder';

export interface FileTreeNode {
  id: string;
  name: string;
  type: FileTreeNodeType;
  children?: FileTreeNode[];
}

function makeId() {
  return `node-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

const defaultTree: FileTreeNode = {
  id: 'root',
  name: 'project',
  type: 'folder',
  children: [
    { id: 'f1', name: 'src', type: 'folder', children: [
      { id: 'f2', name: 'index.js', type: 'file' },
      { id: 'f3', name: 'App.tsx', type: 'file' },
    ]},
    { id: 'f4', name: 'package.json', type: 'file' },
    { id: 'f5', name: 'README.md', type: 'file' },
  ],
};

export interface IdeContextValue {
  fileTree: FileTreeNode;
  selectedFileId: string | null;
  expandedFolderIds: Set<string>;
  openFileIds: string[];
  activeFileId: string | null;
  fileContents: Record<string, string>;
  dirtyFileIds: Set<string>;
  setFileTree: React.Dispatch<React.SetStateAction<FileTreeNode>>;
  setSelectedFileId: (id: string | null) => void;
  setExpandedFolderIds: React.Dispatch<React.SetStateAction<Set<string>>>;
  setFileContent: (id: string, content: string) => void;
  openFile: (id: string) => void;
  closeFile: (id: string) => void;
  setActiveFileId: (id: string | null) => void;
  saveFile: (id: string) => Promise<void>;
  addNode: (parentId: string, name: string, type: FileTreeNodeType) => FileTreeNode | null;
  renameNode: (id: string, newName: string) => void;
  deleteNode: (id: string) => void;
  getNodeById: (id: string, root?: FileTreeNode) => FileTreeNode | null;
}

const IdeContext = React.createContext<IdeContextValue | null>(null);

function findNode(root: FileTreeNode, id: string): FileTreeNode | null {
  if (root.id === id) return root;
  if (root.children) {
    for (const child of root.children) {
      const found = findNode(child, id);
      if (found) return found;
    }
  }
  return null;
}

function findParent(root: FileTreeNode, id: string): FileTreeNode | null {
  if (!root.children) return null;
  for (const child of root.children) {
    if (child.id === id) return root;
    const found = findParent(child, id);
    if (found) return found;
  }
  return null;
}

function cloneTree(node: FileTreeNode): FileTreeNode {
  return {
    ...node,
    children: node.children?.map(cloneTree),
  };
}

function addNodeInTree(root: FileTreeNode, parentId: string, newNode: FileTreeNode): boolean {
  if (root.id === parentId) {
    root.children = root.children ?? [];
    root.children.push(newNode);
    return true;
  }
  if (root.children) {
    for (const child of root.children) {
      if (addNodeInTree(child, parentId, newNode)) return true;
    }
  }
  return false;
}

function renameNodeInTree(root: FileTreeNode, id: string, newName: string): boolean {
  if (root.id === id) {
    root.name = newName;
    return true;
  }
  if (root.children) {
    for (const child of root.children) {
      if (renameNodeInTree(child, id, newName)) return true;
    }
  }
  return false;
}

function deleteNodeInTree(root: FileTreeNode, id: string): boolean {
  if (!root.children) return false;
  const idx = root.children.findIndex((c) => c.id === id);
  if (idx >= 0) {
    root.children.splice(idx, 1);
    return true;
  }
  for (const child of root.children) {
    if (deleteNodeInTree(child, id)) return true;
  }
  return false;
}

export function IdeProvider({ children }: { children: React.ReactNode }) {
  const [fileTree, setFileTreeState] = React.useState<FileTreeNode>(() =>
    JSON.parse(JSON.stringify(defaultTree))
  );
  const [selectedFileId, setSelectedFileId] = React.useState<string | null>(null);
  const [expandedFolderIds, setExpandedFolderIds] = React.useState<Set<string>>(() => new Set(['root', 'f1']));
  const [openFileIds, setOpenFileIds] = React.useState<string[]>([]);
  const [activeFileId, setActiveFileId] = React.useState<string | null>(null);
  const [fileContents, setFileContentsState] = React.useState<Record<string, string>>({});
  const [dirtyFileIds, setDirtyFileIds] = React.useState<Set<string>>(new Set());

  const setFileTree = React.useCallback((updater: React.SetStateAction<FileTreeNode>) => {
    setFileTreeState((prev) => {
      const next = typeof updater === 'function' ? updater(prev) : updater;
      return JSON.parse(JSON.stringify(next));
    });
  }, []);

  const getNodeById = React.useCallback(
    (id: string, root?: FileTreeNode) => findNode(root ?? fileTree, id),
    [fileTree]
  );

  const setFileContent = React.useCallback((id: string, content: string) => {
    setFileContentsState((prev) => ({ ...prev, [id]: content }));
    setDirtyFileIds((prev) => new Set(prev).add(id));
  }, []);

  const openFile = React.useCallback(
    (id: string) => {
      const node = findNode(fileTree, id);
      if (!node || node.type !== 'file') return;
      setSelectedFileId(id);
      setOpenFileIds((prev) => (prev.includes(id) ? prev : [...prev, id]));
      setActiveFileId(id);
      setFileContentsState((prev) => {
        if (id in prev) return prev;
        return { ...prev, [id]: '' };
      });
    },
    [fileTree]
  );

  const closeFile = React.useCallback((id: string) => {
    setOpenFileIds((prev) => prev.filter((f) => f !== id));
    setActiveFileId((prev) => (prev === id ? null : prev));
    setSelectedFileId((prev) => (prev === id ? null : prev));
    setFileContentsState((prev) => {
      const next = { ...prev };
      delete next[id];
      return next;
    });
    setDirtyFileIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, []);

  const saveFile = React.useCallback(async (id: string) => {
    const content = fileContents[id] ?? '';
    const node = findNode(fileTree, id);
    const path = node ? node.name : id;
    const res = await fetch('/api/files/save', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ fileId: id, path, content }),
    });
    if (!res.ok) throw new Error('Save failed');
    setDirtyFileIds((prev) => {
      const next = new Set(prev);
      next.delete(id);
      return next;
    });
  }, [fileTree, fileContents]);

  const addNode = React.useCallback(
    (parentId: string, name: string, type: FileTreeNodeType): FileTreeNode | null => {
      const parent = findNode(fileTree, parentId);
      if (!parent || parent.type !== 'folder') return null;
      const newNode: FileTreeNode = { id: makeId(), name, type, children: type === 'folder' ? [] : undefined };
      setFileTree((prev) => {
        const copy = cloneTree(prev);
        addNodeInTree(copy, parentId, newNode);
        return copy;
      });
      return newNode;
    },
    [fileTree, setFileTree]
  );

  const renameNode = React.useCallback(
    (id: string, newName: string) => {
      if (!newName.trim() || id === 'root') return;
      setFileTree((prev) => {
        const copy = cloneTree(prev);
        renameNodeInTree(copy, id, newName.trim());
        return copy;
      });
    },
    [setFileTree]
  );

  const deleteNode = React.useCallback(
    (id: string) => {
      if (id === 'root') return;
      setSelectedFileId((prev) => (prev === id ? null : prev));
      setOpenFileIds((prev) => prev.filter((f) => f !== id));
      setActiveFileId((prev) => (prev === id ? null : prev));
      setFileContentsState((prev) => {
        const next = { ...prev };
        delete next[id];
        return next;
      });
      setDirtyFileIds((prev) => {
        const next = new Set(prev);
        next.delete(id);
        return next;
      });
      setFileTree((prev) => {
        const copy = cloneTree(prev);
        deleteNodeInTree(copy, id);
        return copy;
      });
    },
    [setFileTree]
  );

  const value: IdeContextValue = React.useMemo(
    () => ({
      fileTree,
      selectedFileId,
      expandedFolderIds,
      openFileIds,
      activeFileId,
      fileContents,
      dirtyFileIds,
      setFileTree,
      setSelectedFileId,
      setExpandedFolderIds,
      setFileContent,
      openFile,
      closeFile,
      setActiveFileId,
      saveFile,
      addNode,
      renameNode,
      deleteNode,
      getNodeById,
    }),
    [
      fileTree,
      selectedFileId,
      expandedFolderIds,
      openFileIds,
      activeFileId,
      fileContents,
      dirtyFileIds,
      setFileTree,
      setFileContent,
      openFile,
      closeFile,
      saveFile,
      addNode,
      renameNode,
      deleteNode,
      getNodeById,
    ]
  );

  return <IdeContext.Provider value={value}>{children}</IdeContext.Provider>;
}

export function useIde() {
  const ctx = React.useContext(IdeContext);
  if (!ctx) throw new Error('useIde must be used within IdeProvider');
  return ctx;
}
