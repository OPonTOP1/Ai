import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE1_DURATION,
} from '../constants';
import { CalendarIcon, CrescentMoonIcon, StarDoodleIcon } from '../components/Icons';
import { MarkerText } from '../components/MarkerText';
import { WhipPan } from '../components/WhipPan';

// Voiceover cues inside Scene 1 (global 0–348):
// f30: "شهر رجب"
// f74: "يا له من شهر عظيم"
// f141: "فعلاً، هو بوابة للمواسم الإيمانية"
// f240: "وأحد الأشهر الحرم اللي ربنا عظمها في كتابه"
const MONTHS = [
  { name: 'ذو القعدة', color: COLORS.card, textColor: COLORS.ink, highlight: false, delay: 256 },
  { name: 'ذو الحجة', color: COLORS.card, textColor: COLORS.ink, highlight: false, delay: 274 },
  { name: 'مُحرَّم', color: COLORS.card, textColor: COLORS.ink, highlight: false, delay: 292 },
  { name: 'رَجَب', color: COLORS.emerald, textColor: '#FFFFFF', highlight: true, delay: 310 },
];

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const moonPop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 11, stiffness: 140, mass: 0.9 },
  });
  const moonFloat = Math.sin(frame / 18) * 8;
  const moonRot = Math.sin(frame / 28) * 4;

  const titlePop = spring({
    frame: Math.max(0, frame - 30),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.8 },
  });

  const subtitlePop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 14, stiffness: 160, mass: 0.8 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 238),
    fps,
    config: { damping: 10, stiffness: 185, mass: 0.75 },
  });

  const badgeTilt = interpolate(badgePop, [0, 1], [-10, -1.5]);

  return (
    <WhipPan durationInFrames={SCENE1_DURATION} enterFrom="none" exitTo="left">
      <AbsoluteFill
        style={{
          direction: 'rtl',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '40px 96px 150px',
          fontFamily: FONTS.display,
        }}
      >
        {/* Decorative stars */}
        <div
          style={{
            position: 'absolute',
            top: 90,
            right: 210,
            transform: `translateY(${Math.sin(frame / 20) * 10}px) rotate(${frame * 0.4}deg)`,
          }}
        >
          <StarDoodleIcon size={54} color={COLORS.mustard} />
        </div>
        <div
          style={{
            position: 'absolute',
            top: 150,
            left: 240,
            transform: `translateY(${Math.cos(frame / 22) * 12}px) rotate(${-frame * 0.35}deg)`,
          }}
        >
          <StarDoodleIcon size={44} color={COLORS.emerald} />
        </div>

        {/* Golden Crescent */}
        <div
          style={{
            transform: `scale(${moonPop}) translateY(${moonFloat}px) rotate(${moonRot}deg)`,
            marginBottom: 10,
          }}
        >
          <CrescentMoonIcon size={190} />
        </div>

        {/* Main Title - appears right at "شهر رجب" (f30) */}
        <div
          style={{
            transform: `scale(${titlePop}) translateY(${interpolate(titlePop, [0, 1], [36, 0])}px)`,
            fontSize: 108,
            fontWeight: 900,
            color: COLORS.ink,
            lineHeight: 1.15,
            textAlign: 'center',
            marginBottom: 16,
          }}
        >
          شهر{' '}
          <MarkerText delay={74} highlightColor={COLORS.highlighter} heightPct={38}>
            رجب الأصبّ
          </MarkerText>
        </div>

        {/* Subtitle - appears right at "بوابة للمواسم الإيمانية" (f140) */}
        <div
          style={{
            opacity: subtitlePop,
            transform: `translateY(${interpolate(subtitlePop, [0, 1], [22, 0])}px)`,
            fontSize: 40,
            fontWeight: 800,
            color: COLORS.inkMuted,
            marginBottom: 34,
            backgroundColor: COLORS.mustardSoft,
            border: `3px solid ${COLORS.ink}`,
            borderRadius: 16,
            padding: '8px 34px',
            boxShadow: BADGE_SHADOW,
          }}
        >
          بوابة المواسم الإيمانية
        </div>

        {/* Badge - appears right at "أحد الأشهر الحرم" (f238) */}
        <div
          style={{
            transform: `scale(${badgePop}) rotate(${badgeTilt}deg)`,
            backgroundColor: COLORS.coral,
            color: '#FFFFFF',
            border: BORDER_THICK,
            borderRadius: 24,
            padding: '16px 42px',
            fontSize: 42,
            fontWeight: 900,
            boxShadow: CARD_SHADOW,
            display: 'flex',
            alignItems: 'center',
            gap: 16,
            marginBottom: 34,
          }}
        >
          <CalendarIcon size={52} />
          <span>أحد الأشهر الحرم الأربعة</span>
        </div>

        {/* 4 Sacred Month Tags */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 24,
            flexWrap: 'wrap',
          }}
        >
          {MONTHS.map((m, idx) => {
            const tagPop = spring({
              frame: Math.max(0, frame - m.delay),
              fps,
              config: { damping: 10, stiffness: 200, mass: 0.7 },
            });
            const bob = Math.sin(frame / 18 + idx * 1.4) * 5;

            return (
              <div
                key={m.name}
                style={{
                  transform: `scale(${tagPop * (m.highlight ? 1.1 : 1)}) translateY(${bob}px) rotate(${
                    m.highlight ? -3 : idx % 2 === 0 ? 2 : -2
                  }deg)`,
                  backgroundColor: m.color,
                  color: m.textColor,
                  border: BORDER_THICK,
                  borderRadius: 20,
                  padding: m.highlight ? '14px 40px' : '12px 30px',
                  fontSize: m.highlight ? 38 : 32,
                  fontWeight: 800,
                  boxShadow: BADGE_SHADOW,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                {m.highlight && <StarDoodleIcon size={28} color={COLORS.highlighter} />}
                <span>{m.name}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};
