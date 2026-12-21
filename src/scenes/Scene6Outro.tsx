import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BORDER_GOLD,
  BORDER_THICK,
  COLORS,
  FONTS,
  SCENE6_DURATION,
} from '../constants';
import { WhipPan } from '../components/WhipPan';
import { CameraRig } from '../components/CameraRig';

export const Scene6Outro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Grand finale card entrance
  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 120, mass: 0.9 },
  });

  // Glowing heart + crescent icon pulse
  const iconPop = spring({
    frame: Math.max(0, frame - 26),
    fps,
    config: { damping: 12, stiffness: 160 },
  });
  const heartBeat = 1 + Math.sin(frame / 14) * 0.06;

  // Quote lines stagger
  const line1 = spring({ frame: Math.max(0, frame - 52), fps, config: { damping: 15, stiffness: 140 } });
  const line2 = spring({ frame: Math.max(0, frame - 96), fps, config: { damping: 15, stiffness: 140 } });
  const badgePop = spring({ frame: Math.max(0, frame - 140), fps, config: { damping: 13, stiffness: 160 } });

  // Memoized rising golden particles (lightweight CSS divs, no per-particle filter)
  const particles = useMemo(
    () =>
      Array.from({ length: 24 }, (_, i) => ({
        id: i,
        leftPct: 6 + ((i * 39) % 88),
        size: 6 + (i % 4) * 3,
        speed: 1.0 + (i % 5) * 0.35,
        phase: (i * 47) % 100,
        opacity: 0.35 + (i % 3) * 0.22,
      })),
    [],
  );

  return (
    <WhipPan durationInFrames={SCENE6_DURATION} enterFrom="right" exitTo="none">
      <CameraRig
        durationInFrames={SCENE6_DURATION}
        zoomFrom={1.0}
        zoomTo={1.055}
        panYFrom={8}
        panYTo={-4}
      >
        <AbsoluteFill
          style={{
            background: `radial-gradient(circle at 50% 42%, ${COLORS.emeraldMid} 0%, ${COLORS.emerald} 68%, #092728 100%)`,
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            paddingBottom: 92,
            fontFamily: FONTS.display,
            overflow: 'hidden',
          }}
        >
          {/* Rising golden particles */}
          {particles.map((p) => {
            const yPct = 108 - ((frame * p.speed * 0.55 + p.phase) % 120);
            return (
              <div
                key={p.id}
                style={{
                  position: 'absolute',
                  left: `${p.leftPct}%`,
                  top: `${yPct}%`,
                  width: p.size,
                  height: p.size,
                  borderRadius: '50%',
                  backgroundColor: p.id % 2 === 0 ? COLORS.goldBright : COLORS.mustard,
                  opacity: p.opacity,
                  pointerEvents: 'none',
                }}
              />
            );
          })}

          {/* Ornamental border frame */}
          <div
            style={{
              position: 'absolute',
              inset: 28,
              border: `2.5px solid rgba(212, 175, 55, 0.52)`,
              borderRadius: 28,
              pointerEvents: 'none',
            }}
          />

          {/* Grand Finale Card */}
          <div
            style={{
              width: '100%',
              maxWidth: 1460,
              backgroundColor: 'rgba(15, 61, 62, 0.72)',
              border: BORDER_THICK,
              borderColor: COLORS.gold,
              borderRadius: 36,
              padding: '48px 66px 54px',
              boxShadow: `0 18px 0px rgba(9, 39, 40, 0.55)`,
              position: 'relative',
              textAlign: 'center',
              transform: `scale(${interpolate(cardPop, [0, 1], [0.88, 1])})`,
              opacity: cardPop,
            }}
          >
            {/* Inner golden hairline */}
            <div
              style={{
                position: 'absolute',
                inset: 14,
                border: BORDER_GOLD,
                borderRadius: 26,
                opacity: 0.55,
                pointerEvents: 'none',
              }}
            />

            {/* Glowing Heart & Crescent Emblem */}
            <div
              style={{
                display: 'flex',
                justifyContent: 'center',
                marginBottom: 22,
                transform: `scale(${interpolate(iconPop, [0, 1], [0.4, 1]) * heartBeat})`,
                opacity: iconPop,
              }}
            >
              <svg width="160" height="140" viewBox="0 0 160 140">
                {/* Soft golden glow circle */}
                <circle cx="80" cy="70" r="62" fill="rgba(240, 207, 101, 0.18)" />
                <circle
                  cx="80"
                  cy="70"
                  r="52"
                  fill="none"
                  stroke={COLORS.goldBright}
                  strokeWidth="2.5"
                  strokeDasharray="6 6"
                />
                {/* Crescent embracing heart */}
                <path
                  d="M 102 28 A 48 48 0 1 0 102 112 A 38 38 0 1 1 102 28 Z"
                  fill={COLORS.goldBright}
                  stroke={COLORS.ink}
                  strokeWidth="3"
                />
                {/* Heart */}
                <path
                  d="M 80 96 C 58 78, 52 56, 66 50 C 74 47, 80 56, 80 56 C 80 56, 86 47, 94 50 C 108 56, 102 78, 80 96 Z"
                  fill={COLORS.coral}
                  stroke={COLORS.card}
                  strokeWidth="3"
                />
              </svg>
            </div>

            {/* Line 1 of quote */}
            <div
              style={{
                fontSize: 58,
                fontWeight: 900,
                color: COLORS.paper,
                lineHeight: 1.4,
                opacity: line1,
                transform: `translateY(${interpolate(line1, [0, 1], [22, 0])}px)`,
              }}
            >
              مَنْ أَحْسَنَ البِدَايَةَ فِي رَجَبٍ،
            </div>

            {/* Line 2 of quote */}
            <div
              style={{
                fontSize: 64,
                fontWeight: 900,
                color: COLORS.goldBright,
                lineHeight: 1.4,
                marginTop: 8,
                opacity: line2,
                transform: `translateY(${interpolate(line2, [0, 1], [24, 0])}px)`,
              }}
            >
              بَلَغَ رَمَضَانَ بِقَلْبٍ سَلِيمٍ
            </div>

            {/* Call to action ribbon */}
            <div
              style={{
                marginTop: 34,
                display: 'inline-block',
                backgroundColor: COLORS.goldBright,
                color: COLORS.ink,
                border: BORDER_THICK,
                borderRadius: 999,
                padding: '12px 44px',
                fontSize: 30,
                fontWeight: 900,
                opacity: badgePop,
                transform: `scale(${interpolate(badgePop, [0, 1], [0.85, 1])})`,
              }}
            >
              اللهم بارك لنا في رجب وشعبان، وبلّغنا رمضان
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </WhipPan>
  );
};
