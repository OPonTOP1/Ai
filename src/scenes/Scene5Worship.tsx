import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BADGE_SHADOW,
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE5_DURATION,
} from '../constants';
import { CheckCircleIcon, StarDoodleIcon, SupplicationHandsIcon } from '../components/Icons';
import { WhipPan } from '../components/WhipPan';

// Voiceover cues inside Scene 5 (global 1026–1290, local 0–264):
// f0   (34.2s): "صحيح مفيش سنة صحيحة بتخصيصه بصيام أو قيام معيّن"
// f129 (38.5s): "لكن الطاعات المطلقة زي الاستغفار والصدقة دايماً مستحبة"
const DEEDS = [
  { title: 'الإكثار من الاستغفار', tag: 'تطهير للقلب', delay: 148 },
  { title: 'الصدقة وجبر الخواطر', tag: 'بركة في الرزق', delay: 184 },
];

export const Scene5Worship: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const headerPop = spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 13, stiffness: 180 } });
  const warnPop = spring({ frame: Math.max(0, frame - 14), fps, config: { damping: 12, stiffness: 160 } });
  const goodCardPop = spring({ frame: Math.max(0, frame - 126), fps, config: { damping: 12, stiffness: 165 } });
  const handsPop = spring({ frame: Math.max(0, frame - 138), fps, config: { damping: 11, stiffness: 150 } });

  return (
    <WhipPan durationInFrames={SCENE5_DURATION} enterFrom="right" exitTo="left">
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
            backgroundColor: COLORS.mustard,
            color: COLORS.ink,
            border: BORDER_THICK,
            borderRadius: 18,
            padding: '10px 38px',
            fontSize: 36,
            fontWeight: 900,
            boxShadow: BADGE_SHADOW,
            marginBottom: 34,
          }}
        >
          ثالثاً: العبادات المشروعة في رجب
        </div>

        {/* Two contrasting blocks timed precisely to the voiceover */}
        <div
          style={{
            display: 'flex',
            gap: 40,
            width: '100%',
            maxWidth: 1600,
            alignItems: 'stretch',
            justifyContent: 'center',
          }}
        >
          {/* Right card: Clarification (appears immediately at f14) */}
          <div
            style={{
              flex: 0.9,
              transform: `scale(${warnPop}) rotate(-1deg)`,
              backgroundColor: COLORS.coralSoft,
              border: BORDER_THICK,
              borderRadius: 32,
              boxShadow: CARD_SHADOW,
              padding: '42px 38px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              justifyContent: 'center',
              textAlign: 'center',
              minHeight: 380,
            }}
          >
            <div
              style={{
                width: 82,
                height: 82,
                borderRadius: '50%',
                backgroundColor: COLORS.coral,
                border: BORDER_THICK,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                color: '#FFFFFF',
                fontSize: 52,
                fontWeight: 900,
                boxShadow: BADGE_SHADOW,
                marginBottom: 22,
              }}
            >
              !
            </div>
            <div style={{ fontSize: 40, fontWeight: 900, color: COLORS.coralDark, marginBottom: 14 }}>
              تنبيه مهم
            </div>
            <div style={{ fontSize: 34, fontWeight: 800, color: COLORS.ink, lineHeight: 1.5 }}>
              لم يثبت في السُنّة الصحيحة تخصيصه بصيام أو قيام معيّن
            </div>
          </div>

          {/* Left card: General recommended worship (pops in right at f126!) */}
          <div
            style={{
              flex: 1.15,
              transform: `scale(${goodCardPop}) rotate(0.8deg)`,
              backgroundColor: COLORS.card,
              border: BORDER_THICK,
              borderRadius: 32,
              boxShadow: `10px 10px 0px ${COLORS.ink}`,
              padding: '42px 44px',
              position: 'relative',
              display: 'flex',
              flexDirection: 'column',
              justifyContent: 'center',
              gap: 24,
              minHeight: 380,
            }}
          >
            <div
              style={{
                position: 'absolute',
                top: -26,
                right: 36,
                backgroundColor: COLORS.emerald,
                color: '#FFFFFF',
                border: BORDER_THICK,
                borderRadius: 16,
                padding: '6px 28px',
                fontSize: 30,
                fontWeight: 900,
                boxShadow: BADGE_SHADOW,
              }}
            >
              الطاعات المطلقة مستحبة دائماً
            </div>

            <div
              style={{
                position: 'absolute',
                top: -48,
                left: 34,
                transform: `scale(${handsPop}) rotate(-6deg)`,
              }}
            >
              <SupplicationHandsIcon size={114} />
            </div>

            <div style={{ display: 'flex', flexDirection: 'column', gap: 22, marginTop: 18 }}>
              {DEEDS.map((deed) => {
                const rowPop = spring({
                  frame: Math.max(0, frame - deed.delay),
                  fps,
                  config: { damping: 11, stiffness: 180, mass: 0.75 },
                });
                const checkPop = spring({
                  frame: Math.max(0, frame - (deed.delay + 10)),
                  fps,
                  config: { damping: 9, stiffness: 220, mass: 0.7 },
                });

                return (
                  <div
                    key={deed.title}
                    style={{
                      transform: `scale(${rowPop}) translateX(${interpolate(rowPop, [0, 1], [44, 0])}px)`,
                      backgroundColor: COLORS.emeraldSoft,
                      border: BORDER_THICK,
                      borderRadius: 22,
                      padding: '22px 28px',
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'space-between',
                      boxShadow: BADGE_SHADOW,
                    }}
                  >
                    <div style={{ display: 'flex', alignItems: 'center', gap: 20 }}>
                      <div style={{ transform: `scale(${checkPop})` }}>
                        <CheckCircleIcon size={58} />
                      </div>
                      <div style={{ fontSize: 40, fontWeight: 900, color: COLORS.ink }}>
                        {deed.title}
                      </div>
                    </div>
                    <div
                      style={{
                        backgroundColor: COLORS.card,
                        border: `3px solid ${COLORS.ink}`,
                        borderRadius: 12,
                        padding: '6px 18px',
                        fontSize: 24,
                        fontWeight: 800,
                        color: COLORS.emeraldDark,
                      }}
                    >
                      {deed.tag}
                    </div>
                  </div>
                );
              })}
            </div>

            <div style={{ position: 'absolute', bottom: -22, left: 26 }}>
              <StarDoodleIcon size={46} color={COLORS.mustard} />
            </div>
          </div>
        </div>
      </AbsoluteFill>
    </WhipPan>
  );
};
