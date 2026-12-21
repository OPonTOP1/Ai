import React from 'react';
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE3_DURATION,
  STAGE1_DURATION,
  STAGE2_DURATION,
  STAGE3_DURATION,
} from '../constants';
import {
  CheckCircleIcon,
  FruitTreeIcon,
  ScalesOfDeedsIcon,
  SeedIcon,
  SproutWaterIcon,
  StarDoodleIcon,
  SupplicationHandsIcon,
} from '../components/Icons';
import { MarkerText } from '../components/MarkerText';
import { WhipPan } from '../components/WhipPan';

/**
 * Stage 1: Scales of deeds + Quranic verse banner
 */
const Stage1Quran: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 13, stiffness: 170 } });
  const scalePop = spring({ frame: Math.max(0, frame - 16), fps, config: { damping: 11, stiffness: 140 } });
  const tilt = Math.sin(frame / 18) * 6 * interpolate(frame, [20, 120], [1, 0.25], { extrapolateRight: 'clamp' });

  const versePop = spring({ frame: Math.max(0, frame - 42), fps, config: { damping: 12, stiffness: 160 } });
  const notePop = spring({ frame: Math.max(0, frame - 88), fps, config: { damping: 14, stiffness: 165 } });

  return (
    <WhipPan durationInFrames={STAGE1_DURATION} enterFrom="none" exitTo="left">
      <AbsoluteFill
        style={{
          direction: 'rtl',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 100px',
          fontFamily: FONTS.display,
        }}
      >
        <div
          style={{
            transform: `scale(${headerPop})`,
            backgroundColor: COLORS.coral,
            color: '#FFFFFF',
            border: BORDER_THICK,
            borderRadius: 18,
            padding: '10px 36px',
            fontSize: 34,
            fontWeight: 900,
            boxShadow: BADGE_SHADOW,
            marginBottom: 24,
          }}
        >
          توجيه قرآني عظيم
        </div>

        {/* Illustrated Scales of Deeds */}
        <div style={{ transform: `scale(${scalePop})`, marginBottom: 16 }}>
          <ScalesOfDeedsIcon size={250} tiltDeg={tilt} />
        </div>

        {/* Quranic Verse Banner */}
        <div
          style={{
            transform: `scale(${versePop}) rotate(-1deg)`,
            backgroundColor: COLORS.card,
            border: BORDER_THICK,
            borderRadius: 30,
            padding: '34px 64px',
            boxShadow: CARD_SHADOW,
            maxWidth: 1440,
            textAlign: 'center',
            marginBottom: 34,
          }}
        >
          <div
            style={{
              fontFamily: FONTS.quran,
              fontSize: 78,
              fontWeight: 700,
              color: COLORS.ink,
              lineHeight: 1.5,
            }}
          >
            <MarkerText delay={58} highlightColor={COLORS.highlighter} heightPct={46}>
              ﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنْفُسَكُمْ﴾
            </MarkerText>
          </div>
          <div
            style={{
              marginTop: 12,
              fontSize: 28,
              fontWeight: 700,
              color: COLORS.inkMuted,
            }}
          >
            سورة التوبة — الآية 36
          </div>
        </div>

        {/* Explanatory note */}
        <div
          style={{
            opacity: notePop,
            transform: `translateY(${interpolate(notePop, [0, 1], [24, 0])}px)`,
            fontSize: 38,
            fontWeight: 800,
            color: COLORS.ink,
            textAlign: 'center',
          }}
        >
          الذنب في الأشهر الحرم{' '}
          <span style={{ color: COLORS.coralDark }}>أعظم</span>، والطاعة فيها{' '}
          <span style={{ color: COLORS.emeraldDark }}>أثقل في الميزان</span>
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};

/**
 * Stage 2: Animated growth metaphor timeline
 * رجب (بذرة تُزرع) ➔ شعبان (سقي بالماء) ➔ رمضان (شجرة مثمرة للحصاد)
 */
const STAGES_DATA = [
  {
    month: 'رَجَب',
    label: 'بذرة تُزرع',
    desc: 'البداية والتهيئة',
    bg: COLORS.mustardSoft,
    accent: COLORS.mustard,
    delay: 24,
    icon: 'seed' as const,
  },
  {
    month: 'شَعْبَان',
    label: 'سقي بالماء',
    desc: 'الصبر والاستمرارية',
    bg: COLORS.skySoft,
    accent: COLORS.sky,
    delay: 74,
    icon: 'water' as const,
  },
  {
    month: 'رَمَضَان',
    label: 'شجرة مثمرة للحصاد',
    desc: 'الثمرة والقبول',
    bg: COLORS.emeraldSoft,
    accent: COLORS.emerald,
    delay: 124,
    icon: 'tree' as const,
  },
];

const Stage2GrowthTimeline: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 13, stiffness: 170 } });

  return (
    <WhipPan durationInFrames={STAGE2_DURATION} enterFrom="right" exitTo="left">
      <AbsoluteFill
        style={{
          direction: 'rtl',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 80px',
          fontFamily: FONTS.display,
        }}
      >
        <div
          style={{
            transform: `scale(${headerPop})`,
            fontSize: 64,
            fontWeight: 900,
            color: COLORS.ink,
            marginBottom: 56,
            textAlign: 'center',
          }}
        >
          رحلة القلب نحو{' '}
          <MarkerText delay={16} highlightColor={COLORS.highlighter} heightPct={40}>
            رمضان
          </MarkerText>
        </div>

        {/* 3 Stage Timeline (RTL: Right -> Middle -> Left) */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            width: '100%',
            maxWidth: 1680,
          }}
        >
          {STAGES_DATA.map((item, idx) => {
            const cardPop = spring({
              frame: Math.max(0, frame - item.delay),
              fps,
              config: { damping: 11, stiffness: 155, mass: 0.85 },
            });
            const arrowPop = spring({
              frame: Math.max(0, frame - (item.delay + 28)),
              fps,
              config: { damping: 12, stiffness: 180 },
            });
            const iconFloat = Math.sin(frame / 18 + idx * 1.5) * 6;

            return (
              <React.Fragment key={item.month}>
                <div
                  style={{
                    flex: 1,
                    transform: `scale(${cardPop}) rotate(${idx === 1 ? 0 : idx === 0 ? 1.5 : -1.5}deg)`,
                    backgroundColor: item.bg,
                    border: BORDER_THICK,
                    borderRadius: 32,
                    boxShadow: CARD_SHADOW,
                    padding: '40px 28px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    minHeight: 430,
                    justifyContent: 'space-between',
                  }}
                >
                  <div
                    style={{
                      backgroundColor: item.accent,
                      color: '#FFFFFF',
                      border: BORDER_THICK,
                      borderRadius: 16,
                      padding: '8px 34px',
                      fontSize: 38,
                      fontWeight: 900,
                      boxShadow: BADGE_SHADOW,
                    }}
                  >
                    {item.month}
                  </div>

                  <div style={{ transform: `translateY(${iconFloat}px)`, margin: '18px 0' }}>
                    {item.icon === 'seed' && <SeedIcon size={150} />}
                    {item.icon === 'water' && <SproutWaterIcon size={150} />}
                    {item.icon === 'tree' && <FruitTreeIcon size={150} />}
                  </div>

                  <div>
                    <div style={{ fontSize: 38, fontWeight: 900, color: COLORS.ink, marginBottom: 6 }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.inkMuted }}>
                      {item.desc}
                    </div>
                  </div>
                </div>

                {/* Connecting RTL Arrow (pointing left) */}
                {idx < STAGES_DATA.length - 1 && (
                  <div
                    style={{
                      transform: `scale(${arrowPop}) translateX(${Math.sin(frame / 12) * -5}px)`,
                      fontSize: 72,
                      fontWeight: 900,
                      color: COLORS.ink,
                      lineHeight: 1,
                      padding: '0 4px',
                    }}
                  >
                    ←
                  </div>
                )}
              </React.Fragment>
            );
          })}
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};

/**
 * Stage 3: Checklist sticker card for العبادات المشروعة
 */
const DEEDS = [
  { title: 'الإكثار من الاستغفار والتوبة', tag: 'تطهير للقلب', delay: 36 },
  { title: 'الصدقة وجبر الخواطر', tag: 'بركة في الرزق', delay: 78 },
  { title: 'صيام الإثنين والخميس', tag: 'سُنّة نبوية', delay: 120 },
];

const Stage3Checklist: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cardPop = spring({ frame: Math.max(0, frame - 8), fps, config: { damping: 12, stiffness: 155 } });
  const handsPop = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 11, stiffness: 145 } });

  return (
    <WhipPan durationInFrames={STAGE3_DURATION} enterFrom="right" exitTo="left">
      <AbsoluteFill
        style={{
          direction: 'rtl',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 100px',
          fontFamily: FONTS.display,
        }}
      >
        <div
          style={{
            transform: `scale(${cardPop}) rotate(-0.8deg)`,
            backgroundColor: COLORS.card,
            border: BORDER_THICK,
            borderRadius: 36,
            boxShadow: `12px 12px 0px ${COLORS.ink}`,
            width: '100%',
            maxWidth: 1320,
            padding: '54px 68px',
            position: 'relative',
          }}
        >
          {/* Floating Sticker Header */}
          <div
            style={{
              position: 'absolute',
              top: -34,
              right: 52,
              backgroundColor: COLORS.mustard,
              border: BORDER_THICK,
              borderRadius: 20,
              padding: '10px 40px',
              fontSize: 40,
              fontWeight: 900,
              color: COLORS.ink,
              boxShadow: BADGE_SHADOW,
              transform: 'rotate(1.8deg)',
            }}
          >
            العبادات المشروعة
          </div>

          {/* Floating supplication hands icon */}
          <div
            style={{
              position: 'absolute',
              top: -58,
              left: 48,
              transform: `scale(${handsPop}) rotate(-6deg)`,
            }}
          >
            <SupplicationHandsIcon size={136} />
          </div>

          <div
            style={{
              marginTop: 28,
              display: 'flex',
              flexDirection: 'column',
              gap: 30,
            }}
          >
            {DEEDS.map((deed) => {
              const rowPop = spring({
                frame: Math.max(0, frame - deed.delay),
                fps,
                config: { damping: 11, stiffness: 175, mass: 0.8 },
              });
              const checkPop = spring({
                frame: Math.max(0, frame - (deed.delay + 12)),
                fps,
                config: { damping: 9, stiffness: 220, mass: 0.7 },
              });

              return (
                <div
                  key={deed.title}
                  style={{
                    transform: `scale(${rowPop}) translateX(${interpolate(rowPop, [0, 1], [60, 0])}px)`,
                    backgroundColor: COLORS.emeraldSoft,
                    border: BORDER_THICK,
                    borderRadius: 24,
                    padding: '24px 34px',
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    boxShadow: BADGE_SHADOW,
                  }}
                >
                  <div style={{ display: 'flex', alignItems: 'center', gap: 24 }}>
                    <div style={{ transform: `scale(${checkPop})` }}>
                      <CheckCircleIcon size={64} />
                    </div>
                    <div style={{ fontSize: 46, fontWeight: 900, color: COLORS.ink }}>
                      {deed.title}
                    </div>
                  </div>
                  <div
                    style={{
                      backgroundColor: COLORS.card,
                      border: `3px solid ${COLORS.ink}`,
                      borderRadius: 14,
                      padding: '8px 22px',
                      fontSize: 26,
                      fontWeight: 800,
                      color: COLORS.emeraldDark,
                    }}
                  >
                    {deed.tag}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Corner doodle star */}
          <div style={{ position: 'absolute', bottom: -26, left: 36 }}>
            <StarDoodleIcon size={54} color={COLORS.coral} />
          </div>
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};

export const Scene3Sequence: React.FC = () => {
  return (
    <WhipPan durationInFrames={SCENE3_DURATION} enterFrom="right" exitTo="left">
      <AbsoluteFill>
        <Sequence from={0} durationInFrames={STAGE1_DURATION} name="Stage 1 - Quran & Scales">
          <Stage1Quran />
        </Sequence>
        <Sequence
          from={STAGE1_DURATION}
          durationInFrames={STAGE2_DURATION}
          name="Stage 2 - Growth Timeline"
        >
          <Stage2GrowthTimeline />
        </Sequence>
        <Sequence
          from={STAGE1_DURATION + STAGE2_DURATION}
          durationInFrames={STAGE3_DURATION}
          name="Stage 3 - Worship Checklist"
        >
          <Stage3Checklist />
        </Sequence>
      </AbsoluteFill>
    </WhipPan>
  );
};
