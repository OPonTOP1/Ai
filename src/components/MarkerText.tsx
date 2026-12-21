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
 * Highlights Arabic text with an animated gold/mustard highlighter brush stroke
 * sweeping right-to-left behind the phrase.
 */
export const MarkerText: React.FC<MarkerTextProps> = ({
  children,
  delay = 8,
  highlightColor = COLORS.goldBright,
  heightPct = 44,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = spring({
    frame: Math.max(0, frame - delay),
    fps,
    config: { damping: 16, stiffness: 150, mass: 0.7 },
  });

  const widthPct = interpolate(progress, [0, 1], [0, 108]);

  return (
    <span
      style={{
        position: 'relative',
        display: 'inline-block',
        padding: '0 10px',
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
          borderRadius: '10px 14px 10px 6px',
          transform: 'rotate(-1deg)',
          opacity: 0.78,
          zIndex: -1,
        }}
      />
      {children}
    </span>
  );
};
