import { useEffect, useRef } from 'react';
import { useMotionValue, useSpring } from 'framer-motion';

export function usePointerParallax(disabled = false) {
  const pointerRef = useRef({ x: 0, y: 0 });
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);

  const springX = useSpring(rawX, { stiffness: 120, damping: 22, mass: 0.5 });
  const springY = useSpring(rawY, { stiffness: 120, damping: 22, mass: 0.5 });

  useEffect(() => {
    if (disabled) {
      pointerRef.current = { x: 0, y: 0 };
      rawX.set(0);
      rawY.set(0);
      return undefined;
    }

    const handlePointerMove = (event) => {
      const nx = (event.clientX / window.innerWidth) * 2 - 1;
      const ny = -((event.clientY / window.innerHeight) * 2 - 1);

      pointerRef.current.x = nx;
      pointerRef.current.y = ny;

      // Subtle opposite parallax shift in px for foreground HUD depth
      rawX.set(-nx * 14);
      rawY.set(ny * 10);
    };

    const handlePointerLeave = () => {
      pointerRef.current.x = 0;
      pointerRef.current.y = 0;
      rawX.set(0);
      rawY.set(0);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    window.addEventListener('pointerleave', handlePointerLeave);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      window.removeEventListener('pointerleave', handlePointerLeave);
    };
  }, [disabled, rawX, rawY]);

  return { pointerRef, parallaxX: springX, parallaxY: springY };
}
