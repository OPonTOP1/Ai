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

// Voiceover cues inside Scene 2 (global 348–570, local 0–222):
// f0  (11.6s): "سُمّي رجب من الترجيب يعني التعظيم"
// f45 (13.1s): word morphs الترجيب -> التعظيم
// f93 (14.7s): "العرب زمان كانوا بيعظموه ويوقفوا فيه القتال"
export const Scene2Meaning: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({
    frame: Math.max(0, frame - 2),
    fps,
    config: { damping: 13, stiffness: 180, mass: 0.8 },
  });

  const rightCardPop = spring({
    frame: Math.max(0, frame - 10),
    fps,
    config: { damping: 12, stiffness: 165, mass: 0.8 },
  });

  const wordSwitchProgress = spring({
    frame: Math.max(0, frame - 48),
    fps,
    config: { damping: 13, stiffness: 165, mass: 0.75 },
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
  const newWordScale = interpolate(wordSwitchProgress, [0.35, 1], [0.65, 1.06], {
    extrapolateLeft: 'clamp',
  });

  const lensZoom = spring({
    frame: Math.max(0, frame - 18),
    fps,
    config: { damping: 10, stiffness: 140, mass: 0.9 },
  });

  // Left card pops right when "العرب زمان كانوا بيعظموه ويوقفوا فيه القتال" starts (~local f93)
  const leftCardPop = spring({
    frame: Math.max(0, frame - 90),
    fps,
    config: { damping: 12, stiffness: 160, mass: 0.8 },
  });

  const shieldPop = spring({
    frame: Math.max(0, frame - 108),
    fps,
    config: { damping: 10, stiffness: 170, mass: 0.8 },
  });

  const bottomStripPop = spring({
    frame: Math.max(0, frame - 140),
    fps,
    config: { damping: 12, stiffness: 175, mass: 0.8 },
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
          padding: '44px 96px 150px',
          fontFamily: FONTS.display,
        }}
      >
        {/* Header */}
        <div
          style={{
            transform: `scale(${headerPop}) translateY(${interpolate(headerPop, [0, 1], [-24, 0])}px)`,
            display: 'flex',
            alignItems: 'center',
            gap: 20,
            marginBottom: 42,
          }}
        >
          <div
            style={{
              backgroundColor: COLORS.mustard,
              border: BORDER_THICK,
              borderRadius: '50%',
              width: 72,
              height: 72,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 48,
              fontWeight: 900,
              color: COLORS.ink,
              boxShadow: BADGE_SHADOW,
            }}
          >
            ؟
          </div>
          <div style={{ fontSize: 72, fontWeight: 900, color: COLORS.ink }}>
            لماذا سُمّي{' '}
            <MarkerText delay={12} highlightColor={COLORS.highlighter} heightPct={40}>
              رجباً
            </MarkerText>
            ؟
          </div>
        </div>

        {/* Two side-by-side cards */}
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
          {/* Card 1: الترجيب -> التعظيم */}
          <div
            style={{
              flex: 1,
              transform: `scale(${rightCardPop}) rotate(-1deg)`,
              backgroundColor: COLORS.card,
              border: BORDER_THICK,
              borderRadius: 32,
              boxShadow: CARD_SHADOW,
              padding: '44px 40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              minHeight: 410,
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

            <div
              style={{
                position: 'relative',
                width: '100%',
                height: 170,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                marginBottom: 14,
              }}
            >
              <div
                style={{
                  position: 'absolute',
                  opacity: oldWordOpacity,
                  transform: `scale(${oldWordScale})`,
                  fontSize: 100,
                  fontWeight: 900,
                  color: COLORS.ink,
                }}
              >
                التَّرجِيب
              </div>

              <div
                style={{
                  position: 'absolute',
                  opacity: newWordOpacity,
                  transform: `scale(${newWordScale})`,
                  fontSize: 108,
                  fontWeight: 900,
                  color: COLORS.emeraldDark,
                }}
              >
                <MarkerText delay={58} highlightColor={COLORS.highlighter} heightPct={40}>
                  التَّعظِيم
                </MarkerText>
              </div>

              <div
                style={{
                  position: 'absolute',
                  left: 95 + Math.sin(frame / 20) * 8,
                  top: -12 + Math.cos(frame / 18) * 6,
                  transform: `scale(${lensZoom}) rotate(${Math.sin(frame / 26) * 5}deg)`,
                  pointerEvents: 'none',
                }}
              >
                <MagnifyingGlassIcon size={140} />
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

          {/* Card 2: Peace Shield (syncs at f90) */}
          <div
            style={{
              flex: 1,
              transform: `scale(${leftCardPop}) rotate(1deg)`,
              backgroundColor: COLORS.emeraldSoft,
              border: BORDER_THICK,
              borderRadius: 32,
              boxShadow: CARD_SHADOW,
              padding: '44px 40px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              position: 'relative',
              minHeight: 410,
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
                marginBottom: 16,
                position: 'relative',
              }}
            >
              <PeaceShieldIcon size={172} />
              <div style={{ position: 'absolute', top: -8, right: -22 }}>
                <StarDoodleIcon size={38} color={COLORS.mustard} />
              </div>
            </div>

            <div
              style={{
                fontSize: 40,
                fontWeight: 900,
                color: COLORS.ink,
                textAlign: 'center',
                marginBottom: 10,
              }}
            >
              توقف فيه الحروب والقتال
            </div>
            <div
              style={{
                fontSize: 28,
                fontWeight: 700,
                color: COLORS.inkMuted,
                textAlign: 'center',
              }}
            >
              العرب قديماً كانوا يُعظِّمونه ويضعون أسلحتهم
            </div>
          </div>
        </div>

        <div
          style={{
            transform: `scale(${bottomStripPop}) translateY(${interpolate(bottomStripPop, [0, 1], [18, 0])}px)`,
            marginTop: 34,
            backgroundColor: COLORS.ink,
            color: COLORS.highlighter,
            borderRadius: 18,
            padding: '12px 42px',
            fontSize: 32,
            fontWeight: 800,
            boxShadow: `6px 6px 0px ${COLORS.mustard}`,
          }}
        >
          الترجيب = التعظيم + السكينة + حرمة القتال
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};
