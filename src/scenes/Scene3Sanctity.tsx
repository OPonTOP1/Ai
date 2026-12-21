import React, { useMemo } from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BORDER_GOLD,
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE3_DURATION,
} from '../constants';
import { WhipPan } from '../components/WhipPan';
import { CameraRig } from '../components/CameraRig';
import { SceneBadge } from '../components/SceneBadge';

export const Scene3Sanctity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Scale beam tipping upward toward good deeds (الحسنة مضاعفة)
  const tipSpring = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 80, mass: 1.0 },
  });
  const beamAngle = interpolate(tipSpring, [0, 1], [0, -14]);

  // Cards entrance
  const leftCard = spring({
    frame: Math.max(0, frame - 66),
    fps,
    config: { damping: 14, stiffness: 160 },
  });
  const rightCard = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 14, stiffness: 160 },
  });

  // Quranic verse regal banner entrance
  const versePop = spring({
    frame: Math.max(0, frame - 118),
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.85 },
  });

  // Lightweight floating light particles above the good-deed pan
  const lightParticles = useMemo(
    () =>
      Array.from({ length: 10 }, (_, i) => ({
        id: i,
        offsetX: (i - 4.5) * 14,
        speed: 0.8 + (i % 3) * 0.35,
        phase: i * 11,
        size: 6 + (i % 3) * 2.5,
      })),
    [],
  );

  return (
    <WhipPan durationInFrames={SCENE3_DURATION} enterFrom="right" exitTo="left">
      <CameraRig
        durationInFrames={SCENE3_DURATION}
        zoomFrom={1.0}
        zoomTo={1.045}
        panYFrom={8}
        panYTo={-8}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 52,
            paddingLeft: 80,
            paddingRight: 80,
            fontFamily: FONTS.display,
          }}
        >
          <SceneBadge number="١" label="أولاً: تعظيم الحرمات" delay={4} />

          {/* Centerpiece row: Balance Scale flanked by Good Deed & Sin cards */}
          <div
            style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              marginTop: 32,
              gap: 36,
            }}
          >
            {/* Right card (RTL): الحسنة مضاعفة */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.emeraldSoft,
                border: BORDER_THICK,
                borderRadius: 24,
                padding: '28px 26px',
                boxShadow: CARD_SHADOW,
                textAlign: 'center',
                transform: `translateY(${interpolate(leftCard, [0, 1], [34, 0])}px)`,
                opacity: leftCard,
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: COLORS.emerald,
                  color: COLORS.goldBright,
                  borderRadius: 999,
                  padding: '6px 22px',
                  fontSize: 24,
                  fontWeight: 800,
                  marginBottom: 14,
                }}
              >
                ✨ الأجر والثواب
              </div>
              <div style={{ fontSize: 42, fontWeight: 900, color: COLORS.emerald, lineHeight: 1.25 }}>
                الحَسَنَةُ مُضَاعَفَةٌ
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.inkMuted, marginTop: 8 }}>
                يعظم أجرها لشرف الزمان
              </div>
            </div>

            {/* Center Custom SVG Golden Balance Scale */}
            <div style={{ width: 520, height: 340, flexShrink: 0 }}>
              <svg width="520" height="340" viewBox="0 0 520 340">
                {/* Pedestal base */}
                <ellipse cx="260" cy="316" rx="110" ry="12" fill="rgba(29,36,43,0.16)" />
                <path
                  d="M 185 312 L 335 312 L 315 288 L 205 288 Z"
                  fill={COLORS.emerald}
                  stroke={COLORS.ink}
                  strokeWidth="4"
                />
                {/* Pillar */}
                <rect x="248" y="64" width="24" height="226" rx="6" fill={COLORS.gold} stroke={COLORS.ink} strokeWidth="4" />
                <circle cx="260" cy="60" r="20" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="4" />
                <circle cx="260" cy="60" r="7" fill={COLORS.emerald} />

                {/* Tilting beam */}
                <g transform={`translate(260, 72) rotate(${beamAngle})`}>
                  <rect x="-185" y="-10" width="370" height="20" rx="10" fill={COLORS.gold} stroke={COLORS.ink} strokeWidth="4" />

                  {/* Right pan (الحسنة - heavier with glowing light!) */}
                  <g transform={`translate(160, 0) rotate(${-beamAngle})`}>
                    <line x1="0" y1="0" x2="-46" y2="112" stroke={COLORS.ink} strokeWidth="3" />
                    <line x1="0" y1="0" x2="46" y2="112" stroke={COLORS.ink} strokeWidth="3" />
                    <path
                      d="M -60 112 Q 0 150 60 112 Z"
                      fill={COLORS.goldBright}
                      stroke={COLORS.ink}
                      strokeWidth="3.5"
                    />
                    {/* Glowing orb of good deeds */}
                    <circle cx="0" cy="96" r="24" fill="#FFF7D6" stroke={COLORS.gold} strokeWidth="3" />
                    <text
                      x="0"
                      y="104"
                      textAnchor="middle"
                      fontFamily={FONTS.display}
                      fontSize="24"
                      fontWeight="900"
                      fill={COLORS.emerald}
                    >
                      +
                    </text>

                    {/* Rising golden light particles */}
                    {lightParticles.map((p) => {
                      const rise = ((frame * p.speed + p.phase) % 90);
                      const op = tipSpring * (1 - rise / 90);
                      return (
                        <circle
                          key={p.id}
                          cx={p.offsetX * 0.6}
                          cy={88 - rise}
                          r={p.size * 0.5}
                          fill={COLORS.goldBright}
                          opacity={op}
                        />
                      );
                    })}
                  </g>

                  {/* Left pan (الذنب - lighter side in visual height) */}
                  <g transform={`translate(-160, 0) rotate(${-beamAngle})`}>
                    <line x1="0" y1="0" x2="-46" y2="112" stroke={COLORS.ink} strokeWidth="3" />
                    <line x1="0" y1="0" x2="46" y2="112" stroke={COLORS.ink} strokeWidth="3" />
                    <path
                      d="M -60 112 Q 0 150 60 112 Z"
                      fill={COLORS.coralSoft}
                      stroke={COLORS.ink}
                      strokeWidth="3.5"
                    />
                    <circle cx="0" cy="98" r="16" fill={COLORS.coral} stroke={COLORS.ink} strokeWidth="2.5" />
                  </g>
                </g>
              </svg>
            </div>

            {/* Left card (RTL): الذنب أعظم إثماً */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.coralSoft,
                border: BORDER_THICK,
                borderRadius: 24,
                padding: '28px 26px',
                boxShadow: CARD_SHADOW,
                textAlign: 'center',
                transform: `translateY(${interpolate(rightCard, [0, 1], [34, 0])}px)`,
                opacity: rightCard,
              }}
            >
              <div
                style={{
                  display: 'inline-block',
                  backgroundColor: COLORS.coral,
                  color: COLORS.card,
                  borderRadius: 999,
                  padding: '6px 22px',
                  fontSize: 24,
                  fontWeight: 800,
                  marginBottom: 14,
                }}
              >
                ⚠️ تحذير مهم
              </div>
              <div style={{ fontSize: 42, fontWeight: 900, color: COLORS.ink, lineHeight: 1.25 }}>
                الذَّنْبُ أَعْظَمُ إِثْماً
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.inkMuted, marginTop: 8 }}>
                فاجتنب الظلم والمعاصي
              </div>
            </div>
          </div>

          {/* Regal Framed Quranic Verse Banner */}
          <div
            style={{
              marginTop: 42,
              width: '100%',
              maxWidth: 1380,
              backgroundColor: COLORS.emerald,
              border: BORDER_THICK,
              borderRadius: 26,
              padding: '28px 48px',
              boxShadow: `10px 10px 0px ${COLORS.gold}`,
              position: 'relative',
              transform: `scale(${interpolate(versePop, [0, 1], [0.88, 1])}) translateY(${interpolate(
                versePop,
                [0, 1],
                [26, 0],
              )}px)`,
              opacity: versePop,
              textAlign: 'center',
            }}
          >
            {/* Inner golden hairline border */}
            <div
              style={{
                position: 'absolute',
                inset: 10,
                border: BORDER_GOLD,
                borderRadius: 18,
                pointerEvents: 'none',
              }}
            />

            <div
              style={{
                fontFamily: FONTS.quran,
                fontSize: 64,
                fontWeight: 700,
                color: COLORS.goldBright,
                lineHeight: 1.45,
              }}
            >
              ﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنْفُسَكُمْ﴾
            </div>
            <div
              style={{
                fontFamily: FONTS.display,
                fontSize: 24,
                fontWeight: 700,
                color: COLORS.paper,
                opacity: 0.9,
                marginTop: 6,
              }}
            >
              سورة التوبة — الآية ٣٦
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </WhipPan>
  );
};
