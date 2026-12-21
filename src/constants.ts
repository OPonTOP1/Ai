export const AUDIO_DURATION_SECONDS = 50.128958;
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const AUDIO_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * FPS); // 1504
export const BUFFER_FRAMES = 15;
export const TOTAL_FRAMES = AUDIO_FRAMES + BUFFER_FRAMES; // 1519

/**
 * Exact proportional scene boundaries synced to public/voiceover.mp3 (1504 audio frames)
 * plus a 15-frame visual outro buffer:
 *
 * Scene 1 (0%  – 16%): 0    – 241  (241f)
 * Scene 2 (16% – 32%): 241  – 481  (240f)
 * Scene 3 (32% – 48%): 481  – 722  (241f)
 * Scene 4 (48% – 65%): 722  – 978  (256f)
 * Scene 5 (65% – 84%): 978  – 1263 (285f)
 * Scene 6 (84% – 100%+buf): 1263 – 1519 (256f)
 */
export const SCENE1_START = 0;
export const SCENE1_END = Math.round(AUDIO_FRAMES * 0.16); // 241
export const SCENE1_DURATION = SCENE1_END - SCENE1_START;

export const SCENE2_START = SCENE1_END; // 241
export const SCENE2_END = Math.round(AUDIO_FRAMES * 0.32); // 481
export const SCENE2_DURATION = SCENE2_END - SCENE2_START;

export const SCENE3_START = SCENE2_END; // 481
export const SCENE3_END = Math.round(AUDIO_FRAMES * 0.48); // 722
export const SCENE3_DURATION = SCENE3_END - SCENE3_START;

export const SCENE4_START = SCENE3_END; // 722
export const SCENE4_END = Math.round(AUDIO_FRAMES * 0.65); // 978
export const SCENE4_DURATION = SCENE4_END - SCENE4_START;

export const SCENE5_START = SCENE4_END; // 978
export const SCENE5_END = Math.round(AUDIO_FRAMES * 0.84); // 1263
export const SCENE5_DURATION = SCENE5_END - SCENE5_START;

export const SCENE6_START = SCENE5_END; // 1263
export const SCENE6_END = TOTAL_FRAMES; // 1519
export const SCENE6_DURATION = SCENE6_END - SCENE6_START;

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

/**
 * Word-by-word / phrase-by-phrase RTL Arabic cues synced proportionally
 * to the exact spoken script across each scene window.
 */
export const SUBTITLE_CUES: SubtitleCue[] = [
  // Scene 1 (0 – 241)
  { start: 0, end: 72, text: 'شَهْرُ رَجَبٍ الأَصَبُّ؛', highlight: 'رَجَبٍ الأَصَبُّ' },
  { start: 72, end: 140, text: 'بَوَّابَةُ المَوَاسِمِ الإِيمَانِيَّةِ،', highlight: 'بَوَّابَةُ المَوَاسِمِ' },
  {
    start: 140,
    end: 241,
    text: 'وَأَحَدُ الأَشْهُرِ الحُرُمِ الَّتِي عَظَّمَهَا اللَّهُ فِي كِتَابِهِ الكَرِيمِ.',
    highlight: 'الأَشْهُرِ الحُرُمِ',
  },

  // Scene 2 (241 – 481)
  {
    start: 241,
    end: 355,
    text: 'سُمِّيَ رَجَباً مِنَ التَّرْجِيبِ، أَيِ التَّعْظِيمُ؛',
    highlight: 'التَّعْظِيمُ',
  },
  {
    start: 355,
    end: 481,
    text: 'لِأَنَّ العَرَبَ كَانَتْ تُعَظِّمُهُ وَتَتْرُكُ فِيهِ القِتَالَ.',
    highlight: 'تَتْرُكُ فِيهِ القِتَالَ',
  },

  // Scene 3 (481 – 722)
  {
    start: 481,
    end: 558,
    text: 'أَوَّلاً: تَعْظِيمُ الحُرُمَاتِ؛',
    highlight: 'تَعْظِيمُ الحُرُمَاتِ',
  },
  {
    start: 558,
    end: 635,
    text: 'فَالحَسَنَةُ فِيهِ مُضَاعَفَةٌ، وَالذَّنْبُ فِيهِ أَعْظَمُ إِثْماً',
    highlight: 'مُضَاعَفَةٌ',
  },
  {
    start: 635,
    end: 722,
    text: 'لِقَوْلِهِ تَعَالَى: ﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنْفُسَكُمْ﴾.',
    highlight: 'فَلَا تَظْلِمُوا فِيهِنَّ أَنْفُسَكُمْ',
  },

  // Scene 4 (722 – 978)
  {
    start: 722,
    end: 798,
    text: 'ثَانِياً: هُوَ شَهْرُ الغَرْسِ؛ قَالَ العُلَمَاءُ:',
    highlight: 'شَهْرُ الغَرْسِ',
  },
  { start: 798, end: 858, text: 'رَجَبٌ شَهْرُ الزَّرْعِ،', highlight: 'شَهْرُ الزَّرْعِ' },
  { start: 858, end: 916, text: 'وَشَعْبَانُ شَهْرُ السَّقْيِ،', highlight: 'شَهْرُ السَّقْيِ' },
  { start: 916, end: 978, text: 'وَرَمَضَانُ شَهْرُ الحَصَادِ.', highlight: 'شَهْرُ الحَصَادِ' },

  // Scene 5 (978 – 1263)
  {
    start: 978,
    end: 1098,
    text: 'ثَالِثاً: لَمْ يَثْبُتْ فِي السُّنَّةِ الصَّحِيحَةِ تَخْصِيصُهُ بِصِيَامٍ أَوْ قِيَامٍ مُعَيَّنٍ،',
    highlight: 'تَخْصِيصُهُ',
  },
  {
    start: 1098,
    end: 1263,
    text: 'بَلْ تُشْرَعُ فِيهِ الطَّاعَاتُ المُطْلَقَةُ كَالِاسْتِغْفَارِ، وَالصَّدَقَةِ، وَصِيَامِ الإِثْنَيْنِ وَالخَمِيسِ.',
    highlight: 'الطَّاعَاتُ المُطْلَقَةُ',
  },

  // Scene 6 (1263 – 1519)
  {
    start: 1263,
    end: 1380,
    text: 'اغْتَنِمْ أَيَّامَ رَجَبٍ بِالتَّوْبَةِ وَتَجْدِيدِ العَهْدِ مَعَ اللَّهِ؛',
    highlight: 'بِالتَّوْبَةِ',
  },
  {
    start: 1380,
    end: 1519,
    text: 'فَمَنْ أَحْسَنَ البِدَايَةَ فِي رَجَبٍ، بَلَغَ رَمَضَانَ بِقَلْبٍ سَلِيمٍ.',
    highlight: 'بِقَلْبٍ سَلِيمٍ',
  },
];

/**
 * Broadcast-quality Cinematic Modern Islamic Storytelling Palette
 */
export const COLORS = {
  paper: '#FAF6EE',
  paperWarm: '#F2EBD9',
  card: '#FFFDF8',
  emerald: '#0F3D3E',
  emeraldMid: '#185A5C',
  emeraldLight: '#2B7A78',
  emeraldSoft: '#D7EBE8',
  gold: '#D4AF37',
  goldBright: '#F0CF65',
  goldSoft: '#FBF1CE',
  mustard: '#F2CC8F',
  coral: '#E07A5F',
  coralSoft: '#FBE5DD',
  ink: '#1D242B',
  inkMuted: '#4E5964',
  gridDot: '#D8CEBA',
  checkGreen: '#1E9E6B',
  skyBlue: '#6FA8DC',
  soil: '#6E473B',
  soilDark: '#4B2E26',
  leaf: '#3D8C5B',
  leafBright: '#63B87E',
} as const;

export const FONTS = {
  display: "'Cairo', sans-serif",
  quran: "'Amiri', serif",
} as const;

export const BORDER_THICK = `4px solid ${COLORS.ink}`;
export const BORDER_MED = `3px solid ${COLORS.ink}`;
export const BORDER_GOLD = `3px solid ${COLORS.gold}`;
export const CARD_SHADOW = `8px 8px 0px ${COLORS.ink}`;
export const CARD_SHADOW_EMERALD = `8px 8px 0px ${COLORS.emerald}`;
export const BADGE_SHADOW = `5px 5px 0px ${COLORS.ink}`;
