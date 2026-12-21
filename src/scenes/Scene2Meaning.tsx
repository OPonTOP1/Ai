import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE2_DURATION,
} from '../constants';
import { MagnifyingGlassIcon, PeaceShieldIcon, StarDoodleIcon } from '../components/Icons';
import { MarkerText } from '../components/MarkerText';
import { WhipPan } from '../components/WhipPan';

export const Scene2Meaning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({
    frame: Math.max(0, frame - 6),
    fps,
    config: { damping: 13, stiffness: 170, mass: 0.8 },
  });

  const leftCardPop = spring({
    frame: Math.max(0, frame - 20),
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.85 },
  });

  const rightCardPop = spring({
    frame: Math.max(0, frame - 42),
    fps,
    config: { damping: 12, stiffness: 150, mass: 0.85 },
  });

  // Magnifying glass zoom pulse & morph from الترجيب -> التعظيم
  const lensZoom = spring({
    frame: Math.max(0, frame - 36),
    fps,
    config: { damping: 10, stiffness: 130, mass: 0.9 },
  });
  const lensFloatX = Math.sin(frame / 22) * 10;
  const lensFloatY = Math.cos(frame / 19) * 8;

  const wordSwitchProgress = spring({
    frame: Math.max(0, frame - 110),
    fps,
    config: { damping: 13, stiffness: 160, mass: 0.75 },
  });

  const oldWordOpacity = interpolate(wordSwitchProgress, [0, 0.45], [1, 0], {
    extrapolateRight: 'clamp',
  });
  const oldWordScale = interpolate(wordSwitchProgress, [0, 0.45], [1, 0.72], {
    extrapolateRight: 'clamp',
  });
  const newWordOpacity = interpolate(wordSwitchProgress, [0.35, 1], [0, 1], {
    extrapolateLeft: 'clamp',
  });
  const newWordScale = interpolate(wordSwitchProgress, [0.35, 1], [0.65, 1.08], {
    extrapolateLeft: 'clamp',
  });

  const shieldPop = spring({
    frame: Math.max(0, frame - 130),
    fps,
    config: { damping: 10, stiffness: 165, mass: 0.8 },
  });

  const bottomBadgePop = spring({
    frame: Math.max(0, frame - 155),
    fps,
    config: { damping: 12, stiffness: 170, mass: 0.8 },
  });

  return (
    <WhipPan durationInFrames={SCENE2_DURATION} enterFrom="right" exitTo="left">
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
        {/* Top Question Header */}
        <div
          style={{
            transform: `scale(${headerPop}) translateY(${interpolate(headerPop, [0, 1], [-28, 0])}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginBottom: 46,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.mustard,
              border: BORDER_THICK,
              borderRadius: '50%',
              width: 78,
              height: 78,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 52,
              fontWeight: 900,
              color: COLORS.ink,
              boxShadow: BADGE_SHADOW,
            }}
          >
            ؟
          </div>
          <div style={{ fontSize: 78, fontWeight: 900, color: COLORS.ink }}>
            لماذا سُمّي{' '}
            <MarkerText delay={18} highlightColor={COLORS.highlighter} heightPct={40}>
              رجباً
            </MarkerText>
            ؟
          </div>
        </div>

        {/* Split-Screen Storytelling Cards */}
        <div
          style={{
            display: 'flex',
            gap: 44,
            width: '100%',
            maxWidth: 1580,
            alignItems: 'stretch',
            justifyContent: 'center',
          }}
        >
          {/* Right visual card (appears on right in RTL): Magnifying glass + word morph */}
          <div
            style={{
              flex: 1,
              transform: `scale(${leftCardPop}) rotate(-1deg)`,
              backgroundColor: COLORS.card,
              border: BORDER_THICK,
              borderRadius: 32,
              boxShadow: CARD_SHADOW,
              padding: '48px 44px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              minHeight: 450,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -22,
                right: 36,
                backgroundColor: COLORS.mustard,
                border: BORDER_THICK,
                borderRadius: 16,
                padding: '6px 24px',
                fontSize: 28,
                fontWeight: 900,
                boxShadow: BADGE_SHADOW,
              }}
            >
              الأصل في اللغة
            </div>

            {/* Word morph stage */}
            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 180,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 14,
              }}
            >
              {/* Old Word: الترجيب */}
              <div
                style={{
                  position: 'absolute',
                  opacity: oldWordOpacity,
                  transform: `scale(${oldWordScale})`,
                  fontSize: 102,
                  fontWeight: 900,
                  color: COLORS.ink,
                }}
              >
                التَّرجِيب
              </div>

              {/* New Word: التعظيم */}
              <div
                style={{
                  position: 'absolute',
                  opacity: newWordOpacity,
                  transform: `scale(${newWordScale})`,
                  fontSize: 112,
                  fontWeight: 900,
                  color: COLORS.emeraldDark,
                }}
              >
                <MarkerText delay={122} highlightColor={COLORS.highlighter} heightPct={40}>
                  التَّعظِيم
                </MarkerText>
              </div>

              {/* Magnifying glass floating over the word */}
              <div
                style={{
                  position: 'absolute',
                  left: 110 + lensFloatX,
                  top: -12 + lensFloatY,
                  transform: `scale(${lensZoom}) rotate(${Math.sin(frame / 26) * 5}deg)`,
                  pointerEvents: 'none',
                }}
              >
                <MagnifyingGlassIcon size={156} />
              </div>
            </div>

            <div
              style={{
                fontSize: 32,
                fontWeight: 700,
                color: COLORS.inkMuted,
                textAlign: 'center',
              }}
            >
              {wordSwitchProgress < 0.5
                ? 'مُشتق من كلمة «الترجيب»…'
                : 'أي: الإجلال والمكانة العظيمة'}
            </div>
          </div>

          {/* Left visual card (appears on left in RTL): Peace Shield */}
          <div
            style={{
              flex: 1,
              transform: `scale(${rightCardPop}) rotate(1deg)`,
              backgroundColor: COLORS.emeraldSoft,
              border: BORDER_THICK,
              borderRadius: 32,
              boxShadow: CARD_SHADOW,
              padding: '48px 44px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              minHeight: 450,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -22,
                right: 36,
                backgroundColor: COLORS.coral,
                color: '#FFFFFF',
                border: BORDER_THICK,
                borderRadius: 16,
                padding: '6px 24px',
                fontSize: 28,
                fontWeight: 900,
                boxShadow: BADGE_SHADOW,
              }}
            >
              شهر السلام والأمان
            </div>

            <div
              style={{
                transform: `scale(${shieldPop}) translateY(${Math.sin(frame / 18) * 6}px)`,
                marginBottom: 20,
                position: 'relative',
              }}
            >
              <PeaceShieldIcon size={190} />
              <div style={{ position: 'absolute', top: -8, right: -22 }}>
                <StarDoodleIcon size={40} color={COLORS.mustard} />
              </div>
            </div>

            <div
              style={{
                fontSize: 42,
                fontWeight: 900,
                color: COLORS.ink,
                textAlign: 'center',
                marginBottom: 12,
              }}
            >
              يُمنَع فيه القتال والظلم
            </div>
            <div
              style={{
                fontSize: 30,
                fontWeight: 700,
                color: COLORS.inkMuted,
                textAlign: 'center',
              }}
            >
              حتى العرب قديماً كانوا يُعظِّمونه ويضعون أسلحتهم
            </div>
          </div>
        </div>

        {/* Bottom emphasis strip */}
        <div
          style={{
            transform: `scale(${bottomBadgePop}) translateY(${interpolate(bottomBadgePop, [0, 1], [24, 0])}px)`,
            marginTop: 42,
            backgroundColor: COLORS.ink,
            color: COLORS.highlighter,
            borderRadius: 20,
            padding: '14px 44px',
            fontSize: 34,
            fontWeight: 800,
            boxShadow: `6px 6px 0px ${COLORS.mustard}`,
          }}
        >
          الترجيب = التعظيم + السكينة + حرمة الدماء
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};
