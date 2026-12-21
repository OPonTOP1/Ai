import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { BADGE_SHADOW, BORDER_MED, COLORS, FONTS } from '../constants';

interface SceneBadgeProps {
  number?: string;
  label: string;
  accentColor?: string;
  delay?: number;
}

export const SceneBadge: React.FC<SceneBadgeProps> = React.memo(
  ({ number, label, accentColor = COLORS.gold, delay = 4 }) => {
    const frame = useCurrentFrame();
    const { fps } = useVideoConfig();

    const pop = spring({
      frame: Math.max(0, frame - delay),
      fps,
      config: { damping: 14, stiffness: 200, mass: 0.65 },
    });

    return (
      <div
        style={{
          display: 'inline-flex',
          alignItems: 'center',
          gap: 16,
          direction: 'rtl',
          fontFamily: FONTS.display,
          backgroundColor: COLORS.emerald,
          color: COLORS.paper,
          border: BORDER_MED,
          borderRadius: 999,
          padding: number ? '10px 14px 10px 32px' : '12px 34px',
          boxShadow: BADGE_SHADOW,
          transform: `translateY(${interpolate(pop, [0, 1], [-28, 0])}px) scale(${interpolate(
            pop,
            [0, 1],
            [0.85, 1],
          )})`,
          opacity: pop,
        }}
      >
        {number && (
          <div
            style={{
              width: 44,
              height: 44,
              borderRadius: '50%',
              backgroundColor: accentColor,
              color: COLORS.ink,
              border: `2.5px solid ${COLORS.ink}`,
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              fontSize: 26,
              fontWeight: 900,
              flexShrink: 0,
            }}
          >
            {number}
          </div>
        )}
        <span style={{ fontSize: 32, fontWeight: 800, letterSpacing: 0.2 }}>{label}</span>
      </div>
    );
  },
);
