import React, { useEffect, useState } from 'react';

const CustomCursor = () => {
  const [position, setPosition] = useState({ x: 0, y: 0 });
  const [glowPosition, setGlowPosition] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  useEffect(() => {
    const handleMouseMove = (e) => {
      setPosition({ x: e.clientX, y: e.clientY });
      
      // Delay for glow trail to feel soft/fluid
      setTimeout(() => {
        setGlowPosition({ x: e.clientX, y: e.clientY });
      }, 50);
    };

    const handleMouseOver = (e) => {
      if (
        e.target.tagName === 'A' || 
        e.target.tagName === 'BUTTON' || 
        e.target.closest('.interactive-card') ||
        e.target.closest('.customizer-option')
      ) {
        setIsHovered(true);
      } else {
        setIsHovered(false);
      }
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseover', handleMouseOver);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseover', handleMouseOver);
    };
  }, []);

  return (
    <>
      <div 
        className="custom-cursor" 
        style={{ 
          left: `${position.x}px`, 
          top: `${position.y}px`,
          width: isHovered ? '24px' : '8px',
          height: isHovered ? '24px' : '8px',
          backgroundColor: isHovered ? 'transparent' : 'var(--accent-gold)',
          border: isHovered ? '1px solid var(--accent-gold)' : 'none'
        }}
      />
      <div 
        className="custom-cursor-glow" 
        style={{ 
          left: `${glowPosition.x}px`, 
          top: `${glowPosition.y}px` 
        }}
      />
    </>
  );
};

export default CustomCursor;
