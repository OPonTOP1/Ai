import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE2_DURATION,
} from '../constants';
import { WhipPan } from '../components/WhipPan';
import { CameraRig } from '../components/CameraRig';
import { SceneBadge } from '../components/SceneBadge';
import { MarkerText } from '../components/MarkerText';

export const Scene2Meaning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scroll/dictionary card entrance
  const cardPop = spring({
    frame: Math.max(0, frame - 8),
    fps,
    config: { damping: 14, stiffness: 150, mass: 0.8 },
  });

  // Morph transition from "الترجيب" to "التعظيم"
  const morphProgress = spring({
    frame: Math.max(0, frame - 68),
    fps,
    config: { damping: 14, stiffness: 110, mass: 0.8 },
  });

  const firstWordOpacity = interpolate(morphProgress, [0, 0.45], [1, 0.25], {
    extrapolateRight: 'clamp',
  });
  const firstWordScale = interpolate(morphProgress, [0, 1], [1.04, 0.84]);
  const secondWordOpacity = interpolate(morphProgress, [0.3, 1], [0, 1], {
    extrapolateLeft: 'clamp',
  });
  const secondWordScale = interpolate(morphProgress, [0, 1], [0.78, 1.05]);

  // Peace shield + lowering swords animation
  const shieldPop = spring({
    frame: Math.max(0, frame - 106),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.8 },
  });

  const swordLower = interpolate(frame, [118, 178], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  const swordDropY = interpolate(swordLower, [0, 1], [0, 52]);
  const swordLeftRot = interpolate(swordLower, [0, 1], [-42, -74]);
  const swordRightRot = interpolate(swordLower, [0, 1], [42, 74]);

  const peaceBadgePop = spring({
    frame: Math.max(0, frame - 165),
    fps,
    config: { damping: 12, stiffness: 190 },
  });

  return (
    <WhipPan durationInFrames={SCENE2_DURATION} enterFrom="right" exitTo="left">
      <CameraRig
        durationInFrames={SCENE2_DURATION}
        zoomFrom={1.0}
        zoomTo={1.045}
        panXFrom={-10}
        panXTo={10}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 58,
            paddingLeft: 86,
            paddingRight: 86,
            fontFamily: FONTS.display,
          }}
        >
          <SceneBadge label="أصل التسمية: لِمَ سُمِّيَ رَجَباً؟" delay={4} />

          {/* Two-column editorial layout */}
          <div
            style={{
              display: 'flex',
              flexDirection: 'row',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              marginTop: 52,
              gap: 54,
            }}
          >
            {/* RIGHT column (RTL first): Dictionary / Scroll Card */}
            <div
              style={{
                flex: 1.08,
                backgroundColor: COLORS.card,
                border: BORDER_THICK,
                borderRadius: 28,
                padding: '42px 46px',
                boxShadow: CARD_SHADOW,
                position: 'relative',
                transform: `translateX(${interpolate(cardPop, [0, 1], [60, 0])}px) scale(${interpolate(
                  cardPop,
                  [0, 1],
                  [0.92, 1],
                )})`,
                opacity: cardPop,
              }}
            >
              {/* Decorative scroll header bar */}
              <div
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  borderBottom: `3px dashed rgba(29,36,43,0.18)`,
                  paddingBottom: 18,
                  marginBottom: 28,
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                  <svg width="40" height="40" viewBox="0 0 40 40">
                    <rect
                      x="4"
                      y="6"
                      width="32"
                      height="28"
                      rx="5"
                      fill={COLORS.goldSoft}
                      stroke={COLORS.ink}
                      strokeWidth="3"
                    />
                    <line x1="11" y1="15" x2="29" y2="15" stroke={COLORS.emerald} strokeWidth="3" strokeLinecap="round" />
                    <line x1="11" y1="23" x2="24" y2="23" stroke={COLORS.emerald} strokeWidth="3" strokeLinecap="round" />
                  </svg>
                  <span style={{ fontSize: 28, fontWeight: 800, color: COLORS.emerald }}>
                    معجم اللغة • الجذر اللغوي
                  </span>
                </div>
                <span
                  style={{
                    backgroundColor: COLORS.goldSoft,
                    border: `2.5px solid ${COLORS.ink}`,
                    borderRadius: 999,
                    padding: '4px 18px',
                    fontSize: 22,
                    fontWeight: 800,
                    color: COLORS.ink,
                  }}
                >
                  ر - ج - ب
                </span>
              </div>

              {/* Morphing words */}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: 16 }}>
                <div
                  style={{
                    fontSize: 82,
                    fontWeight: 900,
                    color: COLORS.inkMuted,
                    opacity: firstWordOpacity,
                    transform: `scale(${firstWordScale})`,
                    lineHeight: 1.1,
                  }}
                >
                  التَّرْجِيب
                </div>

                {/* Animated downward equals arrow */}
                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    gap: 16,
                    opacity: interpolate(morphProgress, [0, 0.4, 1], [0.2, 1, 1]),
                  }}
                >
                  <div style={{ width: 70, height: 3, backgroundColor: COLORS.gold }} />
                  <div
                    style={{
                      width: 52,
                      height: 52,
                      borderRadius: '50%',
                      backgroundColor: COLORS.gold,
                      border: `3px solid ${COLORS.ink}`,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      fontSize: 30,
                      fontWeight: 900,
                      color: COLORS.ink,
                    }}
                  >
                    =
                  </div>
                  <div style={{ width: 70, height: 3, backgroundColor: COLORS.gold }} />
                </div>

                <div
                  style={{
                    fontSize: 94,
                    fontWeight: 900,
                    color: COLORS.emerald,
                    opacity: secondWordOpacity,
                    transform: `scale(${secondWordScale})`,
                    lineHeight: 1.15,
                  }}
                >
                  <MarkerText delay={76} highlightColor={COLORS.goldBright} heightPct={44}>
                    التَّعْظِيم
                  </MarkerText>
                </div>

                <p
                  style={{
                    margin: '18px 0 0 0',
                    fontSize: 30,
                    fontWeight: 700,
                    color: COLORS.inkMuted,
                    textAlign: 'center',
                    lineHeight: 1.5,
                  }}
                >
                  رَجَّبْتُ الشَّيْءَ: أَيْ هِبْتُهُ وَعَظَّمْتُهُ
                </p>
              </div>
            </div>

            {/* LEFT column (RTL second): Crossed Swords lowering behind Golden Peace Shield */}
            <div
              style={{
                flex: 0.92,
                backgroundColor: COLORS.emeraldSoft,
                border: BORDER_THICK,
                borderRadius: 28,
                padding: '32px 30px 38px',
                boxShadow: CARD_SHADOW,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: `translateX(${interpolate(shieldPop, [0, 1], [-60, 0])}px) scale(${interpolate(
                  shieldPop,
                  [0, 1],
                  [0.9, 1],
                )})`,
                opacity: shieldPop,
              }}
            >
              <svg width="420" height="390" viewBox="0 0 420 390">
                {/* Soft glowing halo behind shield */}
                <circle cx="210" cy="195" r="145" fill={COLORS.goldSoft} opacity="0.8" />
                <circle
                  cx="210"
                  cy="195"
                  r="128"
                  fill="none"
                  stroke={COLORS.gold}
                  strokeWidth="3"
                  strokeDasharray="10 10"
                />

                {/* Left Sword lowering behind shield */}
                <g transform={`translate(210, ${220 + swordDropY}) rotate(${swordLeftRot})`}>
                  <rect x="-10" y="-175" width="20" height="150" rx="5" fill="#D5DCE2" stroke={COLORS.ink} strokeWidth="3.5" />
                  <polygon points="-10,-175 0,-205 10,-175" fill="#E9EEF2" stroke={COLORS.ink} strokeWidth="3" />
                  <rect x="-34" y="-25" width="68" height="14" rx="5" fill={COLORS.gold} stroke={COLORS.ink} strokeWidth="3" />
                  <rect x="-8" y="-11" width="16" height="44" rx="4" fill={COLORS.soil} stroke={COLORS.ink} strokeWidth="3" />
                  <circle cx="0" cy="39" r="10" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="3" />
                </g>

                {/* Right Sword lowering behind shield */}
                <g transform={`translate(210, ${220 + swordDropY}) rotate(${swordRightRot})`}>
                  <rect x="-10" y="-175" width="20" height="150" rx="5" fill="#D5DCE2" stroke={COLORS.ink} strokeWidth="3.5" />
                  <polygon points="-10,-175 0,-205 10,-175" fill="#E9EEF2" stroke={COLORS.ink} strokeWidth="3" />
                  <rect x="-34" y="-25" width="68" height="14" rx="5" fill={COLORS.gold} stroke={COLORS.ink} strokeWidth="3" />
                  <rect x="-8" y="-11" width="16" height="44" rx="4" fill={COLORS.soil} stroke={COLORS.ink} strokeWidth="3" />
                  <circle cx="0" cy="39" r="10" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="3" />
                </g>

                {/* Ornate Golden Peace Shield (foreground) */}
                <g transform={`translate(210, 195)`}>
                  <path
                    d="M 0 -122 L 96 -86 C 96 16, 62 90, 0 128 C -62 90, -96 16, -96 -86 Z"
                    fill={COLORS.emerald}
                    stroke={COLORS.ink}
                    strokeWidth="5"
                  />
                  <path
                    d="M 0 -100 L 76 -70 C 76 12, 48 72, 0 104 C -48 72, -76 12, -76 -70 Z"
                    fill="none"
                    stroke={COLORS.goldBright}
                    strokeWidth="5"
                  />
                  {/* Olive / peace crescent emblem inside shield */}
                  <path
                    d="M 18 -38 A 42 42 0 1 0 18 38 A 32 32 0 1 1 18 -38 Z"
                    fill={COLORS.goldBright}
                    stroke={COLORS.ink}
                    strokeWidth="2.5"
                  />
                  <polygon
                    points="26,-16 30,-6 41,-5 33,2 35,13 26,7 17,13 19,2 11,-5 22,-6"
                    fill={COLORS.card}
                  />
                </g>
              </svg>

              {/* Status pill */}
              <div
                style={{
                  marginTop: 10,
                  backgroundColor: COLORS.goldBright,
                  color: COLORS.ink,
                  border: BORDER_THICK,
                  borderRadius: 999,
                  padding: '10px 34px',
                  fontSize: 34,
                  fontWeight: 900,
                  boxShadow: `5px 5px 0px ${COLORS.emerald}`,
                  opacity: peaceBadgePop,
                  transform: `scale(${interpolate(peaceBadgePop, [0, 1], [0.78, 1])})`,
                }}
              >
                🕊️ تُتْرَكُ فِيهِ الحُرُوبُ وَالقِتَالُ
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </WhipPan>
  );
};
