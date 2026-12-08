import { useEffect, useRef, useState } from 'react';

export function useScrollProgress() {
  const scrollProgressRef = useRef(0);
  const levelTwoProgressRef = useRef(0);
  const levelThreeProgressRef = useRef(0);
  const levelFourProgressRef = useRef(0);
  const finalLevelProgressRef = useRef(0);
  const [activeLevel, setActiveLevel] = useState('HERO');

  useEffect(() => {
    let rafId = 0;

    const update = () => {
      const viewportHeight = window.innerHeight || 1;
      const scrollY = window.scrollY || 0;

      const levelOneEl = document.getElementById('level-01');
      const levelTwoEl = document.getElementById('level-02');
      const levelThreeEl = document.getElementById('level-03');
      const levelFourEl = document.getElementById('level-04');
      const finalLevelEl = document.getElementById('final-level');

      const levelOneTop = levelOneEl ? levelOneEl.offsetTop : viewportHeight;
      const levelTwoTop = levelTwoEl ? levelTwoEl.offsetTop : viewportHeight * 2;
      const levelThreeTop = levelThreeEl ? levelThreeEl.offsetTop : viewportHeight * 3;
      const levelFourTop = levelFourEl ? levelFourEl.offsetTop : viewportHeight * 4;
      const finalLevelTop = finalLevelEl ? finalLevelEl.offsetTop : viewportHeight * 5;

      const p1 = Math.min(1, Math.max(0, scrollY / Math.max(1, levelOneTop)));

      const p2Range = Math.max(1, levelTwoTop - levelOneTop);
      const p2 = Math.min(
        1,
        Math.max(0, (scrollY - levelOneTop + viewportHeight * 0.25) / p2Range)
      );

      const p3Range = Math.max(1, levelThreeTop - levelTwoTop);
      const p3 = Math.min(
        1,
        Math.max(0, (scrollY - levelTwoTop + viewportHeight * 0.25) / p3Range)
      );

      const p4Range = Math.max(1, levelFourTop - levelThreeTop);
      const p4 = Math.min(
        1,
        Math.max(0, (scrollY - levelThreeTop + viewportHeight * 0.25) / p4Range)
      );

      const p5Range = Math.max(1, finalLevelTop - levelFourTop);
      const p5 = Math.min(
        1,
        Math.max(0, (scrollY - levelFourTop + viewportHeight * 0.25) / p5Range)
      );

      scrollProgressRef.current = p1;
      levelTwoProgressRef.current = p2;
      levelThreeProgressRef.current = p3;
      levelFourProgressRef.current = p4;
      finalLevelProgressRef.current = p5;

      setActiveLevel((prev) => {
        let next = 'HERO';
        if (scrollY >= finalLevelTop - viewportHeight * 0.45) {
          next = 'FINAL_LEVEL';
        } else if (scrollY >= levelFourTop - viewportHeight * 0.45) {
          next = 'LEVEL_04';
        } else if (scrollY >= levelThreeTop - viewportHeight * 0.45) {
          next = 'LEVEL_03';
        } else if (scrollY >= levelTwoTop - viewportHeight * 0.45) {
          next = 'LEVEL_02';
        } else if (scrollY >= levelOneTop - viewportHeight * 0.55) {
          next = 'LEVEL_01';
        }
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

  return {
    scrollProgressRef,
    levelTwoProgressRef,
    levelThreeProgressRef,
    levelFourProgressRef,
    finalLevelProgressRef,
    activeLevel,
  };
}
