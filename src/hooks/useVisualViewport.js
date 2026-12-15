import { useState, useEffect } from 'react';

export function useVisualViewport() {
  const [height, setHeight] = useState(() =>
    typeof window !== 'undefined' && window.visualViewport
      ? window.visualViewport.height
      : window.innerHeight
  );

  useEffect(() => {
    const viewport = window.visualViewport;

    const updateHeight = () => {
      if (viewport) {
        setHeight(viewport.height);
      } else {
        setHeight(window.innerHeight);
      }
    };

    if (viewport) {
      viewport.addEventListener('resize', updateHeight);
      viewport.addEventListener('scroll', updateHeight);
    }
    window.addEventListener('resize', updateHeight);

    return () => {
      if (viewport) {
        viewport.removeEventListener('resize', updateHeight);
        viewport.removeEventListener('scroll', updateHeight);
      }
      window.removeEventListener('resize', updateHeight);
    };
  }, []);

  return height;
}
