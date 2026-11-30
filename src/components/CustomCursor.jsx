import React, { useState, useEffect, useRef } from 'react';
import { useCursor } from '../hooks/useCursor';

export function CustomCursor() {
  const { cursorLabel, cursorVariant } = useCursor();
  const [isTouchDevice] = useState(() => {
    return typeof window !== 'undefined' && window.matchMedia('(pointer: coarse)').matches;
  });
  const [visible, setVisible] = useState(false);

  const dotRef = useRef(null);
  const ringRef = useRef(null);
  
  const mouse = useRef({ x: -100, y: -100 });
  const ringPos = useRef({ x: -100, y: -100 });
  const animFrame = useRef(null);

  useEffect(() => {
    if (isTouchDevice) return;

    const onMouseMove = (e) => {
      mouse.current = { x: e.clientX, y: e.clientY };
      if (!visible) setVisible(true);

      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${e.clientX}px, ${e.clientY}px, 0)`;
      }
    };

    const onMouseLeave = () => setVisible(false);
    const onMouseEnter = () => setVisible(true);

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    document.addEventListener('mouseleave', onMouseLeave);
    document.addEventListener('mouseenter', onMouseEnter);

    const render = () => {
      ringPos.current.x += (mouse.current.x - ringPos.current.x) * 0.15;
      ringPos.current.y += (mouse.current.y - ringPos.current.y) * 0.15;

      if (ringRef.current) {
        ringRef.current.style.transform = `translate3d(${ringPos.current.x}px, ${ringPos.current.y}px, 0)`;
      }

      animFrame.current = requestAnimationFrame(render);
    };

    animFrame.current = requestAnimationFrame(render);

    return () => {
      window.removeEventListener('mousemove', onMouseMove);
      document.removeEventListener('mouseleave', onMouseLeave);
      document.removeEventListener('mouseenter', onMouseEnter);
      if (animFrame.current) cancelAnimationFrame(animFrame.current);
    };
  }, [visible, isTouchDevice]);

  if (isTouchDevice) return null;

  const isExpanded = cursorVariant !== 'default' || !!cursorLabel;

  return (
    <div className={`custom-cursor pointer-events-none fixed inset-0 z-[9999] transition-opacity duration-300 ${visible ? 'opacity-100' : 'opacity-0'}`}>
      {/* Center dot */}
      <div 
        ref={dotRef}
        className="fixed top-0 left-0 w-2 h-2 -ml-1 -mt-1 rounded-full bg-[#D8FF43] shadow-[0_0_8px_#D8FF43] will-change-transform"
      />

      {/* Outer Follower Ring with Label */}
      <div 
        ref={ringRef}
        className={`fixed top-0 left-0 -ml-5 -mt-5 flex items-center justify-center rounded-full border will-change-transform transition-[width,height,border-color,background-color] duration-200 ${
          isExpanded
            ? 'w-16 h-16 -ml-8 -mt-8 border-[#D8FF43] bg-[#D8FF43]/15 backdrop-blur-[2px]'
            : 'w-10 h-10 border-white/20 bg-transparent'
        }`}
      >
        {cursorLabel && (
          <span className="text-[9px] font-mono font-bold tracking-widest uppercase text-[#D8FF43] select-none text-center px-1">
            {cursorLabel}
          </span>
        )}
      </div>
    </div>
  );
}
