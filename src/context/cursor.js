import { createContext } from 'react';

export const CursorContext = createContext({
  cursorLabel: '',
  cursorVariant: 'default',
  setCursor: () => {},
  resetCursor: () => {},
});
