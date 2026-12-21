import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE3_DURATION,
} from '../constants';
import { ScalesOfDeedsIcon } from '../components/Icons';
import { MarkerText } from '../components/MarkerText';
import { WhipPan } from '../components/WhipPan';

// Voiceover cues inside Scene 3 (global 570–795, local 0–225):
// f0   (19.0s): "أهم حاجة نعرفها فيه هي تعظيم الحرمات"
// f96  (22.2s): "الحسنة فيه مضاعفة"
// f160 (24.3s): "والذنب إثمه أعظم"
export const Scene3Sanctity: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 13, stiffness: 180 } });
  const scalePop = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 11, stiffness: 150 } });

  // Scale tilts toward good deed when "الحسنة فيه مضاعفة" (f96), then toward warning at "والذنب إثمه أعظم" (f160)
  const goodPop = spring({ frame: Math.max(0, frame - 94), fps, config: { damping: 11, stiffness: 175 } });
  const sinPop = spring({ frame: Math.max(0, frame - 156), fps, config: { damping: 11, stiffness: 175 } });

  const tilt =
    interpolate(goodPop, [0, 1], [0, 9]) + interpolate(sinPop, [0, 1], [0, -18]);

  return (
    <WhipPan durationInFrames={SCENE3_DURATION} enterFrom="right" exitTo="left">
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
        <div
          style={{
            transform: `scale(${headerPop})`,
            backgroundColor: COLORS.coral,
            color: '#FFFFFF',
            border: BORDER_THICK,
            borderRadius: 20,
            padding: '10px 38px',
            fontSize: 36,
            fontWeight: 900,
            boxShadow: BADGE_SHADOW,
            marginBottom: 22,
          }}
        >
          أولاً: تعظيم الحرمات
        </div>

        {/* Dynamic Scales */}
        <div style={{ transform: `scale(${scalePop})`, marginBottom: 24 }}>
          <ScalesOfDeedsIcon size={235} tiltDeg={tilt} />
        </div>

        {/* Two contrasting cards popping in exactly with the voice */}
        <div
          style={{
            display: 'flex',
            gap: 44,
            width: '100%',
            maxWidth: 1460,
            justifyContent: 'center',
            alignItems: 'stretch',
            marginBottom: 28,
          }}
        >
          {/* الحسنة مضاعفة */}
          <div
            style={{
              flex: 1,
              transform: `scale(${goodPop}) rotate(-1deg)`,
              backgroundColor: COLORS.emeraldSoft,
              border: BORDER_THICK,
              borderRadius: 28,
              boxShadow: CARD_SHADOW,
              padding: '34px 36px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 54, fontWeight: 900, color: COLORS.emeraldDark, marginBottom: 8 }}>
              الحسنة فيه
            </div>
            <div style={{ fontSize: 66, fontWeight: 900, color: COLORS.ink }}>
              <MarkerText delay={102} highlightColor={COLORS.highlighter} heightPct={42}>
                مضاعفة الأجر
              </MarkerText>
            </div>
          </div>

          {/* الذنب إثمه أعظم */}
          <div
            style={{
              flex: 1,
              transform: `scale(${sinPop}) rotate(1deg)`,
              backgroundColor: COLORS.coralSoft,
              border: BORDER_THICK,
              borderRadius: 28,
              boxShadow: CARD_SHADOW,
              padding: '34px 36px',
              textAlign: 'center',
            }}
          >
            <div style={{ fontSize: 54, fontWeight: 900, color: COLORS.coralDark, marginBottom: 8 }}>
              والذنب فيه
            </div>
            <div style={{ fontSize: 66, fontWeight: 900, color: COLORS.ink }}>
              <MarkerText delay={162} highlightColor={COLORS.highlighter} heightPct={42}>
                أعظم إثماً
              </MarkerText>
            </div>
          </div>
        </div>

        {/* Supporting Quranic reference (clean subtitle card) */}
        <div
          style={{
            opacity: interpolate(frame, [26, 48], [0, 1], { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' }),
            backgroundColor: COLORS.card,
            border: `3px solid ${COLORS.ink}`,
            borderRadius: 20,
            padding: '12px 44px',
            boxShadow: BADGE_SHADOW,
            fontFamily: FONTS.quran,
            fontSize: 44,
            fontWeight: 700,
            color: COLORS.ink,
          }}
        >
          ﴿فَلَا تَظْلِمُوا فِيهِنَّ أَنْفُسَكُمْ﴾ — سورة التوبة: 36
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};
