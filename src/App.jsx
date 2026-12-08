import { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import { MotionConfig } from 'framer-motion';
import {
  ArcadeLoader,
  CrtOverlay,
  FinalLevelCompleteModal,
  GamingHud,
  MainLayout,
  ProjectDetailPanel,
} from '@components';
import { HeroScene, SceneCanvas } from '@scenes';
import {
  AboutSection,
  ContactSection,
  ExperienceSection,
  HeroSection,
  ProjectsSection,
  SkillsSection,
} from '@sections';
import { ALL_SKILLS } from '@constants/skills';
import { PROJECTS } from '@constants/projects';
import { ACHIEVEMENTS } from '@constants/experience';
import { SOCIAL_LINKS } from '@constants/contact';
import { usePointerParallax } from '@hooks/usePointerParallax';
import { useReducedMotion } from '@hooks/useReducedMotion';
import { useScrollProgress } from '@hooks/useScrollProgress';

export function App() {
  const reducedMotion = useReducedMotion();
  const { pointerRef, parallaxX, parallaxY } = usePointerParallax(reducedMotion);
  const {
    scrollProgressRef,
    levelTwoProgressRef,
    levelThreeProgressRef,
    levelFourProgressRef,
    finalLevelProgressRef,
    activeLevel,
  } = useScrollProgress();

  const [sceneReady, setSceneReady] = useState(false);
  const [crtEnabled, setCrtEnabled] = useState(true);
  const [gameStarted, setGameStarted] = useState(false);
  const [levelOneComplete, setLevelOneComplete] = useState(false);
  const [levelTwoProgress, setLevelTwoProgress] = useState(0);
  const [levelTwoComplete, setLevelTwoComplete] = useState(false);
  const [levelThreeProgress, setLevelThreeProgress] = useState(0);
  const [levelThreeComplete, setLevelThreeComplete] = useState(false);
  const [levelFourProgress, setLevelFourProgress] = useState(0);
  const [levelFourComplete, setLevelFourComplete] = useState(false);
  const [finalLevelProgress, setFinalLevelProgress] = useState(0);
  const [finalLevelComplete, setFinalLevelComplete] = useState(false);
  const [credits, setCredits] = useState(1);

  // Level 02 Skills Universe shared interactive state (3D Canvas <-> UI Deck)
  const [activeSkillCategory, setActiveSkillCategory] = useState('all');
  const [hoveredSkillId, setHoveredSkillId] = useState(null);
  const [selectedSkillId, setSelectedSkillId] = useState('python');
  const [inspectedSkillIds, setInspectedSkillIds] = useState(() => new Set(['python']));

  // Level 03 Projects Showcase shared interactive state (3D Canvas <-> Gallery & Detail Panel)
  const [hoveredProjectId, setHoveredProjectId] = useState(null);
  const [selectedProjectId, setSelectedProjectId] = useState('moneyverse');
  const [isProjectPanelOpen, setIsProjectPanelOpen] = useState(false);
  const [inspectedProjectIds, setInspectedProjectIds] = useState(() => new Set());

  // Level 04 Experience & Achievements shared interactive state (3D Trophy Vault <-> Badges)
  const [hoveredAchievementId, setHoveredAchievementId] = useState(null);
  const [unlockedAchievementIds, setUnlockedAchievementIds] = useState(() => new Set());
  const [recentUnlockToast, setRecentUnlockToast] = useState(null);
  const toastTimerRef = useRef(null);

  // Final Level Contact Portal shared interactive state (3D Portal <-> Terminal & Victory Screen)
  const [hoveredSocialId, setHoveredSocialId] = useState(null);
  const [portalHovered, setPortalHovered] = useState(false);
  const [syncedChannelIds, setSyncedChannelIds] = useState(() => new Set());
  const [isVictoryOpen, setIsVictoryOpen] = useState(false);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    };
  }, []);

  const showUnlockToast = useCallback((achievement) => {
    if (!achievement) return;
    if (toastTimerRef.current) clearTimeout(toastTimerRef.current);
    setRecentUnlockToast({ id: `${achievement.id}-${Date.now()}`, title: achievement.title });
    toastTimerRef.current = setTimeout(() => {
      setRecentUnlockToast(null);
    }, 2600);
  }, []);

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

  const handleSelectProject = useCallback((projectId, openPanel = true) => {
    setSelectedProjectId(projectId);
    setInspectedProjectIds((prev) => {
      if (prev.has(projectId)) return prev;
      const next = new Set(prev);
      next.add(projectId);
      return next;
    });
    if (openPanel) {
      setIsProjectPanelOpen(true);
    }
  }, []);

  const handleCloseProjectPanel = useCallback(() => {
    setIsProjectPanelOpen(false);
  }, []);

  const handleSyncAllProjects = useCallback(() => {
    setInspectedProjectIds(new Set(PROJECTS.map((project) => project.id)));
  }, []);

  const handleLevelThreeProgressChange = useCallback((progress, completed) => {
    setLevelThreeProgress(progress);
    setLevelThreeComplete(completed);
  }, []);

  const handleUnlockAchievement = useCallback(
    (achievementId) => {
      if (unlockedAchievementIds.has(achievementId)) return;
      setUnlockedAchievementIds((prev) => {
        if (prev.has(achievementId)) return prev;
        const next = new Set(prev);
        next.add(achievementId);
        return next;
      });
      const found = ACHIEVEMENTS.find((a) => a.id === achievementId);
      showUnlockToast(found);
    },
    [showUnlockToast, unlockedAchievementIds]
  );

  const handleUnlockAllAchievements = useCallback(() => {
    setUnlockedAchievementIds(new Set(ACHIEVEMENTS.map((a) => a.id)));
    showUnlockToast({ id: 'all-badges', title: 'ALL LEVEL 04 BADGES UNLOCKED' });
  }, [showUnlockToast]);

  const handleLevelFourProgressChange = useCallback((progress, completed) => {
    setLevelFourProgress(progress);
    setLevelFourComplete(completed);
  }, []);

  const handleChannelSync = useCallback((channelId) => {
    setSyncedChannelIds((prev) => {
      if (prev.has(channelId)) return prev;
      const next = new Set(prev);
      next.add(channelId);
      return next;
    });
  }, []);

  const handleSyncAllChannels = useCallback(() => {
    setSyncedChannelIds(new Set(SOCIAL_LINKS.map((s) => s.id)));
    setIsVictoryOpen(true);
  }, []);

  const handlePortalActivate = useCallback(() => {
    setSyncedChannelIds(new Set(SOCIAL_LINKS.map((s) => s.id)));
    setIsVictoryOpen(true);
  }, []);

  const handleFinalLevelProgressChange = useCallback((progress, completed) => {
    setFinalLevelProgress(progress);
    setFinalLevelComplete(completed);
  }, []);

  const handleReplayFromStart = useCallback(() => {
    setIsVictoryOpen(false);
    window.scrollTo({
      top: 0,
      behavior: reducedMotion ? 'auto' : 'smooth',
    });
  }, [reducedMotion]);

  const selectedProject = useMemo(
    () => PROJECTS.find((p) => p.id === selectedProjectId) ?? PROJECTS[0],
    [selectedProjectId]
  );

  const levelsSummary = useMemo(
    () => [
      { code: 'LEVEL 01', label: 'ABOUT ME', cleared: levelOneComplete },
      { code: 'LEVEL 02', label: 'SKILLS UNIVERSE', cleared: levelTwoComplete },
      { code: 'LEVEL 03', label: 'PROJECTS SHOWCASE', cleared: levelThreeComplete },
      { code: 'LEVEL 04', label: 'EXPERIENCE & ACHIEVEMENTS', cleared: levelFourComplete },
      { code: 'FINAL', label: 'CONTACT & CONNECTIONS', cleared: finalLevelComplete },
    ],
    [
      levelOneComplete,
      levelTwoComplete,
      levelThreeComplete,
      levelFourComplete,
      finalLevelComplete,
    ]
  );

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
        levelThreeProgress={levelThreeProgress}
        levelThreeComplete={levelThreeComplete}
        levelFourProgress={levelFourProgress}
        levelFourComplete={levelFourComplete}
        finalLevelProgress={finalLevelProgress}
        finalLevelComplete={finalLevelComplete}
        credits={credits}
      />
      <ProjectDetailPanel
        project={selectedProject}
        isOpen={isProjectPanelOpen}
        onClose={handleCloseProjectPanel}
        onSelectProject={handleSelectProject}
      />
      <FinalLevelCompleteModal
        isOpen={isVictoryOpen}
        onClose={() => setIsVictoryOpen(false)}
        onReplay={handleReplayFromStart}
        levelsSummary={levelsSummary}
        credits={credits}
      />
      <MainLayout
        scene={
          <SceneCanvas onFallback={handleSceneReady}>
            <HeroScene
              pointerRef={pointerRef}
              scrollProgressRef={scrollProgressRef}
              levelTwoProgressRef={levelTwoProgressRef}
              levelThreeProgressRef={levelThreeProgressRef}
              levelFourProgressRef={levelFourProgressRef}
              finalLevelProgressRef={finalLevelProgressRef}
              gameStarted={gameStarted}
              levelOneComplete={levelOneComplete}
              levelTwoComplete={levelTwoComplete}
              levelThreeComplete={levelThreeComplete}
              levelFourComplete={levelFourComplete}
              finalLevelComplete={finalLevelComplete}
              activeSkillCategory={activeSkillCategory}
              hoveredSkillId={hoveredSkillId}
              selectedSkillId={selectedSkillId}
              onHoverSkill={setHoveredSkillId}
              onSelectSkill={handleSelectSkill}
              hoveredProjectId={hoveredProjectId}
              selectedProjectId={selectedProjectId}
              inspectedProjectIds={inspectedProjectIds}
              onHoverProject={setHoveredProjectId}
              onSelectProject={handleSelectProject}
              hoveredAchievementId={hoveredAchievementId}
              unlockedAchievementIds={unlockedAchievementIds}
              onHoverAchievement={setHoveredAchievementId}
              onUnlockAchievement={handleUnlockAchievement}
              hoveredSocialId={hoveredSocialId}
              portalHovered={portalHovered}
              onPortalHover={setPortalHovered}
              onPortalActivate={handlePortalActivate}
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
        <ProjectsSection
          hoveredProjectId={hoveredProjectId}
          onHoverProject={setHoveredProjectId}
          selectedProjectId={selectedProjectId}
          onSelectProject={handleSelectProject}
          inspectedProjectIds={inspectedProjectIds}
          onSyncAllProjects={handleSyncAllProjects}
          onProgressChange={handleLevelThreeProgressChange}
        />
        <ExperienceSection
          hoveredAchievementId={hoveredAchievementId}
          onHoverAchievement={setHoveredAchievementId}
          unlockedAchievementIds={unlockedAchievementIds}
          onUnlockAchievement={handleUnlockAchievement}
          onUnlockAllAchievements={handleUnlockAllAchievements}
          recentUnlockToast={recentUnlockToast}
          onProgressChange={handleLevelFourProgressChange}
        />
        <ContactSection
          hoveredSocialId={hoveredSocialId}
          onHoverSocial={setHoveredSocialId}
          portalHovered={portalHovered}
          syncedChannelIds={syncedChannelIds}
          onChannelSync={handleChannelSync}
          onSyncAllChannels={handleSyncAllChannels}
          onOpenVictory={() => setIsVictoryOpen(true)}
          onProgressChange={handleFinalLevelProgressChange}
        />
      </MainLayout>
    </MotionConfig>
  );
}

export default App;
