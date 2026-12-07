import { useEffect } from 'react';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { ArcadeEnvironment } from './environments/ArcadeEnvironment';
import { CameraRig } from './CameraRig';
import { RetroAvatar } from './objects/RetroAvatar';
import { FloatingArtifacts } from './objects/FloatingArtifacts';
import { PixelParticles } from './objects/PixelParticles';

export function HeroScene({ pointerRef, gameStarted = false, onReady }) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      onReady?.();
    });
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  return (
    <>
      <ArcadeEnvironment gameStarted={gameStarted} reducedMotion={reducedMotion} />
      <CameraRig
        pointerRef={pointerRef}
        gameStarted={gameStarted}
        reducedMotion={reducedMotion}
      />
      <RetroAvatar
        pointerRef={pointerRef}
        gameStarted={gameStarted}
        reducedMotion={reducedMotion}
      />
      <FloatingArtifacts gameStarted={gameStarted} reducedMotion={reducedMotion} />
      <PixelParticles gameStarted={gameStarted} reducedMotion={reducedMotion} />
    </>
  );
}
