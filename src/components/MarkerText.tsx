import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS } from '../constants';

interface MarkerTextProps {
  children: React.ReactNode;
  delay?: number;
  highlightColor?: string;
  heightPct?: number;
  style?: React.CSSProperties;
}

/**
 * Highlights Arabic text with an animated marker swipe underneath,
 * mimicking modern YouTube storytelling kinetic typography.
 */
export const MarkerText: React.FC<MarkerTextProps> = ({
  children,
  delay = 8,
  highlightColor = COLORS.highlighter,
  heightPct = 42,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 160, mass: 0.7 },
  });

  const widthPct = interpolate(progress, [0, 1], [0, 108]);

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: '0 8px',
        zIndex: 1,
        ...style,
      }}
    >
      <span
        style={{
          position: 'absolute',
          right: '-4%',
          bottom: '4%',
          height: `${heightPct}%`,
          width: `${widthPct}%`,
          backgroundColor: highlightColor,
          borderRadius: '8px 14px 10px 6px',
          transform: 'rotate(-1.2deg)',
          zIndex: -1,
        }}
      />
      {children}
    </span>
  );
};
