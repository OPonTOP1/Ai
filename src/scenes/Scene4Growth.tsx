import React from 'react';
import { AbsoluteFill, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE4_DURATION,
} from '../constants';
import { FruitTreeIcon, SeedIcon, SproutWaterIcon } from '../components/Icons';
import { MarkerText } from '../components/MarkerText';
import { WhipPan } from '../components/WhipPan';

// Voiceover cues inside Scene 4 (global 795–1026, local 0–231):
// f0   (26.5s): "وزي ما بيقول العلماء"
// f83  (29.3s): "رجب شهر الزرع"
// f129 (30.8s): "وشعبان السقي"
// f171 (32.2s): "ورمضان الحصاد"
const STAGES_DATA = [
  {
    month: 'رَجَب',
    label: 'شهر الزرع',
    desc: 'البداية والغرس',
    bg: COLORS.mustardSoft,
    accent: COLORS.mustard,
    delay: 80,
    icon: 'seed' as const,
  },
  {
    month: 'شَعْبَان',
    label: 'شهر السقي',
    desc: 'الاستمرار والرعاية',
    bg: COLORS.skySoft,
    accent: COLORS.sky,
    delay: 126,
    icon: 'water' as const,
  },
  {
    month: 'رَمَضَان',
    label: 'شهر الحصاد',
    desc: 'الثمرة والقبول',
    bg: COLORS.emeraldSoft,
    accent: COLORS.emerald,
    delay: 168,
    icon: 'tree' as const,
  },
];

export const Scene4Growth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({ frame: Math.max(0, frame - 4), fps, config: { damping: 13, stiffness: 175 } });

  return (
    <WhipPan durationInFrames={SCENE4_DURATION} enterFrom="right" exitTo="left">
      <AbsoluteFill
        style={{
          direction: 'rtl',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '44px 80px 150px',
          fontFamily: FONTS.display,
        }}
      >
        <div
          style={{
            transform: `scale(${headerPop})`,
            backgroundColor: COLORS.emerald,
            color: '#FFFFFF',
            border: BORDER_THICK,
            borderRadius: 18,
            padding: '8px 34px',
            fontSize: 32,
            fontWeight: 900,
            boxShadow: BADGE_SHADOW,
            marginBottom: 18,
          }}
        >
          ثانياً: شهر الغرس
        </div>

        <div
          style={{
            transform: `scale(${headerPop})`,
            fontSize: 64,
            fontWeight: 900,
            color: COLORS.ink,
            marginBottom: 44,
            textAlign: 'center',
          }}
        >
          رحلة القلب نحو{' '}
          <MarkerText delay={14} highlightColor={COLORS.highlighter} heightPct={40}>
            رمضان
          </MarkerText>
        </div>

        {/* 3-Stage Timeline popping right on each month name */}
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
              config: { damping: 11, stiffness: 170, mass: 0.8 },
            });
            const arrowPop = spring({
              frame: Math.max(0, frame - (item.delay + 20)),
              fps,
              config: { damping: 12, stiffness: 185 },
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
                    padding: '36px 26px',
                    display: 'flex',
                    flexDirection: 'column',
                    alignItems: 'center',
                    textAlign: 'center',
                    minHeight: 410,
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

                  <div style={{ transform: `translateY(${iconFloat}px)`, margin: '14px 0' }}>
                    {item.icon === 'seed' && <SeedIcon size={145} />}
                    {item.icon === 'water' && <SproutWaterIcon size={145} />}
                    {item.icon === 'tree' && <FruitTreeIcon size={145} />}
                  </div>

                  <div>
                    <div style={{ fontSize: 40, fontWeight: 900, color: COLORS.ink, marginBottom: 6 }}>
                      {item.label}
                    </div>
                    <div style={{ fontSize: 26, fontWeight: 700, color: COLORS.inkMuted }}>
                      {item.desc}
                    </div>
                  </div>
                </div>

                {idx < STAGES_DATA.length - 1 && (
                  <div
                    style={{
                      transform: `scale(${arrowPop}) translateX(${Math.sin(frame / 12) * -5}px)`,
                      fontSize: 70,
                      fontWeight: 900,
                      color: COLORS.ink,
                      lineHeight: 1,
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
