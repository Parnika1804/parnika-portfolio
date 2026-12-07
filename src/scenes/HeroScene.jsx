import { useEffect } from 'react';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { ArcadeEnvironment } from './environments/ArcadeEnvironment';
import { CameraRig } from './CameraRig';
import { RetroAvatar } from './objects/RetroAvatar';
import { FloatingArtifacts } from './objects/FloatingArtifacts';
import { LevelOneArtifacts } from './objects/LevelOneArtifacts';
import { SkillsUniverse3D } from './objects/SkillsUniverse3D';
import { PixelParticles } from './objects/PixelParticles';

export function HeroScene({
  pointerRef,
  scrollProgressRef,
  levelTwoProgressRef,
  gameStarted = false,
  levelOneComplete = false,
  levelTwoComplete = false,
  activeSkillCategory = 'all',
  hoveredSkillId = null,
  selectedSkillId = null,
  onHoverSkill,
  onSelectSkill,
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
        gameStarted={gameStarted || levelOneComplete || levelTwoComplete}
        reducedMotion={reducedMotion}
      />
      <CameraRig
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        levelTwoProgressRef={levelTwoProgressRef}
        gameStarted={gameStarted}
        reducedMotion={reducedMotion}
      />
      <RetroAvatar
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        levelTwoProgressRef={levelTwoProgressRef}
        gameStarted={gameStarted}
        levelOneComplete={levelOneComplete}
        reducedMotion={reducedMotion}
      />
      <FloatingArtifacts gameStarted={gameStarted} reducedMotion={reducedMotion} />
      <LevelOneArtifacts
        scrollProgressRef={scrollProgressRef}
        levelTwoProgressRef={levelTwoProgressRef}
        levelOneComplete={levelOneComplete}
        reducedMotion={reducedMotion}
      />
      <SkillsUniverse3D
        levelTwoProgressRef={levelTwoProgressRef}
        activeCategory={activeSkillCategory}
        hoveredSkillId={hoveredSkillId}
        selectedSkillId={selectedSkillId}
        levelTwoComplete={levelTwoComplete}
        reducedMotion={reducedMotion}
        onHoverSkill={onHoverSkill}
        onSelectSkill={onSelectSkill}
      />
      <PixelParticles
        gameStarted={gameStarted || levelOneComplete || levelTwoComplete}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
