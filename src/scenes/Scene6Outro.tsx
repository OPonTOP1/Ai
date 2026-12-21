import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_THICK,
  COLORS,
  FONTS,
  SCENE6_DURATION,
} from '../constants';
import { CrescentMoonIcon, StarDoodleIcon } from '../components/Icons';
import { MarkerText } from '../components/MarkerText';
import { WhipPan } from '../components/WhipPan';

// Voiceover cues inside Scene 6 (global 1290–1504, local 0–214):
// f0   (43.0s): "اغتنموا رجب بالتوبة وتجديد العهد مع ربنا"
// f114 (46.8s): "عشان نوصل لرمضان بقلبٍ سليم"
export const Scene6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const stars = useMemo(
    () => [
      { top: 90, right: 150, size: 54, color: COLORS.mustard, phase: 0.2 },
      { top: 120, left: 180, size: 48, color: COLORS.emerald, phase: 1.4 },
      { top: 360, right: 100, size: 38, color: COLORS.coral, phase: 2.1 },
      { top: 390, left: 110, size: 42, color: COLORS.mustard, phase: 3.0 },
      { bottom: 180, right: 220, size: 46, color: COLORS.emerald, phase: 0.9 },
      { bottom: 190, left: 230, size: 50, color: COLORS.coral, phase: 2.6 },
    ],
    [],
  );

  const cardPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 12, stiffness: 155, mass: 0.9 },
  });

  const moonPop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 10, stiffness: 140, mass: 0.9 },
  });

  const line1Pop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 13, stiffness: 170, mass: 0.8 },
  });

  const line2Pop = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.8 },
  });

  const ctaPop = spring({
    frame: Math.max(0, frame - 142),
    fps,
    config: { damping: 10, stiffness: 180, mass: 0.75 },
  });

  return (
    <WhipPan durationInFrames={SCENE6_DURATION} enterFrom="right" exitTo="none">
      <AbsoluteFill
        style={{
          direction: 'rtl',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '44px 96px 150px',
          fontFamily: FONTS.display,
        }}
      >
        {stars.map((s, i) => {
          const y = Math.sin(frame / 18 + s.phase) * 12;
          const rot = Math.sin(frame / 26 + s.phase) * 14;
          const pop = spring({
            frame: Math.max(0, frame - (12 + i * 5)),
            fps,
            config: { damping: 11, stiffness: 165 },
          });
          return (
            <div
              key={i}
              style={{
                position: 'absolute',
                top: s.top,
                bottom: s.bottom,
                left: s.left,
                right: s.right,
                transform: `scale(${pop}) translateY(${y}px) rotate(${rot}deg)`,
              }}
            >
              <StarDoodleIcon size={s.size} color={s.color} />
            </div>
          );
        })}

        <div
          style={{
            transform: `scale(${cardPop})`,
            backgroundColor: COLORS.card,
            border: BORDER_THICK,
            borderRadius: 40,
            boxShadow: `12px 12px 0px ${COLORS.ink}`,
            padding: '48px 72px',
            maxWidth: 1460,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          <div
            style={{
              transform: `scale(${moonPop}) translateY(${Math.sin(frame / 20) * 6}px)`,
              marginBottom: 14,
            }}
          >
            <CrescentMoonIcon size={146} />
          </div>

          <div
            style={{
              opacity: line1Pop,
              transform: `translateY(${interpolate(line1Pop, [0, 1], [24, 0])}px)`,
              fontSize: 64,
              fontWeight: 900,
              color: COLORS.ink,
              lineHeight: 1.35,
              marginBottom: 10,
            }}
          >
            اغتنموا رجب{' '}
            <MarkerText delay={28} highlightColor={COLORS.highlighter} heightPct={42}>
              بالتوبة
            </MarkerText>{' '}
            وتجديد العهد
          </div>

          <div
            style={{
              opacity: line2Pop,
              transform: `translateY(${interpolate(line2Pop, [0, 1], [24, 0])}px)`,
              fontSize: 72,
              fontWeight: 900,
              color: COLORS.emeraldDark,
              lineHeight: 1.35,
              marginBottom: 32,
            }}
          >
            لنصل لرمضان{' '}
            <MarkerText delay={122} highlightColor={COLORS.emeraldSoft} heightPct={44}>
              بقلبٍ سليم
            </MarkerText>
          </div>

          <div
            style={{
              transform: `scale(${ctaPop})`,
              backgroundColor: COLORS.mustard,
              color: COLORS.ink,
              border: BORDER_THICK,
              borderRadius: 22,
              padding: '14px 42px',
              fontSize: 34,
              fontWeight: 900,
              boxShadow: BADGE_SHADOW,
            }}
          >
            اللهم بارك لنا في رجب وشعبان وبلّغنا رمضان
          </div>
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};
