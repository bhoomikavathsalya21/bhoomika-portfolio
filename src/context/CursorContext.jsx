import React, { useState } from 'react';
import { CursorContext } from './cursor';

export function CursorProvider({ children }) {
  const [cursorLabel, setCursorLabel] = useState('');
  const [cursorVariant, setCursorVariant] = useState('default');

  const setCursor = (label = '', variant = 'hover') => {
    setCursorLabel(label);
    setCursorVariant(variant);
  };

  const resetCursor = () => {
    setCursorLabel('');
    setCursorVariant('default');
  };

  return (
    <CursorContext.Provider value={{ cursorLabel, cursorVariant, setCursor, resetCursor }}>
      {children}
    </CursorContext.Provider>
  );
}
