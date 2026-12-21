import React from 'react';
import { AbsoluteFill, interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import {
  BORDER_MED,
  BORDER_THICK,
  CARD_SHADOW,
  COLORS,
  FONTS,
  SCENE5_DURATION,
} from '../constants';
import { WhipPan } from '../components/WhipPan';
import { CameraRig } from '../components/CameraRig';
import { SceneBadge } from '../components/SceneBadge';

interface WorshipItem {
  title: string;
  subtitle: string;
  delay: number;
  icon: 'tasbih' | 'charity' | 'calendar';
}

const WORSHIP_ITEMS: WorshipItem[] = [
  {
    title: 'الِاسْتِغْفَارُ وَالذِّكْرُ',
    subtitle: 'رطّب لسانك بالاستغفار والتسبيح في كل وقت',
    delay: 118,
    icon: 'tasbih',
  },
  {
    title: 'الصَّدَقَةُ وَالإِحْسَانُ',
    subtitle: 'أطعم الطعام وأدخل السرور على قلوب المحتاجين',
    delay: 162,
    icon: 'charity',
  },
  {
    title: 'صِيَامُ الإِثْنَيْنِ وَالخَمِيسِ',
    subtitle: 'النوافل المشروعة الثابتة في السنة الصحيحة',
    delay: 204,
    icon: 'calendar',
  },
];

const WorshipIcon: React.FC<{ type: WorshipItem['icon'] }> = React.memo(({ type }) => {
  if (type === 'tasbih') {
    return (
      <svg width="72" height="72" viewBox="0 0 72 72">
        <circle cx="36" cy="36" r="24" fill="none" stroke={COLORS.gold} strokeWidth="3" strokeDasharray="3 5" />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => {
          const rad = (ang * Math.PI) / 180;
          return (
            <circle
              key={ang}
              cx={36 + Math.cos(rad) * 23}
              cy={36 + Math.sin(rad) * 23}
              r="5.5"
              fill={COLORS.emerald}
              stroke={COLORS.ink}
              strokeWidth="2"
            />
          );
        })}
        <polygon
          points="36,24 39,33 48,36 39,39 36,48 33,39 24,36 33,33"
          fill={COLORS.goldBright}
          stroke={COLORS.ink}
          strokeWidth="2"
        />
      </svg>
    );
  }
  if (type === 'charity') {
    return (
      <svg width="72" height="72" viewBox="0 0 72 72">
        {/* Heart above hand */}
        <path
          d="M 36 36 C 24 26, 20 14, 30 12 C 34 11, 36 16, 36 16 C 36 16, 38 11, 42 12 C 52 14, 48 26, 36 36 Z"
          fill={COLORS.coral}
          stroke={COLORS.ink}
          strokeWidth="2.5"
        />
        {/* Cupped hand */}
        <path
          d="M 14 48 Q 36 62 58 46 Q 54 40 44 44 L 30 44 Q 20 40 14 48 Z"
          fill={COLORS.mustard}
          stroke={COLORS.ink}
          strokeWidth="3"
        />
      </svg>
    );
  }
  // calendar highlighting Mon & Thu
  return (
    <svg width="72" height="72" viewBox="0 0 72 72">
      <rect x="10" y="16" width="52" height="46" rx="8" fill={COLORS.card} stroke={COLORS.ink} strokeWidth="3" />
      <rect x="10" y="16" width="52" height="15" rx="6" fill={COLORS.emerald} stroke={COLORS.ink} strokeWidth="3" />
      <rect x="20" y="10" width="6" height="12" rx="3" fill={COLORS.gold} stroke={COLORS.ink} strokeWidth="2" />
      <rect x="46" y="10" width="6" height="12" rx="3" fill={COLORS.gold} stroke={COLORS.ink} strokeWidth="2" />
      {/* Grid dots with Mon (highlighted) & Thu (highlighted) */}
      <rect x="17" y="38" width="10" height="10" rx="2" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="1.8" />
      <rect x="31" y="38" width="10" height="10" rx="2" fill="#E6E1D6" />
      <rect x="45" y="38" width="10" height="10" rx="2" fill={COLORS.goldBright} stroke={COLORS.ink} strokeWidth="1.8" />
      <rect x="17" y="50" width="10" height="6" rx="2" fill="#E6E1D6" />
      <rect x="31" y="50" width="10" height="6" rx="2" fill="#E6E1D6" />
      <rect x="45" y="50" width="10" height="6" rx="2" fill="#E6E1D6" />
    </svg>
  );
});

export const Scene5Worship: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Clarification notice banner (first half of Scene 5)
  const notePop = spring({
    frame: Math.max(0, frame - 14),
    fps,
    config: { damping: 14, stiffness: 150 },
  });

  // Floating checklist card entrance
  const listCardPop = spring({
    frame: Math.max(0, frame - 92),
    fps,
    config: { damping: 14, stiffness: 145 },
  });

  return (
    <WhipPan durationInFrames={SCENE5_DURATION} enterFrom="right" exitTo="left">
      <CameraRig
        durationInFrames={SCENE5_DURATION}
        zoomFrom={1.0}
        zoomTo={1.04}
        panYFrom={6}
        panYTo={-8}
      >
        <AbsoluteFill
          style={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            paddingTop: 48,
            paddingLeft: 96,
            paddingRight: 96,
            fontFamily: FONTS.display,
          }}
        >
          <SceneBadge number="٣" label="ثالثاً: العبادات المشروعة" delay={4} />

          {/* Sunnah clarification pill */}
          <div
            style={{
              marginTop: 26,
              backgroundColor: COLORS.coralSoft,
              border: BORDER_THICK,
              borderRadius: 20,
              padding: '16px 38px',
              boxShadow: `6px 6px 0px ${COLORS.coral}`,
              display: 'flex',
              alignItems: 'center',
              gap: 18,
              maxWidth: 1380,
              opacity: notePop,
              transform: `translateY(${interpolate(notePop, [0, 1], [24, 0])}px)`,
            }}
          >
            <div
              style={{
                width: 44,
                height: 44,
                borderRadius: '50%',
                backgroundColor: COLORS.coral,
                color: COLORS.card,
                border: BORDER_MED,
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'center',
                fontSize: 28,
                fontWeight: 900,
                flexShrink: 0,
              }}
            >
              !
            </div>
            <div style={{ fontSize: 30, fontWeight: 800, color: COLORS.ink, lineHeight: 1.35 }}>
              لم يثبت في السنة الصحيحة تخصيصه بصيام أو قيام معيّن — بل تُشرَع فيه الطاعات المطلقة:
            </div>
          </div>

          {/* Floating glass/paper checklist */}
          <div
            style={{
              marginTop: 30,
              width: '100%',
              maxWidth: 1280,
              backgroundColor: 'rgba(255, 253, 248, 0.94)',
              border: BORDER_THICK,
              borderRadius: 30,
              padding: '32px 44px',
              boxShadow: CARD_SHADOW,
              display: 'flex',
              flexDirection: 'column',
              gap: 22,
              opacity: listCardPop,
              transform: `scale(${interpolate(listCardPop, [0, 1], [0.94, 1])})`,
            }}
          >
            {WORSHIP_ITEMS.map((item) => {
              const rowPop = spring({
                frame: Math.max(0, frame - item.delay),
                fps,
                config: { damping: 14, stiffness: 180 },
              });
              const checkPop = spring({
                frame: Math.max(0, frame - (item.delay + 12)),
                fps,
                config: { damping: 10, stiffness: 220 },
              });

              return (
                <div
                  key={item.title}
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    backgroundColor: COLORS.paper,
                    border: BORDER_MED,
                    borderRadius: 22,
                    padding: '16px 28px',
                    gap: 24,
                    opacity: rowPop,
                    transform: `translateX(${interpolate(rowPop, [0, 1], [48, 0])}px)`,
                  }}
                >
                  {/* Animated Green Checkmark */}
                  <div
                    style={{
                      width: 60,
                      height: 60,
                      borderRadius: '50%',
                      backgroundColor: COLORS.checkGreen,
                      border: BORDER_MED,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                      transform: `scale(${interpolate(checkPop, [0, 1], [0, 1])})`,
                    }}
                  >
                    <svg width="34" height="34" viewBox="0 0 34 34">
                      <path
                        d="M 8 18 L 15 25 L 27 10"
                        fill="none"
                        stroke="#FFFFFF"
                        strokeWidth="5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </div>

                  {/* Text block */}
                  <div style={{ flex: 1, textAlign: 'right' }}>
                    <div style={{ fontSize: 38, fontWeight: 900, color: COLORS.emerald, lineHeight: 1.2 }}>
                      {item.title}
                    </div>
                    <div style={{ fontSize: 24, fontWeight: 700, color: COLORS.inkMuted, marginTop: 4 }}>
                      {item.subtitle}
                    </div>
                  </div>

                  {/* Custom SVG icon */}
                  <div
                    style={{
                      width: 82,
                      height: 82,
                      borderRadius: 20,
                      backgroundColor: COLORS.goldSoft,
                      border: BORDER_MED,
                      display: 'flex',
                      alignItems: 'center',
                      justifyContent: 'center',
                      flexShrink: 0,
                    }}
                  >
                    <WorshipIcon type={item.icon} />
                  </div>
                </div>
              );
            })}
          </div>
        </AbsoluteFill>
      </CameraRig>
    </WhipPan>
  );
};
