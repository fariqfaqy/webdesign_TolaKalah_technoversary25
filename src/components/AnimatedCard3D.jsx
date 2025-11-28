
import React, { useRef } from 'react';

export default function AnimatedCard3D({ children, className = '', style = {}, ...props }) {
  const innerRef = useRef(null);

  const handleMouseMove = (e) => {
    const card = e.currentTarget;
    const rect = card.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    const centerX = rect.width / 2;
    const centerY = rect.height / 2;
    // Range: -1 to 1
    const rotateY = ((x - centerX) / centerX) * 12; // max 12deg
    const rotateX = -((y - centerY) / centerY) * 12; // max 12deg
    if (innerRef.current) {
      innerRef.current.style.transform = `rotateY(${rotateY}deg) rotateX(${rotateX}deg) scale(1.04)`;
      innerRef.current.style.boxShadow = '0 24px 60px rgba(31,81,55,0.18), 0 4px 24px rgba(31,81,55,0.32)';
    }
  };

  const handleMouseLeave = () => {
    if (innerRef.current) {
      innerRef.current.style.transform = 'rotateY(0deg) rotateX(0deg) scale(1)';
      innerRef.current.style.boxShadow = '';
    }
  };

  return (
    <div
      className={`animated-card-3d ${className}`}
      style={{
        perspective: '1200px',
        ...style,
      }}
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      {...props}
    >
      <div
        ref={innerRef}
        className="animated-card-3d-inner"
        style={{
          transition: 'transform 0.35s cubic-bezier(0.33,1,0.68,1)',
          willChange: 'transform',
        }}
      >
        {children}
      </div>
      <style>{`
        .animated-card-3d {
          display: inline-block;
          perspective: 1200px;
        }
        .animated-card-3d-inner {
          transform: rotateY(0deg) rotateX(0deg) scale(1);
          transition: transform 0.35s cubic-bezier(0.33,1,0.68,1);
        }
      `}</style>
    </div>
  );
}
