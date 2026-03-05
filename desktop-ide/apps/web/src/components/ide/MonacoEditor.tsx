'use client';

import * as React from 'react';
import Editor from '@monaco-editor/react';
import type { editor } from 'monaco-editor';
import { getLanguage } from '@/lib/getLanguage';

export interface MonacoEditorProps {
  value: string;
  /** Used only for language detection; pass file name (e.g. "App.tsx"). */
  fileName: string;
  onChange: (value: string) => void;
  onSave?: () => void;
  className?: string;
}

export function MonacoEditor({
  value,
  fileName,
  onChange,
  onSave,
  className,
}: MonacoEditorProps) {
  const editorRef = React.useRef<editor.IStandaloneCodeEditor | null>(null);

  const handleEditorDidMount = React.useCallback(
    (editor: editor.IStandaloneCodeEditor) => {
      editorRef.current = editor;
      editor.addAction({
        id: 'save-file',
        label: 'Save File',
        keybindings: [2048 | 83], // Ctrl+S (KeyMod.CtrlCmd | KeyCode.KeyS)
        run: () => {
          onSave?.();
        },
      });
    },
    [onSave]
  );

  const lang = React.useMemo(() => getLanguage(fileName), [fileName]);

  return (
    <div className={className}>
      <Editor
        height="100%"
        language={lang}
        value={value}
        onChange={(v) => onChange(v ?? '')}
        onMount={handleEditorDidMount}
        theme="vs-dark"
        options={{
          minimap: { enabled: true },
          lineNumbers: 'on',
          folding: true,
          wordWrap: 'on',
          fontSize: 14,
          scrollBeyondLastLine: false,
          padding: { top: 8 },
        }}
      />
    </div>
  );
}
