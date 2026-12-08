import { useEffect } from 'react';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { ArcadeEnvironment } from './environments/ArcadeEnvironment';
import { CameraRig } from './CameraRig';
import { RetroAvatar } from './objects/RetroAvatar';
import { FloatingArtifacts } from './objects/FloatingArtifacts';
import { LevelOneArtifacts } from './objects/LevelOneArtifacts';
import { SkillsUniverse3D } from './objects/SkillsUniverse3D';
import { ProjectsGallery3D } from './objects/ProjectsGallery3D';
import { AchievementsVault3D } from './objects/AchievementsVault3D';
import { PixelParticles } from './objects/PixelParticles';

export function HeroScene({
  pointerRef,
  scrollProgressRef,
  levelTwoProgressRef,
  levelThreeProgressRef,
  levelFourProgressRef,
  gameStarted = false,
  levelOneComplete = false,
  levelTwoComplete = false,
  levelThreeComplete = false,
  levelFourComplete = false,
  activeSkillCategory = 'all',
  hoveredSkillId = null,
  selectedSkillId = null,
  onHoverSkill,
  onSelectSkill,
  hoveredProjectId = null,
  selectedProjectId = null,
  inspectedProjectIds,
  onHoverProject,
  onSelectProject,
  hoveredAchievementId = null,
  unlockedAchievementIds,
  onHoverAchievement,
  onUnlockAchievement,
  onReady,
}) {
  const reducedMotion = useReducedMotion();

  useEffect(() => {
    const id = requestAnimationFrame(() => {
      onReady?.();
    });
    return () => cancelAnimationFrame(id);
  }, [onReady]);

  const anyComplete =
    levelOneComplete || levelTwoComplete || levelThreeComplete || levelFourComplete;

  return (
    <>
      <ArcadeEnvironment
        gameStarted={gameStarted || anyComplete}
        reducedMotion={reducedMotion}
      />
      <CameraRig
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        levelTwoProgressRef={levelTwoProgressRef}
        levelThreeProgressRef={levelThreeProgressRef}
        levelFourProgressRef={levelFourProgressRef}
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
        levelThreeProgressRef={levelThreeProgressRef}
        activeCategory={activeSkillCategory}
        hoveredSkillId={hoveredSkillId}
        selectedSkillId={selectedSkillId}
        levelTwoComplete={levelTwoComplete}
        reducedMotion={reducedMotion}
        onHoverSkill={onHoverSkill}
        onSelectSkill={onSelectSkill}
      />
      <ProjectsGallery3D
        levelThreeProgressRef={levelThreeProgressRef}
        levelFourProgressRef={levelFourProgressRef}
        hoveredProjectId={hoveredProjectId}
        selectedProjectId={selectedProjectId}
        inspectedProjectIds={inspectedProjectIds}
        levelThreeComplete={levelThreeComplete}
        reducedMotion={reducedMotion}
        onHoverProject={onHoverProject}
        onSelectProject={onSelectProject}
      />
      <AchievementsVault3D
        levelFourProgressRef={levelFourProgressRef}
        hoveredAchievementId={hoveredAchievementId}
        unlockedAchievementIds={unlockedAchievementIds}
        levelFourComplete={levelFourComplete}
        reducedMotion={reducedMotion}
        onHoverAchievement={onHoverAchievement}
        onUnlockAchievement={onUnlockAchievement}
      />
      <PixelParticles
        gameStarted={gameStarted || anyComplete}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
