import { useCallback, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import { ArcadeLoader, CrtOverlay, GamingHud, MainLayout } from '@components';
import { HeroScene, SceneCanvas } from '@scenes';
import { AboutSection, HeroSection, SkillsSection } from '@sections';
import { ALL_SKILLS } from '@constants/skills';
import { usePointerParallax } from '@hooks/usePointerParallax';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { useScrollProgress } from '@hooks/useScrollProgress';

export function App() {
  const reducedMotion = useReducedMotion();
  const { pointerRef, parallaxX, parallaxY } = usePointerParallax(reducedMotion);
  const { scrollProgressRef, levelTwoProgressRef, activeLevel } = useScrollProgress();

  const [sceneReady, setSceneReady] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [levelOneComplete, setLevelOneComplete] = useState(false);
  const [levelTwoProgress, setLevelTwoProgress] = useState(0);
  const [levelTwoComplete, setLevelTwoComplete] = useState(false);
  const [credits, setCredits] = useState(1);

  // Level 02 Skills Universe shared interactive state (3D Canvas <-> UI Deck)
  const [activeSkillCategory, setActiveSkillCategory] = useState('all');
  const [hoveredSkillId, setHoveredSkillId] = useState(null);
  const [selectedSkillId, setSelectedSkillId] = useState('python');
  const [inspectedSkillIds, setInspectedSkillIds] = useState(() => new Set(['python']));

  const handleSceneReady = useCallback(() => {
    setSceneReady(true);
  }, []);

  const handleToggleStartGame = useCallback(() => {
    setGameStarted((prev) => {
      const next = !prev;
      if (next) {
        setCredits((c) => Math.min(99, c + 1));
        setTimeout(() => {
          const levelOneEl = document.getElementById('level-01');
          levelOneEl?.scrollIntoView({
            behavior: reducedMotion ? 'auto' : 'smooth',
            block: 'start',
          });
        }, 420);
      }
      return next;
    });
  }, [reducedMotion]);

  const handleToggleCrt = useCallback(() => {
    setCrtEnabled((prev) => !prev);
  }, []);

  const handleLevelCompleteChange = useCallback((completed) => {
    setLevelOneComplete(completed);
  }, []);

  const handleSelectSkill = useCallback((skillId) => {
    setSelectedSkillId(skillId);
    setInspectedSkillIds((prev) => {
      if (prev.has(skillId)) return prev;
      const next = new Set(prev);
      next.add(skillId);
      return next;
    });
  }, []);

  const handleSyncAllSkills = useCallback(() => {
    setInspectedSkillIds(new Set(ALL_SKILLS.map((skill) => skill.id)));
  }, []);

  const handleLevelTwoProgressChange = useCallback((progress, completed) => {
    setLevelTwoProgress(progress);
    setLevelTwoComplete(completed);
  }, []);

  return (
    <MotionConfig reducedMotion="user">
      <ArcadeLoader isReady={sceneReady} />
      <CrtOverlay enabled={crtEnabled} />
      <GamingHud
        pointerRef={pointerRef}
        crtEnabled={crtEnabled}
        onToggleCrt={handleToggleCrt}
        gameStarted={gameStarted}
        activeLevel={activeLevel}
        levelOneComplete={levelOneComplete}
        levelTwoProgress={levelTwoProgress}
        levelTwoComplete={levelTwoComplete}
        credits={credits}
      />
      <MainLayout
        scene={
          <SceneCanvas onFallback={handleSceneReady}>
            <HeroScene
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              levelTwoProgressRef={levelTwoProgressRef}
              gameStarted={gameStarted}
              levelOneComplete={levelOneComplete}
              levelTwoComplete={levelTwoComplete}
              activeSkillCategory={activeSkillCategory}
              hoveredSkillId={hoveredSkillId}
              selectedSkillId={selectedSkillId}
              onHoverSkill={setHoveredSkillId}
              onSelectSkill={handleSelectSkill}
              onReady={handleSceneReady}
            />
          </SceneCanvas>
        }
      >
        <HeroSection
          isReady={sceneReady}
          gameStarted={gameStarted}
          onStartGame={handleToggleStartGame}
          parallaxX={parallaxX}
          parallaxY={parallaxY}
        />
        <AboutSection onLevelCompleteChange={handleLevelCompleteChange} />
        <SkillsSection
          activeCategory={activeSkillCategory}
          onCategoryChange={setActiveSkillCategory}
          hoveredSkillId={hoveredSkillId}
          onHoverSkill={setHoveredSkillId}
          selectedSkillId={selectedSkillId}
          onSelectSkill={handleSelectSkill}
          inspectedSkillIds={inspectedSkillIds}
          onSyncAllSkills={handleSyncAllSkills}
          onProgressChange={handleLevelTwoProgressChange}
        />
      </MainLayout>
    </MotionConfig>
  );
}

export default App;
