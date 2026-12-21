import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_THICK,
  COLORS,
  FONTS,
  SCENE4_DURATION,
} from '../constants';
import { CrescentMoonIcon, StarDoodleIcon } from '../components/Icons';
import { MarkerText } from '../components/MarkerText';
import { WhipPan } from '../components/WhipPan';

export const Scene4Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Lightweight memoized doodle positions (capped count for clean rendering performance)
  const stars = useMemo(
    () => [
      { top: 110, right: 160, size: 58, color: COLORS.mustard, phase: 0.2 },
      { top: 140, left: 190, size: 52, color: COLORS.emerald, phase: 1.4 },
      { top: 380, right: 110, size: 40, color: COLORS.coral, phase: 2.1 },
      { top: 410, left: 120, size: 44, color: COLORS.mustard, phase: 3.0 },
      { bottom: 130, right: 240, size: 48, color: COLORS.emerald, phase: 0.9 },
      { bottom: 140, left: 250, size: 54, color: COLORS.coral, phase: 2.6 },
    ],
    [],
  );

  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 12, stiffness: 145, mass: 0.9 },
  });

  const moonPop = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 10, stiffness: 130, mass: 0.9 },
  });

  const line1Pop = spring({
    frame: Math.max(0, frame - 24),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.8 },
  });

  const line2Pop = spring({
    frame: Math.max(0, frame - 52),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.8 },
  });

  const ctaPop = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: { damping: 10, stiffness: 175, mass: 0.75 },
  });

  return (
    <WhipPan durationInFrames={SCENE4_DURATION} enterFrom="right" exitTo="none">
      <AbsoluteFill
        style={{
          direction: 'rtl',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          padding: '56px 96px',
          fontFamily: FONTS.display,
        }}
      >
        {/* Floating Stars */}
        {stars.map((s, i) => {
          const y = Math.sin(frame / 18 + s.phase) * 12;
          const rot = Math.sin(frame / 26 + s.phase) * 14;
          const pop = spring({
            frame: Math.max(0, frame - (16 + i * 6)),
            fps,
            config: { damping: 11, stiffness: 160 },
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

        {/* Main uplifting quote card */}
        <div
          style={{
            transform: `scale(${cardPop})`,
            backgroundColor: COLORS.card,
            border: BORDER_THICK,
            borderRadius: 40,
            boxShadow: `12px 12px 0px ${COLORS.ink}`,
            padding: '56px 76px',
            maxWidth: 1460,
            width: '100%',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            textAlign: 'center',
            position: 'relative',
          }}
        >
          {/* Golden Crescent */}
          <div
            style={{
              transform: `scale(${moonPop}) translateY(${Math.sin(frame / 20) * 6}px)`,
              marginBottom: 16,
            }}
          >
            <CrescentMoonIcon size={156} />
          </div>

          <div
            style={{
              opacity: line1Pop,
              transform: `translateY(${interpolate(line1Pop, [0, 1], [28, 0])}px)`,
              fontSize: 72,
              fontWeight: 900,
              color: COLORS.ink,
              lineHeight: 1.32,
              marginBottom: 10,
            }}
          >
            من أحسن البداية في{' '}
            <MarkerText delay={38} highlightColor={COLORS.highlighter} heightPct={42}>
              رجب
            </MarkerText>
            ،
          </div>

          <div
            style={{
              opacity: line2Pop,
              transform: `translateY(${interpolate(line2Pop, [0, 1], [28, 0])}px)`,
              fontSize: 78,
              fontWeight: 900,
              color: COLORS.emeraldDark,
              lineHeight: 1.32,
              marginBottom: 38,
            }}
          >
            بلغ رمضان{' '}
            <MarkerText delay={68} highlightColor={COLORS.emeraldSoft} heightPct={44}>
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
              padding: '16px 46px',
              fontSize: 36,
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
