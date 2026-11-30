import { useContext } from 'react';
import { CursorContext } from '../context/cursor';

export const useCursor = () => useContext(CursorContext);
