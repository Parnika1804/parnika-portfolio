import { useEffect } from 'react';
import { useThree } from '@react-three/fiber';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { ArcadeEnvironment } from './environments/ArcadeEnvironment';
import { CameraRig } from './CameraRig';
import { RetroAvatar } from './objects/RetroAvatar';
import { FloatingArtifacts } from './objects/FloatingArtifacts';
import { LevelOneArtifacts } from './objects/LevelOneArtifacts';
import { SkillsUniverse3D } from './objects/SkillsUniverse3D';
import { ProjectsGallery3D } from './objects/ProjectsGallery3D';
import { AchievementsVault3D } from './objects/AchievementsVault3D';
import { ContactPortal3D } from './objects/ContactPortal3D';
import { PixelParticles } from './objects/PixelParticles';

function ReducedMotionInvalidator({ enabled }) {
  const invalidate = useThree((s) => s.invalidate);

  useEffect(() => {
    if (!enabled) return undefined;

    let rafId = 0;
    const trigger = () => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => invalidate());
    };

    invalidate();
    window.addEventListener('scroll', trigger, { passive: true });
    window.addEventListener('resize', trigger, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener('scroll', trigger);
      window.removeEventListener('resize', trigger);
    };
  }, [enabled, invalidate]);

  return null;
}

export function HeroScene({
  pointerRef,
  scrollProgressRef,
  levelTwoProgressRef,
  levelThreeProgressRef,
  levelFourProgressRef,
  finalLevelProgressRef,
  gameStarted = false,
  levelOneComplete = false,
  levelTwoComplete = false,
  levelThreeComplete = false,
  levelFourComplete = false,
  finalLevelComplete = false,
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
  hoveredSocialId = null,
  portalHovered = false,
  onPortalHover,
  onPortalActivate,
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
    levelOneComplete ||
    levelTwoComplete ||
    levelThreeComplete ||
    levelFourComplete ||
    finalLevelComplete;

  return (
    <>
      <ReducedMotionInvalidator enabled={reducedMotion} />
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
        finalLevelProgressRef={finalLevelProgressRef}
        gameStarted={gameStarted}
        reducedMotion={reducedMotion}
      />
      <RetroAvatar
        pointerRef={pointerRef}
        scrollProgressRef={scrollProgressRef}
        levelTwoProgressRef={levelTwoProgressRef}
        levelThreeProgressRef={levelThreeProgressRef}
        gameStarted={gameStarted}
        levelOneComplete={levelOneComplete}
        reducedMotion={reducedMotion}
      />
      <FloatingArtifacts
        scrollProgressRef={scrollProgressRef}
        gameStarted={gameStarted}
        reducedMotion={reducedMotion}
      />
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
        finalLevelProgressRef={finalLevelProgressRef}
        hoveredAchievementId={hoveredAchievementId}
        unlockedAchievementIds={unlockedAchievementIds}
        levelFourComplete={levelFourComplete}
        reducedMotion={reducedMotion}
        onHoverAchievement={onHoverAchievement}
        onUnlockAchievement={onUnlockAchievement}
      />
      <ContactPortal3D
        finalLevelProgressRef={finalLevelProgressRef}
        hoveredSocialId={hoveredSocialId}
        portalHovered={portalHovered}
        finalLevelComplete={finalLevelComplete}
        reducedMotion={reducedMotion}
        onPortalHover={onPortalHover}
        onPortalActivate={onPortalActivate}
      />
      <PixelParticles
        gameStarted={gameStarted || anyComplete}
        reducedMotion={reducedMotion}
      />
    </>
  );
}
