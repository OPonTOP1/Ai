export const AUDIO_DURATION_SECONDS = 50.128958;
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const TOTAL_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * FPS); // 1504

// Proportional scene timeline synced to voiceover
export const SCENE1_START = 0;
export const SCENE1_END = Math.round(TOTAL_FRAMES * 0.18); // 271
export const SCENE1_DURATION = SCENE1_END - SCENE1_START;

export const SCENE2_START = SCENE1_END; // 271
export const SCENE2_END = Math.round(TOTAL_FRAMES * 0.35); // 526
export const SCENE2_DURATION = SCENE2_END - SCENE2_START; // 255

export const SCENE3_START = SCENE2_END; // 526
export const SCENE3_END = Math.round(TOTAL_FRAMES * 0.82); // 1233
export const SCENE3_DURATION = SCENE3_END - SCENE3_START; // 707

export const SCENE4_START = SCENE3_END; // 1233
export const SCENE4_END = TOTAL_FRAMES; // 1504
export const SCENE4_DURATION = SCENE4_END - SCENE4_START; // 271

// Scene 3 internal stages (sum = 707)
export const STAGE1_DURATION = 235;
export const STAGE2_DURATION = 240;
export const STAGE3_DURATION = SCENE3_DURATION - STAGE1_DURATION - STAGE2_DURATION; // 232

export const COLORS = {
  paper: '#F9F6F0',
  paperWarm: '#F3EDE1',
  card: '#FFFDF9',
  ink: '#1E1E1E',
  inkMuted: '#4A463E',
  gridDot: '#D6CEC0',
  emerald: '#10B981',
  emeraldDark: '#059669',
  emeraldSoft: '#D1FAE5',
  mustard: '#F59E0B',
  highlighter: '#FDE047',
  mustardSoft: '#FEF3C7',
  coral: '#EF4444',
  coralDark: '#DC2626',
  coralSoft: '#FEE2E2',
  skySoft: '#E0F2FE',
  sky: '#0284C7',
} as const;

export const FONTS = {
  display: "'Cairo', sans-serif",
  quran: "'Amiri', serif",
} as const;

export const CARD_SHADOW = `8px 8px 0px ${COLORS.ink}`;
export const BADGE_SHADOW = `5px 5px 0px ${COLORS.ink}`;
export const BORDER_THICK = `4px solid ${COLORS.ink}`;
export const BORDER_MED = `3px solid ${COLORS.ink}`;
