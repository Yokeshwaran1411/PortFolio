import React, { useEffect, useState } from 'react';

export default function CursorGlow() {
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let mouseX = -500;
    let mouseY = -500;
    let rafId = null;

    const handlePointerMove = (e) => {
      mouseX = e.clientX;
      mouseY = e.clientY;
      setIsVisible(true);

      if (!rafId) {
        rafId = requestAnimationFrame(() => {
          document.documentElement.style.setProperty('--cursor-x', `${mouseX}px`);
          document.documentElement.style.setProperty('--cursor-y', `${mouseY}px`);
          rafId = null;
        });
      }
    };

    const handlePointerLeave = () => {
      setIsVisible(false);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    document.addEventListener('mouseleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      document.removeEventListener('mouseleave', handlePointerLeave);
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <div 
      className={`cursor-background-spotlight ${isVisible ? 'visible' : ''}`}
      aria-hidden="true" 
    />
  );
}
