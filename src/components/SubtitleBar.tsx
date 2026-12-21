import React from 'react';
import { interpolate, spring, useCurrentFrame, useVideoConfig } from 'remotion';
import { COLORS, FONTS, SUBTITLE_CUES } from '../constants';

export const SubtitleBar: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const activeCue = SUBTITLE_CUES.find((c) => frame >= c.start && frame < c.end);
  if (!activeCue) {
    return null;
  }

  const localFrame = frame - activeCue.start;
  const duration = activeCue.end - activeCue.start;

  const enter = spring({
    frame: localFrame,
    fps,
    config: { damping: 16, stiffness: 240, mass: 0.6 },
  });

  const exitOpacity = interpolate(
    localFrame,
    [Math.max(0, duration - 6), duration],
    [1, 0],
    { extrapolateLeft: 'clamp', extrapolateRight: 'clamp' },
  );

  const renderHighlighted = (text: string, highlight?: string) => {
    if (!highlight || !text.includes(highlight)) {
      return text;
    }
    const idx = text.indexOf(highlight);
    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + highlight.length);
    const after = text.slice(idx + highlight.length);
    return (
      <>
        {before}
        <span
          style={{
            color: COLORS.highlighter,
            textDecoration: 'underline',
            textDecorationColor: COLORS.emerald,
            textUnderlineOffset: '8px',
            textDecorationThickness: '4px',
          }}
        >
          {match}
        </span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        position: 'absolute',
        bottom: 42,
        left: 0,
        right: 0,
        display: 'flex',
        justifyContent: 'center',
        alignItems: 'center',
        padding: '0 80px',
        zIndex: 60,
        pointerEvents: 'none',
        direction: 'rtl',
        fontFamily: FONTS.display,
      }}
    >
      <div
        style={{
          opacity: Math.min(enter, exitOpacity),
          transform: `translateY(${interpolate(enter, [0, 1], [16, 0])}px) scale(${interpolate(
            enter,
            [0, 1],
            [0.95, 1],
          )})`,
          backgroundColor: 'rgba(24, 24, 24, 0.92)',
          color: '#FFFFFF',
          border: `3px solid ${COLORS.ink}`,
          borderRadius: 20,
          padding: '14px 36px',
          fontSize: 38,
          fontWeight: 800,
          lineHeight: 1.35,
          textAlign: 'center',
          maxWidth: 1520,
          boxShadow: `6px 6px 0px ${COLORS.mustard}`,
        }}
      >
        {renderHighlighted(activeCue.text, activeCue.highlight)}
      </div>
    </div>
  );
};
