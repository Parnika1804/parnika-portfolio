import { useEffect } from 'react';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { ArcadeEnvironment } from './environments/ArcadeEnvironment';
import { CameraRig } from './CameraRig';
import { RetroAvatar } from './objects/RetroAvatar';
import { FloatingArtifacts } from './objects/FloatingArtifacts';
import { LevelOneArtifacts } from './objects/LevelOneArtifacts';
import { PixelParticles } from './objects/PixelParticles';

export function HeroScene({
  pointerRef,
  scrollProgressRef,
  gameStarted = false,
  levelOneComplete = false,
  onReady,
}) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      onReady?.();
    });
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  return (
    <>
      <ArcadeEnvironment
        gameStarted={gameStarted || levelOneComplete}
        reducedMotion={reducedMotion}
      />
      <CameraRig
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        gameStarted={gameStarted}
        reducedMotion={reducedMotion}
      />
      <RetroAvatar
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        gameStarted={gameStarted}
        levelOneComplete={levelOneComplete}
        reducedMotion={reducedMotion}
      />
      <FloatingArtifacts gameStarted={gameStarted} reducedMotion={reducedMotion} />
      <LevelOneArtifacts
        scrollProgressRef={scrollProgressRef}
        levelOneComplete={levelOneComplete}
        reducedMotion={reducedMotion}
      />
      <PixelParticles
        gameStarted={gameStarted || levelOneComplete}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
