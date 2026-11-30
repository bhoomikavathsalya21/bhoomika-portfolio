import React, { useRef, useState } from 'react';
import { useCursor } from '../hooks/useCursor';

export default function MagneticButton({ 
  children, 
  className = '', 
  onClick, 
  href, 
  cursorLabel = '', 
  cursorVariant = 'hover',
  strength = 0.28,
  ...props 
}) {
  const btnRef = useRef(null);
  const [pos, setPos] = useState({ x: 0, y: 0 });
  const { setCursor, resetCursor } = useCursor();

  const handleMouseMove = (e) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    const deltaX = (e.clientX - centerX) * strength;
    const deltaY = (e.clientY - centerY) * strength;
    setPos({ x: deltaX, y: deltaY });
  };

  const handleMouseEnter = () => {
    if (cursorLabel || cursorVariant !== 'default') {
      setCursor(cursorLabel, cursorVariant);
    }
  };

  const handleMouseLeave = () => {
    setPos({ x: 0, y: 0 });
    resetCursor();
  };

  const dynamicStyle = {
    transform: `translate3d(${pos.x}px, ${pos.y}px, 0)`,
    transition: pos.x === 0 && pos.y === 0 ? 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)' : 'transform 0.1s ease-out'
  };

  const innerStyle = {
    transform: `translate3d(${-pos.x * 0.4}px, ${-pos.y * 0.4}px, 0)`,
    transition: pos.x === 0 && pos.y === 0 ? 'transform 0.5s cubic-bezier(0.25, 1, 0.5, 1)' : 'transform 0.1s ease-out'
  };

  const Tag = href ? 'a' : 'button';

  return (
    <Tag
      ref={btnRef}
      href={href}
      onClick={onClick}
      onMouseMove={handleMouseMove}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      style={dynamicStyle}
      className={`inline-flex items-center justify-center select-none cursor-pointer ${className}`}
      {...props}
    >
      <span style={innerStyle} className="inline-flex items-center gap-2 pointer-events-none">
        {children}
      </span>
    </Tag>
  );
}
