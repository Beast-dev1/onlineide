'use client';

import { useState, useCallback, useEffect } from 'react';
import { IdeProvider } from '@/contexts/IdeContext';
import MenuBar from './MenuBar';
import Sidebar from './Sidebar';
import EditorArea from './EditorArea';
import BottomPanel from './BottomPanel';

const MIN_BOTTOM_HEIGHT = 80;
const MAX_BOTTOM_HEIGHT = 400;
const DEFAULT_BOTTOM_HEIGHT = 160;

export default function IdeShell() {
  const [bottomHeight, setBottomHeight] = useState(DEFAULT_BOTTOM_HEIGHT);
  const [isDragging, setIsDragging] = useState(false);

  const onMouseUp = useCallback(() => setIsDragging(false), []);
  const onMouseMove = useCallback(
    (e: MouseEvent) => {
      if (!isDragging) return;
      const newHeight = window.innerHeight - e.clientY;
      setBottomHeight(Math.min(MAX_BOTTOM_HEIGHT, Math.max(MIN_BOTTOM_HEIGHT, newHeight)));
    },
    [isDragging]
  );

  useEffect(() => {
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mousemove', onMouseMove);
    return () => {
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mousemove', onMouseMove);
    };
  }, [onMouseUp, onMouseMove]);

  return (
    <IdeProvider>
      <div className="flex h-screen flex-col overflow-hidden">
        <MenuBar />
        <div className="flex min-h-0 flex-1">
          <Sidebar />
        <div className="flex min-h-0 min-w-0 flex-1 flex-col">
          <div className="min-h-0 flex-1 overflow-hidden">
            <EditorArea />
          </div>
          <div
            role="separator"
            aria-label="Resize bottom panel"
            className={`h-1 flex-shrink-0 cursor-n-resize transition-colors ${
              isDragging ? 'bg-blue-500/50' : 'hover:bg-blue-500/30'
            }`}
            onMouseDown={() => setIsDragging(true)}
          />
          <div
            className="flex min-h-0 flex-shrink-0 flex-col overflow-hidden"
            style={{ height: bottomHeight }}
          >
            <BottomPanel />
          </div>
        </div>
      </div>
    </div>
    </IdeProvider>
  );
}
