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

const MONTHS = [
  { name: 'ذو القعدة', color: COLORS.card, textColor: COLORS.ink, highlight: false, delay: 92 },
  { name: 'ذو الحجة', color: COLORS.card, textColor: COLORS.ink, highlight: false, delay: 112 },
  { name: 'مُحرَّم', color: COLORS.card, textColor: COLORS.ink, highlight: false, delay: 132 },
  { name: 'رَجَب', color: COLORS.emerald, textColor: '#FFFFFF', highlight: true, delay: 152 },
];

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const moonPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 11, stiffness: 140, mass: 0.9 },
  });
  const moonFloat = Math.sin(frame / 18) * 8;
  const moonRot = Math.sin(frame / 28) * 4;

  const titlePop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.8 },
  });

  const subtitlePop = spring({
    frame: Math.max(0, frame - 34),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.8 },
  });

  const badgePop = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 9, stiffness: 180, mass: 0.75 },
  });

  const badgeTilt = interpolate(badgePop, [0, 1], [-12, -2]);

  return (
    <WhipPan durationInFrames={SCENE1_DURATION} enterFrom="none" exitTo="left">
      <AbsoluteFill
        style={{
          direction: 'rtl',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '48px 96px',
          fontFamily: FONTS.display,
        }}
      >
        {/* Floating decorative stars */}
        <div
          style={{
            position: 'absolute',
            top: 110,
            right: 220,
            transform: `translateY(${Math.sin(frame / 20) * 10}px) rotate(${frame * 0.4}deg)`,
          }}
        >
          <StarDoodleIcon size={58} color={COLORS.mustard} />
        </div>
        <div
          style={{
            position: 'absolute',
            top: 165,
            left: 250,
            transform: `translateY(${Math.cos(frame / 22) * 12}px) rotate(${-frame * 0.35}deg)`,
          }}
        >
          <StarDoodleIcon size={46} color={COLORS.emerald} />
        </div>
        <div
          style={{
            position: 'absolute',
            bottom: 140,
            right: 170,
            transform: `translateY(${Math.sin(frame / 24 + 1) * 9}px)`,
          }}
        >
          <StarDoodleIcon size={40} color={COLORS.coral} />
        </div>

        {/* Glowing golden crescent */}
        <div
          style={{
            transform: `scale(${moonPop}) translateY(${moonFloat}px) rotate(${moonRot}deg)`,
            marginBottom: 14,
          }}
        >
          <CrescentMoonIcon size={210} />
        </div>

        {/* Main energetic pop-in title */}
        <div
          style={{
            transform: `scale(${titlePop}) translateY(${interpolate(titlePop, [0, 1], [40, 0])}px)`,
            fontSize: 108,
            fontWeight: 900,
            color: COLORS.ink,
            lineHeight: 1.15,
            textAlign: 'center',
            marginBottom: 18,
          }}
        >
          شهر{' '}
          <MarkerText delay={26} highlightColor={COLORS.highlighter} heightPct={38}>
            رجب الأصبّ
          </MarkerText>
        </div>

        {/* Subtle kicker line */}
        <div
          style={{
            opacity: subtitlePop,
            transform: `translateY(${interpolate(subtitlePop, [0, 1], [20, 0])}px)`,
            fontSize: 34,
            fontWeight: 700,
            color: COLORS.inkMuted,
            marginBottom: 42,
          }}
        >
          موسم الخير وبداية الاستعداد للقلوب
        </div>

        {/* Bouncing badge: أحد الأشهر الحرم الأربعة */}
        <div
          style={{
            transform: `scale(${badgePop}) rotate(${badgeTilt}deg)`,
            backgroundColor: COLORS.coral,
            color: '#FFFFFF',
            border: BORDER_THICK,
            borderRadius: 24,
            padding: '18px 46px',
            fontSize: 44,
            fontWeight: 900,
            boxShadow: CARD_SHADOW,
            display: 'flex',
            alignItems: 'center',
            gap: 18,
            marginBottom: 48,
          }}
        >
          <CalendarIcon size={58} />
          <span>أحد الأشهر الحرم الأربعة</span>
        </div>

        {/* 4 Floating Month Tags */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: 28,
            flexWrap: 'wrap',
          }}
        >
          {MONTHS.map((m, idx) => {
            const tagPop = spring({
              frame: Math.max(0, frame - m.delay),
              fps,
              config: { damping: 10, stiffness: 190, mass: 0.7 },
            });
            const bob = Math.sin(frame / 18 + idx * 1.4) * 7;

            return (
              <div
                key={m.name}
                style={{
                  transform: `scale(${tagPop * (m.highlight ? 1.12 : 1)}) translateY(${bob}px) rotate(${
                    m.highlight ? -3 : idx % 2 === 0 ? 2 : -2
                  }deg)`,
                  backgroundColor: m.color,
                  color: m.textColor,
                  border: BORDER_THICK,
                  borderRadius: 20,
                  padding: m.highlight ? '18px 44px' : '16px 34px',
                  fontSize: m.highlight ? 42 : 34,
                  fontWeight: 800,
                  boxShadow: BADGE_SHADOW,
                  display: 'flex',
                  alignItems: 'center',
                  gap: 10,
                }}
              >
                {m.highlight && <StarDoodleIcon size={30} color={COLORS.highlighter} />}
                <span>{m.name}</span>
              </div>
            );
          })}
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};
