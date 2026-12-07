export const RETRO_TRANSITION = {
  duration: 0.35,
  ease: [0.22, 1, 0.36, 1],
};

export const fadeInPreset = {
  initial: { opacity: 0, y: 8 },
  animate: { opacity: 1, y: 0 },
  transition: RETRO_TRANSITION,
};
