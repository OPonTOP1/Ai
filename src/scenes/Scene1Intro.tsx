import React, { useMemo } from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_MED,
  BORDER_THICK,
  COLORS,
  FONTS,
  SCENE1_DURATION,
} from '../constants';
import { WhipPan } from '../components/WhipPan';
import { CameraRig } from '../components/CameraRig';
import { MarkerText } from '../components/MarkerText';

const SACRED_MONTHS = [
  { name: 'ذو القعدة', highlight: false, x: 165, y: 290, delay: 138 },
  { name: 'ذو الحجة', highlight: false, x: 165, y: 470, delay: 152 },
  { name: 'مُحَرَّم', highlight: false, x: 1755, y: 290, delay: 166 },
  { name: 'رَجَب', highlight: true, x: 1755, y: 470, delay: 180 },
];

export const Scene1Intro: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title entrance
  const titlePop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 14, stiffness: 170, mass: 0.7 },
  });

  // Door opening progress (revealing light rays & crescent)
  const doorOpen = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 16, stiffness: 90, mass: 1.0 },
  });

  const leftLeafScaleX = interpolate(doorOpen, [0, 1], [1, 0.18]);
  const rightLeafScaleX = interpolate(doorOpen, [0, 1], [1, 0.18]);
  const rayOpacity = interpolate(doorOpen, [0, 0.7, 1], [0, 0.55, 0.85]);

  // Crescent gentle float & entrance
  const crescentScale = interpolate(doorOpen, [0, 1], [0.4, 1]);
  const crescentFloat = Math.sin(frame / 28) * 7;

  // Subtitle pill entrance
  const subPop = spring({
    frame: Math.max(0, frame - 74),
    fps,
    config: { damping: 15, stiffness: 160 },
  });

  // Memoized golden sparkles inside the doorway
  const sparkles = useMemo(
    () =>
      Array.from({ length: 14 }, (_, i) => ({
        id: i,
        angle: (i / 14) * Math.PI * 2,
        radius: 65 + (i % 3) * 38,
        size: 6 + (i % 3) * 3,
        speed: 0.03 + (i % 4) * 0.008,
      })),
    [],
  );

  const glowPulse = 0.88 + Math.sin(frame / 18) * 0.12;

  return (
    <WhipPan durationInFrames={SCENE1_DURATION} enterFrom="none" exitTo="left">
      <CameraRig
        durationInFrames={SCENE1_DURATION}
        zoomFrom={1.0}
        zoomTo={1.05}
        panYFrom={10}
        panYTo={-8}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'flex-start',
            paddingTop: 58,
            fontFamily: FONTS.display,
          }}
        >
          {/* Top Eyebrow */}
          <div
            style={{
              backgroundColor: COLORS.emerald,
              color: COLORS.goldBright,
              border: BORDER_MED,
              borderRadius: 999,
              padding: '8px 30px',
              fontSize: 26,
              fontWeight: 800,
              boxShadow: BADGE_SHADOW,
              transform: `translateY(${interpolate(titlePop, [0, 1], [-22, 0])}px)`,
              opacity: titlePop,
              marginBottom: 14,
            }}
          >
            الأشهر الحرم • رحلة إيمانية
          </div>

          {/* Main Kinetic Headline */}
          <h1
            style={{
              margin: 0,
              fontSize: 82,
              fontWeight: 900,
              color: COLORS.ink,
              lineHeight: 1.15,
              textAlign: 'center',
              transform: `scale(${interpolate(titlePop, [0, 1], [0.88, 1])})`,
              opacity: titlePop,
            }}
          >
            شَهْرُ{' '}
            <MarkerText delay={16} highlightColor={COLORS.goldBright} heightPct={46}>
              رَجَبٍ الأَصَبِّ
            </MarkerText>
          </h1>

          {/* Central Ornate Golden Arched Doorway ("بوابة المواسم") */}
          <div
            style={{
              position: 'relative',
              width: 520,
              height: 495,
              marginTop: 22,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
            }}
          >
            <svg width="520" height="495" viewBox="0 0 520 495">
              <defs>
                <radialGradient id="doorGlow" cx="50%" cy="46%" r="54%">
                  <stop offset="0%" stopColor="#FFF5C4" />
                  <stop offset="48%" stopColor={COLORS.goldBright} />
                  <stop offset="100%" stopColor={COLORS.emerald} />
                </radialGradient>
                <clipPath id="archClip">
                  <path d="M 105 455 L 105 225 C 105 125, 195 70, 260 40 C 325 70, 415 125, 415 225 L 415 455 Z" />
                </clipPath>
              </defs>

              {/* Soft outer pedestal shadow */}
              <ellipse cx="260" cy="466" rx="205" ry="18" fill="rgba(29,36,43,0.16)" />

              {/* Outer emerald stone arch frame */}
              <path
                d="M 62 458 L 62 216 C 62 96, 178 36, 260 8 C 342 36, 458 96, 458 216 L 458 458 Z"
                fill={COLORS.emerald}
                stroke={COLORS.ink}
                strokeWidth="5"
              />
              {/* Antique gold inner trim arch */}
              <path
                d="M 86 456 L 86 220 C 86 112, 188 56, 260 26 C 332 56, 434 112, 434 220 L 434 456 Z"
                fill="none"
                stroke={COLORS.gold}
                strokeWidth="7"
              />

              {/* Interior glowing doorway */}
              <g clipPath="url(#archClip)">
                <rect x="95" y="30" width="330" height="435" fill="url(#doorGlow)" />

                {/* Rotating light rays */}
                <g
                  transform={`translate(260, 230) rotate(${frame * 0.25})`}
                  opacity={rayOpacity * glowPulse}
                >
                  {Array.from({ length: 12 }, (_, idx) => {
                    const ang = idx * 30;
                    return (
                      <polygon
                        key={idx}
                        points="0,0 -18,-290 18,-290"
                        fill="#FFF9DC"
                        opacity={idx % 2 === 0 ? 0.55 : 0.25}
                        transform={`rotate(${ang})`}
                      />
                    );
                  })}
                </g>

                {/* Radiant Crescent Moon inside arch */}
                <g
                  transform={`translate(260, ${218 + crescentFloat}) scale(${crescentScale})`}
                  opacity={doorOpen}
                >
                  <circle cx="0" cy="0" r="68" fill="rgba(255,245,196,0.45)" />
                  <path
                    d="M 22 -50 A 56 56 0 1 0 22 50 A 42 42 0 1 1 22 -50 Z"
                    fill={COLORS.card}
                    stroke={COLORS.ink}
                    strokeWidth="3.5"
                  />
                  {/* Small star beside crescent */}
                  <polygon
                    points="34,-26 39,-14 52,-12 42,-3 45,10 34,3 23,10 26,-3 16,-12 29,-14"
                    fill={COLORS.goldBright}
                    stroke={COLORS.ink}
                    strokeWidth="2"
                  />
                </g>

                {/* Floating golden sparkles */}
                {sparkles.map((sp) => {
                  const sx = 260 + Math.cos(sp.angle + frame * sp.speed) * sp.radius;
                  const sy = 235 + Math.sin(sp.angle + frame * sp.speed) * (sp.radius * 0.9);
                  const twinkle = 0.4 + 0.6 * Math.abs(Math.sin(frame * 0.08 + sp.id));
                  return (
                    <circle
                      key={sp.id}
                      cx={sx}
                      cy={sy}
                      r={sp.size * 0.55}
                      fill="#FFFDF2"
                      opacity={doorOpen * twinkle}
                    />
                  );
                })}

                {/* Left Door Leaf (hinged at x=105) */}
                <g transform={`translate(105, 0) scale(${leftLeafScaleX}, 1)`}>
                  <rect
                    x="0"
                    y="40"
                    width="155"
                    height="420"
                    fill={COLORS.emeraldMid}
                    stroke={COLORS.ink}
                    strokeWidth="4"
                  />
                  <rect
                    x="18"
                    y="150"
                    width="119"
                    height="270"
                    rx="12"
                    fill={COLORS.emerald}
                    stroke={COLORS.gold}
                    strokeWidth="4"
                  />
                  <circle cx="132" cy="295" r="10" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="2.5" />
                </g>

                {/* Right Door Leaf (hinged at x=415) */}
                <g transform={`translate(415, 0) scale(${rightLeafScaleX}, 1)`}>
                  <rect
                    x="-155"
                    y="40"
                    width="155"
                    height="420"
                    fill={COLORS.emeraldMid}
                    stroke={COLORS.ink}
                    strokeWidth="4"
                  />
                  <rect
                    x="-137"
                    y="150"
                    width="119"
                    height="270"
                    rx="12"
                    fill={COLORS.emerald}
                    stroke={COLORS.gold}
                    strokeWidth="4"
                  />
                  <circle cx="-132" cy="295" r="10" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="2.5" />
                </g>
              </g>

              {/* Arch inner border overlay */}
              <path
                d="M 105 455 L 105 225 C 105 125, 195 70, 260 40 C 325 70, 415 125, 415 225 L 415 455 Z"
                fill="none"
                stroke={COLORS.ink}
                strokeWidth="4"
              />

              {/* Doorway threshold steps */}
              <rect
                x="44"
                y="452"
                width="432"
                height="22"
                rx="6"
                fill={COLORS.mustard}
                stroke={COLORS.ink}
                strokeWidth="4"
              />
            </svg>

            {/* Floating "بوابة المواسم" ribbon overlapping bottom step */}
            <div
              style={{
                position: 'absolute',
                bottom: 24,
                backgroundColor: COLORS.card,
                color: COLORS.emerald,
                border: BORDER_THICK,
                borderRadius: 16,
                padding: '8px 34px',
                fontSize: 34,
                fontWeight: 900,
                boxShadow: BADGE_SHADOW,
                opacity: subPop,
                transform: `translateY(${interpolate(subPop, [0, 1], [18, 0])}px)`,
              }}
            >
              بَوَّابَةُ المَوَاسِمِ الإِيمَانِيَّةِ
            </div>
          </div>

          {/* 4 Floating Sacred Month Medallions */}
          {SACRED_MONTHS.map((m, idx) => {
            const pop = spring({
              frame: Math.max(0, frame - m.delay),
              fps,
              config: { damping: 12, stiffness: 180, mass: 0.7 },
            });
            const bob = Math.sin(frame / 22 + idx * 1.4) * 8;
            const pulse = m.highlight ? 1 + Math.sin(frame / 14) * 0.045 : 1;

            return (
              <div
                key={m.name}
                style={{
                  position: 'absolute',
                  left: m.x,
                  top: m.y + bob,
                  transform: `translate(-50%, -50%) scale(${interpolate(pop, [0, 1], [0.4, 1]) * pulse})`,
                  opacity: pop,
                  width: m.highlight ? 255 : 225,
                  height: m.highlight ? 116 : 98,
                  borderRadius: 999,
                  backgroundColor: m.highlight ? COLORS.goldBright : COLORS.card,
                  border: m.highlight ? `5px solid ${COLORS.ink}` : BORDER_THICK,
                  boxShadow: m.highlight
                    ? `0 0 0 6px rgba(212,175,55,0.45), 8px 8px 0px ${COLORS.emerald}`
                    : `6px 6px 0px ${COLORS.ink}`,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  justifyContent: 'center',
                }}
              >
                <span
                  style={{
                    fontSize: m.highlight ? 46 : 34,
                    fontWeight: 900,
                    color: COLORS.ink,
                    lineHeight: 1.1,
                  }}
                >
                  {m.name}
                </span>
                {m.highlight && (
                  <span
                    style={{
                      fontSize: 18,
                      fontWeight: 800,
                      color: COLORS.emerald,
                      marginTop: 2,
                    }}
                  >
                    ★ الشهر الحرام الفرد
                  </span>
                )}
              </div>
            );
          })}

          {/* Subtle golden progress caption near top-right */}
          <div
            style={{
              position: 'absolute',
              top: 66,
              right: 68,
              opacity: interpolate(frame, [130, 160], [0, 1], {
                easing: Easing.out(Easing.cubic),
                extrapolateRight: 'clamp',
              }),
              backgroundColor: COLORS.goldSoft,
              border: BORDER_MED,
              borderRadius: 14,
              padding: '8px 20px',
              fontSize: 24,
              fontWeight: 800,
              color: COLORS.emerald,
            }}
          >
            الأشهر الحرم: 4 أشهر
          </div>
        </AbsoluteFill>
      </CameraRig>
    </WhipPan>
  );
};
