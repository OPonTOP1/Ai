import React from 'react';
import { AbsoluteFill, Easing, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE4_DURATION,
} from '../constants';
import { WhipPan } from '../components/WhipPan';
import { CameraRig } from '../components/CameraRig';
import { SceneBadge } from '../components/SceneBadge';

export const Scene4Growth: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Stage reveal timings proportional to Scene 4 (256 frames)
  const stage1 = spring({ frame: Math.max(0, frame - 24), fps, config: { damping: 13, stiffness: 150 } });
  const stage2 = spring({ frame: Math.max(0, frame - 104), fps, config: { damping: 13, stiffness: 150 } });
  const stage3 = spring({ frame: Math.max(0, frame - 168), fps, config: { damping: 13, stiffness: 140 } });

  // Timeline connector line drawing right-to-left
  const line1 = interpolate(frame, [60, 108], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });
  const line2 = interpolate(frame, [132, 174], [0, 1], {
    easing: Easing.out(Easing.cubic),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Seed falling animation
  const seedDrop = interpolate(frame, [42, 78], [0, 62], {
    easing: Easing.out(Easing.bounce),
    extrapolateLeft: 'clamp',
    extrapolateRight: 'clamp',
  });

  // Water drops loop for stage 2
  const dropOffset = (frame * 3.8) % 68;

  // Gentle sway for the flourishing tree
  const treeSway = Math.sin(frame / 22) * 2.5;

  return (
    <WhipPan durationInFrames={SCENE4_DURATION} enterFrom="right" exitTo="left">
      <CameraRig
        durationInFrames={SCENE4_DURATION}
        zoomFrom={1.0}
        zoomTo={1.04}
        panXFrom={12}
        panXTo={-12}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 52,
            paddingLeft: 76,
            paddingRight: 76,
            fontFamily: FONTS.display,
          }}
        >
          <SceneBadge number="٢" label="ثانياً: شهر الغرس" delay={4} />

          {/* Subtitle Quote */}
          <p
            style={{
              margin: '18px 0 36px 0',
              fontSize: 34,
              fontWeight: 800,
              color: COLORS.inkMuted,
              opacity: interpolate(frame, [8, 28], [0, 1], { extrapolateRight: 'clamp' }),
            }}
          >
            قَالَ العُلَمَاءُ: طَرِيقُ رَمَضَانَ يَبْدَأُ مِنَ اليَوْمِ
          </p>

          {/* 3-Stage Interactive Growth Timeline (RTL: Rajab -> Sha'ban -> Ramadan) */}
          <div
            style={{
              position: 'relative',
              display: 'flex',
              alignItems: 'stretch',
              justifyContent: 'space-between',
              width: '100%',
              gap: 38,
              marginTop: 10,
            }}
          >
            {/* Stage 1: رجب (الزرع) */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.card,
                border: BORDER_THICK,
                borderRadius: 28,
                padding: '28px 26px 34px',
                boxShadow: CARD_SHADOW,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: `translateY(${interpolate(stage1, [0, 1], [48, 0])}px) scale(${interpolate(
                  stage1,
                  [0, 1],
                  [0.88, 1],
                )})`,
                opacity: stage1,
                position: 'relative',
              }}
            >
              <div
                style={{
                  backgroundColor: COLORS.goldBright,
                  color: COLORS.ink,
                  border: `3px solid ${COLORS.ink}`,
                  borderRadius: 999,
                  padding: '6px 26px',
                  fontSize: 24,
                  fontWeight: 900,
                  marginBottom: 14,
                }}
              >
                ١ • رَجَب
              </div>

              <svg width="260" height="250" viewBox="0 0 260 250">
                {/* Soft sunlit sky */}
                <circle cx="130" cy="110" r="88" fill={COLORS.goldSoft} opacity="0.7" />

                {/* Seed Packet pouring */}
                <g transform="translate(88, 22) rotate(-28)">
                  <rect x="0" y="0" width="76" height="62" rx="8" fill={COLORS.mustard} stroke={COLORS.ink} strokeWidth="3.5" />
                  <rect x="10" y="14" width="56" height="10" rx="4" fill={COLORS.emerald} />
                  <circle cx="38" cy="40" r="9" fill={COLORS.card} stroke={COLORS.ink} strokeWidth="2.5" />
                </g>

                {/* Falling glowing seed */}
                <g transform={`translate(132, ${98 + seedDrop})`}>
                  <ellipse cx="0" cy="0" rx="14" ry="18" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="3" />
                  <path d="M 0 -10 Q 5 -2 0 10" fill="none" stroke={COLORS.soil} strokeWidth="2.5" strokeLinecap="round" />
                </g>

                {/* Rich soil mound */}
                <path
                  d="M 24 226 Q 130 144 236 226 Z"
                  fill={COLORS.soil}
                  stroke={COLORS.ink}
                  strokeWidth="4"
                />
                <path
                  d="M 52 216 Q 130 166 208 216"
                  fill="none"
                  stroke={COLORS.soilDark}
                  strokeWidth="4"
                  strokeLinecap="round"
                />
              </svg>

              <div style={{ fontSize: 44, fontWeight: 900, color: COLORS.emerald, marginTop: 8 }}>
                شَهْرُ الزَّرْعِ
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.inkMuted, marginTop: 6, textAlign: 'center' }}>
                اغرس بذور التوبة والعمل
              </div>
            </div>

            {/* Connector arrow 1 -> 2 */}
            <div
              style={{
                position: 'absolute',
                top: '44%',
                right: '31.5%',
                width: 48,
                height: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                opacity: line1,
              }}
            >
              <svg width="56" height="40" viewBox="0 0 56 40">
                <path
                  d="M 48 20 L 12 20 M 22 9 L 10 20 L 22 31"
                  fill="none"
                  stroke={COLORS.gold}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Stage 2: شعبان (السقي) */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.card,
                border: BORDER_THICK,
                borderRadius: 28,
                padding: '28px 26px 34px',
                boxShadow: CARD_SHADOW,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: `translateY(${interpolate(stage2, [0, 1], [48, 0])}px) scale(${interpolate(
                  stage2,
                  [0, 1],
                  [0.88, 1],
                )})`,
                opacity: stage2,
              }}
            >
              <div
                style={{
                  backgroundColor: COLORS.skyBlue,
                  color: COLORS.card,
                  border: `3px solid ${COLORS.ink}`,
                  borderRadius: 999,
                  padding: '6px 26px',
                  fontSize: 24,
                  fontWeight: 900,
                  marginBottom: 14,
                }}
              >
                ٢ • شَعْبَان
              </div>

              <svg width="260" height="250" viewBox="0 0 260 250">
                {/* Soft halo */}
                <circle cx="130" cy="110" r="88" fill="#E3F2FA" opacity="0.85" />

                {/* Cloud */}
                <path
                  d="M 80 76 A 24 24 0 0 1 108 46 A 30 30 0 0 1 162 50 A 22 22 0 0 1 180 76 Z"
                  fill={COLORS.card}
                  stroke={COLORS.ink}
                  strokeWidth="3.5"
                />

                {/* Animated falling water droplets */}
                {[98, 130, 162].map((dx, idx) => {
                  const dy = (dropOffset + idx * 22) % 68;
                  return (
                    <path
                      key={dx}
                      d={`M ${dx} ${82 + dy} Q ${dx + 9} ${96 + dy} ${dx} ${102 + dy} Q ${dx - 9} ${96 + dy} ${dx} ${82 + dy} Z`}
                      fill={COLORS.skyBlue}
                      stroke={COLORS.ink}
                      strokeWidth="2"
                      opacity={1 - dy / 76}
                    />
                  );
                })}

                {/* Growing green sprout */}
                <path
                  d="M 130 202 Q 128 164 130 142"
                  fill="none"
                  stroke={COLORS.leaf}
                  strokeWidth="9"
                  strokeLinecap="round"
                />
                <path
                  d="M 130 162 Q 96 142 88 118 Q 118 122 130 152"
                  fill={COLORS.leafBright}
                  stroke={COLORS.ink}
                  strokeWidth="3"
                />
                <path
                  d="M 130 152 Q 162 128 176 108 Q 146 114 130 144"
                  fill={COLORS.leaf}
                  stroke={COLORS.ink}
                  strokeWidth="3"
                />

                {/* Soil */}
                <path
                  d="M 24 226 Q 130 176 236 226 Z"
                  fill={COLORS.soil}
                  stroke={COLORS.ink}
                  strokeWidth="4"
                />
              </svg>

              <div style={{ fontSize: 44, fontWeight: 900, color: COLORS.emerald, marginTop: 8 }}>
                شَهْرُ السَّقْيِ
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.inkMuted, marginTop: 6, textAlign: 'center' }}>
                تعاهد قلبك بالطاعة والذكر
              </div>
            </div>

            {/* Connector arrow 2 -> 3 */}
            <div
              style={{
                position: 'absolute',
                top: '44%',
                left: '31.5%',
                width: 48,
                height: 12,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                zIndex: 10,
                opacity: line2,
              }}
            >
              <svg width="56" height="40" viewBox="0 0 56 40">
                <path
                  d="M 48 20 L 12 20 M 22 9 L 10 20 L 22 31"
                  fill="none"
                  stroke={COLORS.emerald}
                  strokeWidth="6"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Stage 3: رمضان (الحصاد) */}
            <div
              style={{
                flex: 1,
                backgroundColor: COLORS.emeraldSoft,
                border: `5px solid ${COLORS.ink}`,
                borderRadius: 28,
                padding: '28px 26px 34px',
                boxShadow: `8px 8px 0px ${COLORS.emerald}`,
                display: 'flex',
                flexDirection: 'column',
                alignItems: 'center',
                transform: `translateY(${interpolate(stage3, [0, 1], [48, 0])}px) scale(${interpolate(
                  stage3,
                  [0, 1],
                  [0.88, 1],
                )})`,
                opacity: stage3,
              }}
            >
              <div
                style={{
                  backgroundColor: COLORS.emerald,
                  color: COLORS.goldBright,
                  border: `3px solid ${COLORS.ink}`,
                  borderRadius: 999,
                  padding: '6px 26px',
                  fontSize: 24,
                  fontWeight: 900,
                  marginBottom: 14,
                }}
              >
                ٣ • رَمَضَان
              </div>

              <svg width="260" height="250" viewBox="0 0 260 250">
                {/* Radiant golden sunrise */}
                <circle cx="130" cy="108" r="96" fill={COLORS.goldSoft} opacity="0.92" />

                <g transform={`translate(130, 212) rotate(${treeSway}) translate(-130, -212)`}>
                  {/* Trunk */}
                  <path
                    d="M 116 214 L 122 126 L 138 126 L 144 214 Z"
                    fill={COLORS.soil}
                    stroke={COLORS.ink}
                    strokeWidth="3.5"
                  />
                  {/* Lush layered canopy */}
                  <circle cx="130" cy="96" r="52" fill={COLORS.leaf} stroke={COLORS.ink} strokeWidth="3.5" />
                  <circle cx="92" cy="112" r="36" fill={COLORS.leafBright} stroke={COLORS.ink} strokeWidth="3.5" />
                  <circle cx="168" cy="112" r="36" fill={COLORS.leafBright} stroke={COLORS.ink} strokeWidth="3.5" />
                  <circle cx="130" cy="70" r="36" fill={COLORS.emeraldLight} stroke={COLORS.ink} strokeWidth="3" />

                  {/* Golden fruits */}
                  {[
                    [104, 102],
                    [156, 98],
                    [128, 120],
                    [134, 68],
                    [88, 122],
                    [168, 122],
                  ].map(([cx, cy], idx) => (
                    <circle
                      key={idx}
                      cx={cx}
                      cy={cy}
                      r={10}
                      fill={COLORS.goldBright}
                      stroke={COLORS.ink}
                      strokeWidth="2.5"
                    />
                  ))}
                </g>

                {/* Ground */}
                <path
                  d="M 22 226 Q 130 198 238 226 Z"
                  fill={COLORS.soil}
                  stroke={COLORS.ink}
                  strokeWidth="4"
                />
              </svg>

              <div style={{ fontSize: 44, fontWeight: 900, color: COLORS.emerald, marginTop: 8 }}>
                شَهْرُ الحَصَادِ
              </div>
              <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.inkMuted, marginTop: 6, textAlign: 'center' }}>
                اجنِ ثمار الإيمان والقبول
              </div>
            </div>
          </div>
        </AbsoluteFill>
      </CameraRig>
    </WhipPan>
  );
};
