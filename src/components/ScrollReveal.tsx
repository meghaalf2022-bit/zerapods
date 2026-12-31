import React from 'react';
import {useScrollReveal} from '../hooks/useScrollReveal';

interface ScrollRevealProps {
  children: React.ReactNode;
  className?: string;
}

export function ScrollReveal({children, className = ''}: ScrollRevealProps) {
  const {ref, visible} = useScrollReveal();
  return (
    <div ref={ref} className={`reveal-on-scroll ${visible ? 'is-visible' : ''} ${className}`}>
      {children}
    </div>
  );
}
