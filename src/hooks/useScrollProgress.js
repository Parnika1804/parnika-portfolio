import { useEffect, useRef, useState } from 'react';

export function useScrollProgress() {
  const scrollProgressRef = useRef(0);
  const [activeLevel, setActiveLevel] = useState('HERO');

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const viewportHeight = window.innerHeight || 1;
      const scrollY = window.scrollY || 0;
      const progress = Math.min(1, Math.max(0, scrollY / viewportHeight));
      scrollProgressRef.current = progress;

      setActiveLevel((prev) => {
        const next = progress >= 0.42 ? 'LEVEL_01' : 'HERO';
        return prev === next ? prev : next;
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
    };
  }, []);

  return { scrollProgressRef, activeLevel };
}
