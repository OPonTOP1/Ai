export const AUDIO_DURATION_SECONDS = 50.128958;
export const FPS = 30;
export const WIDTH = 1920;
export const HEIGHT = 1080;

export const TOTAL_FRAMES = Math.ceil(AUDIO_DURATION_SECONDS * FPS); // 1504

/**
 * Exact frame-synced scene boundaries derived from listening to public/voiceover.mp3:
 *
 * Scene 1 (00:00.0 – 00:11.6): شهر رجب، بوابة المواسم الإيمانية، أحد الأشهر الحرم
 * Scene 2 (00:11.6 – 00:19.0): الترجيب = التعظيم، وإيقاف القتال قديماً
 * Scene 3 (00:19.0 – 00:26.5): تعظيم الحرمات: الحسنة مضاعفة والذنب أعظم
 * Scene 4 (00:26.5 – 00:34.2): رجب الزرع، شعبان السقي، رمضان الحصاد
 * Scene 5 (00:34.2 – 00:43.0): لا تخصيص بصيام أو قيام، والطاعات المطلقة مستحبة
 * Scene 6 (00:43.0 – 00:50.1): التوبة وتجديد العهد للوصول لرمضان بقلب سليم
 */
export const SCENE1_START = 0;
export const SCENE1_END = 348;
export const SCENE1_DURATION = SCENE1_END - SCENE1_START; // 348

export const SCENE2_START = SCENE1_END; // 348
export const SCENE2_END = 570;
export const SCENE2_DURATION = SCENE2_END - SCENE2_START; // 222

export const SCENE3_START = SCENE2_END; // 570
export const SCENE3_END = 795;
export const SCENE3_DURATION = SCENE3_END - SCENE3_START; // 225

export const SCENE4_START = SCENE3_END; // 795
export const SCENE4_END = 1026;
export const SCENE4_DURATION = SCENE4_END - SCENE4_START; // 231

export const SCENE5_START = SCENE4_END; // 1026
export const SCENE5_END = 1290;
export const SCENE5_DURATION = SCENE5_END - SCENE5_START; // 264

export const SCENE6_START = SCENE5_END; // 1290
export const SCENE6_END = TOTAL_FRAMES; // 1504
export const SCENE6_DURATION = SCENE6_END - SCENE6_START; // 214

export interface SubtitleCue {
  start: number;
  end: number;
  text: string;
  highlight?: string;
}

export const SUBTITLE_CUES: SubtitleCue[] = [
  { start: 28, end: 74, text: 'شهر رجب..', highlight: 'رجب' },
  { start: 74, end: 141, text: 'يا له من شهر عظيم!', highlight: 'عظيم' },
  { start: 141, end: 240, text: 'فعلاً، هو بوابة للمواسم الإيمانية', highlight: 'بوابة' },
  { start: 240, end: 348, text: 'وأحد الأشهر الحرم اللي ربنا عظّمها في كتابه', highlight: 'الأشهر الحرم' },
  { start: 348, end: 441, text: 'سُمّي رجب من «الترجيب» يعني «التعظيم»', highlight: 'التعظيم' },
  { start: 441, end: 570, text: 'العرب زمان كانوا بيعظموه ويوقفوا فيه القتال', highlight: 'القتال' },
  { start: 570, end: 666, text: 'أهم حاجة نعرفها فيه هي تعظيم الحرمات', highlight: 'تعظيم الحرمات' },
  { start: 666, end: 730, text: 'الحسنة فيه مضاعفة', highlight: 'مضاعفة' },
  { start: 730, end: 795, text: 'والذنب إثمه أعظم', highlight: 'أعظم' },
  { start: 795, end: 878, text: 'وزي ما بيقول العلماء:', highlight: 'العلماء' },
  { start: 878, end: 924, text: 'رجب شهر الزرع', highlight: 'الزرع' },
  { start: 924, end: 966, text: 'وشعبان السقي', highlight: 'السقي' },
  { start: 966, end: 1026, text: 'ورمضان الحصاد', highlight: 'الحصاد' },
  {
    start: 1026,
    end: 1155,
    text: 'صحيح مفيش سُنّة صحيحة بتخصيصه بصيام أو قيام معيّن',
    highlight: 'مفيش سُنّة صحيحة',
  },
  {
    start: 1155,
    end: 1290,
    text: 'لكن الطاعات المطلقة زي الاستغفار والصدقة دايماً مستحبة',
    highlight: 'الاستغفار والصدقة',
  },
  {
    start: 1290,
    end: 1404,
    text: 'اغتنموا رجب بالتوبة وتجديد العهد مع ربنا',
    highlight: 'بالتوبة',
  },
  {
    start: 1404,
    end: 1504,
    text: 'عشان نوصل لرمضان بقلبٍ سليم',
    highlight: 'بقلبٍ سليم',
  },
];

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
